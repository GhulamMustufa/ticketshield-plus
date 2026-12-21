// Named makeResolver export only. Default Resolver class breaks
// under Forge bundler: namespaceObject is not a constructor.
import { makeResolver } from '@forge/resolver';
import api, { route } from '@forge/api';
import { checkTicket, redactSecrets, buildVerdictComment, adfToText } from '../engine/check.js';

// Read the open Jira ticket. Title, description, comments, owner, due date.
// Comments are scanned too, because secrets are often pasted there.
// asApp means: app uses permissions granted at install.
// This works in panel and MCP. asUser can need extra consent.
async function readIssue(issueKey) {
  const response = await api
    .asApp()
    .requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary,description,comment,assignee,duedate`, {
      headers: { Accept: 'application/json' },
    });
  if (!response.ok) {
    throw new Error(`Could not read this ticket (status ${response.status}). Please try again.`);
  }
  const issue = await response.json();
  const fields = issue.fields || {};
  const descriptionText = adfToText(fields.description);
  const comments = fields.comment && Array.isArray(fields.comment.comments) ? fields.comment.comments : [];
  const commentsText = comments.map((comment) => adfToText(comment.body)).filter(Boolean).join('\n');
  return {
    issueKey,
    title: fields.summary || '',
    description: commentsText ? `${descriptionText}\n${commentsText}` : descriptionText,
    descriptionText,
    descriptionAdf: fields.description || null,
    commentsText,
    assignee: fields.assignee ? fields.assignee.displayName : '',
    dueDate: fields.duedate || '',
  };
}

function redactAdf(node) {
  if (!node || typeof node !== 'object') return { node, count: 0 };
  let count = 0;
  const copy = { ...node };
  if (typeof copy.text === 'string') {
    const masked = redactSecrets(copy.text);
    copy.text = masked.text;
    count += masked.count;
  }
  if (Array.isArray(copy.content)) {
    copy.content = copy.content.map((child) => {
      const result = redactAdf(child);
      count += result.count;
      return result.node;
    });
  }
  return { node: copy, count };
}

function issueKeyFromContext(context) {
  const key = context && context.extension && context.extension.issue && context.extension.issue.key;
  if (!key) throw new Error('No Jira ticket found. Open a ticket first, then press Check ticket.');
  return key;
}

export const handler = makeResolver({
  // Step 1: check only. Nothing is posted.
  async checkCurrentTicket({ context }) {
  const issue = await readIssue(issueKeyFromContext(context));
  const result = checkTicket(issue);
  // Only the masked text goes to the screen. The real secret never leaves the server.
  const masked = redactSecrets(issue.description);
  return {
    issueKey: issue.issueKey,
    title: issue.title,
    result,
    maskedDescription: masked.text,
    maskedCount: masked.count,
  };
  },

  // Step 2: human pressed Approve. Only now we post the comment.
  // We read and check the ticket again here, so the posted result is always true.
  async approveAndPost({ context }) {
  const issueKey = issueKeyFromContext(context);
  const issue = await readIssue(issueKey);
  const result = checkTicket(issue);
  const commentText = buildVerdictComment(result, issueKey);

  const body = {
    body: {
      type: 'doc',
      version: 1,
      content: commentText.split('\n').map((line) => ({
        type: 'paragraph',
        content: line ? [{ type: 'text', text: line }] : [],
      })),
    },
  };

  const response = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}/comment`, {
    method: 'POST',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!response.ok) {
    throw new Error(`Could not post the comment (status ${response.status}). Nothing was posted. Please try again.`);
  }
  return { posted: true, label: result.label };
  },

  // Human confirmed twice in panel. Replace secrets in description with ****.
  // Comments are not edited. Secret still must be cancelled by owner.
  async redactSecretInTicket({ context }) {
  const issueKey = issueKeyFromContext(context);
  const issue = await readIssue(issueKey);
  if (!issue.descriptionAdf) {
    return { redacted: false, message: 'No description to fix. If secret is in a comment, delete that comment text manually.' };
  }
  const result = redactAdf(issue.descriptionAdf);
  if (result.count === 0) {
    return { redacted: false, message: 'No secret found in description. If secret is in a comment, delete that comment text manually.' };
  }
  const response = await api.asApp().requestJira(route`/rest/api/3/issue/${issueKey}`, {
    method: 'PUT',
    headers: { Accept: 'application/json', 'Content-Type': 'application/json' },
    body: JSON.stringify({ fields: { description: result.node } }),
  });
  if (!response.ok) {
    throw new Error(`Could not fix description (status ${response.status}). Nothing was changed.`);
  }
  return {
    redacted: true,
    count: result.count,
    message: `Secret replaced with **** in description (${result.count}). Now cancel that key and make a new key.`,
  };
  },
});

// MCP tool. An AI agent can call the same check.
// Read only. Returns easy words. Never returns secret values.
export async function checkTicketMcp(payload) {
  const issueKey = payload && payload.issueKey;
  if (!issueKey) return 'Please give a Jira issue key, for example DEMO-1.';
  try {
    const issue = await readIssue(issueKey);
    const result = checkTicket(issue);
    return buildVerdictComment(result, issueKey);
  } catch (error) {
    return `Could not check ${issueKey}. ${error.message}`;
  }
}
