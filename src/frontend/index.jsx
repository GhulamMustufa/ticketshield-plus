import React, { useState } from 'react';
import ForgeReconciler, {
  Button,
  Heading,
  Inline,
  Lozenge,
  SectionMessage,
  Spinner,
  Stack,
  Strong,
  Text,
} from '@forge/react';
import { invoke } from '@forge/bridge';

// TicketShield Plus panel. Easy words everywhere.
// One flow: Check ticket -> see result -> hide secret -> human approves -> post.

const LOZENGE = {
  green: 'success',
  yellow: 'inprogress',
  red: 'removed',
};

const App = () => {
  const [state, setState] = useState('idle'); // idle, loading, done, posting, posted, error
  const [data, setData] = useState(null);
  const [error, setError] = useState('');
  const [showMasked, setShowMasked] = useState(false);

  const runCheck = async () => {
    setState('loading');
    setError('');
    setShowMasked(false);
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

  const result = data ? data.result : null;

  return (
    <Stack space="space.150">
      <Heading size="medium">TicketShield Plus</Heading>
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
        <Inline space="space.100" alignBlock="center">
          <Spinner />
          <Text>{state === 'loading' ? 'Checking this ticket...' : 'Posting your approved comment...'}</Text>
        </Inline>
      )}

      {state === 'error' && (
        <Stack space="space.100">
          <SectionMessage appearance="error" title="Something went wrong">
            <Text>{error}</Text>
          </SectionMessage>
          <Button appearance="primary" onClick={runCheck}>Check ticket</Button>
        </Stack>
      )}

      {(state === 'done' || state === 'posted') && result && (
        <Stack space="space.150">
          <Inline space="space.100" alignBlock="center">
            <Lozenge appearance={LOZENGE[result.verdict]}>{result.label}</Lozenge>
            <Text>
              {result.counts.red} serious problem{result.counts.red === 1 ? '' : 's'},{' '}
              {result.counts.yellow} thing{result.counts.yellow === 1 ? '' : 's'} to check first.
            </Text>
          </Inline>

          {result.findings.length === 0 && (
            <SectionMessage appearance="success" title="Safe to start">
              <Text>No problems found. Clear task, owner set, no secrets, no risky links.</Text>
            </SectionMessage>
          )}

          {result.findings.map((item) => (
            <Stack key={item.code} space="space.050">
              <Text>
                <Strong>{item.level === 'red' ? 'Serious: ' : 'Check first: '}</Strong>
                {item.reason}
              </Text>
              <Text>Fix: {item.fix}</Text>
            </Stack>
          ))}

          {result.hasSecret && (
            <Stack space="space.100">
              <Button onClick={() => setShowMasked(!showMasked)}>
                {showMasked ? 'Hide the safe preview' : 'Hide secret'}
              </Button>
              {showMasked && (
                <Stack space="space.050">
                  <Text>
                    <Strong>Safe preview.</Strong> Secrets are hidden as **** here.
                    This does not fix the ticket. Please remove the secret from the
                    ticket, cancel that key, and make a new key.
                  </Text>
                  <Text>{data.maskedDescription || 'No description text on this ticket.'}</Text>
                </Stack>
              )}
            </Stack>
          )}

          {state === 'done' && (
            <Stack space="space.100">
              <Text>Nothing is posted yet. Only post when you are happy with this result.</Text>
              <Inline space="space.100">
                <Button appearance="primary" onClick={approveAndPost}>Approve and post</Button>
                <Button onClick={runCheck}>Check again</Button>
              </Inline>
              {error ? <Text>{error}</Text> : null}
            </Stack>
          )}

          {state === 'posted' && (
            <Stack space="space.100">
              <SectionMessage appearance="success" title="Posted">
                <Text>The result is now a comment on this ticket. You approved it before posting.</Text>
              </SectionMessage>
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
