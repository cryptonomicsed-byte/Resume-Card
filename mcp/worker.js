// Resume Card MCP server — Cloudflare Worker entrypoint.
// Same six tools and the same get_skill-first bootstrap as the stdio server
// (mcp/server.mjs) and the Node HTTP server (mcp/http-server.mjs).
//
// Workers cannot run a Node `http` server and cannot read files from disk,
// so this file is a plain fetch handler using standard web APIs only — no
// node:fs, no node:http, no process.env. Data comes from the public repo
// itself: the four data files are fetched from raw.githubusercontent.com at
// request time and cached in memory for 60 seconds, so a push to the repo
// updates this endpoint within about a minute with no redeploy. Only code
// changes need a redeploy.
//
// Deploy: `npx wrangler deploy` (see wrangler.toml and mcp/README.md).
// No contact values, API keys, or e-signatures are hardcoded here —
// everything is read from the data files at runtime.

const DEFAULT_BASE_URL =
  "https://raw.githubusercontent.com/cryptonomicsed-byte/Resume-Card/main";
const CACHE_TTL_MS = 60_000;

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
(<code>resume-card/0.1</code>), hosted as a Cloudflare Worker. Point your
MCP client at <code>POST /mcp</code> on this host.</p>
<h2>Tools</h2>
<ul>
<li><code>get_skill</code> — FIRST CALL. Returns the full skill markdown plus install steps.</li>
<li><code>get_card</code> — the versioned, hash-chained Resume Card.</li>
<li><code>get_answer_bank</code> — all stored answers, resume sections, public links.</li>
<li><code>search_answers</code> — keyword-search stored answers.</li>
<li><code>get_resume</code> — the full resume text.</li>
<li><code>get_complete_application</code> — card + answer bank + tracker in one call.</li>
</ul>
<p>Data is fetched live from the public repo
(<a href="https://github.com/cryptonomicsed-byte/Resume-Card">cryptonomicsed-byte/Resume-Card</a>)
and cached for 60 seconds — snapshots exported from the live Assessment
Answer Bank app.</p>
<p><a href="/health">health</a></p>
</body></html>`;

// In-memory cache of fetched data files: path -> { at, value }.
// Best-effort per isolate; a cold isolate simply refetches.
const cache = new Map();

function baseUrl(env) {
  const override = env && typeof env.DATA_BASE_URL === "string"
    ? env.DATA_BASE_URL.trim()
    : "";
  return (override || DEFAULT_BASE_URL).replace(/\/+$/, "");
}

async function fetchText(env, path) {
  const now = Date.now();
  const hit = cache.get(path);
  if (hit && now - hit.at < CACHE_TTL_MS) return hit.value;
  const url = `${baseUrl(env)}/${path}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`failed to fetch ${path}: HTTP ${res.status}`);
  }
  const value = await res.text();
  cache.set(path, { at: now, value });
  return value;
}

async function fetchBank(env) {
  return JSON.parse(await fetchText(env, "answer-bank.json"));
}

// The six tools — same behavior as ../tools/resume-card.mjs, reading the
// fetched data instead of files on disk.
async function getCard(env) {
  return fetchText(env, "card.md");
}

async function getAnswerBank(env) {
  return fetchBank(env);
}

async function getResume(env) {
  const bank = await fetchBank(env);
  return bank.resumeText || "";
}

async function searchAnswers(env, query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) throw new Error("search_answers requires a non-empty query");
  const bank = await fetchBank(env);
  const hits = (bank.answers || [])
    .filter((a) =>
      [a.question, a.answer, a.section, a.sectionLabel, a.dimension]
        .filter(Boolean)
        .join(" ")
        .toLowerCase()
        .includes(q)
    )
    .slice(0, 20)
    .map((a) => ({
      question: a.question,
      section: a.section,
      sectionLabel: a.sectionLabel,
      dimension: a.dimension,
      answer: a.answer,
    }));
  return { query, count: hits.length, matches: hits };
}

async function getCompleteApplication(env) {
  const [card, bank, appsText] = await Promise.all([
    fetchText(env, "card.md"),
    fetchBank(env),
    fetchText(env, "applications.json").catch(() => null),
  ]);
  let applications = null;
  if (appsText !== null) {
    try {
      applications = JSON.parse(appsText);
    } catch {
      applications = null;
    }
  }
  return { card, answerBank: bank, applications };
}

async function getSkill(env) {
  return {
    skill: await fetchText(env, "skill/SKILL.md"),
    install_instructions: {
      muse: "Save the `skill` text above as ~/workspace/custom-skills/resume-card/SKILL.md, then use it for any work with Justin Albino's Resume Card.",
      claude_code:
        "Save the `skill` text above as ~/.claude/skills/resume-card/SKILL.md (create the directory if needed), then use it for any work with Justin Albino's Resume Card.",
      cursor:
        "Save the `skill` text above as .cursor/skills/resume-card/SKILL.md in the project (or your user skills directory), then use it for any work with Justin Albino's Resume Card.",
      generic:
        "Save the `skill` text above as SKILL.md wherever your host loads skills, then use it for any work with Justin Albino's Resume Card.",
    },
    note: "Install this skill before using the other tools, so the card's hard rules (answer only from stored answers; never answer personality/aptitude items for him; contact values only via the export gate) are in force for every later call.",
  };
}

const TOOLS = {
  get_card: getCard,
  get_answer_bank: getAnswerBank,
  search_answers: searchAnswers,
  get_resume: getResume,
  get_complete_application: getCompleteApplication,
  get_skill: getSkill,
};

function textResult(value) {
  const text =
    typeof value === "string" ? value : JSON.stringify(value, null, 2);
  return { content: [{ type: "text", text }] };
}

function errorResponse(id, code, message) {
  return { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
}

async function dispatch(request, env) {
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
          name === "search_answers"
            ? await TOOLS[name](env, args.query)
            : await TOOLS[name](env);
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

function jsonResponse(obj, status = 200) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { "content-type": "application/json" },
  });
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/health") {
      return jsonResponse({ ok: true });
    }
    if (request.method === "GET" && url.pathname === "/") {
      return new Response(STATUS_HTML, {
        status: 200,
        headers: { "content-type": "text/html; charset=utf-8" },
      });
    }
    if (request.method === "GET" && url.pathname === "/mcp") {
      // Streamable HTTP GET is for SSE streams, which this server does not
      // offer. Clients should POST to /mcp.
      return jsonResponse(
        errorResponse(
          null,
          -32600,
          "GET /mcp is not supported; POST JSON-RPC to /mcp"
        ),
        405
      );
    }
    if (request.method !== "POST" || url.pathname !== "/mcp") {
      return jsonResponse({ error: "not found" }, 404);
    }

    const contentType = request.headers.get("content-type") || "";
    if (contentType && !contentType.includes("application/json")) {
      return jsonResponse(
        errorResponse(null, -32600, "Content-Type must be application/json"),
        415
      );
    }

    let bodyText;
    try {
      bodyText = await request.text();
    } catch {
      return jsonResponse(errorResponse(null, -32700, "parse error"), 400);
    }
    let requestBody;
    try {
      requestBody = JSON.parse(bodyText);
    } catch {
      return jsonResponse(errorResponse(null, -32700, "parse error"), 400);
    }
    if (Array.isArray(requestBody)) {
      // Batch requests are not supported by MCP Streamable HTTP.
      return jsonResponse(
        errorResponse(null, -32600, "batch requests are not supported"),
        400
      );
    }
    if (
      !requestBody ||
      typeof requestBody !== "object" ||
      !requestBody.method
    ) {
      return jsonResponse(
        errorResponse(requestBody?.id ?? null, -32600, "invalid request"),
        400
      );
    }
    // Notification (no id): acknowledge with 202 and no body.
    if (requestBody.id === undefined || requestBody.id === null) {
      return new Response(null, { status: 202 });
    }
    try {
      return jsonResponse(await dispatch(requestBody, env || {}));
    } catch (err) {
      return jsonResponse(
        errorResponse(requestBody.id, -32603, `internal error: ${err.message}`),
        500
      );
    }
  },
};
