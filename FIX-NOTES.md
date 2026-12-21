# TicketShield panel fix — easy words
Made 22 Dec 2026, early morning KL.

## Problem
Panel showed in Jira KAN-1, but stayed on grey loading bars.
No Check ticket button appeared.

## Fix in this patch
- Panel now uses only basic UI Kit parts: Stack, Text, Button.
- Removed old/risky parts: Strong, Lozenge, SectionMessage, Spinner, Inline, Heading.
  Strong is marked old UI Kit 1 in the current Forge package.
- Forge package versions are now fixed numbers, not "latest".
- Tests still pass 17/17.

## Important
- This patch has NO manifest.yml on purpose.
  Your manifest now has the real app id from forge register.
  Do not overwrite it. Do not run forge register again.
- Unzip patch inside your ticketshield-plus folder. Replace 2 files only:
  package.json and src/frontend/index.jsx

## Then run in Terminal
npm install
npm test
forge lint
forge deploy
forge install --upgrade

Choose Jira and ghulammustafamf.atlassian.net if asked.
Then refresh KAN-1 and check panel again.
