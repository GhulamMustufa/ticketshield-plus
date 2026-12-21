# TicketShield Plus — smart check
Easy words. Checked 21 Dec 2026.
Verdict: **KEEP the idea. Sharpen the story. Do not pivot.**

## 1. Official Atlassian examples — our build matches
Checked official Forge docs, not random repos.
- Jira panel: our `jira:issuePanel`, resource main, resolver function,
  render native, title, icon, and `src/frontend/index.jsx` path match
  the official Jira issue panel template shape.
- MCP: our `rovo:mcp` key, name (under 30 letters), tools list,
  `action` with `actionVerb: GET`, issueKey input, and function handler
  match the official Rovo MCP hello-world and Jira-issue MCP examples.
- Scopes: `read:jira-work` to read the ticket,
  `write:jira-work` to post the comment only after human approve.
- Forge CLI: need version 13.3.0 or higher for `rovo:mcp`.
- App id: placeholder is correct for now. Real id comes from
  `forge create` or `forge register` with Ghulam's login.
  Format is `ari:cloud:ecosystem::app/` + app id.

### Gap found and fixed
- Official docs: from 5 Jan 2027, `rovo:mcp` apps must have
  `app.rovo` info (tag, description, keywords) or deploy can block.
  Judging runs in January, so we added it now to `manifest.yml`.
  Tag `tshield`, short description, 3 keywords, all inside size limits.

### Still pending, honest
- Not run on live Forge yet. First deploy may need small fixes.
- `package.json` uses `latest` for Forge packages.
  After `npm install`, keep the lock file so versions stay fixed.
- No code was copied from examples. We used official docs structure only,
  so no licence problem from copied code.

Sources:
- https://developer.atlassian.com/platform/forge/build-a-hello-world-app-in-jira/
- https://developer.atlassian.com/platform/forge/build-a-hello-world-rovo-mcp/
- https://developer.atlassian.com/platform/forge/read-jira-issues-with-a-rovo-mcp-tool/
- https://developer.atlassian.com/platform/forge/manifest-reference/modules/rovo-mcp/
- https://developer.atlassian.com/platform/forge/manifest-reference/#rovo

## 2. Past winners — what judges rewarded
Codegeist 2025 first places: Secure Notes for Jira (Software Teams),
Frank (Business Teams), FleetOps (Specialized Industries).
Pattern: one clear user, one real pain, deep Atlassian fit,
safety or permission angle, bonus track too.
Secure Notes won on sensitive info inside Jira, so we must not copy it.
Our angle is different: check before work starts.

Applied to our files:
- README now has easy “How it works” steps, one screen, 2-minute judge test.
- README now lists 5 screenshots to take after live install.
- Submission now has one sharp difference line (see below).
- Video plan already fits: red, hide, fix, green, human approve, MCP.

Sources:
- https://www.atlassian.com/blog/development/meet-the-winners-of-codegeist-2025-atlassian-williams-racing-edition
- https://codegeistxawr.devpost.com/project-gallery

## 3. Idea saturation — crowded in parts, fresh as a mix
Search index only, so counts are estimates. Full entry list is UNKNOWN
until Devpost gallery is public. Checked 21 Dec 2026.

- Secret scanning alone is crowded and mature.
  Marketplace already has Secret Sentinel (240+ secret formats,
  version 2.23.0, 9 Dec 2026), LeakRadar, and ZeroLeak DLP for Jira.
  So never say “first secret scanner for Jira.” That claim is false.
- Codegeist 2026 security entries are already public on GitHub,
  for example SVA-Forge Guard (created 3 Dec 2026),
  SentinelForge (created 19 Nov 2026), ChangeProof, and RungGate.
  Most are heavy: many tools, dashboards, audit engines.
- AI ticket summarizer / triage is also crowded.
  GitHub codegeist topic showed 182 public repos, with triage and
  summarizer style entries. We are not a summarizer. Good.

Our fresh mix: safety + readiness in one pre-work verdict.
Secret, AI trick text, risky link, plus done rules, owner, due date.
Easy words, one click, human approve, same check for AI agents by MCP.
No heavy dashboard. Judge understands in 30 seconds.

Sharp line for submission:
“Not another secret scanner and not a ticket summarizer: one pre-work
verdict that joins safety with readiness, in easy words, with human
approve before anything posts.”

Sources:
- https://marketplace.atlassian.com/apps/1051006300/secret-sentinel-password-api-key-pii-scanner-for-jira
- https://leakradar.radrly.com/
- https://github.com/Eric-Cqc/changeproof-codegeist
- https://glama.ai/mcp/servers/Gong-shijie/runggate-mcp-governor

## Tests and safety
- Tests run before and after the manifest fix: 17/17 pass.
- Secret scan: only clearly fake demo values. No real keys.
- Nothing pushed, deployed, registered, or submitted in this check.

## Next step
Ghulam login steps stay first: Devpost join, free Atlassian developer
site, Forge login, deploy, install, judge test, video, submit
Tue 22 Dec by 10:00 PM KL. Cut rule stays: if MCP breaks live,
remove MCP parts and ship clean Forge + Jira app for the main prize.
