# Resume Card — Assessment Answer Bank

A resume + questionnaire/answer bank in one app, built for Justin Albino.
The app **is the card**: a card-protocol/SID-inspired, versioned, hash-chained
resume card that any agent can read and work from — so agents can complete
full job applications from his stored answers instead of asking him the same
questions again.

> **Public by the owner's choice.** The seed data in
> `server/src/seed-data.ts` contains his resume details (name, address, phone,
> email, job history). His live answers are also published here as exports —
> `card.md`, `answer-bank.json`, `applications.json` (see Agent data below) —
> so any agent cloning this repo can work from them. His e-signature and
> assistant API key still live only in the app database and are never in this
> repo.

## What it does

- **Resume card (`resume-card/0.1`)** — generated server-side from all stored
  data on every mutation (re-mint on content-hash change). Frontmatter:
  format/id/version/previous_hash/hash/acting_hash/status/updated. Acting layer
  in `RESUME.md`; Appendix (practice templates + practice scores) is never
  quotable. Contact values never enter the card. Status flows
  draft → owner-confirmed → live.
- **Questionnaire / answer bank** — practice-format sections modeled on
  Traitify, Predictive Index, Criteria (CCAT/CBST), SHL, and Aon G.A.T.E.,
  plus Video Interview, Game-Based Assessment, Work Samples & Simulations,
  Written Answers, and Phone Screen. Everything is labeled practice; no vendor
  publishes its live item bank, and nothing here is a vendor's real item.
  Personality sections have no answer key.
- **Application tracker** — applications pipeline with a server-side review
  gate: `submitted` requires prior approval. Nothing auto-submits.
- **E-signature + unified approval queue** — Documenso-style: signature
  captured once in-app; documents prepared, then approved/rejected in one
  queue with applications; approval seals a PDF (certificate page, content
  SHA-256, card version + acting hash).
- **Interview question bank** — by role type, each with a STAR prompt grounded
  in his stored history.
- **Tailored-resume generator** — renders a downloadable PDF in the client.
- **Project Library** — link inventory of 23 free project courses.
- **In-app LLM assistant** — Assistant tab: talk to the card by voice or text.
  Model selectable in settings (DeepSeek default, plus OpenAI, local Ollama,
  or a custom endpoint); bring-your-own key, stored only in the app's settings
  table, never returned to clients/agents. Falls back to a built-in model and
  always names the model that ran.
- **Agent access** — the server actions below double as the agent API
  (`exportAnswerBank`, `getCompleteApplication`, `getAnswersByFormat`, …).
  Every export carries an `answerRule`: answer only from stored answers;
  blank + flag when uncovered — never invent.

**Hard line, enforced in server code:** the assistant can never answer
personality (Traitify / Predictive Index) or aptitude items for him. It
presents the question; he answers by tapping or speaking, and his exact words
are what get stored.

## Agent access: skill, MCP server, UTCP manual

Three ways for another agent to use this card — all three carry the same
`get_skill` bootstrap: call it first and it returns the full skill plus
install instructions, so the agent creates a persistent skill for itself.

- **Skill** — `skill/SKILL.md`. The working instructions: the answer rule,
  the personality/aptitude hard line, the contact gate, and the three access
  paths. Copy it wherever your host loads skills.
- **MCP server** — `mcp/server.mjs`. Stdio, zero dependencies (Node 18+).
  Configure your client with command `node`, args
  [`<clone>/mcp/server.mjs`]. Tools: `get_card`, `get_answer_bank`,
  `search_answers`, `get_resume`, `get_complete_application`, `get_skill`.
- **UTCP manual** — `utcp.json` (UTCP v1.0). Same six tools over a CLI
  provider (`node tools/resume-card.mjs <tool>`). Set the `repo_root`
  variable to your clone path, point a UTCP client at the manual, and call
  `get_skill` first.

All three read the repo data files (`card.md`, `answer-bank.json`,
`applications.json`) at runtime. Those files are snapshots — the live app
database is the source of truth; re-export after new answers are stored.

## Server actions

`getBank`, `getCard`, `saveAnswer`, `assistantChat`, `seedContent`,
`exportAnswerBank`, `getCompleteApplication`, `saveAssistantSettings`,
`saveSignature`, `uploadVideoTake`, `getResume`, `searchAnswers`,
`getAnswersByFormat`, `confirmCard`, `listApprovalQueue`, `signDocument`,
`generateTailoredResume`, `generateInterviewPrep`.

## Stack

- TypeScript space (Bun 1.3): React 19 client (`client/`), server actions
  (`server/src/actions.ts`), Drizzle ORM + SQLite (`server/src/schema.ts`,
  migrations in `drizzle/`), Tailwind 4.
- Originally built as a Muse web artifact (`space.json`, slug
  `assessment-answer-bank`); the source here is the same code, runnable
  standalone.

## Run it

```bash
bun install
bun run build        # builds server actions, then the client
```

The SQLite database (`app.db`) is created at runtime by the app and is **not**
in this repo. First run seeds the profile/resume/questionnaire from
`server/src/seed-data.ts` (idempotent — inserts only when the tables are
empty). API keys (e.g. `llm_api_key`) are entered in the app's Settings tab
and stored in the app database; never commit one.

## Repo contents

- `client/` — React app (tabs: Bank, Card, Tracker, Interview, Assistant, …)
- `server/` — actions, schema, seed data
- `drizzle/` — SQL migrations
- `DATA-PLAN.md` — data provenance, tested sources, agent-access contract
- `AGENTS.md` — notes for working in this artifact directory
- `card.md`, `answer-bank.json`, `applications.json` — live data exports for agents (see Agent data below)

## Agent data (live exports, owner's choice)

These files are exports from the running app — they are what an agent reads
first. They contain his public personal information (name, address, phone,
email) and all stored questionnaire answers, published by his choice. The
e-signature and assistant API key are never exported.

- `card.md` — the Resume Card (`resume-card/0.1`, v30 at last export):
  versioned, hash-chained, with acting layer + appendix + changelog. The card
  itself never holds contact values (they read "on file"); the contact values
  live in `answer-bank.json`.
- `answer-bank.json` — the agent-tier answer bank export: the answer rule, all
  41 stored answers (basics + Traitify practice), resume sections, full resume
  text, application facts.
- `applications.json` — the application tracker export (empty at last export —
  no applications tracked in the app yet).

Freshness note: these are snapshots. The live app's database is the source of
truth; re-export after he stores new answers.
