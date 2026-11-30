#!/usr/bin/env node
// Resume Card tools — shared data logic for the MCP server (mcp/server.mjs)
// and the UTCP manual (utcp.json, CLI provider). Node builtins only, zero
// dependencies.
//
// Data source: card.md / answer-bank.json / applications.json at the repo
// root (the directory containing this file's parent). These are snapshots
// exported from the live Assessment Answer Bank app; the live app database
// is the source of truth. Nothing here hardcodes contact values, API keys,
// or e-signatures — everything is read from the data files at runtime.
//
// CLI: node tools/resume-card.mjs <tool> [arg]
//   get_card | get_answer_bank | get_resume | get_complete_application | get_skill
//   search_answers <query>
// Prints {"ok": true, "tool": ..., "result": ...} as JSON to stdout.
import { readFileSync, existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const CARD_PATH = resolve(ROOT, "card.md");
const BANK_PATH = resolve(ROOT, "answer-bank.json");
const APPS_PATH = resolve(ROOT, "applications.json");
const SKILL_PATH = resolve(ROOT, "skill", "SKILL.md");

function readText(p) {
  if (!existsSync(p)) {
    throw new Error(
      `missing data file: ${p} (run from a clone of cryptonomicsed-byte/Resume-Card)`
    );
  }
  return readFileSync(p, "utf8");
}

function readBank() {
  return JSON.parse(readText(BANK_PATH));
}

export function getCard() {
  return readText(CARD_PATH);
}

export function getAnswerBank() {
  return readBank();
}

export function getResume() {
  const bank = readBank();
  return bank.resumeText || "";
}

export function searchAnswers(query) {
  const q = String(query || "").trim().toLowerCase();
  if (!q) throw new Error("search_answers requires a non-empty query");
  const bank = readBank();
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

export function getCompleteApplication() {
  const bank = readBank();
  let applications = null;
  try {
    applications = JSON.parse(readText(APPS_PATH));
  } catch {
    applications = null;
  }
  return { card: readText(CARD_PATH), answerBank: bank, applications };
}

export function getSkill() {
  return {
    skill: readText(SKILL_PATH),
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

export const TOOLS = {
  get_card: getCard,
  get_answer_bank: getAnswerBank,
  search_answers: searchAnswers,
  get_resume: getResume,
  get_complete_application: getCompleteApplication,
  get_skill: getSkill,
};

// CLI entry point — runs only when this file is executed directly.
const isMain =
  process.argv[1] &&
  resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  const [tool, arg] = process.argv.slice(2);
  try {
    if (!tool || !(tool in TOOLS)) {
      console.log(
        JSON.stringify({
          ok: false,
          error: `unknown tool: ${tool || "(none)"}. Known tools: ${Object.keys(TOOLS).join(", ")}`,
        })
      );
      process.exit(1);
    }
    const result =
      tool === "search_answers" ? TOOLS[tool](arg) : TOOLS[tool]();
    console.log(JSON.stringify({ ok: true, tool, result }));
  } catch (err) {
    console.log(
      JSON.stringify({ ok: false, tool: tool || null, error: err.message })
    );
    process.exit(1);
  }
}
