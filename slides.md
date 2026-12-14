---
theme: default
title: Recon · Bataan Startup Day 2026
info: |
  Recon: run OSINT tools without the command line.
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
    Run OSINT tools<br />without the <span class="mark">command line.</span>
  </h1>

  <p class="lede rise d4">
    Open-source intelligence for the people who protect us: investigators, LGUs, schools and small businesses.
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
  max-width: 640px;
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
[0:00 – 0:12] · ~25 words · smile, slow down

Magandang araw po! I'm Leigh Dinaya, and this is **Recon**.

Recon lets anyone run professional investigation tools without touching a command line.

→ click
-->

---
field: right
---

<div class="grid grid-cols-[1fr_1.12fr] gap-14 h-full items-center">
  <div>
    <p class="eyebrow rise">The problem</p>
    <h2 class="rise d1" style="font-size: 52px; margin-top: 18px">
      The best investigation tools are free.<br /><span class="text-muted">Almost no one can use them.</span>
    </h2>
    <p class="rise d3 text-muted" style="font-size: 19px; line-height: 1.6; margin-top: 26px; max-width: 470px">
      Sherlock, Amass, Nmap and dozens more only run in a terminal. Hours go into setup and errors before the first result.
    </p>
    <div class="rise d5 flex gap-3" style="margin-top: 28px">
      <span class="pill mono">Python environments</span>
      <span class="pill mono">dependency errors</span>
      <span class="pill mono">root access</span>
    </div>
  </div>
  <TerminalPain class="rise d2" />
</div>

<!--
[0:12 – 0:35] · ~55 words · point at the terminal as it fails

When a scam page targets Bataan, or an LGU wants to know what it has exposed online, the best tools for the job are free: Sherlock, Amass, Nmap.

But they only run in a terminal. Install errors, missing dependencies, root permissions. Hours pass before the first result, and most people just give up.
-->

---
field: left
---

<div class="h-full flex flex-col justify-center">
  <p class="eyebrow rise">Why it matters here</p>
  <h2 class="rise d1" style="font-size: 50px; margin-top: 18px; max-width: 980px">
    We can't train experts fast enough. <span class="text-blue">So the tools have to get easier.</span>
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
[0:35 – 0:52] · ~50 words

And we don't have enough experts to run them. The Philippines had about **two hundred** cybersecurity professionals in 2022. Singapore had **two thousand**.

Meanwhile, government agencies logged **234 data breaches** in the first four months of 2025 alone.

We can't train experts fast enough, so we have to make the tools easier.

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
    Point. Click. <span class="mark">Investigate.</span>
  </h2>
  <p class="rise d2 text-muted" style="font-size: 20px; margin-top: 18px; max-width: 760px; line-height: 1.55">
    Recon puts 25 open-source intelligence tools behind one clean browser interface. Nothing to install.
  </p>

  <ol class="steps hairline-grid rise d3">
    <li>
      <span class="n mono">1</span>
      <h3>Choose a tool</h3>
      <p>Username, domain, network, email, breach and file intelligence.</p>
    </li>
    <li>
      <span class="n mono">2</span>
      <h3>Fill in a form</h3>
      <p>Sensible defaults. No flags or syntax to remember.</p>
    </li>
    <li>
      <span class="n mono">3</span>
      <h3>Read the results</h3>
      <p>Live progress, structured findings, saved to your case.</p>
    </li>
  </ol>

  <div class="tools mono rise d5">
    <span v-for="(t, i) in ['Sherlock','Maigret','WhatsMyName','theHarvester','Amass','Sublist3r','DNSRecon','crt.sh','WHOIS','Nmap','WhatWeb','Shodan','VirusTotal','Holehe','h8mail','Hunter.io','Have I Been Pwned','PhoneInfoga','ExifTool','GHunt','Wayback']" :key="t" :class="{ hi: ['Sherlock','Amass','Nmap','theHarvester'].includes(t) }" :style="{ animationDelay: `${0.5 + i * 0.03}s` }">{{ t }}</span>
    <span class="more">+ 4 more</span>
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
[0:52 – 1:07] · ~25 words

That's **Recon**. Twenty-five open-source intelligence tools behind one clean browser interface.

Choose a tool, fill in a form, read structured results. Nothing to install.
-->

---
field: faint
---

<div class="h-full flex flex-col">
  <div class="flex items-end justify-between rise">
    <div>
      <p class="eyebrow">Live product</p>
      <h2 style="font-size: 38px; margin-top: 12px">A scam seller's footprint, mapped in 4 seconds.</h2>
    </div>
    <div class="flex gap-2 mono" style="font-size: 12px">
      <span class="pill"><span class="dot" /> isolated container</span>
      <span class="pill"><span class="dot" style="background: var(--primary)" /> streams live</span>
    </div>
  </div>
  <ProductDemo class="rise d2" style="margin-top: 22px" />
</div>

<!--
[1:07 – 1:35] · ~62 words · let the animation carry it, narrate over it

Here's what that looks like. A seller is scamming buyers in a Bataan buy-and-sell group.

I type their handle and hit run. Recon starts an isolated container, checks more than three hundred sites, and streams the results live.

It shows what's **new since the last run**, and every finding is a lead: one click sends this email into a breach check.

(If you're demoing live instead, open the real app at this slide.)
-->

---
field: right
---

<div class="h-full flex flex-col">
  <div class="rise">
    <p class="eyebrow">Agent mode</p>
    <h2 style="font-size: 38px; margin-top: 12px">No analyst? Describe the goal. <span class="text-muted">Approve the plan.</span></h2>
  </div>
  <AgentFlow class="rise d2" style="margin-top: 22px" />
</div>

<!--
[1:35 – 2:00] · ~54 words

For teams without an analyst, there's **Agent mode**.

A municipal IT officer types a goal in plain language. Recon checks that they own the domain, drafts a plan, runs the tools, and writes a report where **every finding cites its evidence**.

Then it keeps watching every week and only alerts when something changes.
-->

---
field: bottom
---

<div class="h-full flex flex-col justify-center">
  <p class="eyebrow rise">Our edge</p>
  <h2 class="rise d1" style="font-size: 50px; margin-top: 18px; max-width: 1000px">
    Anyone can put a screen on a tool.<br /><span class="text-muted">We built the engine underneath.</span>
  </h2>

  <div class="edge rise d3">
    <div v-for="(c, i) in [
      { k: '01', t: 'Sandboxed', b: 'Every run in its own container, started without a shell. Input is never executed.' },
      { k: '02', t: 'Orchestrated', b: 'Queues, retries and parsing turn 25 unreliable tools into one consistent schema.' },
      { k: '03', t: 'Scoped', b: 'Users state a purpose. Domain ownership is verified before active scans.' },
      { k: '04', t: 'Accountable', b: 'Audit log, rate limits and abuse detection. Built for authorized work only.' },
    ]" :key="c.k" class="card surface" :style="{ animationDelay: `${0.3 + i * 0.08}s` }">
      <span class="k mono">{{ c.k }}</span>
      <h3>{{ c.t }}</h3>
      <p>{{ c.b }}</p>
    </div>
  </div>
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
</style>

<!--
[2:00 – 2:15] · ~32 words

Anyone can put a nice screen on a tool. Our advantage is the **engine underneath**: twenty-five unreliable tools orchestrated safely. Every run sandboxed, scoped and logged.

Built for authorized work only.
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
    <h2 style="font-size: 30px; margin-top: 16px; letter-spacing: -0.025em">Product-led: start free, upgrade when it saves you hours.</h2>
    <div class="tiers">
      <div class="tier surface">
        <div class="tn">Free</div>
        <div class="tp tabular">$0</div>
        <p>All 25 tools, light limits. Students and first-time users.</p>
      </div>
      <div class="tier surface pro">
        <div class="tn">Pro <span class="badge mono">most popular</span></div>
        <div class="tp tabular">$19<small>/mo</small></div>
        <p>10,000 jobs a month, 1-year history, API, Agent autopilot.</p>
      </div>
      <div class="tier surface">
        <div class="tn">Teams &amp; LGUs</div>
        <div class="tp">Custom</div>
        <p>Watches, team review, dedicated or on-prem hosting.</p>
      </div>
    </div>
    <p class="who text-muted">
      <b>Who pays:</b> investigators and law firms · security teams · BPOs and SMEs · LGUs and universities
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
[2:15 – 2:35] · ~40 words

The global OSINT market is about **twenty-one billion dollars** this year and is forecast to **double by 2031**.

We're product-led: start free, upgrade to Pro at nineteen dollars a month, and teams, firms and LGUs get custom plans.

(Mordor Intelligence: $21.06B in 2026 → $43.49B in 2031, 15.6% CAGR.)
-->

---
field: right
---

<div class="h-full flex flex-col justify-center">
  <p class="eyebrow rise">Where we are · what we need</p>
  <h2 class="rise d1" style="font-size: 50px; margin-top: 18px">Built and live. <span class="text-muted">Now we want Bataan to use it first.</span></h2>

  <div class="road rise d3">
    <div class="phase now">
      <div class="ph-h"><span class="dot pulse" /> <span class="mono">NOW</span></div>
      <ul>
        <li>25 tools live in the browser</li>
        <li>Agent mode with weekly watches</li>
        <li>PDF reports, share links, API</li>
      </ul>
    </div>
    <div class="phase">
      <div class="ph-h"><span class="dot" style="background: var(--primary)" /> <span class="mono">NEXT</span></div>
      <ul>
        <li>Pilots with Bataan LGUs</li>
        <li>OSINT labs for BPSU students</li>
        <li>Scam checks for local SMEs</li>
      </ul>
    </div>
    <div class="phase">
      <div class="ph-h"><span class="dot" style="background: var(--faint)" /> <span class="mono">THEN</span></div>
      <ul>
        <li>Central Luzon, then Southeast Asia</li>
        <li>Local tool packs and Filipino reports</li>
      </ul>
    </div>
  </div>

  <div class="ask surface rise d5">
    <span class="ask-k mono">Our ask</span>
    <span class="ask-i"><b>Pilot partners</b> · LGUs, schools, businesses</span>
    <span class="ask-i"><b>Mentorship</b> · go-to-market and compliance</span>
    <span class="ask-i"><b>Seed funding</b> · to run the infrastructure</span>
  </div>
</div>

<style>
.road {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  margin-top: 40px;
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
  line-height: 1.85;
}
.phase:not(.now) li {
  color: var(--muted-fg);
}
.ask {
  margin-top: 40px;
  display: flex;
  align-items: center;
  gap: 30px;
  padding: 18px 24px;
  border-color: hsl(217 91% 60% / 0.5);
}
.ask-k {
  font-size: 12px;
  text-transform: uppercase;
  letter-spacing: 0.14em;
  color: var(--primary);
}
.ask-i {
  font-size: 16px;
  color: var(--muted-fg);
}
.ask-i b {
  color: var(--fg);
  font-weight: 600;
}
</style>

<!--
[2:35 – 2:52] · ~40 words

Recon is **live today**: twenty-five tools, Agent mode, reports and an API.

Next, we want to pilot it with **Bataan LGUs, BPSU classrooms and local businesses**.

So our ask is simple: pilot partners, mentorship, and seed funding.

→ click
-->

---
field: dots
footer: false
---

<div class="end">
  <Reticle :size="96" animated class="rise" />
  <h1 class="rise d2">Information is everywhere.<br /><span class="text-muted">Recon makes it </span><span class="mark">usable.</span></h1>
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
[2:52 – 3:00]

Information is everywhere. Recon makes it usable.

Salamat po!

(Stop. Smile. Wait for questions. See qa.md for prepared answers.)
-->
