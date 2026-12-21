# TicketShield Plus for Jira

For software teams, TicketShield Plus checks a Jira ticket before work
starts, so teams stop leaked secrets and unclear work early.

## What it does
One click on **Check ticket** reads the open Jira ticket.
It looks for:
- Secret keys or passwords written in the ticket.
- AI trick text. Easy meaning: text that tries to make AI ignore rules.
- Risky links that may be fake login or scam pages.
- Asks to share private customer data in an open place.
- Missing done rules, no owner, no due date, unclear title.

One clear answer:
- **Safe to start** (green)
- **Check first** (yellow)
- **Do not start** (red)

Every problem has an easy reason and one fix line.
**Show safe preview** shows a safe preview with secrets hidden as ****.
Nothing is posted until a human presses **Approve and post**.

An AI agent can call the same check through MCP.
MCP = a standard way for AI agents to call a tool.
This uses the Forge `rovo:mcp` part, for the Codegeist MCP bonus door.

## How it meets the Forge rule
- Built on Forge, Atlassian platform for Jira apps.
- Jira issue panel part: `jira:issuePanel`, UI Kit screen.
- Backend reads only that ticket with Jira REST API app permissions granted at install.
- MCP part: `rovo:mcp` with one read-only action, `check-ticket`.
- Category: Apps for Software Teams.
- Bonus: Best app with Atlassian MCP.

## Run tests and demo locally
No Jira account needed for these two steps.

```bash
npm test
npm run demo
```

Tests cover red, yellow, green, safe-preview, strange input, and long text.
Demo uses 4 fake tickets. Demo keys are clearly fake, never real.

## How it works, easy words
1. Person opens a Jira ticket and presses **Check ticket**.
2. Forge backend reads only that ticket, with app permissions granted at install.
3. Simple rules check safety + readiness. No AI call, no API key needed.
4. Panel shows green, yellow, or red, with fix lines.
5. Human approves before any comment posts.
6. AI agents call the same check through the MCP tool.

One screen only. Judge test takes about 2 minutes.

## Screenshots to take after live install
1. Red result on a fake-secret ticket.
2. Show safe preview safe preview, secrets shown as ****.
3. Green result after the ticket is fixed.
4. Approve and post comment on the ticket.
5. MCP tool result in Rovo Studio, if MCP test passes.

## Judge setup steps
1. Open the install link we give in the submission. Approve install on your Jira site.
2. Open any Jira ticket.
3. Find the **TicketShield Plus** panel on the ticket.
4. Press **Check ticket**. Read the green, yellow, or red answer.
5. To see red: make a test ticket with the words
   `api_key = FAKE-TEST-KEY-1234567890` in the description. This key is fake.
   Press **Check ticket**, then **Show safe preview**.
6. Press **Approve and post** only if you want the result as a ticket comment.
7. MCP test: in Rovo Studio, add the **Check a Jira ticket for safety** tool
   from this app, then ask the agent to check a ticket key, for example DEMO-1.

## Still needed before submit
These steps need Ghulam's own Atlassian login. Never share a password in chat.
1. Join Codegeist on Devpost and make a free Atlassian developer site.
2. Install Forge CLI version 13.3.0 or higher: `npm install -g @forge/cli@latest`
3. Log in: `forge login` (Ghulam does this himself).
4. Create or register the app so Atlassian gives a real app id.
   Put that real id in `manifest.yml`, replacing `REPLACE-WITH-YOUR-APP-ID`.
5. Install app packages: `npm install`
6. Deploy: `forge deploy`
7. Install on the developer Jira site: `forge install` and choose Jira.
8. Test like a judge: red, yellow, green tickets. Check MCP tool in Rovo Studio.
9. Get the install link for judges from Forge. Add it to the submission text.
10. Record the public YouTube video, under 3 minutes, real voice, easy English.
11. Submit on Devpost by Tue 22 Dec, 10:00 PM KL, with Ghulam's clear yes.
    Last time is Wed 23 Dec 2026, 4:00 AM KL.

Cut rule: if the MCP part is not working after install test,
remove the `rovo:mcp` and `action` parts from `manifest.yml`,
deploy again, and ship the clean Jira app only.
A working app beats a broken bonus.

## Honest note
New work for Codegeist: the Jira panel, the check rules in Forge,
safe-preview preview, human approve posting, and the MCP tool.
Idea reuse, stated honestly: safety-check style from OmniBid,
a real product by Ghulam. No fake users, money, or results are claimed.
Demo data is fake and labelled fake.

## Sources checked 21 Dec 2026
- Codegeist rules: https://codegeist2026.devpost.com/rules
- Forge Jira issue panel: https://developer.atlassian.com/platform/forge/build-a-jira-app-with-the-module-command/
- Forge Rovo MCP part: https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-mcp/
- Read Jira issues with a Rovo MCP tool: https://developer.atlassian.com/platform/forge/read-jira-issues-with-a-rovo-mcp-tool/
