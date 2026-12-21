import React, { useState } from 'react';
import ForgeReconciler, { Button, Stack, Text } from '@forge/react';
import { invoke } from '@forge/bridge';

// TicketShield Plus panel. Easy words everywhere.
// Basic UI Kit parts only: Stack, Text, Button.
// One flow: Check ticket -> see result -> hide secret -> human approves -> post.

const App = () => {
  const [state, setState] = useState('idle');
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [showMasked, setShowMasked] = useState(false);
  const [confirmRedact, setConfirmRedact] = useState(false);
  const [redactMessage, setRedactMessage] = useState('');

  const runCheck = async () => {
    setState('loading');
    setError('');
    setShowMasked(false);
    setConfirmRedact(false);
    setRedactMessage('');
    try {
      const reply = await invoke('checkCurrentTicket');
      setData(reply);
      setState('done');
    } catch (err) {
      setError('We could not check this ticket. Please press Check ticket again.');
      setState('error');
    }
  };

  const approveAndPost = async () => {
    setState('posting');
    setError('');
    try {
      await invoke('approveAndPost');
      setState('posted');
    } catch (err) {
      setError('We could not post the comment. Nothing was posted. Please try again.');
      setState('done');
    }
  };

  const redactSecret = async () => {
    if (!confirmRedact) {
      setConfirmRedact(true);
      return;
    }
    setError('');
    try {
      const reply = await invoke('redactSecretInTicket');
      setRedactMessage(reply.message || 'Done.');
      setConfirmRedact(false);
    } catch (err) {
      setError('We could not fix the description. Nothing was changed.');
      setConfirmRedact(false);
    }
  };

  const result = data ? data.result : null;

  return (
    <Stack space="space.150">
      <Text>TicketShield Plus</Text>
      <Text>
        One click checks this ticket before work starts. It looks for secret keys,
        AI trick text, risky links, and missing done rules.
      </Text>

      {state === 'idle' && (
        <Stack space="space.100">
          <Text>Press the button to check this ticket. Nothing is posted until you approve.</Text>
          <Button appearance="primary" onClick={runCheck}>Check ticket</Button>
        </Stack>
      )}

      {(state === 'loading' || state === 'posting') && (
        <Text>{state === 'loading' ? 'Checking this ticket...' : 'Posting your approved comment...'}</Text>
      )}

      {state === 'error' && (
        <Stack space="space.100">
          <Text>Something went wrong. {error}</Text>
          <Button appearance="primary" onClick={runCheck}>Check ticket</Button>
        </Stack>
      )}

      {(state === 'done' || state === 'posted') && result && (
        <Stack space="space.150">
          <Text>
            {result.icon} {result.label}. {result.counts.red} serious problem{result.counts.red === 1 ? '' : 's'},{' '}
            {result.counts.yellow} thing{result.counts.yellow === 1 ? '' : 's'} to check first.
          </Text>
          <Text>Readiness score: {result.score}/100</Text>

          {result.findings.length === 0 && (
            <Text>Safe to start. No problems found. Clear task, owner set, no secrets, no risky links.</Text>
          )}

          {result.findings.map((item) => (
            <Stack key={item.code} space="space.050">
              <Text>{item.level === 'red' ? '🔴 Serious: ' : '🟡 Check first: '}{item.reason}</Text>
              <Text>Fix: {item.fix}</Text>
            </Stack>
          ))}

          {result.hasSecret && (
            <Stack space="space.100">
              <Button onClick={() => setShowMasked(!showMasked)}>
                {showMasked ? 'Hide safe preview' : 'Show safe preview'}
              </Button>
              <Button onClick={redactSecret}>
                {confirmRedact ? 'Tap again to replace secret with ****' : 'Fix secret in description'}
              </Button>
              {redactMessage ? <Text>{redactMessage}</Text> : null}
              {showMasked && (
                <Stack space="space.050">
                  <Text>
                    Safe preview. Secrets are hidden as **** here. This does not fix
                    the ticket. Please remove the secret from the ticket, cancel that
                    key, and make a new key.
                  </Text>
                  <Text>{data.maskedDescription || 'No description text on this ticket.'}</Text>
                </Stack>
              )}
            </Stack>
          )}

          {state === 'done' && (
            <Stack space="space.100">
              <Text>Nothing is posted yet. Only post when you are happy with this result.</Text>
              <Button appearance="primary" onClick={approveAndPost}>Approve and post</Button>
              <Button onClick={runCheck}>Check again</Button>
              {error ? <Text>{error}</Text> : null}
            </Stack>
          )}

          {state === 'posted' && (
            <Stack space="space.100">
              <Text>Posted. The result is now a comment on this ticket. You approved it before posting.</Text>
              <Button onClick={runCheck}>Check again</Button>
            </Stack>
          )}
        </Stack>
      )}
    </Stack>
  );
};

ForgeReconciler.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
);
