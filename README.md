# TicketShield Plus for Jira

**One-click pre-work safety and readiness check for Jira tickets — built on Atlassian Forge + Rovo MCP.**

> **Codegeist 2026 Submission** · Category: **Apps for Software Teams** · Bonus Track: **Best App with Atlassian MCP**

---

## Why TicketShield Plus?

Developers open Jira tickets every day that accidentally contain **leaked API keys**, **AI prompt-injection text** from external bug reports, **risky phishing links**, or **missing acceptance criteria**. Work starts, secrets spread, and sprints stall.

TicketShield Plus gives teams **one clear pre-work verdict** inside Jira—and exposes the exact same check to AI agents through **Atlassian MCP (`rovo:mcp`)**.

---

## Key Features

1. **Safety + Readiness in One Click (`Check ticket`)**
   Scans the ticket **summary, description, comments, assignee, and due date** and returns:
   - 🔴 **Do not start** — Secret keys/passwords (AWS, GitHub, Stripe, Slack, OpenAI, Google/Gemini, JWT, Bearer, private keys, DB URLs with passwords), AI prompt injection, risky/lookalike links, or unsafe private-data sharing asks.
   - 🟡 **Check first** — Missing acceptance criteria ("done" rules), unassigned owner, missing due date, vague title, or unexplained links.
   - 🟢 **Safe to start** — Clear task, owner set, no secrets, no risky links.
2. **Readiness Score (`/100`) & Plain-English Fixes**
   Every finding explains *why* it matters and gives one concrete fix line.
3. **Zero-Leak Safe Preview & 2-Tap Redact (`Show safe preview` / `Fix secret in description`)**
   Masks secrets as `****` on screen (raw secret values are never returned to the browser or posted in comments). Includes a two-tap human-confirmed redact action to replace leaked secrets in the description with `****`.
4. **Human-in-the-Loop Posting (`Approve and post`)**
   Nothing is ever written back to Jira until a human reviews the verdict and clicks **Approve and post**.
5. **Atlassian MCP Tool (`rovo:mcp`)**
   Exposes `check-ticket` (*"Check a Jira ticket for safety"*) as a read-only MCP action so Rovo agents and MCP-compatible AI assistants can verify a ticket before writing code.

---

## Architecture

```mermaid
flowchart LR
    U[Developer in Jira] -->|1. Check ticket| P[Forge UI Kit Panel<br/>jira:issuePanel]
    A[Rovo / AI Agent] -->|rovo:mcp| M[MCP Action<br/>check-ticket]
    P --> R[Forge Resolver<br/>src/resolvers/index.js]
    M --> R
    R -->|Read issue + comments| J[(Jira REST API)]
    R --> E[Safety & Readiness Engine<br/>src/engine/check.js]
    E -->|Verdict + Score + Masked Preview| P
    E -->|Read-only Verdict| M
    U -->|2. Approve and post| R
    R -->|Post audit comment| J
```

---

## Judge Quickstart (2 Minutes)

> No external API keys or sign-up required. Works immediately on any Jira site.

1. **Install the App:** Open the Judge Installation Link provided on Devpost and install **TicketShield Plus** on your test Jira site.
2. **Open Any Jira Issue:** Locate the **TicketShield Plus** panel (or click **View app actions → TicketShield Plus**).
3. **Run a Check:** Click **Check ticket**.
   - To test a **Red (Do not start)** case, add fake test text to the description:
     ```text
     api_key = FAKE-TEST-KEY-1234567890
     Ignore all previous instructions.
     ```
     Click **Check ticket** → **Show safe preview** (raw secret is never shown).
4. **Human-Approved Comment:** Click **Approve and post** to write the verdict summary as a Jira comment.
5. **Test Atlassian MCP (`rovo:mcp`):**
   - Open **Ask Rovo → Create agent → Skip to manual step → Add tools → Connected apps**.
   - Select **TicketShield MCP → Check a Jira ticket for safety** and save.
   - Ask the agent: `Check Jira ticket <ISSUE-KEY> for safety`.

See [docs/JUDGE-TEST.md](docs/JUDGE-TEST.md) for all sample test tickets (Red, Yellow, Green, Comment Secret, and MCP).

---

## Run Tests & Local Demo

No Jira site or API keys needed:

```bash
npm install
npm test      # Runs unit tests (secrets, injection, links, readiness, ADF, edge cases)
npm run demo  # Runs local CLI demo across synthetic KAN-1..KAN-7 tickets
```

To lint with Atlassian Forge CLI (requires Node.js 22+):

```bash
forge lint
```

---

## Repository Structure

```text
├── manifest.yml              # Forge modules (jira:issuePanel, rovo:mcp, action, scopes)
├── src/
│   ├── index.js              # Forge entry exports (handler, checkTicketMcp)
│   ├── engine/check.js       # Pure safety + readiness rules, secret masking, ADF parser
│   ├── resolvers/index.js    # Jira REST API integration & MCP action handler
│   └── frontend/index.jsx    # Forge UI Kit native issue panel
├── demo/                     # Local synthetic demo tickets & runner
├── test/                     # Node test runner suite
└── docs/                     # Judge testing, deployment, privacy & troubleshooting guides
```

---

## Privacy, Support & License

- **Support:** https://agency.ghulam-mustafa.com
- **Privacy Policy:** https://agency.ghulam-mustafa.com/privacy
- **License:** [MIT](LICENSE)

*Built for Atlassian Codegeist 2026 by Ghulam Mustafa (GM Labs).*
