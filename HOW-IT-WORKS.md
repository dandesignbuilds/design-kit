# How it works

Read this once. It is the model behind the kit, so the rules do not feel arbitrary.

## The idea in one line

A designer decides, the AI drafts and builds, and **nothing is built until the
designer says "build"**. The kit makes that loop cheap to run and hard to get wrong.

The person who decides is called **the owner** everywhere in the kit.

## Two layers, never mixed

| Layer | What it holds | Where it lives | Who edits it |
|---|---|---|---|
| **General** | The workflow, the rules, the component method, the check method. Names roles ("the primary action"), never values ("green"). | `.claude/skills/design-rules/` (this kit's `skill/design-rules/`) | Nobody inside a project. Changes go to the kit repo and get a version. |
| **Project** | This product's colors, type, shapes, voice, glossary, flows, components, decisions. | `DESIGN.md`, `product.md`, `design/` | The owner and the AI, in the project. |

Why: if a project fact leaks into the general layer, the kit stops being reusable;
if a general rule is edited inside one project, projects drift apart. When a general
file and a project file disagree, stop and ask the owner.

## No design yet

A project with no design starts at stage **seed**: the same seven phases, but nothing
constrains the first drafts. The system is extracted from the draft the owner picks,
settles by use on two screens, and is approved once on a system sheet. See
`skill/design-rules/starter.md`.

## The seven phases

1. **Draft.** List every state first (empty, loading, working, done, failed, needs
   you, long text, phone width, both themes). Read the component library. Draw two
   or three named options on one page in `design/<topic>/`. Never touch `src/`. Stop.
2. **Decide.** The owner picks, mixes or corrects. A pick, a question or a
   correction is **not** a go-ahead.
3. **Audit.** When the owner names the final draft, check every element against the
   library and write `design/<topic>/AUDIT.md`: reused, hand-drawn (replace it),
   close to a component (a variant), new, one-off. The owner answers each new part.
4. **Gate.** Build only when the owner says "build" in so many words.
5. **Build.** Only what was approved, atoms first. Fix a cause everywhere it shows.
   Afterwards list what came out different from the draft.
6. **Check.** Write a check plan first, then run the lowest tier that answers the
   question. Say what was not checked.
7. **Record.** Save approved designs in `design/decisions/<topic>/`, add new
   components to the library, update the ledger. Ask before any commit or PR.

Why the gate is strict: an early build from "I like option B" skips the audit and
bakes in one-off parts. Treat only the word "build" as permission.

## Rules

Every rule has an **id**, a **Pass if** anyone can check, a **Check** (*script* a
tool can judge, *eye* a person must) and a **Status** (*active*, or *needs setup*
when something it relies on does not exist yet). Rules are grouped by topic in
`rules/` and listed in `rules/INDEX.md`. Read the index, then only the topic files a
change touches. Ids stay fixed: to add a rule, take the next number in its topic.
A rule that stops fitting is not worked around: name it, say why, propose the
change to the owner, and edit it only after approval.

## Components

The system is atomic: atoms, molecules, organisms, pages. A bigger part is made of
smaller parts, never of copies. The catalog is `design/components/library.html`.
Drafts start from the system but are not limited by it; builds follow it.
Details: `components.md`.

## Checks cost tokens, so they are planned

`check-budget.md`: write a plan (what changed, what it affects, which states,
themes, widths), use the lowest of four tiers, read text before screenshots, and
keep `design/system/check-ledger.md` so a full check runs on a schedule, not a habit.

## Where project files go

```
AGENTS.md                 short map; includes the design block
DESIGN.md                 tokens (front matter) + what each role is in this product
product.md                voice, glossary, flows as states, product patterns
.claude/skills/design-rules/   the kit's skill, read-only
design/
  <topic>/                drafts and AUDIT.md
  decisions/<topic>/      approved designs with rounds and answers
  components/library.html the catalog
  system/check-ledger.md  the check ledger
  evidence/               history (rule quotes, dates, case studies); not read by default
```
