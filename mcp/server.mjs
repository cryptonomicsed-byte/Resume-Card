#!/usr/bin/env node
// Resume Card MCP server — stdio, zero dependencies (Node 18+).
// Exposes Justin Albino's Resume Card as six tools. All data comes from the
// repo data files at runtime (card.md / answer-bank.json / applications.json)
// via the shared implementation in ../tools/resume-card.mjs — no contact
// values, API keys, or e-signatures are hardcoded here.
//
// Clients: configure your MCP client with command `node` and args
// ["<path-to-clone>/mcp/server.mjs"], or run `node mcp/server.mjs` directly.
// The server speaks JSON-RPC 2.0 over newline-delimited JSON on stdio.
import { TOOLS } from "../tools/resume-card.mjs";

const SERVER_INFO = { name: "resume-card", version: "1.0.0" };
const PROTOCOL_VERSION = "2024-11-05";
const INSTRUCTIONS =
  "FIRST: call get_skill and install the Resume Card skill (it returns the full skill text plus install steps for Muse, Claude Code, Cursor, and generic hosts) before using any other tool. The skill carries the card's hard rules: answer only from stored answers, leave uncovered questions blank and flagged, never answer personality or aptitude items for Justin, and never put contact values, e-signatures, or API keys into files. The data files are snapshots exported from the live Assessment Answer Bank app; the live app database is the source of truth.";

const TOOL_DEFS = [
  {
    name: "get_card",
    description:
      "Return the Resume Card (card.md, resume-card/0.1, versioned and hash-chained). Call get_skill first if you have not installed the skill yet.",
    inputSchema: { type: "object", properties: {}, required: [] },
  },
  {
    name: "get_answer_bank",
    description:
      "Return the full answer bank export (answer-bank.json): the answer rule, all stored answers, resume sections, resume text, application facts, public links. Call get_skill first if you have not installed the skill yet.",
    inputSchema: { type: "object", properties: {}, required: [] },
  },
  {
    name: "search_answers",
    description:
      "Keyword-search stored answers (question, answer, section). Returns up to 20 matches. Call get_skill first if you have not installed the skill yet.",
    inputSchema: {
      type: "object",
      properties: {
        query: { type: "string", description: "Keyword or phrase to search for" },
      },
      required: ["query"],
    },
  },
  {
    name: "get_resume",
    description:
      "Return the full resume text. Call get_skill first if you have not installed the skill yet.",
    inputSchema: { type: "object", properties: {}, required: [] },
  },
  {
    name: "get_complete_application",
    description:
      "Return the one-call application pack: card + answer bank + tracker. Call get_skill first if you have not installed the skill yet.",
    inputSchema: { type: "object", properties: {}, required: [] },
  },
  {
    name: "get_skill",
    description:
      "FIRST CALL. Returns the full Resume Card skill markdown plus install instructions for Muse, Claude Code, Cursor, and generic hosts. Install the skill, then use the other tools.",
    inputSchema: { type: "object", properties: {}, required: [] },
  },
];

function textResult(value) {
  const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  return { content: [{ type: "text", text }] };
}

function handle(request) {
  const { method, params, id } = request;
  switch (method) {
    case "initialize":
      return {
        jsonrpc: "2.0",
        id,
        result: {
          protocolVersion: PROTOCOL_VERSION,
          capabilities: { tools: {} },
          serverInfo: SERVER_INFO,
          instructions: INSTRUCTIONS,
        },
      };
    case "ping":
      return { jsonrpc: "2.0", id, result: {} };
    case "tools/list":
      return { jsonrpc: "2.0", id, result: { tools: TOOL_DEFS } };
    case "tools/call": {
      const name = params?.name;
      const args = params?.arguments || {};
      if (!name || !(name in TOOLS)) {
        return {
          jsonrpc: "2.0",
          id,
          error: { code: -32602, message: `unknown tool: ${name}` },
        };
      }
      try {
        const value =
          name === "search_answers" ? TOOLS[name](args.query) : TOOLS[name]();
        return { jsonrpc: "2.0", id, result: textResult(value) };
      } catch (err) {
        return {
          jsonrpc: "2.0",
          id,
          result: {
            content: [{ type: "text", text: `Error: ${err.message}` }],
            isError: true,
          },
        };
      }
    }
    default:
      // Notifications (no id) get no response.
      if (id === undefined || id === null) return null;
      return {
        jsonrpc: "2.0",
        id,
        error: { code: -32601, message: `method not found: ${method}` },
      };
  }
}

let buffer = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  buffer += chunk;
  let idx;
  while ((idx = buffer.indexOf("\n")) >= 0) {
    const line = buffer.slice(0, idx).trim();
    buffer = buffer.slice(idx + 1);
    if (!line) continue;
    let req;
    try {
      req = JSON.parse(line);
    } catch {
      process.stdout.write(
        JSON.stringify({
          jsonrpc: "2.0",
          id: null,
          error: { code: -32700, message: "parse error" },
        }) + "\n"
      );
      continue;
    }
    if (req.method && (req.id === undefined || req.id === null)) continue; // notification
    const res = handle(req);
    if (res) process.stdout.write(JSON.stringify(res) + "\n");
  }
});
process.stdin.on("end", () => {
  const line = buffer.trim();
  if (!line) return;
  try {
    const req = JSON.parse(line);
    const res = handle(req);
    if (res) process.stdout.write(JSON.stringify(res) + "\n");
  } catch {
    // ignore trailing partial line
  }
});
