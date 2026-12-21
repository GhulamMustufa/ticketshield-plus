# Devpost submission draft — TicketShield Plus
Easy words. Fill the two links before submitting.
Category: Apps for Software Teams.
Bonus: Best app with Atlassian MCP.
Install link for judges: ADD LINK HERE after Forge install.
Video link: ADD PUBLIC YOUTUBE LINK HERE, under 5 minutes.

## Tagline
For software teams, TicketShield Plus checks a Jira ticket before work
starts, so teams stop leaked secrets and unclear work early.

Not another secret scanner and not a ticket summarizer: one pre-work
verdict that joins safety (secrets, AI trick text, risky links) with
readiness (done rules, owner, due date), in easy words, with human
approve before anything posts.

## Inspiration
A developer opens a ticket. Inside it: a live secret key, and text that
tries to trick AI. This happens in real teams. Work starts, the secret
spreads, and nobody knows what "done" means. We wanted one click that
says, in easy words: Safe to start, Check first, or Do not start.

## What it does
TicketShield Plus is a panel on the Jira ticket. Press **Check ticket**.
It reads the title, description, owner, and due date. It looks for secret
keys, AI trick text, risky links, private-data sharing asks, missing done
rules, no owner, no due date, and unclear titles. Every problem has an
easy reason and one fix line. **Show safe preview** shows a safe preview with
secrets hidden. Nothing is posted until a human presses **Approve and post**.
An AI agent can call the same check through MCP.

## How we built it
Built on Forge, Atlassian platform for Jira apps. The screen is a Forge
UI Kit issue panel (`jira:issuePanel`). The backend reads the ticket with
the Jira REST API with app permissions granted at install, only for
that open ticket. The check uses simple, fast rules first, no AI call, so
answers are clear and repeatable. The MCP bonus uses the Forge `rovo:mcp`
part with one read-only action that runs the same check.
Safety-check style reuses ideas from OmniBid, a real product by the maker.
The Forge app, check rules, and MCP tool are new work for Codegeist.

## How it meets the Forge rule
The app runs on Forge, connects to Jira, and shows inside a Jira ticket.
Judges install it with the install link and test it on their own tickets.
It works as this text and the video say. There is no fake demo path.

## Judge setup steps
1. Open the install link and approve install on your Jira site.
2. Open any Jira ticket and find the TicketShield Plus panel.
3. Press **Check ticket**.
4. For a red result, make a test ticket with
   `api_key = FAKE-TEST-KEY-1234567890` in the description. The key is fake.
   Press **Check ticket**, then **Show safe preview**.
5. Press **Approve and post** to post the result as a ticket comment.
6. MCP: in Rovo Studio, add the "Check a Jira ticket for safety" tool
   from this app and ask the agent to check a ticket key.

## Challenges
Keeping answers true and easy. Secret values must never be shown again,
so results and comments only say a secret was found. The check also had
to avoid false alarms on placeholder text like "your_api_key_here".

## Accomplishments
One simple flow a judge understands in 30 seconds. Red, yellow, and green
answers with fix lines. Safe-preview preview. Human approve before posting.
The same check for people in Jira and for AI agents through MCP.

## What we learned
Judges and users trust clear, small answers. Simple rules first can beat
a big AI promise, because the result is fast, free, and easy to explain.

## What's next
Confluence page checks, team rules a manager can edit, and a weekly
safety report for team leads. First, real user feedback from Jira teams.

## Built with
Forge, Jira REST API, UI Kit, Rovo MCP, JavaScript.
