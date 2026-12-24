# Changelog

## 0.3.2

- Fixed the build gate: it opened on any message with "build" in it, including
  "don't build yet". It now opens only on an instruction to build or fix, and stays
  closed on questions, negations and delays.
- Added `scripts/gate.test.mjs` (Node's built-in test runner, no packages).
- Shorter `HOW-IT-WORKS.md` and README; removed a duplicate and two leftover lines
  from `scripts/README.md`; made the reason behind B7 product-neutral.

## 0.3.1

- Added an MIT licence.
- README: says where the kit comes from and how to report back.

## 0.3.0 (untested on a real project)

For projects with no design yet, and tools that make the rules run on their own.

- Added `skill/design-rules/starter.md`: stages (seed, sprout, rooted), the flow from
  three free directions to a system extracted from the picked draft, statuses
  (provisional, settled, ratified), the system sheet, and rules by stage. No
  templates: the files are generated per project from a small fixed contract.
- `rules/INDEX.md`: the Status column became **From** (seed, sprout, rooted).
- `components.md`: sections 4b (before the system exists) and 4c (the system sheet).
- `commands.md`: when to offer the builder a slash command, one line, once per reason.
- `scripts/`: `check-raw-values.mjs` (S1, T1), `contrast.mjs` (E4, T2) and `gate.mjs`
  (hooks: the build gate blocks UI edits until the owner says build; a session-start line).
- New saved prompts: Start a design, Ratify. New setup prompt: 0b.
- T1 clarified: sizes are even whole numbers; the 4px grid is for line heights and spacing.
- Gate wording: "build" with "final" builds what needs no answer and holds the rest;
  "build" with no draft draws a recommendation and an alternative first.
- Tested by blind dry runs on two made-up projects (a phone swim-forecast app and a
  dense desktop bookkeeping tool) and a short run of the ratify step. **Not yet run on
  a real project.** The hooks were tested by calling the script, not in a live session.

## 0.2.0 (untested)

- Added `templates/`: AGENTS design block, `DESIGN`, `product`, decision, check
  ledger, and `evidence/` (README, rule history, decisions log, case study, audit
  report). Headings and questions only; no values.
- Added `EXAMPLE.md` (structure of a set-up project).
- Setup prompts and README now use the templates.
- Still no library template: prompt 6 builds the library from the project's tokens.
- **Untested:** not yet run on a new project. Report back after first use.

## 0.1.0 (untested)

First version, extracted from a working project.

- Skill: `skill/design-rules/` (workflow phases, rules by topic with ids and
  "Pass if", components method, check budget, saved prompts).
- `HOW-IT-WORKS.md`, `SETUP-PROMPTS.md`, `README.md`.
