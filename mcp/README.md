# Resume Card MCP server

Stdio MCP server for Justin Albino's Resume Card. Zero dependencies —
Node.js 18+ only, nothing to install.

## Run

```json
{
  "mcpServers": {
    "resume-card": {
      "command": "node",
      "args": ["<path-to-clone>/mcp/server.mjs"]
    }
  }
}
```

Or run directly: `node mcp/server.mjs` (speaks JSON-RPC 2.0 over
newline-delimited JSON on stdio).

## Tools

- `get_skill` — **FIRST CALL.** Returns the full Resume Card skill plus
  install instructions for Muse, Claude Code, Cursor, and generic hosts.
  Install the skill, then use the other tools.
- `get_card` — the Resume Card (`card.md`, versioned and hash-chained).
- `get_answer_bank` — the full answer bank export (`answer-bank.json`).
- `search_answers` — keyword-search stored answers (up to 20 matches).
- `get_resume` — the full resume text.
- `get_complete_application` — the one-call pack: card + answer bank +
  tracker.

Data comes from the repo files (`card.md`, `answer-bank.json`,
`applications.json`) at runtime — snapshots exported from the live
Assessment Answer Bank app. Implementation is shared with the UTCP CLI in
`../tools/resume-card.mjs`.

## HTTP mode

`http-server.mjs` is the same server over Streamable HTTP, so an agent can
use it from a link without downloading anything. Zero dependencies —
Node.js 18+ only.

```bash
node mcp/http-server.mjs            # listens on PORT (default 3000)
PORT=8080 node mcp/http-server.mjs
```

Endpoints:

- `GET /` — status page (server name, the six tools).
- `GET /health` — `{"ok": true}`.
- `POST /mcp` — JSON-RPC 2.0 with `Content-Type: application/json` and
  `Accept: application/json, text/event-stream`. Replies with a single
  JSON-RPC response object as `application/json`. Stateless (no session id,
  no SSE streams).

```bash
# initialize
curl -s -X POST http://localhost:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"curl","version":"1"}}}'

# list tools (expect six, get_skill first)
curl -s -X POST http://localhost:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":2,"method":"tools/list","params":{}}'

# first call: get the skill, then use the other tools
curl -s -X POST http://localhost:3000/mcp \
  -H 'Content-Type: application/json' \
  -H 'Accept: application/json, text/event-stream' \
  -d '{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"get_skill","arguments":{}}}'
```

Point an MCP client at the hosted URL, e.g. `https://<your-host>/mcp`
(MCP remote server / Streamable HTTP transport).

### Deploying

Any host that can run Node works: a VPS, a spare box, a container, or a
platform that runs a Node process. The server reads the repo data files
(`card.md`, `answer-bank.json`, `applications.json`, `skill/SKILL.md`)
at runtime from the repo tree it runs in, so deploy the whole clone (or at
least those files next to `mcp/` and `tools/`). Keep the data files fresh
by pulling the latest repo — they are snapshots; the live Assessment
Answer Bank app database is the source of truth. No build step, no
dependencies to install, no secrets in the code.
