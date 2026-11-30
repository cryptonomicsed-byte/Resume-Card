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
