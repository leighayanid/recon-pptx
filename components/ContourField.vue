<script setup lang="ts">
/**
 * Animated topographic contour field: the same motif as the Recon landing
 * page hero (contour lines traced over slowly drifting simplex noise), plus
 * a dot-grid variant used on the closing slide. Plain WebGL2, monochrome
 * zinc ink, no colour. Renders nothing if WebGL2 is unavailable.
 *
 * `mode` crossfades between contours (0) and dots (1) on the GPU, so the
 * field never restarts between slides.
 */
import { onBeforeUnmount, onMounted, ref, watch } from 'vue'

const props = withDefaults(defineProps<{ mode?: 'contour' | 'dots'; still?: boolean }>(), {
  mode: 'contour',
  still: false,
})

const canvas = ref<HTMLCanvasElement>()
const failed = ref(false)

const VERT = `#version 300 es
in vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }`

const FRAG = `#version 300 es
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMode;
uniform float uDpr;
out vec4 o;

// Simplex 3D noise (Ashima Arts / Stefan Gustavson, MIT)
vec4 permute(vec4 x) { return mod(((x * 34.0) + 1.0) * x, 289.0); }
vec4 taylorInvSqrt(vec4 r) { return 1.79284291400159 - 0.85373472095314 * r; }
float snoise(vec3 v) {
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + 2.0 * C.xxx;
  vec3 x3 = x0 - 1.0 + 3.0 * C.xxx;
  i = mod(i, 289.0);
  vec4 p = permute(permute(permute(i.z + vec4(0.0, i1.z, i2.z, 1.0)) + i.y + vec4(0.0, i1.y, i2.y, 1.0)) + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 1.0 / 7.0;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}

void main() {
  vec2 uv = gl_FragCoord.xy / uRes.y;
  float t = uTime;

  // --- contours ---
  float n = snoise(vec3(uv * 1.35 + vec2(3.1, 1.7), t * 0.045)) * 0.5 + 0.5;
  n += 0.22 * snoise(vec3(uv * 3.0 + 9.0, t * 0.06));
  float f = n * 10.0;
  float fw = max(fwidth(f), 1e-4);
  float dist = min(fract(f), 1.0 - fract(f));
  float line = 1.0 - smoothstep(fw * 0.6, fw * 1.6, dist);
  float major = mod(floor(f + 0.5), 5.0) == 0.0 ? 1.0 : 0.6;
  float contour = line * major;

  // --- dots ---
  float cell = 26.0 * uDpr;
  vec2 g = gl_FragCoord.xy / cell;
  vec2 c = fract(g) - 0.5;
  float dn = snoise(vec3(floor(g) * 0.07, t * 0.14)) * 0.5 + 0.5;
  float r = mix(0.05, 0.17, dn);
  float aa = 1.5 / cell;
  float dots = (1.0 - smoothstep(r - aa, r + aa, length(c))) * mix(0.55, 1.0, dn);

  float a = mix(contour, dots, uMode);
  vec3 ink = vec3(0.30, 0.30, 0.34);
  o = vec4(ink * a, a);
}`

let gl: WebGL2RenderingContext | null = null
let program: WebGLProgram | null = null
let raf = 0
let ro: ResizeObserver | null = null
let modeValue = props.mode === 'dots' ? 1 : 0
let modeTarget = modeValue
let last = 0
const start = performance.now() - 40_000 // start mid-drift, not at the noise origin
const uniforms: Record<string, WebGLUniformLocation | null> = {}

function compile(type: number, src: string) {
  const s = gl!.createShader(type)!
  gl!.shaderSource(s, src)
  gl!.compileShader(s)
  if (!gl!.getShaderParameter(s, gl!.COMPILE_STATUS))
    throw new Error(gl!.getShaderInfoLog(s) || 'shader compile failed')
  return s
}

function resize() {
  if (!gl || !canvas.value) return
  const rect = canvas.value.getBoundingClientRect()
  const dpr = Math.min(window.devicePixelRatio || 1, 2)
  const w = Math.max(1, Math.round(rect.width * dpr))
  const h = Math.max(1, Math.round(rect.height * dpr))
  if (canvas.value.width !== w || canvas.value.height !== h) {
    canvas.value.width = w
    canvas.value.height = h
    gl.viewport(0, 0, w, h)
  }
  gl.uniform2f(uniforms.uRes, w, h)
  gl.uniform1f(uniforms.uDpr, dpr)
}

function draw(now: number) {
  if (!gl) return
  const dt = last ? Math.min((now - last) / 1000, 0.1) : 0
  last = now
  modeValue += (modeTarget - modeValue) * Math.min(1, dt * 2.2)
  gl.uniform1f(uniforms.uTime, (now - start) / 1000)
  gl.uniform1f(uniforms.uMode, props.still ? modeTarget : modeValue)
  gl.clearColor(0, 0, 0, 0)
  gl.clear(gl.COLOR_BUFFER_BIT)
  gl.drawArrays(gl.TRIANGLES, 0, 3)
}

function loop(now: number) {
  draw(now)
  raf = requestAnimationFrame(loop)
}

onMounted(() => {
  const el = canvas.value
  if (!el) return
  gl = el.getContext('webgl2', { premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: props.still })
  if (!gl) {
    failed.value = true
    return
  }
  try {
    program = gl.createProgram()!
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(program)
    if (!gl.getProgramParameter(program, gl.LINK_STATUS))
      throw new Error(gl.getProgramInfoLog(program) || 'link failed')
    gl.useProgram(program)
  }
  catch (e) {
    console.warn('[ContourField]', e)
    failed.value = true
    return
  }

  // One oversized triangle covers the viewport
  const buf = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buf)
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW)
  const loc = gl.getAttribLocation(program, 'p')
  gl.enableVertexAttribArray(loc)
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

  for (const name of ['uRes', 'uTime', 'uMode', 'uDpr'])
    uniforms[name] = gl.getUniformLocation(program, name)

  resize()
  ro = new ResizeObserver(resize)
  ro.observe(el)

  el.addEventListener('webglcontextlost', (e) => {
    e.preventDefault()
    cancelAnimationFrame(raf)
    failed.value = true
  })

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  if (props.still || reduced) draw(start + 52_000)
  else raf = requestAnimationFrame(loop)
})

watch(
  () => props.mode,
  (m) => {
    modeTarget = m === 'dots' ? 1 : 0
  },
)

onBeforeUnmount(() => {
  cancelAnimationFrame(raf)
  ro?.disconnect()
  gl?.getExtension('WEBGL_lose_context')?.loseContext()
  gl = null
})
</script>

<template>
  <canvas v-show="!failed" ref="canvas" class="contour-field" aria-hidden="true" />
</template>

<style scoped>
.contour-field {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  display: block;
  pointer-events: none;
}
</style>
