# System

How the parts are named, valued, built and kept. The levels and the audit are in
`components.md`.

### Y1. Every component has a lifecycle
A component is **draft**, **stable** or **deprecated**. A deprecated one names its replacement; every use moves over, then it is deleted. Two versions are never kept "for now".

- **Pass if:** each library entry shows its status; no deprecated component has uses left; no two stable components do one job.
- **Check:** script compares the library's list with the code's imports; eye for duplicate jobs.
- **Why:** without a status nobody knows which version to use, and the old one never leaves.

### S1. Every value comes from a scale
Color, type, radius, spacing, shadow, layer (z-index), breakpoint and motion each come from a short scale. A one-off value is a missing step: add it to the scale or use the nearest one. Define only what the product uses, and add a value when something needs it.

- **Colors come in tiers, one hop at a time.** The palette (raw colors) is defined once. Roles (surface, text, line) refer to the palette and change per theme. Each component's colors refer to roles. A raw color is never written in a component. A small product may start with two tiers (palette, roles) and add a third only when roles are not enough.
- **Layers:** menus, dialogs, toasts, fixed bars and the like sit on a short layer scale, never on ad hoc z-index values.
- Type has its own detail in T1 to T3.

- **Pass if:** no raw color, radius, spacing, shadow, z-index or breakpoint appears in a component; every role has a value in each theme; every component color is a role; every z-index is a layer token.
- **Check:** script searches the code for raw values outside the tokens file; eye for role names (N1).
- **Why:** without scales every screen invents its own values. With named steps people and AI pick instead of guess. With color tiers, a recolor changes one palette value and a change of meaning touches one role. A lean set is easier to check for contrast and for use.

### N1. Names mean one thing
A component, token or file is named for what it does, never for how it looks (`SourceRow`, not `GreyCard`). The same name is used in the draft, the code and the library. The product keeps a short glossary of its own words: each word means one thing and each thing has one word, on every screen.

- **Pass if:** every component can be described as "it does X" without a color, size or shape word; draft, code and library use one name for it; no concept has two names on screen, and each glossary word is used only with its meaning.
- **Check:** script lists names with look words and searches copy for listed synonyms; eye.
- **Why:** a look-based name is wrong the day the look changes. Two names for one thing read as two things, and one name for two things reads as a bug.

### Y2. Changes are compared with a reference
Each stable component's states, in both themes, have a stored reference image. Every build is compared with its reference: components against their baselines, screens against the approved draft. Every difference is listed and either fixed or approved. Only what a change touched is compared (`check-budget.md`).

- **Pass if:** each stable component's states have a baseline; a change to a shared component shows a before and after for its states and for the screens that use it; after a build there is a list of differences from the draft with a decision for each; no unlisted difference shows at the compared widths.
- **Check:** script compares screenshots; eye on the list.
- **Why:** "fix the cause everywhere" and "build only what was approved" cannot be checked from memory or by eye across every screen. A visual comparison is the proof, and it costs a few images.

### Y3. Performance has a budget
Each screen has limits for interaction delay, layout shift and code size. Heavy parts load only when needed. Animation uses transform and opacity only.

- **Pass if:** each screen stays within its limits on a slow connection; no animation moves layout.
- **Check:** script measures; eye on a slow network.
- **Why:** a tool for fast work that feels slow fails its one job. Limits stated in advance stop slow growth, one small addition at a time.
