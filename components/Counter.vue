<script setup lang="ts">
/** A number that counts up each time its slide opens. */
import { ref } from 'vue'
import { useTimeline } from '../utils/timeline'

const props = withDefaults(
  defineProps<{ to: number; decimals?: number; prefix?: string; suffix?: string; duration?: number; delay?: number }>(),
  { decimals: 0, prefix: '', suffix: '', duration: 1400, delay: 200 },
)

const value = ref(0)
const ease = (x: number) => 1 - (1 - x) ** 4

useTimeline({
  reset() {
    value.value = 0
  },
  async play(t) {
    await t.wait(props.delay)
    const frames = Math.max(1, Math.round(props.duration / 16))
    for (let i = 1; i <= frames; i++) {
      value.value = props.to * ease(i / frames)
      await t.wait(16)
    }
    value.value = props.to
  },
  finish() {
    value.value = props.to
  },
})

const fmt = (v: number) =>
  v.toLocaleString('en-US', { minimumFractionDigits: props.decimals, maximumFractionDigits: props.decimals })
</script>

<template>
  <span class="tabular">{{ prefix }}{{ fmt(value) }}{{ suffix }}</span>
</template>
