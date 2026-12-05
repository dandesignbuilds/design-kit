# Components

The system is atomic: small parts combine into bigger ones, and every bigger part
is made of the smaller parts below it, never of copies of them. This file covers
the levels, how drafts relate to the system, the audit when a draft is picked,
outside designs, and how a component is added.

The viewable catalog is `design/components/library.html`: the prior-art lookup.
Check it before drafting.

## 1. Levels

A part belongs to the highest level it needs.

| Level | What it is | Made of | Examples |
|---|---|---|---|
| **Token** | A named value | Nothing | color role, type step, radius, motion |
| **Atom** | One thing that cannot be split and still do its job | Tokens | button, chip, input, switch, icon button |
| **Molecule** | A few atoms doing one job together | Atoms | search field, filter group, list row |
| **Organism** | A section of a screen with its own purpose and states | Molecules, atoms | header, toolbar, card with actions, panel |
| **Page** | A screen: organisms in a layout, with real content | Organisms, layout | a list page, a detail page |

- **Dependencies go down only.** An atom never contains a molecule; an organism never contains a page.
- **A bigger part nests the smaller ones.** A card uses the button atom, not its own button. If it needs a different button, the button gets a variant.
- **Atoms and molecules know nothing about the product's data.** They take props (a label, a number, a state). Organisms may know the product's objects.
- **One job, one component** (Y1). If two parts at one level do the same job, merge them.

## 2. A finished component

1. **One job**, named in a short phrase.
2. **Every state** it can be in, built in: rest, hover, focus, active, disabled, loading, working, done, failed, needs you, long text, empty.
3. **Both themes**, tokens only (S1).
4. **Few named props:** variants over many booleans, composition (children, slots) over a switch for everything.
5. **Keyboard and screen-reader support** (A1, A2) and reduced motion (B2).
6. **A library entry:** name, job, level, file, variants, states, the screens that use it, and what it is made of.

## 3. Drafts: free, starting from the system

- Look in the library first, so the draft begins from what exists.
- Then draw what is best: a new shape, pattern or component needs no justification at draft stage.
- Use the product's tokens so options compare fairly; a new value is fine if the idea needs it.
- *Optional:* label parts as you draw (`data-component="Button"` reused, `data-new` new). It makes the audit faster.

## 4. The audit of a picked draft

When the owner names the final draft, and before any build, check **every element**,
atoms first, and write the result to `design/<topic>/AUDIT.md`:

| Verdict | Meaning | Action |
|---|---|---|
| **Reused** | Matches an existing component | Use it |
| **Hand-drawn, component exists** | Drawn from scratch; a component already does this | Replace; name the component |
| **Close to one** | Almost an existing component, differs in one way | Propose a variant or prop; the owner decides (it changes a shared part) |
| **New** | Nothing in the library does this job | Propose adding it: level, name, what it nests, states |
| **One-off** | Page-specific, will not repeat | Stays local; say why |

For each **New** or **Close** item list: the job, the level, what it nests, the
states it needs, and where else it could be used. Also list tokens the draft uses
that don't exist, and existing components it would have to change. Then stop for
the owner's answer on each. Changing a shared component also means checking every
screen that uses it.

## 4a. Designs from outside (Figma, screenshots, references)

The project's system lives in code. Figma is a scratchpad, not a library: nothing
is kept in sync, and a Figma file's own variable and layer names do not enter the
project. A design from outside goes through the same audit as a picked draft, plus
a **token map**:

| In the incoming design | Verdict | Action |
|---|---|---|
| Equal to a project token | **Same** | Use the token |
| Close to a token (a slightly different gray, a 13px size) | **Nearest** | Use the nearest; list the difference for the owner to accept |
| No token near it | **Proposed addition** | List the job it does and where else it could be used; do not add it yet |

- **Nothing joins the system silently.** A new token or component is proposed with a reason and added only on purpose, after the owner approves.
- **Names follow the project** (N1), not the file.
- **Compare components first,** by job, atoms first; mark hand-drawn parts that have a component.
- Write the audit table and the token map to `AUDIT.md`, then stop. Building waits for "build".

## 4b. Before the system exists

At stage seed or sprout (`starter.md`) the library is empty or small, so **New** is
the expected verdict. The audit asks instead whether a part earns a token or a
component by the **rule of two**: it needs a use on a second screen. Until then it
is **One-off**, listed in the library's "Duplicates and gaps" section as a candidate. Values in the
project are `provisional`, then `settled` by use on two screens, and `ratified` only
when the owner approves the system sheet (section 4c).

Moving identical rules from a screen's file into a shared one is not a change to a
built component.

## 4c. The system sheet

One page, in `design/system/sheet.html`, built when the owner asks to ratify or when
three screens exist. It shows, in both themes, the project's values and parts **as
they look**, not as a list of names: the color roles with their text-on-surface
pairs, the type scale with a sample line each, radii, spacing steps, and the atoms
and molecules in their main states. Organisms and pages, which are whole screen
sections, are listed with a link to the screen that shows them. Show the two themes
side by side or with a toggle. Each entry carries its status (provisional, settled,
ratified). Unresolved contradictions come first, each with its options. It ends
with one question: "Make this the system?" Anything the owner wants changed is fixed
in the code and on the sheet first. The sheet is a view of the project, so it is
rebuilt (a small generator script is fine), never edited by hand.

## 5. Adding a component

After the owner approves the audit and says "build":

1. **Name the job** and check the library once more for a duplicate.
2. **Pick the level** and list what it nests. Build bottom-up: missing atoms, then the molecule, then the organism.
3. **Build it** in the project's components folder with every state and both themes, tokens only.
4. **Use it** in the screen being built, replacing any hand-drawn copy (search the code for its markup).
5. **Add it to the library** in the same change. A component missing from the library is not shipped.
6. **Record the decision** if it set a new pattern (`design/decisions/<topic>/`, and the project's rules if it is a product rule).

When a shared component changes: update its library entry and check every screen
that uses it, in both themes and at phone width.

## 6. Retiring and merging

Two components doing one job: keep the better one, move every use, delete the
other. A component with no users: delete it or mark it unused in the library.
Never leave two versions "for now".

## 7. Keeping the library honest

Once per audit, and before a PR: markup repeated in two or more places that is not
a component goes into the library's "Duplicates and gaps" list. That list is the
system's to-do.
