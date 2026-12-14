<script setup lang="ts">
/**
 * Agent mode scene: plain-language goal → scoped plan (the built-in
 * "External attack surface" playbook) → tools run → report where every
 * finding cites the run behind it → a weekly watch. Sample data only.
 */
import { ref } from 'vue'
import { typeInto, useTimeline } from '../utils/timeline'

const GOAL = 'Map everything our municipality exposes online at bayan.example'

const STEPS = [
  { tool: 'WHOIS', why: 'Registrar and name servers' },
  { tool: 'crt.sh', why: 'Subdomains from certificates' },
  { tool: 'Sublist3r', why: 'Subdomains from search engines' },
  { tool: 'DNSRecon', why: 'DNS, SPF and DMARC records' },
  { tool: 'Wayback', why: 'Forgotten pages and old endpoints' },
  { tool: 'WhatWeb', why: 'Software running on live hosts' },
]

const FINDINGS = [
  { sev: 'high', text: 'staging.bayan.example runs WordPress 5.2 (2019)', ref: 6 },
  { sev: 'med', text: 'Admin login page indexed in the Wayback Machine', ref: 5 },
  { sev: 'med', text: 'No DMARC record: email can be spoofed', ref: 4 },
]

const goal = ref('')
const planShown = ref(false)
const stepState = ref<number[]>([]) // 0 queued, 1 running, 2 done
const reportShown = ref(0)
const watchShown = ref(false)

useTimeline({
  reset() {
    goal.value = ''
    planShown.value = false
    stepState.value = STEPS.map(() => 0)
    reportShown.value = 0
    watchShown.value = false
  },
  async play(t) {
    await t.wait(500)
    await typeInto(t, v => (goal.value = v), GOAL, 30)
    await t.wait(450)
    planShown.value = true
    await t.wait(700)
    // run in two lanes like the real dispatcher (max in-flight jobs)
    for (let i = 0; i < STEPS.length; i += 2) {
      stepState.value[i] = 1
      if (i + 1 < STEPS.length) stepState.value[i + 1] = 1
      await t.wait(520)
      stepState.value[i] = 2
      await t.wait(180)
      if (i + 1 < STEPS.length) stepState.value[i + 1] = 2
    }
    await t.wait(400)
    for (let i = 1; i <= FINDINGS.length; i++) {
      reportShown.value = i
      await t.wait(380)
    }
    await t.wait(300)
    watchShown.value = true
  },
  finish() {
    goal.value = GOAL
    planShown.value = true
    stepState.value = STEPS.map(() => 2)
    reportShown.value = FINDINGS.length
    watchShown.value = true
  },
})
</script>

<template>
  <div class="agent">
    <!-- natural language bar -->
    <div class="ask surface">
      <span class="bot">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="4" y="8" width="16" height="12" rx="3" /><path d="M12 4v4M9 13v1M15 13v1" /></svg>
      </span>
      <span class="q">{{ goal }}<span v-if="!planShown" class="caret" /></span>
      <span class="kbd mono">↵</span>
    </div>

    <div class="cols">
      <!-- plan -->
      <div class="panel surface" :class="{ show: planShown }">
        <div class="ph">
          <span class="h">Plan</span>
          <span class="tag mono">guided · 6 steps</span>
        </div>
        <div class="scope">
          <span class="ok">✓</span> Scope verified: <span class="mono">bayan.example</span>
          <span class="text-faint">· own organisation</span>
        </div>
        <ol class="steps">
          <li v-for="(s, i) in STEPS" :key="s.tool" :class="`s${stepState[i]}`">
            <span class="st">
              <svg v-if="stepState[i] === 2" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5L20 7" /></svg>
              <svg v-else-if="stepState[i] === 1" class="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.2-8.56" /></svg>
              <span v-else class="num mono">{{ i + 1 }}</span>
            </span>
            <span class="tool mono">{{ s.tool }}</span>
            <span class="why">{{ s.why }}</span>
          </li>
        </ol>
      </div>

      <!-- report -->
      <div class="panel surface report" :class="{ show: reportShown > 0 }">
        <div class="ph">
          <span class="h">Report</span>
          <span class="tag mono">every finding cites its source</span>
        </div>
        <ul class="findings">
          <li v-for="(f, i) in FINDINGS.slice(0, reportShown)" :key="i">
            <span class="sev" :class="f.sev">{{ f.sev === 'high' ? 'High' : 'Medium' }}</span>
            <span class="ft">{{ f.text }}</span>
            <span class="cite mono">[{{ f.ref }}]</span>
          </li>
        </ul>
        <div class="watch" :class="{ show: watchShown }">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9" /><circle cx="12" cy="12" r="4" /><path d="M12 3v3M12 18v3" /></svg>
          <span><b>Watch on</b> · reruns weekly, alerts only when something changes</span>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.agent {
  display: flex;
  flex-direction: column;
  gap: 14px;
  font-size: 13px;
}

.ask {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 52px;
  padding: 0 14px;
  border-color: var(--border-strong);
}

.bot {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  background: var(--fg);
  color: var(--bg);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

.bot svg {
  width: 17px;
}

.q {
  flex: 1;
  font-size: 16px;
  display: flex;
  align-items: center;
}

.caret {
  width: 1.5px;
  height: 20px;
  background: var(--primary);
  margin-left: 2px;
  animation: pulse-dot 1s steps(1) infinite;
}

.kbd {
  font-size: 12px;
  border: 1px solid var(--border-strong);
  border-radius: 5px;
  padding: 1px 7px;
  color: var(--muted-fg);
}

.cols {
  display: grid;
  grid-template-columns: 1fr 1.05fr;
  gap: 14px;
}

.panel {
  padding: 14px 16px;
  opacity: 0;
  transform: translateY(10px);
  transition: all 0.55s var(--ease-out);
}

.panel.show {
  opacity: 1;
  transform: none;
}

.ph {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 10px;
}

.h {
  font-weight: 600;
  font-size: 14px;
}

.tag {
  font-size: 10.5px;
  color: var(--faint);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}

.scope {
  font-size: 12px;
  padding: 7px 10px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: hsl(240 5% 5%);
  margin-bottom: 8px;
}

.scope .ok {
  color: var(--success);
  margin-right: 4px;
}

.steps {
  list-style: none;
  margin: 0;
  padding: 0;
}

.steps li {
  display: grid;
  grid-template-columns: 22px 78px 1fr;
  align-items: center;
  gap: 8px;
  height: 29px;
  border-bottom: 1px solid var(--border);
  color: var(--faint);
  transition: color 0.3s;
}

.steps li:last-child {
  border-bottom: 0;
}

.steps li.s1,
.steps li.s2 {
  color: var(--fg);
}

.steps .why {
  font-size: 12px;
  color: var(--muted-fg);
}

.steps li.s0 .why {
  color: var(--faint);
}

.st {
  width: 18px;
  height: 18px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.st svg {
  width: 14px;
}

.s2 .st svg {
  color: var(--success);
}

.s1 .st svg {
  color: var(--primary);
}

.num {
  font-size: 10.5px;
  width: 18px;
  height: 18px;
  border: 1px solid var(--border-strong);
  border-radius: 99px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.tool {
  font-size: 12px;
  font-weight: 500;
}

.spin {
  animation: spin 0.8s linear infinite;
}

.findings {
  list-style: none;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  gap: 8px;
  min-height: 150px;
}

.findings li {
  display: flex;
  align-items: flex-start;
  gap: 10px;
  padding: 9px 10px;
  border: 1px solid var(--border);
  border-radius: 7px;
  background: hsl(240 5% 5%);
  animation: rise 0.4s var(--ease-out) both;
}

.sev {
  font-size: 10.5px;
  font-weight: 600;
  padding: 1px 7px;
  border-radius: 5px;
  flex-shrink: 0;
  margin-top: 1px;
}

.sev.high {
  color: var(--danger);
  background: hsl(0 72% 60% / 0.12);
}

.sev.med {
  color: var(--warning);
  background: hsl(38 92% 58% / 0.12);
}

.ft {
  flex: 1;
  line-height: 1.4;
}

.cite {
  color: var(--primary);
  font-size: 11.5px;
}

.watch {
  margin-top: 12px;
  display: flex;
  align-items: center;
  gap: 9px;
  font-size: 12px;
  color: var(--muted-fg);
  padding-top: 10px;
  border-top: 1px dashed var(--border-strong);
  opacity: 0;
  transition: opacity 0.5s;
}

.watch.show {
  opacity: 1;
}

.watch svg {
  width: 16px;
  color: var(--primary);
}

.watch b {
  color: var(--fg);
  font-weight: 600;
}
</style>
