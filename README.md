# Recon · Bataan Startup Day 2026 pitch

3-minute pitch deck built with [Slidev](https://sli.dev), styled with Recon's brand: zinc greys, one blue, Geist Sans/Mono, the reticle mark and the topographic contour background from the landing page.

## Run it

```bash
npm install
npm run dev        # opens http://localhost:3030
```

| Key | Action |
|---|---|
| `→` / `space` | next slide |
| `←` | previous slide |
| `f` | fullscreen |
| `o` | slide overview |

**Presenter view:** open `http://localhost:3030/presenter` on your laptop and the normal URL on the projector. It shows the speaker script with timestamps, the next slide, and a timer.

## Before the event

1. **Work offline.** Fonts are bundled, so nothing loads from the internet. Run `npm run build` once; `dist/` is a static copy you can open with `npm run preview`.
2. **Make a PDF backup:** `npm run export` writes `recon-pitch.pdf`. Put it on a USB drive in case the venue laptop can't run Node.
3. **Fill in the placeholders** in `qa.md` (traction, use of funds) and check the ask on slide 9.
4. **Rehearse against the clock.** The script in the speaker notes is about 2:50 at a relaxed pace.

## Run of show (3:00)

| # | Slide | Time |
|---|---|---|
| 1 | Cover: run OSINT tools without the command line | 0:00 |
| 2 | Problem: the tools are free, almost no one can use them | 0:12 |
| 3 | Why it matters here: PH talent gap and breaches | 0:35 |
| 4 | Solution: point, click, investigate | 0:52 |
| 5 | Live product: a scam seller's footprint in 4s | 1:07 |
| 6 | Agent mode: describe the goal, approve the plan | 1:35 |
| 7 | Our edge: the engine underneath | 2:00 |
| 8 | Market and business model | 2:15 |
| 9 | Where we are and our ask | 2:35 |
| 10 | Close: Salamat po! | 2:52 |

The animated scenes (terminal, product demo, agent run, counters, market bars) restart every time you land on their slide, so you can go back to replay them.

## Structure

```
slides.md               deck content and speaker notes
global-bottom.vue       persistent WebGL contour background (per-slide `field:`)
global-top.vue          footer, slide counter, progress hairline
components/             Reticle, ContourField, TerminalPain, ProductDemo, AgentFlow, Counter, MarketBars
utils/timeline.ts       plays a scene when its slide opens; shows the end state in PDF export
styles/index.css        brand tokens, mirroring recon/app/globals.css
qa.md                   judges' Q&A cheat sheet
```

## Sources

- PH cybersecurity workforce (~200 vs Singapore 2,000, 2022): DICT figures reported by Thomson Reuters Foundation / Context, 2024
- 234 breaches in high-level government agencies, Jan–Apr 2025: National Intelligence Coordinating Agency
- OSINT market $21.06B (2026) → $43.49B (2031), 15.62% CAGR: Mordor Intelligence
