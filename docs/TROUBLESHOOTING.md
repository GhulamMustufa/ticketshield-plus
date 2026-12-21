# Troubleshooting — easy words

## Panel stays on grey loading bars
Seen on KAN-1, 22 Dec 2026 early morning.
Panel heading showed, but no Check ticket button.

Fix tried in fix branch:
- Panel uses only Stack, Text, Button.
- Removed old or risky UI parts.
- Forge versions fixed to exact numbers.

After merge, on Mac:
git pull
npm install
npm test
forge lint
forge deploy
forge install --upgrade

Then refresh KAN-1 and wait 10 seconds.

If still grey:
- Do not run forge register again.
- Run forge logs in Terminal.
- Send screenshot of error lines to Muse.
- Never send token or password in screenshot.

## Forge command not found
Node version may have changed.
Run nvm use 22, then forge --version.
Forge needs Node 22 or newer.

## Not logged in error
Run forge login on Mac.
Token stays on Mac. Never paste token in chat or repo.

## Judge link blocked
Production deploy must come first:
forge deploy --environment production
Then developer console, Distribution, Sharing.
Not Sharing within organization. Judges are outside.
Do not make a new install link after sharing.
A new link kills the old one.

## MCP breaks on live test
Cut MCP part, deploy again, ship clean Jira app.
Main prize door stays open. MCP is bonus only.
