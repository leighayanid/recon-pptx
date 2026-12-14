<script setup lang="ts">
/**
 * One persistent background for the whole deck. Each slide picks where the
 * contour field shows through with `field:` in its frontmatter; the mask's
 * centre and size are registered custom properties, so the field glides
 * between positions instead of cutting.
 *
 *   field: hero | right | left | top | bottom | dots | faint | off
 */
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const nav = useNav()

const PRESETS: Record<string, { x: number; y: number; w: number; h: number; o: number }> = {
  hero: { x: 78, y: 40, w: 70, h: 95, o: 1 },
  right: { x: 100, y: 20, w: 55, h: 85, o: 0.95 },
  left: { x: 0, y: 80, w: 55, h: 85, o: 0.9 },
  top: { x: 50, y: 0, w: 85, h: 55, o: 0.85 },
  bottom: { x: 50, y: 100, w: 90, h: 55, o: 0.85 },
  dots: { x: 50, y: 50, w: 75, h: 110, o: 1 },
  faint: { x: 50, y: 50, w: 120, h: 120, o: 0.35 },
  off: { x: 50, y: 50, w: 10, h: 10, o: 0 },
}

const field = computed(() => (nav.currentSlideRoute.value?.meta?.slide?.frontmatter?.field as string) || 'right')
const preset = computed(() => PRESETS[field.value] ?? PRESETS.right)
const mode = computed(() => (field.value === 'dots' ? 'dots' : 'contour'))

const style = computed(() => ({
  '--mx': `${preset.value.x}%`,
  '--my': `${preset.value.y}%`,
  '--mw': `${preset.value.w}%`,
  '--mh': `${preset.value.h}%`,
  opacity: preset.value.o,
}))
</script>

<template>
  <div class="field-layer" :style="style">
    <ContourField :mode="mode" :still="nav.isPrintMode.value" />
  </div>
</template>

<style>
@property --mx { syntax: '<percentage>'; inherits: false; initial-value: 50%; }
@property --my { syntax: '<percentage>'; inherits: false; initial-value: 50%; }
@property --mw { syntax: '<percentage>'; inherits: false; initial-value: 60%; }
@property --mh { syntax: '<percentage>'; inherits: false; initial-value: 60%; }

.field-layer {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  -webkit-mask-image: radial-gradient(ellipse var(--mw) var(--mh) at var(--mx) var(--my), #000 12%, transparent 72%);
  mask-image: radial-gradient(ellipse var(--mw) var(--mh) at var(--mx) var(--my), #000 12%, transparent 72%);
  transition:
    --mx 1.4s var(--ease-out),
    --my 1.4s var(--ease-out),
    --mw 1.4s var(--ease-out),
    --mh 1.4s var(--ease-out),
    opacity 1s var(--ease-out);
}

/* slides sit above the field */
#slideshow,
.print-slide-container > .slidev-page {
  position: relative;
  z-index: 1;
}

.slidev-page {
  background: transparent !important;
}
</style>
