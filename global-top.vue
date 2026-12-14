<script setup lang="ts">
/**
 * Deck chrome: brand lockup, event, slide counter and a blue progress
 * hairline. Hidden on slides with `footer: false`.
 */
import { computed } from 'vue'
import { useNav } from '@slidev/client'

const nav = useNav()
const fm = computed(() => nav.currentSlideRoute.value?.meta?.slide?.frontmatter ?? {})
const show = computed(() => fm.value.footer !== false)
const pad = (n: number) => String(n).padStart(2, '0')
const progress = computed(() => (nav.total.value > 1 ? (nav.currentSlideNo.value - 1) / (nav.total.value - 1) : 0))
</script>

<template>
  <div class="deck-progress" :style="{ transform: `scaleX(${progress})` }" />
  <footer v-if="show" class="deck-footer">
    <span class="lockup">
      <Reticle :size="18" />
      <span class="name">Recon</span>
    </span>
    <span class="event mono">Bataan Startup Day 2026 · Pitching Competition</span>
    <span class="counter mono tabular">
      <span class="cur">{{ pad(nav.currentSlideNo.value) }}</span>
      <span class="sep">/</span>
      {{ pad(nav.total.value) }}
    </span>
  </footer>
</template>

<style>
.deck-progress {
  position: absolute;
  left: 0;
  right: 0;
  bottom: 0;
  height: 2px;
  background: var(--primary);
  transform-origin: left;
  transition: transform 0.8s var(--ease-out);
  z-index: 20;
}

.deck-footer {
  position: absolute;
  left: 56px;
  right: 56px;
  bottom: 22px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  font-size: 12px;
  color: var(--faint);
  z-index: 20;
  pointer-events: none;
}

.deck-footer .lockup {
  display: inline-flex;
  align-items: center;
  gap: 8px;
}

.deck-footer .name {
  font-size: 13px;
  font-weight: 600;
  letter-spacing: -0.01em;
  color: var(--muted-fg);
}

.deck-footer .event {
  letter-spacing: 0.06em;
  text-transform: uppercase;
  font-size: 11px;
}

.deck-footer .counter .cur {
  color: var(--fg);
}

.deck-footer .counter .sep {
  margin: 0 4px;
}
</style>
