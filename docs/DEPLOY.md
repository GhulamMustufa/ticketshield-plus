# TicketShield Plus — deploy steps, easy words
Made 21 Dec 2026 evening. One screen at a time.
Deadline: Wed 23 Dec, 4:00 AM KL. Our submit target: Tue 22 Dec, 10:00 PM KL.
Never send your password or token to Muse. Login stays on your Mac.

## Where we are
- Done: joined Codegeist on Devpost.
- Done: Jira site ready — ghulammustafamf.atlassian.net
- Now: fixing Node on your Mac. Forge needs Node 22 or newer.

## Step 1 — finish Node + Forge install
Run one by one in Terminal, inside the `ticketshield-plus` folder:

```bash
nvm install 22
nvm use 22
node --version
npm install -g @forge/cli@latest
forge --version
```

Good result: node shows v22 or higher. Forge shows a version number.
Send screenshot. Stop here and wait for Muse if any red error shows.

## Step 2 — login to Forge
```bash
forge login
```
It asks for your Atlassian email and an API token.
Make the token in your Atlassian account settings when it asks.
Token stays on your Mac. Never paste it in chat.

## Step 3 — register the app. ONE TIME ONLY
```bash
forge register
```
- This is the right command for our ready-made folder.
  Do NOT use `forge create`. That makes a new empty app.
- Name the app: TicketShield Plus
- Forge writes the real app id into `manifest.yml` by itself.
- Run register only once. Running it again makes a new app id
  and disconnects the first app. If unsure, stop and ask Muse.

## Step 4 — install project parts + check
```bash
npm install
npm test
forge lint
```
Good result: tests pass 19/19. Lint shows no errors.
Send screenshot if anything fails. Do not guess fixes.

## Step 5 — deploy to your test site first
```bash
forge deploy
forge install
```
- Choose product: Jira
- Site: ghulammustafamf.atlassian.net
- This first deploy is for testing only. Judges cannot use it yet.

## Step 6 — test like a judge
On your Jira site, make 3 fake tickets: red, yellow, green.
Use the demo ticket text Muse prepared. Fake keys only.
Check each one:
1. Red ticket → Do not start. Show safe preview button works.
2. Yellow ticket → Check first, with easy fix lines.
3. Green ticket → Safe to start.
4. Approve and post → comment appears only after your click.
Send screenshots. Muse checks with you.

## Step 7 — judge install link. Important, easy to miss
A test deploy is not enough for judges. The link needs production.
After Step 6 passes:
```bash
forge deploy --environment production
```
Then in the browser:
1. Open Atlassian developer console. Choose TicketShield Plus.
2. Left menu: Distribution → Distribution controls → Edit.
3. Choose **Sharing**. Not "Sharing within organization" —
   judges are outside your organization, that choice blocks them.
4. Fill app details if asked. Company: GM Labs.
   Support contact: https://agency.ghulam-mustafa.com
   If it asks for a privacy policy link and blocks you,
   stop and tell Muse. We prepare a simple page then.
5. Choose Jira. Copy the installation link. Send the link to Muse.
   The link is safe to share. It is not a password.
6. Do not make a new link after this. A new link kills the old one.

## Step 8 — video + submit, Tuesday
1. Record under 3 minutes, your real voice, fake tickets only.
   Script is ready in VIDEO-SCRIPT.md.
2. Upload to YouTube. Set Public. Not private, not unlisted.
3. Muse fills the Devpost form with you: category Apps for
   Software Teams, MCP bonus, install link, video link, test steps.
4. You give final yes. Submit Tue 10:00 PM KL, 6 hours early.

## If something breaks
- MCP part breaks on live test: Muse removes the MCP part,
  we deploy again, clean Jira app still enters the main prize.
- Any red error: screenshot it, send it, stop. Do not run
  register again, do not delete the folder.

Sources checked 21 Dec 2026:
- Forge register command: https://developer.atlassian.com/platform/forge/cli-reference/register/
- Sharing your app: https://developer.atlassian.com/platform/forge/distribute-your-apps/
