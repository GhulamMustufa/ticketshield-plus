# TicketShield Plus — full context
Easy words. Last updated 22 Dec 2026, early morning KL.

## What this app is
TicketShield Plus checks a Jira ticket before work starts.
One click gives one clear answer:
- Safe to start
- Check first
- Do not start

It looks for secret keys, AI trick text, risky links,
private-data sharing asks, missing done rules, no owner,
no due date, unclear title, and unexplained links.
Every problem has an easy reason and one fix line.

## Why it exists
Atlassian Codegeist 2026 hackathon.
- Category: Apps for Software Teams
- Bonus door: Best app with Atlassian MCP
- Deadline: Wed 23 Dec 2026, 4:00 AM KL
- Our submit target: Tue 22 Dec 2026, 10:00 PM KL
- Solo entry by Ghulam Mustafa, GM Labs

## Where things live
- Code: this GitHub repo, private first
- App home: Atlassian Forge
- Test Jira site: ghulammustafamf.atlassian.net
- Test space: My Kanban Space, key KAN
- First test ticket: KAN-1, Fix payment bug, fake key only
- Judges: production install link, made after test passes
- Video: public YouTube, under 3 minutes, real voice
- Submission: Devpost, only after Ghulam final yes

## How app works
1. Person opens a Jira ticket.
2. Person presses Check ticket in TicketShield panel.
3. Server reads title, description, assignee, due date.
   It reads only that open ticket, using app permissions
   granted when the app was installed.
4. Check engine gives red, yellow, or green result.
5. Secret values are never shown, posted, or stored.
   Show safe preview shows safe preview with secrets as ****.
6. Nothing posts until a person presses Approve and post.
7. Server checks again before posting the comment.
8. Same check is open through MCP as read-only tool.
   MCP never posts and never returns secret values.

## Privacy and safety
- App stores nothing. No database.
- No ticket copy is kept.
- Fake keys only in demo tickets and video.
- Never put password, API token, or real secret in repo.
- Forge token stays on Ghulam Mac only.
- Do not run forge register again. App is already registered.
  Manifest in repo has the real app id. Do not overwrite it
  with a placeholder copy.

## Current state, 22 Dec 2026 early morning
Done:
- Joined Codegeist on Devpost
- Jira site ready
- Forge login and register done on Ghulam Mac
- Tests 17/17 pass, lint clean
- Development deploy done, version 2.0.0
- Installed in Jira with read/write jira-work scopes
- KAN-1 red test ticket created, unassigned, no due date
- Private GitHub repo created and first push done by Ghulam

Problem found:
- Panel shows in KAN-1, but stayed on grey loading bars.
- No Check ticket button appeared after waits and reloads.
- Same result in more than one browser, so panel code
  is the likely problem, not one browser.

Fix in this branch:
- Panel uses only basic UI Kit parts: Stack, Text, Button.
- Removed Strong, Lozenge, SectionMessage, Spinner,
  Inline, and Heading from panel.
  Strong is marked old UI Kit 1 in current Forge package.
- Forge package versions are fixed numbers, not latest.
- Context and guide files added in docs folder.

Still to prove:
- Redeploy fix, refresh KAN-1, panel must show Check ticket.
- Red, yellow, green, and fixed tickets must pass.
- Show safe preview and Approve and post must pass.
- MCP tool must be tested. If MCP breaks, cut MCP and
  ship clean Forge plus Jira app. Main prize stays open.

## Next steps in order
1. Ghulam reviews and merges fix PR.
2. On Mac: git pull, npm install, npm test, forge lint.
3. forge deploy, then forge install --upgrade.
4. Refresh KAN-1. Press Check ticket. Expect Do not start.
5. Test yellow, green, fixed tickets. See docs/JUDGE-TEST.md.
6. Production deploy and Sharing link. See docs/DEPLOY.md.
7. Record video. See docs/VIDEO-SCRIPT.md.
8. Fill Devpost form together. Ghulam final yes. Submit.

## Rules we must not break
- Real Forge app, real Jira connect, judges can install.
- Video public on YouTube, under 5 minutes. Plan under 3.
- English submission text.
- Honest claims only. No fake users, revenue, or results.
- Never claim first secret scanner. Secret scanning alone
  is crowded. Our fresh mix is safety plus readiness
  in one verdict, before work starts.
- Nothing submitted, posted, merged, or deployed
  without Ghulam clear yes for that step.

## File map
- README.md — what app is, judge test summary
- CONTEXT.md — this full context file
- docs/DEPLOY.md — deploy and judge link steps
- docs/JUDGE-TEST.md — red, yellow, green test steps
- docs/RULES-CHECKLIST.md — Codegeist rules checklist
- docs/SUBMISSION.md — Devpost text draft
- docs/VIDEO-SCRIPT.md — under 3 minute video script
- docs/PRIVACY.md — privacy policy draft
- docs/TROUBLESHOOTING.md — panel loading and common errors
- FIX-NOTES.md — panel loading fix note
- src/frontend/index.jsx — Jira panel screen
- src/resolvers/index.js — server read, check, post, MCP
- src/engine/check.js — check rules, no Forge code
- test/check.test.js — 17 tests
- demo/tickets.json — fake demo tickets
