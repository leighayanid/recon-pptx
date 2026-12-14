<script setup lang="ts">
/**
 * Global OSINT market, 2026 vs 2031 (Mordor Intelligence forecast).
 * One series, two bars, direct labels: no legend needed. Bars grow from
 * the baseline when the slide opens.
 */
import { ref } from 'vue'
import { useTimeline } from '../utils/timeline'

const DATA = [
  { year: '2026', value: 21.06, tone: 'muted' },
  { year: '2031', value: 43.49, tone: 'blue' },
]
const MAX = 43.49
const grown = ref(false)

useTimeline({
  reset() {
    grown.value = false
  },
  async play(t) {
    await t.wait(250)
    grown.value = true
  },
  finish() {
    grown.value = true
  },
})
</script>

<template>
  <figure class="market-bars" role="img" aria-label="OSINT market: 21.1 billion US dollars in 2026, 43.5 billion in 2031">
    <div class="plot">
      <div v-for="(d, i) in DATA" :key="d.year" class="col">
        <span class="val mono tabular" :style="{ transitionDelay: `${0.5 + i * 0.25}s` }" :class="{ show: grown }">
          ${{ d.value.toFixed(1) }}B
        </span>
        <div
          class="bar"
          :class="d.tone"
          :style="{ height: grown ? `${(d.value / MAX) * 100}%` : '0%', transitionDelay: `${i * 0.25}s` }"
        />
      </div>
    </div>
    <div class="axis">
      <span v-for="d in DATA" :key="d.year" class="mono">{{ d.year }}</span>
    </div>
    <figcaption class="mono">Global OSINT market · Mordor Intelligence, 2026</figcaption>
  </figure>
</template>

<style scoped>
.market-bars {
  margin: 0;
  width: 100%;
}

.plot {
  height: 250px;
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  align-items: end;
  border-bottom: 1px solid var(--border-strong);
  padding: 0 18px;
}

.col {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  align-items: center;
}

.val {
  font-size: 22px;
  font-weight: 600;
  color: var(--fg);
  margin-bottom: 10px;
  opacity: 0;
  transition: opacity 0.5s;
}

.val.show {
  opacity: 1;
}

.bar {
  width: 64%;
  border-radius: 4px 4px 0 0;
  transition: height 1.2s var(--ease-out);
}

.bar.muted {
  background: hsl(240 5% 26%);
}

.bar.blue {
  background: var(--primary);
}

.axis {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 28px;
  padding: 8px 18px 0;
  text-align: center;
  font-size: 13px;
  color: var(--muted-fg);
}

figcaption {
  margin-top: 12px;
  font-size: 10.5px;
  color: var(--faint);
  text-align: center;
  letter-spacing: 0.04em;
}
</style>
