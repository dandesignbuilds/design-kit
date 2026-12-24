# Design kit

A way of working for a designer who builds with Claude Code: the AI drafts, the
owner decides, and nothing is built until the owner says "build". Markdown files
plus three small scripts, so it works with any stack.

## What is in here

| File | What it is |
|---|---|
| `HOW-IT-WORKS.md` | The model: two layers, seven phases, rules, components, checks. Read first. |
| `SETUP-PROMPTS.md` | Prompts to paste into Claude Code, in order, to set up a new project. |
| `skill/design-rules/` | The general skill: workflow, rules with "Pass if" checks, component method, check budget, saved prompts, `starter.md` (a project with no design yet), `commands.md` (when to suggest a slash command) and `scripts/` (raw-value and contrast checks, the build-gate hooks). Copy into a project. |
| `templates/` | Short starting files: the AGENTS block, `DESIGN`, `product`, decision, check ledger, and `evidence/` (rule history, decisions log, case study, audit report). Headings and questions only, no values. |
| `EXAMPLE.md` | What a set-up project looks like, structure only. |
| `CHANGELOG.md` | Versions and what changed. |

Templates hold questions, not values: the setup prompts have Claude interview you
and fill them in. Claude builds the first library page from your own tokens.

## Quickstart (about 15 minutes)

No design yet? Use prompt 0b in `SETUP-PROMPTS.md` in place of prompts 2 and 3; the
system grows from your first picked draft (`skill/design-rules/starter.md`).

1. In the new project, copy `skill/design-rules/` to `.claude/skills/design-rules/`.
2. Open Claude Code in the project.
3. Run the prompts in `SETUP-PROMPTS.md`, 0 to 7, one at a time.
4. Run prompt 8 to draft your first screen.

Fill first: `DESIGN.md` and the primary action. The library and decisions grow
through use.

## Rules of use

- **The skill is read-only inside a project.** Project facts go in `DESIGN.md`,
  `product.md` and `design/`. A general change goes to this repo, with a version.
- **Never copy values from another project's design files.** Ask the owner.
- **Only the word "build" starts a build.** A pick, a question, a correction is not.
- Record the kit version at the top of the project's `DESIGN.md`.

## Changing a rule

Don't work around a rule that fails: name it, say why, and propose the change to the
owner. After approval, edit the topic file and `rules/INDEX.md`; a general change
goes here, with a new version.

## Tests

`node --test skill/design-rules/scripts/gate.test.mjs` checks that the build gate
opens on "build" and stays closed on "don't build yet", "build it?" or "build it
later".

## Where it comes from

Version 0.1.0 was taken from the design workflow of a working project that I
designed and built with Claude Code. Versions 0.2.0 and 0.3.0 add the templates and a
starter flow for projects with no design; those have been tried on made-up projects,
not yet on a new real one.

## Report back

After you use the kit on a project, note in `CHANGELOG.md` (as the next version):
which prompt was unclear, which question was missing, which rule did not fit, which
folder or file was not needed.

## Updating a project's copy

Replace `.claude/skills/design-rules/` with the new version's `skill/design-rules/`,
read the changelog, and update the version noted in `DESIGN.md`.

## License

MIT. See `LICENSE`.
