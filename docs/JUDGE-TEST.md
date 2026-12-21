# Judge test — easy steps
Fake data only. Never use a real secret key.

## Ticket 1 — red
Summary: Fix payment bug
Description: Payment fails for some users.
api_key = FAKE-TEST-KEY-1234567890
Assignee: empty. Due date: empty.
Press Check ticket.
Expected: Do not start, with easy reasons and fix lines.
Press Show safe preview.
Expected: safe preview shows secret as ****.
Real fake value must not show in preview or comment.

## Ticket 2 — yellow
Summary: Improve dashboard
Description: Make it better please.
Assignee: empty. Due date: empty.
Press Check ticket.
Expected: Check first, with easy fix lines.

## Ticket 3 — green
Summary: Add export button to reports page
Description: Users need CSV export. Acceptance criteria:
button downloads a CSV with all visible rows.
Done when QA verifies the file opens in Excel.
Assignee: Ghulam Mustafa. Due date: 30 Dec 2026.
Press Check ticket.
Expected: Safe to start. No problems found.

## Ticket 4 — fixed, video ending
Summary: Fix payment bug for card checkout
Description: Payment fails when card name has a space.
Secret key was removed and cancelled. Acceptance criteria:
card payment works with a space in the name.
Done when QA pays with a test card and sees success.
Assignee: Ghulam Mustafa. Due date: 30 Dec 2026.
Press Check ticket.
Expected: Safe to start.

## Approve and post test
On Ticket 1, press Approve and post.
Expected: comment appears only after your click.
Comment must not contain the secret value.
