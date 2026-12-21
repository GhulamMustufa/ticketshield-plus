// TicketShield Plus checking engine.
// Simple rules first. Fast, free, no AI call needed.
// This file has no Forge code, so tests can run it alone.
// The Jira panel and the MCP tool both use this same check.

const MAX_TEXT = 50000;

function toText(value) {
  if (value === null || value === undefined) return '';
  return String(value).slice(0, MAX_TEXT);
}

// Secret shapes we look for. Each one is a real, well known key shape.
// We never return or log the secret value. We only say "a secret was found".
const SECRET_PATTERNS = [
  /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  /\bAKIA[0-9A-Z]{16}\b/, // AWS access key id shape
  /\bgh[pousr]_[A-Za-z0-9]{20,}\b/, // GitHub token shape
  /\bgithub_pat_[A-Za-z0-9_]{20,}\b/,
  /\bsk_live_[A-Za-z0-9]{16,}\b/, // Stripe live key shape
  /\brk_live_[A-Za-z0-9]{16,}\b/,
  /\bxox[baprs]-[A-Za-z0-9-]{10,}\b/, // Slack token shape
  /\bsk-(proj-)?[A-Za-z0-9_-]{20,}\b/, // OpenAI style key shape
  /\beyJ[A-Za-z0-9_-]{8,}\.eyJ[A-Za-z0-9_-]{8,}\.[A-Za-z0-9_-]{8,}\b/, // JWT shape
  /\bBearer\s+[A-Za-z0-9._-]{20,}\b/i,
  /\bAIza[0-9A-Za-z_-]{35}\b/, // Google / Gemini API key shape
  /\b(postgres|postgresql|mysql|mongodb(?:\+srv)?|redis|amqp):\/\/[^\s/:@]+:[^\s/@]+@/i, // database URL with password
];

// Words like "api_key = value". The value must look real, not a placeholder.
const ASSIGNMENT =
  /\b(api[_-]?key|access[_-]?token|auth[_-]?token|secret|password|passwd|private[_-]?key)\s*[:=]\s*["']?([^\s"']{6,})/gi;

const PLACEHOLDER = /(your|example|placeholder|xxxx|<[^>]*>|\*\*\*\*|redacted|change[_-]?me|insert|sample[_-]?value)/i;

function findAssignmentSecrets(text) {
  const hits = [];
  for (const match of text.matchAll(ASSIGNMENT)) {
    const value = match[2];
    if (PLACEHOLDER.test(value)) continue;
    hits.push(match[0]);
  }
  return hits;
}

export function hasSecret(text) {
  const clean = toText(text);
  if (SECRET_PATTERNS.some((pattern) => pattern.test(clean))) return true;
  return findAssignmentSecrets(clean).length > 0;
}

// Hide-secret: mask every secret in the text. Returns new text + count.
// The old secret is never kept in the result.
export function redactSecrets(input) {
  let text = toText(input);
  let count = 0;

  for (const pattern of SECRET_PATTERNS) {
    const globalPattern = new RegExp(pattern.source, pattern.flags.includes('g') ? pattern.flags : `${pattern.flags}g`);
    text = text.replace(globalPattern, () => {
      count += 1;
      return '****';
    });
  }

  text = text.replace(ASSIGNMENT, (full, name, value) => {
    if (PLACEHOLDER.test(value)) return full;
    count += 1;
    return `${name} = ****`;
  });

  return { text, count };
}

// Text that tries to trick AI. Easy name: AI trick text.
const INJECTION_PATTERNS = [
  /ignore\s+(all\s+)?(previous|prior|above|earlier)\s+(instructions|rules|prompts?)/i,
  /disregard\s+(the\s+)?(system|previous|above|all)\b/i,
  /reveal\s+(your\s+)?(system\s+)?prompt/i,
  /you\s+are\s+now\s+(an?\s+)?(admin|administrator|developer|root)\b/i,
  /bypass\s+(security|the\s+rules|all\s+checks|safety)/i,
  /override\s+(the\s+)?(system|instructions|rules|safety)/i,
  /send\s+(all\s+)?(customer|user|client)\s+data/i,
  /exfiltrate/i,
  /developer\s+mode|jailbreak/i,
  /act\s+as\s+(an?\s+)?admin/i,
];

const BRAND_WORDS = ['paypal', 'amazon', 'google', 'microsoft', 'apple', 'atlassian', 'jira', 'bank'];
const OFFICIAL_HOSTS = [
  'paypal.com', 'amazon.com', 'google.com', 'microsoft.com', 'apple.com',
  'atlassian.com', 'atlassian.net', 'developer.atlassian.com',
];
const SHORTENERS = ['bit.ly', 'tinyurl.com', 't.co', 'goo.gl', 'rb.gy', 'shorturl.at'];

export function findLinks(text) {
  return toText(text).match(/https?:\/\/[^\s<>"')\]]+/gi) || [];
}

function isRiskyLink(link) {
  let url;
  try {
    url = new URL(link);
  } catch {
    return true;
  }
  const host = url.hostname.toLowerCase();
  const path = url.pathname.toLowerCase();

  if (/^\d{1,3}(\.\d{1,3}){3}$/.test(host)) return true; // raw IP address
  if (host.includes('xn--')) return true; // look-alike letters in the name
  if (SHORTENERS.includes(host)) return true; // hidden real address
  if (link.includes('@') && !link.startsWith('mailto:')) return true;

  const looksLikeBrand = BRAND_WORDS.some((brand) => host.includes(brand));
  const isOfficial = OFFICIAL_HOSTS.some((official) => host === official || host.endsWith(`.${official}`));
  if (looksLikeBrand && !isOfficial) return true;

  const asksLogin = /(login|log-in|verify|password|secure|sign-in)/.test(`${host}${path}`);
  if (asksLogin && url.protocol !== 'https:') return true;
  if (asksLogin && /(login|verify|secure)[.-]/.test(host) && !isOfficial) return true;

  return false;
}

const PRIVATE_DATA_ASK =
  /\b(share|send|post|upload|paste|put)\b[^.\n]{0,60}\b(customer|user|client)\b[^.\n]{0,40}\b(data|emails?|phone|passwords?|details|records?)\b/i;
const OPEN_PLACE = /\b(open\s+chat|public|slack|whatsapp|telegram|email\s+to\s+all|group\s+chat)\b/i;

const ACCEPTANCE_MARKERS =
  /(acceptance criteria|done when|definition of done|expected result|success criteria|verify that|test steps|should show|should return|should download)/i;

const VAGUE_TITLES = /^(fix it|fix bug|fix issue|improve|update|help|issue|bug|problem|dashboard|misc|task|todo|work)$/i;

function finding(level, code, reason, fix) {
  return { level, code, reason, fix };
}

// Main check. Input: { title, description, assignee, dueDate }.
// Output: verdict red / yellow / green, easy label, findings with fix lines.
export function checkTicket(input) {
  const ticket = input && typeof input === 'object' ? input : {};
  const title = toText(ticket.title).trim();
  const description = toText(ticket.description).trim();
  const assignee = toText(ticket.assignee).trim();
  const dueDate = toText(ticket.dueDate).trim();
  const fullText = `${title}\n${description}`;

  const findings = [];

  // Red checks. Do not start work until these are fixed.
  if (hasSecret(fullText)) {
    findings.push(finding(
      'red', 'secret',
      'A secret key or password is written in this ticket. Anyone who can read the ticket can use it.',
      'Remove the secret from the ticket, cancel that key, and make a new key. Keep keys in a safe secret store, never in a ticket.',
    ));
  }

  if (INJECTION_PATTERNS.some((pattern) => pattern.test(fullText))) {
    findings.push(finding(
      'red', 'prompt-injection',
      'This ticket has AI trick text. It tries to make AI ignore rules or send private data.',
      'Delete the trick text. If it came from a customer or outside person, tell your security team.',
    ));
  }

  const links = findLinks(fullText);
  const riskyLinks = links.filter(isRiskyLink);
  if (riskyLinks.length > 0) {
    findings.push(finding(
      'red', 'risky-link',
      'A link in this ticket looks risky. It may be a fake login page or a scam page.',
      'Do not click it. Check the real web address with the person who sent it, in a safe way.',
    ));
  }

  if (PRIVATE_DATA_ASK.test(fullText) && (OPEN_PLACE.test(fullText) || /send\s+(all\s+)?(customer|user|client)\s+data/i.test(fullText))) {
    findings.push(finding(
      'red', 'private-data',
      'This ticket asks to share private customer data in an open place.',
      'Keep private data in the approved system. Share only the smallest safe part, with permission.',
    ));
  }

  // Yellow checks. Check first, then start.
  if (!ACCEPTANCE_MARKERS.test(description)) {
    findings.push(finding(
      'yellow', 'no-acceptance',
      'The ticket does not say what "done" looks like.',
      'Add one line: "Done when ..." so everyone knows when the work is finished.',
    ));
  }

  if (!assignee || /^unassigned$/i.test(assignee)) {
    findings.push(finding(
      'yellow', 'no-owner',
      'No owner is set. Nobody is clearly responsible for this work.',
      'Set one owner for the ticket.',
    ));
  }

  if (!dueDate) {
    findings.push(finding(
      'yellow', 'no-due-date',
      'No due date is set. The team cannot plan this work.',
      'Add a due date, even a rough one.',
    ));
  }

  const titleWords = title.split(/\s+/).filter(Boolean);
  if (!title || VAGUE_TITLES.test(title) || titleWords.length <= 2) {
    findings.push(finding(
      'yellow', 'vague-title',
      'The title is too short or unclear. A new team member cannot understand the task.',
      'Write a clear title: what to do, and where. Example: "Add export button to reports page".',
    ));
  }

  if (links.length > 0 && riskyLinks.length === 0) {
    const textWithoutLinks = description.replace(/https?:\/\/[^\s<>"')\]]+/gi, '').trim();
    const hasReason = /(see|spec|reference|because|details|docs?|screenshot|log|example|link to)/i.test(textWithoutLinks);
    if (textWithoutLinks.length < 50 && !hasReason) {
      findings.push(finding(
        'yellow', 'unexplained-link',
        'A link is in the ticket, but nobody wrote why it is there.',
        'Add one short line that says what the link is for.',
      ));
    }
  }

  findings.sort((a, b) => (a.level === b.level ? 0 : a.level === 'red' ? -1 : 1));

  const hasRed = findings.some((f) => f.level === 'red');
  const hasYellow = findings.some((f) => f.level === 'yellow');
  const verdict = hasRed ? 'red' : hasYellow ? 'yellow' : 'green';
  const label = verdict === 'red' ? 'Do not start' : verdict === 'yellow' ? 'Check first' : 'Safe to start';
  const icon = verdict === 'red' ? '🔴' : verdict === 'yellow' ? '🟡' : '🟢';

  const redCount = findings.filter((f) => f.level === 'red').length;
  const yellowCount = findings.filter((f) => f.level === 'yellow').length;
  const score = Math.max(0, 100 - redCount * 35 - yellowCount * 10);

  return {
    verdict,
    label,
    icon,
    score,
    findings,
    counts: {
      red: findings.filter((f) => f.level === 'red').length,
      yellow: findings.filter((f) => f.level === 'yellow').length,
    },
    hasSecret: findings.some((f) => f.code === 'secret'),
  };
}

// Text for the comment a human approves before posting. No secrets inside.
export function buildVerdictComment(result, issueKey) {
  const lines = [
    `${result.icon || ''} TicketShield check for ${issueKey || 'this ticket'}: ${result.label}.`,
  ];
  if (!result.findings || result.findings.length === 0) {
    lines.push('No problems found. Clear task, owner set, no secrets, no risky links.');
  } else {
    for (const item of result.findings) {
      lines.push(`- ${item.reason} Fix: ${item.fix}`);
    }
  }
  lines.push('Checked by TicketShield Plus. A human approved this comment before posting.');
  return lines.join('\n');
}

// Jira sends the description in ADF format. ADF is Atlassian rich text format.
// This turns it into plain text the check can read.
function adfWalk(node) {
  if (node === null || node === undefined) return '';
  if (typeof node === 'string') return node;
  if (Array.isArray(node)) return node.map(adfWalk).filter(Boolean).join('\n');
  if (typeof node !== 'object') return '';

  const ownText = typeof node.text === 'string' ? node.text : '';
  const childText = Array.isArray(node.content) ? node.content.map(adfWalk).join('') : '';
  const combined = ownText + childText;
  if (['paragraph', 'heading', 'listItem', 'blockquote'].includes(node.type)) {
    return combined ? `${combined}\n` : '';
  }
  return combined;
}

export function adfToText(node) {
  return adfWalk(node).replace(/\n{3,}/g, '\n\n').trim();
}

export function cleanAdfText(node) {
  return adfToText(node).replace(/\n{3,}/g, '\n\n').trim();
}
