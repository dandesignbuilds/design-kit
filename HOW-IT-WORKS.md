# How it works

The model behind the kit, so the rules don't feel arbitrary.

## The idea

The **owner** decides, the AI drafts and builds, and **nothing is built until the
owner says "build"**. The kit makes that loop cheap to run and hard to get wrong.

## Two layers, never mixed

| Layer | Holds | Lives in | Edited by |
|---|---|---|---|
| **General** | Workflow, rules, component method, check method. Roles ("the primary action"), never values ("green"). | `.claude/skills/design-rules/` | Nobody inside a project. Changes go to this repo, with a version. |
| **Project** | This product's colors, type, shapes, voice, glossary, flows, components, decisions. | `DESIGN.md`, `product.md`, `design/` | The owner and the AI. |

A project fact in the general layer breaks reuse; a general rule edited in one
project makes projects drift. When the two disagree, stop and ask the owner.

## The seven phases

1. **Draft** every state, two or three options, in `design/<topic>/`. Never touch `src/`.
2. **Decide.** The owner picks, mixes or corrects. None of these is a go-ahead.
3. **Audit** the final draft against the component library, in `AUDIT.md`.
4. **Gate.** Build only on the word "build". A hook enforces it (`scripts/gate.mjs`).
5. **Build** only what was approved, atoms first.
6. **Check** at the cheapest depth that answers the question.
7. **Record** the decision, new components and the check ledger.

The gate is strict because a build from "I like option B" skips the audit and bakes
in one-off parts. Full steps: `skill/design-rules/SKILL.md`.

## No design yet

A new project starts at **seed**: drafts are free, the system is taken from the draft
the owner picks, settles through use on two screens, and is approved once on a
system sheet. See `skill/design-rules/starter.md`.

## Rules

Each rule has an id, a **Pass if** anyone can check, and a **Check**: *script* (a
tool judges) or *eye* (a person does). `rules/INDEX.md` lists them; read it, then
only the topic files a change touches. A rule that stops fitting isn't worked
around: name it, say why, and change it only after the owner approves.

## Components and checks

Components are atomic: atoms, molecules, organisms, pages, catalogued in
`design/components/library.html` (`components.md`). Checks cost tokens, so they are
planned: four tiers, the lowest that answers the question, and a ledger that
schedules full checks (`check-budget.md`).

Where each project file goes: `EXAMPLE.md`.
