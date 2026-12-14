<script setup lang="ts">
/**
 * Demo slide scene: a recreation of Recon's username-search run (see
 * recon/components/landing/ProductPreview.tsx), animated end to end:
 * type a handle → run → stages → profiles stream in → diff → follow-up.
 * Sample data only.
 */
import { computed, ref } from 'vue'
import { typeInto, useTimeline } from '../utils/timeline'

const HANDLE = 'bataan.deals.ph'

const PROFILES = [
  { site: 'Facebook', url: 'facebook.com/bataan.deals.ph', found: true, isNew: false },
  { site: 'Instagram', url: 'instagram.com/bataan.deals.ph', found: true, isNew: false },
  { site: 'TikTok', url: 'tiktok.com/@bataan.deals.ph', found: true, isNew: true },
  { site: 'Telegram', url: 't.me/bataan.deals.ph', found: true, isNew: true },
  { site: 'Shopee', url: 'Not found', found: false, isNew: false },
  { site: 'GitHub', url: 'github.com/bataan.deals.ph', found: true, isNew: false },
]

const STAGES = ['Submitted', 'Queued', 'Running', 'Done']

const handle = ref('')
const pressed = ref(false)
const stage = ref(-1) // index of current stage, -1 = idle
const pct = ref(0)
const elapsed = ref(0)
const shown = ref(0)
const diff = ref(false)
const followUp = ref(false)
const menu = ref(false)

const status = computed(() => {
  if (stage.value < 0) return { label: 'Ready', tone: 't-idle' }
  if (stage.value < 3) return { label: STAGES[stage.value] === 'Running' ? 'Running' : STAGES[stage.value], tone: 't-run' }
  return { label: 'Completed', tone: 't-ok' }
})

const message = computed(() => {
  if (stage.value < 2) return 'Waiting for a worker'
  if (stage.value === 2) return pct.value < 55 ? 'Checking 300+ sites for the handle' : 'Parsing profile matches'
  return `${PROFILES.filter(p => p.found).length} profiles found across 300+ sites`
})

useTimeline({
  reset() {
    handle.value = ''
    pressed.value = false
    stage.value = -1
    pct.value = 0
    elapsed.value = 0
    shown.value = 0
    diff.value = false
    followUp.value = false
    menu.value = false
  },
  async play(t) {
    await t.wait(600)
    await typeInto(t, v => (handle.value = v), HANDLE, 16)
    await t.wait(350)
    pressed.value = true
    await t.wait(160)
    pressed.value = false
    stage.value = 0
    const tick = async (ms: number) => {
      const steps = Math.round(ms / 40)
      for (let i = 0; i < steps; i++) {
        elapsed.value += 0.04
        await t.wait(40)
      }
    }
    await tick(280)
    stage.value = 1
    await tick(360)
    stage.value = 2
    for (let i = 0; i <= PROFILES.length; i++) {
      const target = Math.round(((i + 1) / (PROFILES.length + 1)) * 100)
      while (pct.value < target) {
        pct.value = Math.min(100, pct.value + 3)
        elapsed.value += 0.04
        await t.wait(26)
      }
      if (i < PROFILES.length) shown.value = i + 1
    }
    pct.value = 100
    elapsed.value = 3.8
    stage.value = 3
    await t.wait(500)
    diff.value = true
    await t.wait(700)
    followUp.value = true
    await t.wait(650)
    menu.value = true
  },
  finish() {
    handle.value = HANDLE
    stage.value = 3
    pct.value = 100
    elapsed.value = 3.8
    shown.value = PROFILES.length
    diff.value = true
    followUp.value = true
    menu.value = true
  },
})
</script>

<template>
  <div class="win surface">
    <!-- window chrome -->
    <div class="chrome">
      <span class="lights"><i /><i /><i /></span>
      <span class="url mono"><Reticle :size="13" /> recon / tools / username-search</span>
      <span class="sample mono">sample data</span>
    </div>

    <div class="grid">
      <!-- form -->
      <div class="form">
        <div class="tool">
          <span class="ico">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          </span>
          <div>
            <div class="tname">Username search</div>
            <div class="tsub mono">sherlock · maigret · whatsmyname</div>
          </div>
        </div>

        <label>Username</label>
        <div class="input mono" :class="{ focus: stage < 0 }">
          {{ handle }}<span v-if="stage < 0" class="caret" />
          <span v-if="!handle" class="ph">e.g. suspicious_seller</span>
        </div>

        <label>Sites</label>
        <div class="input select">
          All 300+ sites
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m6 9 6 6 6-6" /></svg>
        </div>

        <div class="btn" :class="{ pressed, busy: stage >= 0 && stage < 3 }">
          <svg v-if="stage >= 0 && stage < 3" class="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.2-8.56" /></svg>
          <svg v-else viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z" /></svg>
          {{ stage >= 0 && stage < 3 ? 'Running…' : 'Run search' }}
        </div>
        <p class="hint">No install. No flags. Runs in an isolated container.</p>
      </div>

      <!-- run -->
      <div class="run">
        <div class="run-head">
          <div>
            <div class="tsub">Username search</div>
            <div class="tname mono">{{ handle || '—' }}</div>
          </div>
          <div class="meta">
            <span class="time mono tabular">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
              {{ elapsed.toFixed(1) }}s
            </span>
            <span class="badge" :class="status.tone">
              <span class="dot" :class="{ pulse: status.tone === 't-run' }" />
              {{ status.label }}
            </span>
          </div>
        </div>

        <div class="stages">
          <div v-for="(s, i) in STAGES" :key="s" class="stage" :class="{ on: stage >= i, cur: stage === i && i < 3 }">
            <div class="bar" />
            <div class="lbl">
              <svg v-if="stage > i || stage === 3" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3"><path d="m5 12 5 5L20 7" /></svg>
              {{ s }}
            </div>
          </div>
        </div>

        <div class="msg">
          <span>{{ message }}</span>
          <span class="mono tabular">{{ pct }}%</span>
        </div>
        <div class="track"><div class="fill" :style="{ width: `${pct}%` }" /></div>

        <ul class="results">
          <li v-for="p in PROFILES.slice(0, shown)" :key="p.site" :class="{ miss: !p.found }">
            <span class="site">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
              {{ p.site }}
            </span>
            <span class="u mono">{{ p.url }}</span>
            <span v-if="diff && p.isNew" class="new mono">+ new</span>
          </li>
        </ul>

        <div class="foot">
          <div class="diffbox" :class="{ show: diff }">
            <span class="dtitle">Changes since last run <span class="text-faint">· 2 days ago</span></span>
            <span class="chip ok mono">+2 new</span>
            <span class="chip mono">3 unchanged</span>
          </div>
          <div class="follow" :class="{ show: followUp }">
            <span class="text-faint">Follow up:</span>
            <span class="chip strong mono">deals.bataan@example.com</span>
            <span class="arrow" :class="{ show: menu }">→</span>
            <span class="act primary" :class="{ show: menu }">
              <svg class="spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M21 12a9 9 0 1 1-6.2-8.56" /></svg>
              Breach check
            </span>
            <span class="act" :class="{ show: menu }" style="transition-delay: 0.08s">Email accounts</span>
            <span class="act" :class="{ show: menu }" style="transition-delay: 0.16s">h8mail</span>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.win {
  overflow: hidden;
  font-size: 13px;
}

.chrome {
  display: flex;
  align-items: center;
  gap: 12px;
  height: 34px;
  padding: 0 14px;
  border-bottom: 1px solid var(--border);
  background: hsl(240 5% 8%);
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

.url {
  margin: 0 auto;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 11px;
  color: var(--muted-fg);
  border: 1px solid var(--border);
  background: var(--bg);
  border-radius: 6px;
  padding: 3px 14px;
}

.sample {
  font-size: 10px;
  color: var(--faint);
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.grid {
  display: grid;
  grid-template-columns: 0.78fr 1.22fr;
  gap: 14px;
  padding: 14px;
}

.form,
.run {
  border: 1px solid var(--border);
  border-radius: 8px;
  background: hsl(240 5% 5.5%);
}

.form {
  padding: 16px;
  display: flex;
  flex-direction: column;
}

.tool {
  display: flex;
  gap: 10px;
  align-items: center;
  margin-bottom: 16px;
}

.ico {
  width: 30px;
  height: 30px;
  border-radius: 7px;
  border: 1px solid var(--border-strong);
  background: var(--muted);
  display: inline-flex;
  align-items: center;
  justify-content: center;
}

.ico svg {
  width: 15px;
  height: 15px;
}

.tname {
  font-weight: 600;
  font-size: 14px;
}

.tsub {
  font-size: 11px;
  color: var(--faint);
}

label {
  font-size: 11.5px;
  font-weight: 500;
  margin: 8px 0 6px;
}

.input {
  height: 36px;
  border: 1px solid var(--border-strong);
  border-radius: 7px;
  background: var(--bg);
  display: flex;
  align-items: center;
  padding: 0 12px;
  position: relative;
}

.input.focus {
  border-color: var(--primary);
  box-shadow: 0 0 0 3px hsl(217 91% 60% / 0.18);
}

.input .ph {
  color: var(--faint);
  position: absolute;
  left: 20px;
}

.input.select {
  justify-content: space-between;
  color: var(--muted-fg);
}

.input.select svg {
  width: 15px;
}

.caret {
  width: 1.5px;
  height: 17px;
  background: var(--fg);
  margin-left: 1px;
  animation: pulse-dot 1s steps(1) infinite;
}

.btn {
  margin-top: 18px;
  height: 38px;
  border-radius: 7px;
  background: var(--primary);
  color: #fff;
  font-weight: 500;
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  transition: transform 0.12s, filter 0.2s;
}

.btn svg {
  width: 13px;
  height: 13px;
}

.btn.pressed {
  transform: scale(0.96);
  filter: brightness(0.85);
}

.btn.busy {
  filter: saturate(0.7) brightness(0.85);
}

.spin {
  animation: spin 0.8s linear infinite;
}

.hint {
  margin-top: 10px !important;
  font-size: 11px;
  color: var(--faint);
}

.run {
  display: flex;
  flex-direction: column;
  min-height: 0;
}

.run-head {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 10px 14px;
  border-bottom: 1px solid var(--border);
}

.meta {
  display: flex;
  gap: 10px;
  align-items: center;
}

.time {
  display: inline-flex;
  align-items: center;
  gap: 5px;
  font-size: 11.5px;
  color: var(--muted-fg);
}

.time svg {
  width: 12px;
}

.badge {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 11.5px;
  font-weight: 500;
}

.badge.t-idle .dot {
  background: var(--faint);
}

.badge.t-run .dot {
  background: var(--primary);
}

.badge.t-ok .dot {
  background: var(--success);
}

.stages {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 6px;
  padding: 12px 14px 4px;
}

.stage .bar {
  height: 3px;
  border-radius: 9px;
  background: var(--muted);
  transition: background 0.3s;
}

.stage.on .bar {
  background: hsl(0 0% 96% / 0.8);
}

.stage.cur .bar {
  background: var(--primary);
}

.stage .lbl {
  margin-top: 5px;
  font-size: 10.5px;
  color: var(--faint);
  display: flex;
  align-items: center;
  gap: 4px;
}

.stage.on .lbl {
  color: var(--fg);
  font-weight: 500;
}

.stage .lbl svg {
  width: 11px;
  color: var(--success);
}

.msg {
  display: flex;
  justify-content: space-between;
  padding: 6px 14px 4px;
  font-size: 11px;
  color: var(--muted-fg);
}

.track {
  margin: 0 14px;
  height: 4px;
  border-radius: 9px;
  background: var(--muted);
  overflow: hidden;
}

.fill {
  height: 100%;
  background: var(--primary);
  border-radius: 9px;
  transition: width 0.1s linear;
}

.results {
  list-style: none;
  margin: 10px 14px 0;
  padding: 0;
  border: 1px solid var(--border);
  border-radius: 7px;
  height: 182px;
  overflow: hidden;
}

.results li {
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 0 12px;
  height: 30px;
  border-bottom: 1px solid var(--border);
  font-size: 12px;
  animation: rise 0.35s var(--ease-out) both;
}

.results li:last-child {
  border-bottom: 0;
}

.site {
  display: inline-flex;
  align-items: center;
  gap: 7px;
  width: 98px;
  font-weight: 500;
}

.site svg {
  width: 13px;
  color: var(--faint);
}

.u {
  flex: 1;
  color: hsl(0 0% 96% / 0.78);
  font-size: 11.5px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.miss .u {
  color: var(--faint);
  text-decoration: line-through;
}

.new {
  font-size: 10.5px;
  color: var(--success);
  background: hsl(152 52% 50% / 0.12);
  border-radius: 5px;
  padding: 1px 6px;
  animation: rise 0.4s var(--ease-out) both;
}

.foot {
  padding: 10px 14px 12px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  position: relative;
}

.diffbox,
.follow {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 11.5px;
  opacity: 0;
  transform: translateY(6px);
  transition: all 0.45s var(--ease-out);
}

.diffbox.show,
.follow.show {
  opacity: 1;
  transform: none;
}

.dtitle {
  font-weight: 500;
  margin-right: 4px;
}

.chip {
  border: 1px solid var(--border-strong);
  border-radius: 6px;
  padding: 2px 8px;
  font-size: 11px;
  color: var(--muted-fg);
}

.chip.ok {
  color: var(--success);
  border-color: hsl(152 52% 50% / 0.35);
  background: hsl(152 52% 50% / 0.1);
}

.chip.strong {
  color: var(--fg);
  background: var(--muted);
}

.arrow,
.act {
  opacity: 0;
  transform: translateX(-6px);
  transition: all 0.4s var(--ease-out);
}

.arrow.show,
.act.show {
  opacity: 1;
  transform: none;
}

.arrow {
  color: var(--faint);
}

.act {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  border: 1px dashed var(--border-strong);
  border-radius: 6px;
  padding: 2px 9px;
  font-size: 11.5px;
  color: var(--muted-fg);
}

.act.primary {
  border: 1px solid hsl(217 91% 60% / 0.6);
  background: hsl(217 91% 60% / 0.12);
  color: var(--fg);
}

.act svg {
  width: 11px;
  color: var(--primary);
}
</style>
