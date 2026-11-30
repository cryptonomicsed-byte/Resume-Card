#!/usr/bin/env node
// Resume Card MCP server — Streamable HTTP, zero dependencies (Node 18+).
// Same six tools and the same get_skill-first bootstrap as the stdio server
// (mcp/server.mjs). All data comes from the repo data files at runtime
// (card.md / answer-bank.json / applications.json) via the shared
// implementation in ../tools/resume-card.mjs — no contact values, API keys,
// or e-signatures are hardcoded here.
//
// Run:  node mcp/http-server.mjs          (PORT env var, default 3000)
// Use:  POST /mcp with Content-Type: application/json and an
//       Accept: application/json, text/event-stream header. The server
//       replies with a single JSON-RPC 2.0 response object as
//       application/json, which MCP clients accept. This server is
//       stateless (no Mcp-Session-Id) and does not use SSE streams.
//
//   GET  /        status page (what this server is, the six tools)
//   GET  /health  {"ok": true}
//   POST /mcp     JSON-RPC: initialize, ping, tools/list, tools/call
import { createServer } from "node:http";
import { TOOLS } from "../tools/resume-card.mjs";

const PORT = Number(process.env.PORT || 3000);
const HOST = process.env.HOST || "0.0.0.0";
const SERVER_INFO = { name: "resume-card", version: "1.0.0" };
const PROTOCOL_VERSION = "2024-11-05";
// Keep in sync with mcp/server.mjs — same instructions, same tools.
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

const STATUS_HTML = `<!doctype html>
<html><head><meta charset="utf-8"><title>Resume Card MCP</title></head>
<body style="font-family:system-ui,sans-serif;max-width:640px;margin:2em auto;padding:0 1em">
<h1>Resume Card MCP</h1>
<p>Streamable HTTP MCP endpoint for Justin Albino's Resume Card
(<code>resume-card/0.1</code>). Point your MCP client at
<code>POST /mcp</code> on this host.</p>
<h2>Tools</h2>
<ul>
<li><code>get_skill</code> — FIRST CALL. Returns the full skill markdown plus install steps.</li>
<li><code>get_card</code> — the versioned, hash-chained Resume Card.</li>
<li><code>get_answer_bank</code> — all stored answers, resume sections, public links.</li>
<li><code>search_answers</code> — keyword-search stored answers.</li>
<li><code>get_resume</code> — the full resume text.</li>
<li><code>get_complete_application</code> — card + answer bank + tracker in one call.</li>
</ul>
<p>Data comes from the repo files (<code>card.md</code>,
<code>answer-bank.json</code>, <code>applications.json</code>) at runtime —
snapshots exported from the live Assessment Answer Bank app.</p>
<p><a href="/health">health</a></p>
</body></html>`;

function textResult(value) {
  const text = typeof value === "string" ? value : JSON.stringify(value, null, 2);
  return { content: [{ type: "text", text }] };
}

function errorResponse(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

function dispatch(request) {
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
        return errorResponse(id, -32602, `unknown tool: ${name}`);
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
      return errorResponse(id, -32601, `method not found: ${method}`);
  }
}

function sendJson(res, status, obj) {
  const body = JSON.stringify(obj);
  res.writeHead(status, {
    "content-type": "application/json",
    "content-length": Buffer.byteLength(body),
  });
  res.end(body);
}

const server = createServer((req, res) => {
  const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);

  if (req.method === "GET" && url.pathname === "/health") {
    return sendJson(res, 200, { ok: true });
  }
  if (req.method === "GET" && url.pathname === "/") {
    res.writeHead(200, {
      "content-type": "text/html; charset=utf-8",
      "content-length": Buffer.byteLength(STATUS_HTML),
    });
    return res.end(STATUS_HTML);
  }
  if (req.method === "GET" && url.pathname === "/mcp") {
    // Streamable HTTP GET is for SSE streams, which this server does not
    // offer. Clients should POST to /mcp.
    return sendJson(res, 405, {
      jsonrpc: "2.0",
      id: null,
      error: { code: -32600, message: "GET /mcp is not supported; POST JSON-RPC to /mcp" },
    });
  }
  if (req.method !== "POST" || url.pathname !== "/mcp") {
    return sendJson(res, 404, { error: "not found" });
  }

  const contentType = req.headers["content-type"] || "";
  if (contentType && !contentType.includes("application/json")) {
    return sendJson(
      res,
      415,
      errorResponse(null, -32600, "Content-Type must be application/json")
    );
  }

  const chunks = [];
  let size = 0;
  req.on("data", (chunk) => {
    size += chunk.length;
    if (size > 1_000_000) {
      sendJson(
        res,
        413,
        errorResponse(null, -32600, "request body too large")
      );
      req.destroy();
      return;
    }
    chunks.push(chunk);
  });
  req.on("end", () => {
    let request;
    try {
      request = JSON.parse(Buffer.concat(chunks).toString("utf8"));
    } catch {
      return sendJson(res, 400, errorResponse(null, -32700, "parse error"));
    }
    if (Array.isArray(request)) {
      // Batch requests are not supported by MCP Streamable HTTP.
      return sendJson(
        res,
        400,
        errorResponse(null, -32600, "batch requests are not supported")
      );
    }
    if (!request || typeof request !== "object" || !request.method) {
      return sendJson(
        res,
        400,
        errorResponse(request?.id ?? null, -32600, "invalid request")
      );
    }
    // Notification (no id): acknowledge with 202 and no body.
    if (request.id === undefined || request.id === null) {
      res.writeHead(202);
      return res.end();
    }
    try {
      return sendJson(res, 200, dispatch(request));
    } catch (err) {
      return sendJson(
        res,
        500,
        errorResponse(request.id, -32603, `internal error: ${err.message}`)
      );
    }
  });
  req.on("error", () => {
    try {
      sendJson(res, 400, errorResponse(null, -32700, "parse error"));
    } catch {
      // response already gone
    }
  });
});

server.listen(PORT, HOST, () => {
  console.log(`Resume Card MCP (HTTP) listening on http://${HOST}:${PORT} — POST /mcp`);
});
