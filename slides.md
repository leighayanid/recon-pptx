---
theme: default
title: Recon · Bataan Startup Day 2026
info: |
  Recon: an AI investigator for public information that cites the evidence behind every finding.
  3-minute pitch, Bataan Startup Day 2026 pitching competition.
author: Leigh Dinaya
colorSchema: dark
aspectRatio: 16/9
canvasWidth: 1280
fonts:
  provider: none
  sans: Geist Variable
  mono: Geist Mono Variable
transition: recon
defaults:
  layout: stage
drawings:
  persist: false
presenter: true
download: false
exportFilename: recon-pitch
layout: stage
field: hero
footer: false
---

<div class="cover">
  <div class="pill rise"><span class="dot pulse" /> Finalist · Bataan Startup Day 2026</div>

  <div class="brand rise d2">
    <Reticle :size="76" animated />
    <span class="word">Recon</span>
  </div>

  <h1 class="headline rise d3">
    An AI investigator<br />that <span class="mark">shows its evidence.</span>
  </h1>

  <p class="lede rise d4">
    Describe what you need to know. Recon plans the investigation, runs 27 open-source intelligence tools, and cites the evidence behind every finding.
  </p>

  <div class="byline rise d6">
    <span class="mono">Leigh Dinaya</span>
    <span class="sep" />
    <span class="text-muted">Founder &amp; Engineer</span>
  </div>
</div>

<style>
.cover {
  height: 100%;
  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 26px;
  padding-left: 12px;
}
.cover .brand {
  display: flex;
  align-items: center;
  gap: 22px;
}
.cover .word {
  font-size: 64px;
  font-weight: 600;
  letter-spacing: -0.045em;
}
.cover .headline {
  font-size: 72px;
  max-width: 900px;
}
.cover .lede {
  font-size: 22px;
  line-height: 1.5;
  max-width: 680px;
  color: var(--muted-fg);
}
.cover .byline {
  display: flex;
  align-items: center;
  gap: 14px;
  font-size: 15px;
  margin-top: 8px;
}
.cover .sep {
  width: 24px;
  height: 1px;
  background: var(--border-strong);
}
.cover .pill {
  align-self: flex-start;
}
</style>

<!--
[0:00 – 0:12] · ~30 words · smile, slow down

Magandang araw po! I'm Leigh Dinaya, and this is **Recon**: an AI investigator for public information that **shows its evidence** for everything it finds.

→ click
-->

---
field: right
---

<div class="grid grid-cols-[1fr_1.12fr] gap-14 h-full items-center">
  <div>
    <p class="eyebrow rise">The problem</p>
    <h2 class="rise d1" style="font-size: 50px; margin-top: 18px">
      The tools are free.<br /><span class="text-muted">The expertise to use them isn't.</span>
    </h2>
    <p class="rise d3 text-muted" style="font-size: 19px; line-height: 1.6; margin-top: 26px; max-width: 480px">
      The best OSINT tools run in a terminal, one at a time. Someone has to install them, read raw output and connect the dots by hand.
    </p>
    <div class="rise d5 flex gap-3" style="margin-top: 28px">
      <span class="pill mono">terminal only</span>
      <span class="pill mono">one tool at a time</span>
      <span class="pill mono">manual cross-checking</span>
    </div>
  </div>
  <TerminalPain class="rise d2" />
</div>

<!--
[0:12 – 0:32] · ~55 words · point at the terminal as it fails

When a scam page targets Bataan, or an LGU needs to know what it exposes online, the best tools are free: Amass, Sherlock, Nmap.

But they only run in a terminal, one at a time. Someone has to install them, read raw output, and connect the dots by hand. That takes hours, and an expert.
-->

---
field: left
---

<div class="h-full flex flex-col justify-center">
  <p class="eyebrow rise">Why it matters here</p>
  <h2 class="rise d1" style="font-size: 50px; margin-top: 18px; max-width: 1000px">
    We can't train experts fast enough. <span class="text-blue">So we built the expertise into the tool.</span>
  </h2>

  <div class="hairline-grid rise d3" style="grid-template-columns: 1fr 1fr 1fr; margin-top: 52px">
    <div class="stat">
      <div class="num"><Counter :to="200" prefix="~" /></div>
      <div class="lbl">cybersecurity professionals in the Philippines <span class="text-faint">(2022)</span></div>
    </div>
    <div class="stat">
      <div class="num text-muted"><Counter :to="2000" :delay="400" /></div>
      <div class="lbl">in Singapore, a country with 1/20 of our population</div>
    </div>
    <div class="stat">
      <div class="num text-red"><Counter :to="234" :delay="700" /></div>
      <div class="lbl">data breaches in high-level government agencies, Jan–Apr 2025</div>
    </div>
  </div>

  <p class="src mono rise d6">
    Sources: DICT, via Thomson Reuters Foundation / Context (2024); National Intelligence Coordinating Agency (Apr 2025)
  </p>
</div>

<style>
.stat {
  padding: 30px 30px 28px;
}
.stat .num {
  font-size: 68px;
  font-weight: 600;
  letter-spacing: -0.04em;
  line-height: 1;
}
.stat .lbl {
  margin-top: 14px;
  font-size: 16px;
  line-height: 1.45;
  color: var(--muted-fg);
  max-width: 300px;
}
.src {
  margin-top: 18px !important;
  font-size: 11px;
  color: var(--faint);
}
</style>

<!--
[0:32 – 0:50] · ~45 words

And we don't have those experts. The Philippines had about **two hundred** cybersecurity professionals in 2022. Singapore had **two thousand**.

Meanwhile, government agencies logged **234 data breaches** in the first four months of 2025 alone.

We can't train experts fast enough, so we built the expertise into the tool.

(1/20 population: SG ≈ 6M vs PH ≈ 115M.)
-->

---
field: top
---

<div class="h-full flex flex-col justify-center">
  <div class="flex items-center gap-4 rise">
    <Reticle :size="40" />
    <p class="eyebrow">The solution</p>
  </div>
  <h2 class="rise d1" style="font-size: 60px; margin-top: 20px">
    Describe the goal. <span class="mark">Recon investigates.</span>
  </h2>
  <p class="rise d2 text-muted" style="font-size: 20px; margin-top: 18px; max-width: 820px; line-height: 1.55">
    An AI agent plans the investigation, runs the tools in isolated containers, follows the leads it finds, and writes a report you can check line by line.
  </p>

  <ol class="steps hairline-grid rise d3">
    <li>
      <span class="n mono">1</span>
      <h3>Describe the goal</h3>
      <p>In plain language, with a purpose and a scope.</p>
    </li>
    <li>
      <span class="n mono">2</span>
      <h3>Approve the plan</h3>
      <p>See every step and why, before anything runs.</p>
    </li>
    <li>
      <span class="n mono">3</span>
      <h3>Read a cited report</h3>
      <p>Every finding links to the tool output behind it.</p>
    </li>
  </ol>

  <div class="tools mono rise d5">
    <span v-for="(t, i) in ['Sherlock','Maigret','WhatsMyName','theHarvester','Amass','Sublist3r','DNSRecon','crt.sh','WHOIS','Nmap','WhatWeb','Shodan','VirusTotal','Holehe','h8mail','Hunter.io','Have I Been Pwned','PhoneInfoga','ExifTool','GHunt','Wayback','GitHub code']" :key="t" :class="{ hi: ['Sherlock','Amass','Nmap','theHarvester'].includes(t) }" :style="{ animationDelay: `${0.5 + i * 0.03}s` }">{{ t }}</span>
    <span class="more">+ 5 more</span>
  </div>
</div>

<style>
.steps {
  list-style: none;
  padding: 0;
  margin: 38px 0 0;
  grid-template-columns: repeat(3, 1fr);
}
.steps li {
  padding: 22px 24px;
}
.steps .n {
  display: inline-flex;
  width: 26px;
  height: 26px;
  border-radius: 99px;
  border: 1px solid var(--border-strong);
  align-items: center;
  justify-content: center;
  font-size: 12px;
}
.steps h3 {
  font-size: 19px;
  margin-top: 14px;
  letter-spacing: -0.02em;
}
.steps p {
  margin-top: 6px;
  font-size: 15px;
  color: var(--muted-fg);
  line-height: 1.5;
}
.tools {
  margin-top: 26px;
  display: flex;
  flex-wrap: wrap;
  gap: 8px 18px;
  font-size: 13px;
  color: var(--faint);
}
.tools span {
  animation: rise 0.5s var(--ease-out) both;
}
.tools .hi {
  color: var(--fg);
}
.tools .more {
  color: var(--primary);
}
</style>

<!--
[0:50 – 1:05] · ~40 words

That's **Recon**. You describe the goal in plain language. An AI agent drafts a plan, and once you approve it, it runs **twenty-seven** OSINT tools, follows the leads it finds, and writes a report you can check line by line.
-->

---
field: right
---

<div class="h-full flex flex-col">
  <div class="flex items-end justify-between rise">
    <div>
      <p class="eyebrow">Live product · Agent mode</p>
      <h2 style="font-size: 38px; margin-top: 12px">One sentence in. <span class="text-muted">An evidence-backed report out.</span></h2>
    </div>
    <div class="flex gap-2 mono" style="font-size: 12px">
      <span class="pill"><span class="dot" style="background: var(--primary)" /> autonomous</span>
      <span class="pill"><span class="dot" /> scope-guarded</span>
    </div>
  </div>
  <AgentFlow class="rise d2" style="margin-top: 22px" />
</div>

<!--
[1:05 – 1:40] · ~75 words · let the animation carry it, narrate over it

Here's a municipal IT officer. They type one sentence. Recon screens the request, confirms they own the domain, and drafts a plan.

Once approved, it runs on its own. It found fourteen subdomains, so it **added a DNS check by itself**. When it reached a server outside the approved scope, it **stopped and asked**.

Every finding in the report points to the **exact line of tool output** behind it. Then it keeps watching, every week.

(If you're demoing live instead, open the real app at this slide.)
-->

---
field: bottom
---

<div class="h-full flex flex-col justify-center">
  <p class="eyebrow rise">Our edge</p>
  <h2 class="rise d1" style="font-size: 50px; margin-top: 18px; max-width: 1000px">
    Autonomous,<br /><span class="text-muted">but never unaccountable.</span>
  </h2>

  <div class="edge rise d3">
    <div v-for="(c, i) in [
      { k: '01', t: 'Evidence-locked', b: 'A finding is saved only if the raw tool output contains it. The AI cannot invent a result.' },
      { k: '02', t: 'Scope-guarded', b: 'Every action is checked in code, not just in a prompt. The agent cannot widen its own targets.' },
      { k: '03', t: 'Ownership-verified', b: 'Active scans need proof you own the domain. Port scans need your approval every time.' },
      { k: '04', t: 'Abuse-screened', b: 'Requests to stalk, track a partner or profile a minor are refused before anything runs.' },
    ]" :key="c.k" class="card surface" :style="{ animationDelay: `${0.3 + i * 0.08}s` }">
      <span class="k mono">{{ c.k }}</span>
      <h3>{{ c.t }}</h3>
      <p>{{ c.b }}</p>
    </div>
  </div>

  <p class="also mono rise d6">Sandboxed containers · audit log · team review · reports in Markdown, JSON, CSV and STIX</p>
</div>

<style>
.edge {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 16px;
  margin-top: 44px;
}
.edge .card {
  padding: 22px 22px 24px;
  animation: rise 0.6s var(--ease-out) both;
}
.edge .k {
  font-size: 12px;
  color: var(--primary);
}
.edge h3 {
  font-size: 21px;
  margin-top: 26px;
  letter-spacing: -0.02em;
}
.edge p {
  margin-top: 8px;
  font-size: 14.5px;
  line-height: 1.55;
  color: var(--muted-fg);
}
.also {
  margin-top: 26px !important;
  font-size: 12.5px;
  color: var(--faint);
}
</style>

<!--
[1:40 – 2:02] · ~50 words

Anyone can wrap a chatbot around a search engine. Our edge is that the agent is **autonomous but accountable**.

It can't record a finding the tools didn't produce. It can't step outside the approved scope. Active scans need proven ownership. And abusive requests are refused before anything runs.
-->

---
field: left
---

<div class="grid grid-cols-[0.9fr_1.1fr] gap-16 h-full items-center">
  <div class="rise">
    <p class="eyebrow">Market</p>
    <h2 style="font-size: 44px; margin-top: 16px">A market set to <span class="text-blue">double</span> by 2031.</h2>
    <div style="margin-top: 34px">
      <MarketBars />
    </div>
  </div>

  <div class="rise d2">
    <p class="eyebrow">Business model</p>
    <h2 style="font-size: 30px; margin-top: 16px; letter-spacing: -0.025em">Start free with the tools. Upgrade for the agent.</h2>
    <div class="tiers">
      <div class="tier surface">
        <div class="tn">Free</div>
        <div class="tp tabular">$0</div>
        <p>All 27 tools by hand, plus 3 Guided agent runs a month.</p>
      </div>
      <div class="tier surface pro">
        <div class="tn">Pro <span class="badge mono">most popular</span></div>
        <div class="tp tabular">$19<small>/mo</small></div>
        <p>Autopilot agent, 60 runs a month, playbooks, 1-year history.</p>
      </div>
      <div class="tier surface">
        <div class="tn">Teams &amp; LGUs</div>
        <div class="tp">Custom</div>
        <p>Weekly watches, team review, agent API, dedicated or on-prem hosting.</p>
      </div>
    </div>
    <p class="who text-muted">
      <b>Who pays:</b> LGU and company IT teams · due-diligence and compliance teams · journalists and researchers · SMEs and BPOs checking vendors
    </p>
  </div>
</div>

<style>
.tiers {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 12px;
  margin-top: 26px;
}
.tier {
  padding: 18px 18px 20px;
}
.tier.pro {
  border-color: hsl(217 91% 60% / 0.55);
}
.tn {
  font-size: 14px;
  font-weight: 600;
  display: flex;
  align-items: center;
  gap: 8px;
}
.tn .badge {
  font-size: 9.5px;
  color: var(--primary);
  text-transform: uppercase;
  letter-spacing: 0.06em;
}
.tp {
  font-size: 32px;
  font-weight: 600;
  margin-top: 10px;
  letter-spacing: -0.03em;
}
.tp small {
  font-size: 14px;
  color: var(--muted-fg);
  margin-left: 2px;
}
.tier p {
  margin-top: 10px;
  font-size: 13.5px;
  line-height: 1.5;
  color: var(--muted-fg);
}
.who {
  margin-top: 22px !important;
  font-size: 15px;
  line-height: 1.6;
}
.who b {
  color: var(--fg);
  font-weight: 600;
}
</style>

<!--
[2:02 – 2:22] · ~45 words

The global OSINT market is about **twenty-one billion dollars** this year and is forecast to **double by 2031**.

Every tool is free to start. **Pro at nineteen dollars a month** unlocks the autonomous agent, and teams and LGUs get weekly watches, team review and private hosting.

(Mordor Intelligence: $21.06B in 2026 → $43.49B in 2031, 15.6% CAGR.)
-->

---
field: right
---

<div class="h-full flex flex-col justify-center">
  <p class="eyebrow rise">Traction · team · ask</p>
  <h2 class="rise d1" style="font-size: 48px; margin-top: 18px">Built and live. <span class="text-muted">Now we want Bataan to use it first.</span></h2>

  <div class="road rise d3">
    <div class="phase now">
      <div class="ph-h"><span class="dot pulse" /> <span class="mono">NOW</span></div>
      <ul>
        <li>27 tools live in the browser</li>
        <li>Autonomous agent, cited reports</li>
        <li>Watches, playbooks, API &amp; MCP</li>
      </ul>
    </div>
    <div class="phase">
      <div class="ph-h"><span class="dot" style="background: var(--primary)" /> <span class="mono">NEXT</span></div>
      <ul>
        <li>Pilots with Bataan LGUs</li>
        <li>OSINT labs for BPSU students</li>
        <li>Scam and vendor checks for SMEs</li>
      </ul>
    </div>
    <div class="phase">
      <div class="ph-h"><span class="dot" style="background: var(--faint)" /> <span class="mono">THEN</span></div>
      <ul>
        <li>Company records and news sources</li>
        <li>Filipino-language reports</li>
        <li>Central Luzon, then Southeast Asia</li>
      </ul>
    </div>
  </div>

  <div class="bottom rise d5">
    <div class="team surface">
      <span class="lbl-k mono">Team</span>
      <span class="ask-i"><b>Leigh Dinaya</b> · founder &amp; engineer, built Recon end to end</span>
      <span class="ask-i"><b>Next hire</b> · go-to-market and partnerships</span>
    </div>
    <div class="ask surface">
      <span class="lbl-k mono">Our ask</span>
      <span class="ask-i"><b>Pilot partners</b> · LGUs, schools, businesses</span>
      <span class="ask-i"><b>Mentorship</b> · go-to-market and compliance</span>
      <span class="ask-i"><b>Seed funding</b> · to run the infrastructure</span>
    </div>
  </div>
</div>

<style>
.road {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 36px;
  position: relative;
  border-top: 1px solid var(--border-strong);
}
.phase {
  padding: 18px 28px 0 0;
  position: relative;
}
.phase::before {
  content: '';
  position: absolute;
  top: -5px;
  left: 0;
  width: 9px;
  height: 9px;
  border-radius: 99px;
  background: var(--bg);
  border: 1px solid var(--border-strong);
}
.phase.now::before {
  background: var(--success);
  border-color: var(--success);
}
.ph-h {
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 12px;
  letter-spacing: 0.12em;
  color: var(--muted-fg);
}
.phase ul {
  list-style: none;
  padding: 0;
  margin: 12px 0 0;
}
.phase li {
  font-size: 17px;
  line-height: 1.8;
}
.phase:not(.now) li {
  color: var(--muted-fg);
}
.bottom {
  margin-top: 32px;
  display: grid;
  grid-template-columns: 1fr 1.25fr;
  gap: 14px;
}
.team,
.ask {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 16px 22px;
}
.ask {
  border-color: hsl(217 91% 60% / 0.5);
}
.lbl-k {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--primary);
  margin-bottom: 2px;
}
.team .lbl-k {
  color: var(--muted-fg);
}
.ask-i {
  font-size: 15px;
  color: var(--muted-fg);
}
.ask-i b {
  color: var(--fg);
  font-weight: 600;
}
</style>

<!--
[2:22 – 2:50] · ~55 words

Recon is **live today**: twenty-seven tools, an autonomous agent, watches and an API. I built it end to end.

Next, we want pilots with **Bataan LGUs, BPSU classrooms and local businesses**, and a go-to-market partner on the team.

So our ask is simple: pilot partners, mentorship, and seed funding.

(✏️ If you have real numbers by the event — users, runs, pilots, letters of intent — say one here. Never estimate.)

→ click
-->

---
field: dots
footer: false
---

<div class="end">
  <Reticle :size="96" animated class="rise" />
  <h1 class="rise d2">Information is everywhere.<br /><span class="text-muted">Recon turns it into </span><span class="mark">evidence.</span></h1>
  <p class="rise d4 salamat">Salamat po!</p>
  <div class="rise d6 contact mono">
    <span>Leigh Dinaya</span>
    <span class="sep">·</span>
    <span>Founder, Recon</span>
  </div>
</div>

<style>
.end {
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  text-align: center;
  gap: 30px;
}
.end h1 {
  font-size: 64px;
}
.end .salamat {
  font-size: 24px;
  color: var(--muted-fg);
}
.end .contact {
  font-size: 14px;
  color: var(--muted-fg);
  display: flex;
  gap: 12px;
}
.end .sep {
  color: var(--faint);
}
</style>

<!--
[2:50 – 3:00]

Information is everywhere. Recon turns it into evidence.

Salamat po!

(Stop. Smile. Wait for questions. See qa.md for prepared answers. The next slide is a backup for Q&A only.)
-->

---
field: faint
---

<div class="h-full flex flex-col">
  <div class="flex items-end justify-between rise">
    <div>
      <p class="eyebrow">Appendix · Manual mode</p>
      <h2 style="font-size: 38px; margin-top: 12px">Prefer to drive? <span class="text-muted">Every tool works by hand too.</span></h2>
    </div>
    <div class="flex gap-2 mono" style="font-size: 12px">
      <span class="pill"><span class="dot" /> isolated container</span>
      <span class="pill"><span class="dot" style="background: var(--primary)" /> streams live</span>
    </div>
  </div>
  <ProductDemo class="rise d2" style="margin-top: 22px" />
</div>

<!--
Q&A backup only — not part of the 3-minute run.

Use it for "Can I run a tool myself?" or "What about people lookups?"

A seller is scamming buyers in a Bataan buy-and-sell group. Type their handle and Recon checks more than three hundred sites in an isolated container, streams results live, shows what's new since the last run, and turns each finding into a one-click follow-up.

Person lookups are Guided-only in Agent mode: a human approves every step.
-->
