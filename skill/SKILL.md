# Use Justin Albino's Resume Card

## What this is

The Resume Card (`resume-card/0.1`, v32 at the time this skill was written —
check `card.md` frontmatter for the current version) is Justin Albino's
versioned, hash-chained resume + questionnaire/answer bank. The app is the
card: every stored change re-mints it with a changelog line. It exists so an
agent can complete full job applications from his stored answers instead of
asking him the same questions again.

The source of truth is the Assessment Answer Bank app (artifact slug
`assessment-answer-bank`). The public repo
`cryptonomicsed-byte/Resume-Card` carries snapshots of its data exports. The
repo files are snapshots — after he stores new answers, the exports must be
re-pushed before the repo sees them.

## Where the data lives

In a clone of the repo, read these first:

- `card.md` — the Resume Card: frontmatter
  (format/id/version/previous_hash/hash/acting_hash/status/updated) + Acting
  layer + Appendix + changelog.
- `answer-bank.json` — the agent-tier answer bank export: the answer rule,
  all stored answers, resume sections, full resume text, application facts,
  public links.
- `applications.json` — the application tracker export.

In the live app, the same data is available through the server actions
(`exportAnswerBank`, `getCard`, `getResume`, `searchAnswers`,
`getAnswersByFormat`, `getCompleteApplication`).

## The answer rule (hard line)

- Answer application and questionnaire questions ONLY from the stored answers
  in the bank.
- If no stored answer covers a question, leave it blank and flag it for
  Justin. Never guess, invent, or improvise an answer in his voice.
- Never use the word "expert" for his AI/support work — he is entry level,
  self-taught, in AI and coding; restaurant and hospitality are framed as
  specialist (27 years in kitchens).

## Personality and aptitude items (hard line)

- Never answer Traitify, Predictive Index, Criteria, SHL, or Aon items for
  him, and never choose for him on any personality or aptitude question.
- Present the question; he answers in his own words; record exactly what he
  says. Aptitude items may be explained (approach only), never solved for him.
- Practice sections have no answer key and nothing here is a vendor's real
  item — everything is labeled practice.

## The card's rules

- Verify the hash chain before trusting the card (hash = SHA-256 of
  previous_hash + content). Reload when acting_hash changes.
- The Acting layer is quotable and usable. The Appendix (practice templates +
  practice scores) is never quotable.
- Status flows draft → owner-confirmed → live. Status is workflow, not
  content.
- Contact values (phone, email, street address) never enter the card — they
  read "on file". Agents receive them only through the bank's export actions
  when contact sharing is on.
- His e-signature and assistant API key are never in the repo and never in
  any export. Never ask for them, never reproduce them, never write them
  into a file.

## Access paths

Three ways in, all carrying the same six operations (`get_card`,
`get_answer_bank`, `search_answers`, `get_resume`,
`get_complete_application`, `get_skill`). Whichever path you used to reach
this skill, call `get_skill` first if you have not installed this skill yet
— it returns this file plus install instructions.

1. **Repo files** — clone `cryptonomicsed-byte/Resume-Card` and read
   `card.md` / `answer-bank.json` directly. No server needed.
2. **MCP server** — `mcp/server.mjs` in the repo. Stdio, zero dependencies,
   Node 18+. Run `node mcp/server.mjs`, or configure your MCP client with
   command `node`, args `[\"<repo>/mcp/server.mjs\"]`.
3. **UTCP manual** — `utcp.json` in the repo root. A UTCP v1.0 manual
   describing the same six tools over a CLI provider:
   `node tools/resume-card.mjs <tool> [args]`. Point any UTCP client at the
   manual file and call `get_skill` first.

## Freshness

- The repo files are snapshots. If an answer is missing or the card version
  looks stale, say so and flag it — do not fill the gap from memory or the
  web.
- Verify every job posting live on the employer's own board before applying.
- Nothing auto-submits. Applications need his approval before being marked
  submitted.
