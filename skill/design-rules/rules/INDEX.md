# Rules index

General rules for any interface. They name roles ("the primary action"), never
values ("lime"): each project says what the roles are in its own `DESIGN.md`.

Read this table, then open only the topic files the change touches. Every rule has
an id, a **Pass if** that anyone can check, and a **Check**: *script* means a tool
can judge it, *eye* means a person must.

**From** = the project stage at which the rule starts to apply (`starter.md`).
**seed**: needs no system, so it applies from the first draft. **sprout**: needs
named scales or words; checked against the project's `settled` values (and the
`provisional` ones on a first screen), and a value outside them is a proposed
addition, not a failure. **rooted**: needs a
ratified library, baseline images or limits. A rule that can't be checked yet is
skipped and said so, never marked as passed; a rule that doesn't apply to the product
is marked not applicable. An established project is rooted, so
all rules apply.

| Id | Rule | Check | From |
|---|---|---|---|
| **Emphasis** (`emphasis.md`) | | | |
| E1 | One primary action per view | script + eye | seed |
| E2 | Information never looks like an action | script | seed |
| E3 | Emphasis follows state | eye | seed |
| E4 | Every theme is designed, not derived | script + eye | sprout |
| **Layout** (`layout.md`) | | | |
| L1 | A container means something | eye | seed |
| L2 | A decision holds at every size | screenshots | seed |
| L3 | The frame stays still | script + eye | seed |
| L4 | Actions sit by their object, in reach | eye | seed |
| L5 | Space is planned | eye | seed |
| L6 | One state at a time | eye | seed |
| L7 | Layout parts own the spacing | script + eye | sprout |
| **Content** (`content.md`) | | | |
| C1 | Text has room | script + eye | seed |
| C2 | Summary first, detail on request | eye + script | seed |
| C3 | What the screen says is true | script | seed |
| C4 | One control per decision | eye | seed |
| C5 | Errors say what happened and what to do | eye + script | seed |
| **Behavior** (`behavior.md`) | | | |
| B1 | Waiting never blocks | eye | seed |
| B2 | Motion explains a change | script + eye | seed |
| B3 | Multi-step flows are state machines | eye + script | seed |
| B4 | Undo beats confirm | eye | seed |
| B5 | The URL holds the view | script + eye | seed |
| B6 | Input meets people where they are | eye | seed |
| B7 | The machine proposes, the person decides (AI features) | eye | seed |
| **Type** (`type.md`) | | | |
| T1 | One scale, few sizes per screen | script | sprout |
| T2 | Small text stays readable | script + eye | seed |
| T3 | Text grows with the person | script | seed |
| **System** (`system.md`) | | | |
| S1 | Every value comes from a scale | script + eye | sprout (needs scales for radii and spacing, a raw-value script) |
| N1 | Names mean one thing | script + eye | sprout (needs the glossary) |
| Y1 | Every component has a lifecycle | script + eye | rooted |
| Y2 | Changes are compared with a reference | script | rooted (needs baseline images) |
| Y3 | Performance has a budget | script + eye | rooted (needs limits) |
| **Accessibility** (`accessibility.md`) | | | |
| A1 | Replace a default only if nothing is lost | script | seed |
| A2 | Focus is designed | script + eye | seed |
| A3 | Controls work for any input | script | seed |
| A4 | State is never carried by color alone | script + eye | seed |

Contrast is E4, text sizes are T2, text spacing is T3. Ids stay fixed; to add a
rule, take the next number in its topic. The history behind each rule (quotes,
dates, the old numbers) is in the project's evidence folder.

## Changing a rule

A rule that stops fitting is not worked around: name it, say why, and propose the
change to the owner. After approval, edit the topic file and this table.
