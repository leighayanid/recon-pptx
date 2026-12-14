# Recon: judges' Q&A cheat sheet

Keep every answer under 30 seconds: **answer → proof → bridge back to Bataan.**

---

### "How is this different from asking ChatGPT?"
A chatbot answers from what it remembers or a few search snippets, and it can make things up. Recon's agent doesn't answer from memory: it **runs real investigation tools** (certificate logs, DNS, archives, username search) and can only record a finding if the tool's raw output contains it. Every finding links to the exact lines of output behind it, so you can check it yourself.

### "Why would anyone trust an autonomous AI to investigate?"
Because it's autonomous inside limits it can't change:
- You **approve the plan** before anything runs.
- A **scope guard in code** checks every action; the agent can't add targets. When it finds something outside the scope, it stops and asks.
- **Active scans need verified ownership** (a DNS record or a file on the site, like SSL certificates use), and Nmap needs approval every single time.
- Budgets cap steps, time and cost, and every step is logged so you can replay how it reached a conclusion.

### "What if the AI gets something wrong?"
It can't invent a finding: if the value isn't in the tool output, the platform rejects it. It can still misjudge **how important** a finding is, so the report shows the evidence next to every claim, and users can dismiss findings. Teams can require a second approver.

### "Isn't this just a UI on top of free tools?"
The UI is the easy part. Underneath are two hard pieces: an engine that runs 27 unreliable tools **safely** (each run in its own container, started without a shell, queued, retried and parsed into one format), and an agent that plans, follows leads and checks its own evidence. That combination is what lets a non-expert get an expert-level investigation.

### "Is this legal? Couldn't someone use it to stalk or dox people?"
Recon only works with **publicly available information**, and the safeguards are enforced in code, not just written in a policy:
- Every agent run states a purpose: own organisation, authorised pentest, company due diligence, journalism or research, or own exposure.
- Requests to locate a private person, investigate an ex-partner or profile a minor are **refused before anything runs**.
- Person lookups only run in Guided mode, where a human approves each step. Breach lookups are limited to the user's own addresses.
- Rate limits, verified accounts, abuse detection and an audit log.

It also fits the Data Privacy Act: organisations see where their data is already public so they can fix it.

### "Who pays first? Who's your first customer?"
Teams that check their own exposure or vet other companies, without an in-house analyst. Locally, the first pilots we want are **LGU IT offices** (what their domains expose), **BPSU** (OSINT labs for students), and **SMEs and BPOs** (vendor and scam checks). Beyond Bataan: security, due-diligence and compliance teams, journalists and researchers.

### "How do you make money?"
Product-led SaaS. **Free**: all 27 tools by hand plus 3 Guided agent runs a month. **Pro at $19/month**: the Autopilot agent, 60 runs a month, playbooks and a year of history. **Teams and LGUs**: custom plans with scheduled watches, team review, the agent API, and dedicated or on-prem hosting. Containers only run while a job runs, and every agent run has a cost cap, so we don't pay for idle compute or runaway AI.

### "What about competitors like Maltego or SpiderFoot?"
Maltego is powerful but expensive and built for trained analysts. SpiderFoot automates scanning, but runs fixed modules: you still decide what matters and interpret the results. Our real competitor is **friction**: terminals, spreadsheets and manual copy-paste. We win on ease, evidence and price.

### "Which AI model do you use? Isn't that expensive?"
The model layer supports more than one provider, so we aren't locked in. The AI only plans and reads; the tools do the actual collection. Each run has a budget for steps, tokens and cost, set per plan, and the agent stops when it's spent.

### "What happens if a tool breaks or a site blocks you?"
Each tool is a separate module, so we fix one without touching the rest. The agent retries a failed job once, then **plans around it** with another source.

### "Where is user data stored, and for how long?"
Results are kept according to the plan's retention period (3 days on Free, 1 year on Pro) and deleted automatically after that. Share links are read-only and can be revoked. Enterprise and LGU clients can run it on their own infrastructure.

### "What's your traction?"
> ✏️ **Fill in before the event** with real numbers only: users, runs, pilots, LOIs, waitlist, school partners.
> If it's early, say so honestly: "The product is built and live, including the autonomous agent; this competition is our launch into the Bataan ecosystem."

### "Is it just you? Can one person deliver this?"
I built the whole platform myself: 27 integrated tools, sandboxed execution, live streaming and the autonomous agent with its safeguards. That shows I can execute on the product. What I need next is a **go-to-market partner** to run pilots and partnerships, which is part of what the mentorship and funding are for.

### "What would you do with the prize or funding?"
> ✏️ **Tailor this to the actual prize.** Suggested split for ₱15,000: infrastructure and AI usage for pilot users, a pilot program with 2–3 LGUs and BPSU, and compliance and legal review.

### "Why you? Why now?"
*Now*, because AI agents can finally plan multi-step work, and the Philippines faces rising breaches and scams with far too few cybersecurity professionals. *Me*, because I've already built it, and built it carefully, with the safeguards enforced in code rather than promised in a slide.

---

**Numbers to have memorised**
- 27 tools · 300+ sites for username search · typical tool run under 2 minutes
- ~200 cybersecurity professionals in PH (2022, DICT) vs 2,000 in Singapore
- 234 government data breaches, Jan–Apr 2025 (NICA)
- OSINT market: $21.1B (2026) → $43.5B (2031), 15.6% CAGR (Mordor Intelligence)
- Pricing: Free $0 · Pro $19/mo · Teams/LGUs custom
