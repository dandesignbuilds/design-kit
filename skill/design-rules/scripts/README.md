# Scripts

Three small tools that make rules run on their own. Neither names a project; copy the
`scripts/` folder with the rest of the skill.

## check-raw-values.mjs (tier 0, rules S1 and T1)

Finds a color, text size, radius, shadow or layer number written straight into a
component instead of coming from a token.

```
node .claude/skills/design-rules/scripts/check-raw-values.mjs --src src --tokens src/tokens.css
```

- `--tokens` lists the files that define the values; they are skipped. A line that
  declares a custom property (`--name: value`) is skipped everywhere.
- `--spacing` adds raw padding, margin and gap (noisy; turn on once spacing has a scale).
- `--json` for other tools. Exit 1 when it finds something, so it can sit in `package.json`.
- A line with `raw-ok: reason` in a comment is left alone. Use it for a logo or a
  chart value, and give the reason.
- It finds literals. It can't tell whether a token is used for the right job; that
  stays an eye check.
- **Scan the product's source (`src/`), not draft pages.** Drafts carry their own values
  and scaffolding colors, so nearly everything in them is flagged.
- **Not caught:** border and outline widths, grid and rem dimensions, SVG attribute
  sizes, and markup built in JavaScript.

## contrast.mjs (rule E4, and T2)

Contrast ratios for color pairs, so E4's "script for contrast" is real.

```
node .claude/skills/design-rules/scripts/contrast.mjs "#777" "#fff"
node .claude/skills/design-rules/scripts/contrast.mjs --pairs pairs.json
```

`pairs.json` is a list of `{ "name", "fg", "bg", "min" }`, written from the project's
role tokens, once per theme. `min` is 4.5 for text and 3 for large text and UI parts.
Exit 1 when a pair is below its minimum.

At stage seed it is not run (nothing is a token yet). From sprout it is the first
thing tier 0 runs, and its findings are proposed additions, not failures, until the
scale is settled (`starter.md`).

## gate.mjs (the build gate and the first line of a session)

Three hooks that turn "no change to `src/` until the owner says build" from a request
into a block. Add to the project's `.claude/settings.json`:

```json
{
  "hooks": {
    "SessionStart": [{ "hooks": [{ "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR/.claude/skills/design-rules/scripts/gate.mjs\" start" }] }],
    "UserPromptSubmit": [{ "hooks": [{ "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR/.claude/skills/design-rules/scripts/gate.mjs\" prompt" }] }],
    "PreToolUse": [{ "matcher": "Edit|Write|MultiEdit|NotebookEdit", "hooks": [{ "type": "command", "command": "node \"$CLAUDE_PROJECT_DIR/.claude/skills/design-rules/scripts/gate.mjs\" pretool" }] }]
  }
}
```

and add `.claude/.build-gate` to `.gitignore`.

- **Opens** when a sentence in the owner's message tells the agent to build or fix: "build",
  "Build B.", "Looks good, build option A". It stays closed on a question ("build it?",
  "what would you build first"), a negation ("don't build yet") or a delay ("build it later").
- **Closes** at session start and on "draft", "audit", "start a design", "mix" or "ratify".
- **Blocks** edits to css, scss, tsx, jsx, html, vue and svelte files under `src/` while closed.
  Logic files (ts, js) and everything outside `src/` stay free, so drafts and notes are never blocked.
- **Limits:** a shell command that writes a file isn't seen. When in doubt it stays closed,
  so a polite "Can you build it" doesn't open it; say "build" as an instruction. The agent
  can't open it for itself: only the prompt hook writes the gate file.
- Change `SRC_DIRS` and `VISUAL` at the top of the script for a project with another layout.
- **Session start** prints the stage, the owed checks and a command that helps now.

If a hook misbehaves, remove its block from `settings.json`; nothing else depends on it.

## Tests

```
node --test .claude/skills/design-rules/scripts/gate.test.mjs
```

`gate.test.mjs` holds the messages the gate must open on and the ones it must not,
and checks that an edit under `src/` is blocked while the gate is closed. No packages
needed: it uses Node's built-in test runner.
