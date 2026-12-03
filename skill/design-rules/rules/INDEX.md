# Rules index

General rules for any interface. They name roles ("the primary action"), never
values (a color name): each project says what the roles are in its own `DESIGN.md`.

Read this table, then open only the topic files the change touches. Every rule has
an id, a **Pass if** that anyone can check, and a **Check**: *script* means a tool
can judge it, *eye* means a person must.

Status: **active** = can be checked today. **needs setup** = the rule stands, but
something it relies on does not exist yet in the project.

| Id | Rule | Check | Status |
|---|---|---|---|
| **Emphasis** (`emphasis.md`) | | | |
| E1 | One primary action per view | script + eye | active |
| E2 | Information never looks like an action | script | active |
| E3 | Emphasis follows state | eye | active |
| E4 | Every theme is designed, not derived | script + eye | active |
| **Layout** (`layout.md`) | | | |
| L1 | A container means something | eye | active |
| L2 | A decision holds at every size | screenshots | active |
| L3 | The frame stays still | script + eye | active |
| L4 | Actions sit by their object, in reach | eye | active |
| L5 | Space is planned | eye | active |
| L6 | One state at a time | eye | active |
| L7 | Layout parts own the spacing | script + eye | active |
| **Content** (`content.md`) | | | |
| C1 | Text has room | script + eye | active |
| C2 | Summary first, detail on request | eye + script | active |
| C3 | What the screen says is true | script | active |
| C4 | One control per decision | eye | active |
| C5 | Errors say what happened and what to do | eye + script | active |
| **Behavior** (`behavior.md`) | | | |
| B1 | Waiting never blocks | eye | active |
| B2 | Motion explains a change | script + eye | active |
| B3 | Multi-step flows are state machines | eye + script | active |
| B4 | Undo beats confirm | eye | active |
| B5 | The URL holds the view | script + eye | active |
| B6 | Input meets people where they are | eye | active |
| B7 | The machine proposes, the person decides (AI features) | eye | active |
| **Type** (`type.md`) | | | |
| T1 | One scale, few sizes per screen | script | active |
| T2 | Small text stays readable | script + eye | active |
| T3 | Text grows with the person | script | active |
| **System** (`system.md`) | | | |
| Y1 | Every component has a lifecycle | script + eye | active |
| S1 | Every value comes from a scale | script + eye | needs setup: scales for radii and spacing, a raw-value script |
| N1 | Names mean one thing | script + eye | needs setup: the glossary |
| Y2 | Changes are compared with a reference | script | needs setup: baseline images |
| Y3 | Performance has a budget | script + eye | needs setup: limits |
| **Accessibility** (`accessibility.md`) | | | |
| A1 | Replace a default only if nothing is lost | script | active |
| A2 | Focus is designed | script + eye | active |
| A3 | Controls work for any input | script | active |
| A4 | State is never carried by color alone | script + eye | active |

Contrast is E4, text sizes are T2, text spacing is T3. Ids stay fixed; to add a
rule, take the next number in its topic. The history behind each rule (quotes,
dates, the old numbers) is in the project's evidence folder.

## Changing a rule

A rule that stops fitting is not worked around: name it, say why, and propose the
change to the owner. After approval, edit the topic file and this table.
