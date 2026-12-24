// Run: node --test .claude/skills/design-rules/scripts/
// The build gate opens only when the owner tells the agent to build or fix.
import { test } from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { existsSync, mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { decide } from "./gate.mjs";

const cases = [
  ["build", "open"],
  ["Build B.", "open"],
  ["Looks good, build option A", "open"],
  ["No, build B", "open"],
  ["Yes. Build it. Can you also keep the old label?", "open"],
  ["fix the cut-off label on the card", "open"],
  ["don't build yet", "none"],
  ["I like B, but do not build it", "none"],
  ["build it later", "none"],
  ["build it?", "none"],
  ["can you build it?", "none"],
  ["Can you build it", "none"],
  ["what would you build first", "none"],
  ["Should we build A or B?", "none"],
  ["Make a draft for the settings page", "close"],
  ["Ratify.", "close"],
  ["Rebuild the plan doc", "none"],
];

for (const [prompt, want] of cases) {
  test(`"${prompt}" -> ${want}`, () => assert.equal(decide(prompt), want));
}

test("the prompt hook writes the gate file only on an open", () => {
  const dir = mkdtempSync(join(tmpdir(), "gate-"));
  const script = fileURLToPath(new URL("./gate.mjs", import.meta.url));
  const run = (prompt) =>
    spawnSync(process.execPath, [script, "prompt"], {
      input: JSON.stringify({ prompt }),
      env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
    });
  const marker = join(dir, ".claude", ".build-gate");
  run("don't build yet");
  assert.equal(existsSync(marker), false);
  run("build");
  assert.equal(existsSync(marker), true);
  run("draft a new empty state");
  assert.equal(existsSync(marker), false);
});

test("an edit under src/ is blocked while the gate is closed", () => {
  const dir = mkdtempSync(join(tmpdir(), "gate-"));
  const script = fileURLToPath(new URL("./gate.mjs", import.meta.url));
  const res = spawnSync(process.execPath, [script, "pretool"], {
    input: JSON.stringify({ tool_input: { file_path: join(dir, "src", "Card.tsx") } }),
    env: { ...process.env, CLAUDE_PROJECT_DIR: dir },
  });
  assert.equal(res.status, 2);
});
