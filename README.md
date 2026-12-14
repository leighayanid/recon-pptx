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
3. **Fill in the placeholders** in `qa.md` (traction, use of funds) and the ✏️ note on slide 8, and check the team and ask on slide 8.
4. **Rehearse against the clock.** The script in the speaker notes is about 2:50 at a relaxed pace.

## Run of show (3:00)

| # | Slide | Time | Judging criterion |
|---|---|---|---|
| 1 | Cover: an AI investigator that shows its evidence | 0:00 | |
| 2 | Problem: the tools are free, the expertise isn't | 0:12 | Problem & solution |
| 3 | Why it matters here: PH talent gap and breaches | 0:32 | Problem & solution |
| 4 | Solution: describe the goal, Recon investigates | 0:50 | Problem & solution |
| 5 | Live product: Agent mode, one sentence to a cited report | 1:05 | Innovation & technology |
| 6 | Our edge: autonomous, but never unaccountable | 1:40 | Innovation & technology |
| 7 | Market and business model | 2:02 | Market & business model |
| 8 | Traction, team and ask | 2:22 | Traction, scalability, team |
| 9 | Close: Salamat po! | 2:50 | |
| 10 | Appendix: manual mode (Q&A backup only) | — | |

Slide 10 sits after the close on purpose: jump to it only if a judge asks about running tools by hand or about people lookups.

The animated scenes (terminal, agent run, product demo, counters, market bars) restart every time you land on their slide, so you can go back to replay them.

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
