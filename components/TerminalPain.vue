<script setup lang="ts">
/**
 * Problem slide scene: what running OSINT tools looks like today.
 * Commands type themselves, errors land instantly, the clock keeps running.
 */
import { computed, ref } from 'vue'
import { typeInto, useTimeline } from '../utils/timeline'

type Line = { kind: 'cmd' | 'err' | 'out' | 'warn'; text: string }

const SCRIPT: Line[] = [
  { kind: 'cmd', text: 'pip install sherlock-project' },
  { kind: 'err', text: 'error: externally-managed-environment' },
  { kind: 'cmd', text: 'python3 -m venv .venv && source .venv/bin/activate' },
  { kind: 'cmd', text: 'git clone https://github.com/laramies/theHarvester' },
  { kind: 'err', text: 'ERROR: Failed building wheel for uvloop' },
  { kind: 'cmd', text: 'amass enum -passive -d bayan.example' },
  { kind: 'err', text: 'zsh: command not found: amass' },
  { kind: 'cmd', text: 'nmap -sV -T4 --top-ports 1000 203.0.113.7' },
  { kind: 'warn', text: 'You requested a scan type which requires root privileges.' },
]

const lines = ref<Line[]>([])
const typing = ref('')
const done = ref(false)
const minutes = ref(0)

const clock = computed(() => {
  const h = Math.floor(minutes.value / 60)
  const m = minutes.value % 60
  return `${h}h ${String(m).padStart(2, '0')}m`
})

useTimeline({
  reset() {
    lines.value = []
    typing.value = ''
    done.value = false
    minutes.value = 0
  },
  async play(t) {
    await t.wait(500)
    for (const line of SCRIPT) {
      if (line.kind === 'cmd') {
        await typeInto(t, v => (typing.value = v), line.text, 46)
        await t.wait(160)
        typing.value = ''
        lines.value.push(line)
        // time "passes" between attempts
        const target = Math.min(minutes.value + 23 + Math.round(Math.random() * 14), 239)
        while (minutes.value < target) {
          minutes.value++
          await t.wait(8)
        }
      }
      else {
        await t.wait(260)
        lines.value.push(line)
        await t.wait(380)
      }
    }
    minutes.value = 240
    await t.wait(300)
    done.value = true
  },
  finish() {
    lines.value = SCRIPT.slice()
    minutes.value = 240
    done.value = true
  },
})
</script>

<template>
  <div class="term surface">
    <div class="chrome">
      <span class="lights"><i /><i /><i /></span>
      <span class="title mono">investigator@laptop: ~/osint</span>
      <span class="clock mono tabular" :class="{ late: minutes > 120 }">
        <span class="dot pulse" :style="{ background: minutes > 120 ? 'var(--danger)' : 'var(--warning)' }" />
        {{ clock }}
      </span>
    </div>
    <div class="body mono">
      <div v-for="(l, i) in lines" :key="i" class="line" :class="l.kind"><span v-if="l.kind === 'cmd'" class="prompt">$&nbsp;</span>{{ l.text }}</div>
      <div v-if="!done" class="line cmd"><span class="prompt">$&nbsp;</span>{{ typing }}<span class="caret" /></div>
      <div v-else class="verdict">
        <span class="x">✕</span> 4 hours in. Zero results.
      </div>
    </div>
  </div>
</template>

<style scoped>
.term {
  overflow: hidden;
  background: hsl(240 6% 5%);
}

.chrome {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 36px;
  padding: 0 14px;
  border-bottom: 1px solid var(--border);
  background: hsl(240 5% 7.5%);
}

.lights {
  display: inline-flex;
  gap: 6px;
}

.lights i {
  width: 9px;
  height: 9px;
  border-radius: 99px;
  background: hsl(0 0% 100% / 0.14);
}

.title {
  flex: 1;
  text-align: center;
  font-size: 11.5px;
  color: var(--faint);
}

.clock {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  font-size: 12px;
  color: var(--warning);
  min-width: 70px;
  justify-content: flex-end;
}

.clock.late {
  color: var(--danger);
}

.body {
  padding: 14px 16px 16px;
  font-size: 13px;
  line-height: 1.62;
  height: 300px;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  overflow: hidden;
}

.line {
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  animation: rise 0.25s var(--ease-out) both;
}

.line.cmd {
  color: var(--fg);
}

.prompt {
  color: var(--primary);
}

.line.err {
  color: var(--danger);
}

.line.warn {
  color: var(--warning);
}

.caret {
  display: inline-block;
  width: 7px;
  height: 15px;
  margin-left: 1px;
  vertical-align: -2px;
  background: var(--fg);
  animation: pulse-dot 1s steps(1) infinite;
}

.verdict {
  margin-top: 8px;
  padding-top: 10px;
  border-top: 1px dashed var(--border-strong);
  color: var(--fg);
  font-weight: 600;
  animation: rise 0.5s var(--ease-out) both;
}

.verdict .x {
  color: var(--danger);
  margin-right: 6px;
}
</style>
