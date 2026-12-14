<script setup lang="ts">
/**
 * The Recon mark: a reticle on a solid tile (same geometry as
 * recon/components/brand/Logo.tsx). `animated` adds a slow sweep and a
 * pulse ring for the title and closing slides.
 */
import { useNav } from '@slidev/client'

const { isPrintMode } = useNav()

withDefaults(defineProps<{ size?: number; animated?: boolean; tile?: boolean }>(), {
  size: 28,
  animated: false,
  tile: true,
})
</script>

<template>
  <span
    class="reticle"
    :class="{ tile, animated }"
    :style="{ width: `${size}px`, height: `${size}px`, borderRadius: `${size * 0.22}px` }"
    aria-hidden="true"
  >
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <g class="ticks">
        <path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3" />
      </g>
      <circle cx="12" cy="12" r="6.5" />
      <circle cx="12" cy="12" r="1.6" fill="currentColor" stroke="none" class="core" />
    </svg>
    <span v-if="animated && !isPrintMode" class="pulse-ring" />
    <span v-if="animated && !isPrintMode" class="pulse-ring r2" />
  </span>
</template>

<style scoped>
.reticle {
  position: relative;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  color: var(--fg);
}

.reticle.tile {
  background: var(--fg);
  color: var(--bg);
}

.reticle svg {
  width: 64%;
  height: 64%;
  overflow: visible;
}

.animated .ticks {
  transform-origin: 12px 12px;
  animation: tick-sweep 9s cubic-bezier(0.65, 0, 0.35, 1) infinite;
}

.animated .core {
  animation: pulse-dot 1.6s ease-in-out infinite;
}

.pulse-ring {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  border: 1px solid var(--fg);
  animation: ring 2.8s var(--ease-out) infinite;
  pointer-events: none;
}

.pulse-ring.r2 {
  animation-delay: 1.4s;
}

@keyframes tick-sweep {
  0%,
  20% {
    transform: rotate(0deg);
  }
  45%,
  70% {
    transform: rotate(90deg);
  }
  95%,
  100% {
    transform: rotate(180deg);
  }
}

@keyframes ring {
  from {
    transform: scale(1);
    opacity: 0.45;
  }
  to {
    transform: scale(1.9);
    opacity: 0;
  }
}
</style>
