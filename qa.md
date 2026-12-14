# Recon: judges' Q&A cheat sheet

Keep every answer under 30 seconds: **answer → proof → bridge back to Bataan.**

---

### "Isn't this just a nice UI on top of free tools?"
The UI is the easy part. The hard part is running 25 unreliable, dependency-heavy tools **safely and at scale**: each run in its own container, started without a shell so input is never executed, queued, retried, and parsed into one consistent format. That engine is what lets a non-expert get a result in under two minutes.

### "Is this legal? Couldn't someone use it to stalk or dox people?"
Recon only works with **publicly available information**, and it's built for authorized work:
- Users declare a purpose for every Agent run (own organisation, authorized pentest, due diligence, journalism, own exposure).
- **Domain ownership is verified** before active scans like WhatWeb.
- Person targets are limited to Guided mode, where a human approves each step.
- Rate limits, verified accounts, abuse detection and an audit log of activity.

It also lines up with the Data Privacy Act: we show where public data already sits so organisations can fix it.

### "Who pays first? Who's your first customer?"
Small investigation, legal and security teams who bill by the hour: Recon gives them back hours of setup and data gathering. Locally, the first pilots we want are **LGU IT offices** (exposure checks on their own domains), **BPSU** (OSINT labs for students), and **SMEs and BPOs** (scam and vendor checks).

### "How do you make money?"
Product-led SaaS. Free tier to learn, **Pro at $19/month** for higher limits, history, API and Agent autopilot, and custom **Team/LGU** plans with watches, team review, dedicated infrastructure and an on-prem option. Containers only run while a job runs, so we don't pay for idle compute.

### "What about competitors like Maltego?"
Maltego is powerful but expensive and built for trained analysts. Our competitor is really **friction**: the terminal, spreadsheets and broken Python installs most people use today. We win on ease, speed and price.

### "What does the AI in Agent mode actually do?"
It turns a plain-language goal into a scoped plan, runs the tools the user approves, and writes a report where **every finding cites the tool output behind it**, so nothing is made up. Watches rerun the plan on a schedule and alert only on changes.

### "What happens if a tool breaks or a site blocks you?"
Each tool is a separate module, so we fix one module without touching the rest. With 25 tools, no single source is a point of failure.

### "Where is user data stored, and for how long?"
Results are kept according to the plan's retention period (3 days on Free, 1 year on Pro) and deleted automatically after that. Share links are read-only and can be revoked. Enterprise and LGU clients can run it on their own infrastructure.

### "What's your traction?"
> ✏️ **Fill in before the event** with real numbers only: users, runs, pilots, LOIs, waitlist, school partners.
> If it's early, say so honestly: "The product is built and live; this competition is our launch into the Bataan ecosystem."

### "What would you do with the prize or funding?"
> ✏️ **Tailor this to the actual prize.** Suggested split: infrastructure to run the tools for pilot users, a pilot program with 2–3 LGUs and BPSU, and compliance and legal review.

### "Why you? Why now?"
I built the whole platform: 25 integrated tools, sandboxed execution, live streaming and Agent mode. *Now*, because the Philippines faces rising breaches and scams with far too few cybersecurity professionals. We can't train enough experts quickly, so the tools have to become usable by everyone else.

---

**Numbers to have memorized**
- 25 tools · 300+ sites · typical run under 2 min
- ~200 cybersecurity professionals in PH (2022, DICT) vs 2,000 in Singapore
- 234 government data breaches, Jan–Apr 2025 (NICA)
- OSINT market: $21.1B (2026) → $43.5B (2031), 15.6% CAGR (Mordor Intelligence)
- Pricing: Free $0 · Pro $19/mo · Teams/LGUs custom
