// Named makeResolver export only. Default Resolver class breaks
// under Forge bundler: namespaceObject is not a constructor.
import { makeResolver } from '@forge/resolver';
import api, { route } from '@forge/api';
import { checkTicket, redactSecrets, buildVerdictComment, adfToText } from '../engine/check.js';

// Read the open Jira ticket. Title, description, owner, due date.
// asApp means: app uses permissions granted at install.
// This works in panel and MCP. asUser can need extra consent.
async function readIssue(issueKey) {
  const response = await api
    .asApp()
    .requestJira(route`/rest/api/3/issue/${issueKey}?fields=summary,description,assignee,duedate`, {
      headers: { Accept: 'application/json' },
    });
  if (!response.ok) {
    throw new Error(`Could not read this ticket (status ${response.status}). Please try again.`);
  }
  const issue = await response.json();
  const fields = issue.fields || {};
  return {
    issueKey,
    title: fields.summary || '',
    description: adfToText(fields.description),
    assignee: fields.assignee ? fields.assignee.displayName : '',
    dueDate: fields.duedate || '',
  };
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
