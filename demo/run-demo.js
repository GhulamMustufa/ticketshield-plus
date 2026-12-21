// Local demo. No Jira needed. Run: npm run demo
// Shows the same check judges will see in Jira, on 4 fake tickets.
import { readFileSync } from 'node:fs';
import { checkTicket, redactSecrets } from '../src/engine/check.js';

const tickets = JSON.parse(readFileSync(new URL('./tickets.json', import.meta.url), 'utf8'));
let ok = 0;

for (const ticket of tickets) {
  const result = checkTicket(ticket);
  const pass = result.verdict === ticket.expected;
  if (pass) ok += 1;
  console.log(`\n${ticket.key} ${ticket.name}: ${result.label} (${result.verdict}) expected ${ticket.expected} ${pass ? 'OK' : 'FAIL'}`);
  for (const item of result.findings) {
    console.log(`  - ${item.reason}`);
    console.log(`    Fix: ${item.fix}`);
  }
  if (result.hasSecret) {
    console.log(`  Safe preview: ${redactSecrets(ticket.description).text}`);
  }
}

console.log(`\nDemo result: ${ok}/${tickets.length} tickets gave the expected answer.`);
if (ok !== tickets.length) process.exit(1);
