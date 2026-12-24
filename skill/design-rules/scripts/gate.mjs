#!/usr/bin/env node
// The build gate and the session-start line, as hooks. General: no project names.
//
//   gate.mjs start     SessionStart: closes the gate, prints the stage and what is owed.
//   gate.mjs prompt    UserPromptSubmit: opens the gate when the OWNER writes "build"
//                      (or "fix"); closes it again on "draft", "audit", "start a design",
//                      "mix" or "ratify".
//   gate.mjs pretool   PreToolUse on Edit|Write|MultiEdit|NotebookEdit: blocks visual files
//                      under src/ while the gate is closed.
//
// The gate state is a small file, .claude/.build-gate, in the project folder
// (ignore it in git). Only a message typed by the owner opens it, because only the
// prompt hook writes it; the agent can't open its own gate through the edit tools.
// Limits: a shell command that writes a file isn't seen here. A question ("can you
// build it?"), a negation ("don't build yet") or a delay ("build it later") does not
// open the gate. Cases are in gate.test.mjs.
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";

const VISUAL = /\.(css|scss|sass|less|tsx|jsx|html|htm|vue|svelte)$/i;
const SRC_DIRS = ["src"]; // folders where a visual file counts as the product's UI

// What a message does to the gate: "open", "close" or "none".
// Opens only on a sentence that tells the agent to build or fix: not a question,
// not negated ("don't build", "not yet"), not put off ("build it later").
const QUESTION_START = /^(what|which|how|why|when|where|who|should|shall|could|can|would|will|do|does|did|is|are|was|were|may|might)\b/i;
const HOLD = /\b(don'?t|do not|doesn'?t|not|never|no|won'?t|wouldn'?t|shouldn'?t|can'?t|cannot|hold off|wait|stop|later|yet|until|before)\b/i;
const ASK = /\b(build|fix)\b/i;
const LATER = /\b(later|yet|until|before|after)\b/i;
const DRAFTISH = /\b(draft|audit|start a design|mix|ratify)\b/i;

export function decide(prompt) {
  const text = String(prompt ?? "");
  const sentences = text.split(/(?<=[.!?;\n])/).map((x) => x.trim()).filter(Boolean);
  const opens = sentences.some((sentence) => {
    if (sentence.endsWith("?") || QUESTION_START.test(sentence)) return false;
    return sentence.split(",").map((x) => x.trim()).some((clause) => {
      const at = clause.search(ASK);
      if (at < 0) return false;
      return !HOLD.test(clause.slice(0, at)) && !LATER.test(clause.slice(at));
    });
  });
  if (opens) return "open";
  return DRAFTISH.test(text) ? "close" : "none";
}

const isMain = import.meta.url === pathToFileURL(process.argv[1] ?? "").href;
if (isMain) main();

function main() {

  const mode = process.argv[2];
  const root = resolve(process.env.CLAUDE_PROJECT_DIR || process.cwd());
  const marker = join(root, ".claude", ".build-gate");

  const stdin = readFileSync(0, "utf8");
  let input = {};
  try { input = stdin ? JSON.parse(stdin) : {}; } catch { /* keep {} */ }

  const open = () => {
    mkdirSync(join(root, ".claude"), { recursive: true });
    writeFileSync(marker, JSON.stringify({ opened: new Date().toISOString() }) + "\n");
  };
  const close = () => { if (existsSync(marker)) rmSync(marker); };

  if (mode === "prompt") {
    const d = decide(input.prompt);
    if (d === "open") open();
    else if (d === "close") close();
    process.exit(0);
  }

  if (mode === "pretool") {
    const file = input.tool_input?.file_path ?? input.tool_input?.notebook_path;
    if (!file || !VISUAL.test(file)) process.exit(0);
    const rel = relative(root, resolve(root, file)).split(sep).join("/");
    const inSrc = SRC_DIRS.some((d) => rel === d || rel.startsWith(d + "/"));
    if (!inSrc || existsSync(marker)) process.exit(0);
    console.error(
      `Build gate closed: ${rel} is part of the UI and the owner has not said "build".\n` +
        `Draft in design/<topic>/ and ask, or wait for "build" (or "fix" for a reported problem).`,
    );
    process.exit(2);
  }

  if (mode === "start") {
    close();
    const read = (p) => (existsSync(join(root, p)) ? readFileSync(join(root, p), "utf8") : "");
    const design = read("DESIGN.md");
    const stage =
      design.match(/^\s*stage:\s*(\w+)/im)?.[1]?.toLowerCase() ?? (design ? "unset (treated as seed)" : "no DESIGN.md (seed)");
    const ledger = read("design/system/check-ledger.md");
    const owed = ledger.split(/^## Owed checks\s*$/im)[1]?.split(/^## /m)[0]
      ?.split("\n").filter((l) => /^\s*-\s+\S/.test(l)) ?? [];
    const lines = [`Design stage: ${stage}. Build gate: closed.`];
    lines.push(owed.length ? `Owed checks (${owed.length}): ${owed.map((l) => l.replace(/^\s*-\s*/, "")).join("; ")}` : "No owed checks recorded.");
    lines.push(
      stage.startsWith("seed") || stage.startsWith("no ") || stage.startsWith("unset")
        ? "Starting a new design: say \"Start a design for <what>\". Commands that may help: /resume to continue earlier work, /init for project notes."
        : "Useful now: /resume to continue earlier work, /run to see the app, /code-review after a build.",
    );
    console.log(lines.join("\n"));
    process.exit(0);
  }

  console.error("usage: gate.mjs start|prompt|pretool");
  process.exit(2);
}
