# Check budget: spend tokens where they find problems

Every check costs tokens: screenshots, page reads, scripts, and the context they
add. So a check is **planned**: the right scope, at the right moment, at the
cheapest depth that still answers the question. This file replaces "check
everything" with "check what could have changed".

It extends the check phase in SKILL.md (light checks while building, full checks before
shipping).

## 1. Plan before you check

Before any test or audit, write a **check plan** in a few lines and show it:

```
Changed:   <files / components / tokens, from git diff --stat>
Affects:   <screens that use them, from the library's "used by">
Plan:      flows: …  pages: …  sections/components: …  states: …
           themes: light / dark   widths: 375 / 1280   depth: Tier N
Skipped:   <what was not checked, and why it is safe>
Cost:      S / M / L
```

How to fill it from the work done:

- **What changed** comes from the diff, not from memory.
- **What it affects** comes from the library: a changed component's "used by"
  list is the list of screens to look at, nothing more.
- **Which states** come from phase 1 of the skill: only the states the change can
  touch.
- **Which widths and themes** depend on the change: a color or token change
  needs both themes at one width; a layout change needs two widths in the
  theme it was built in; a type change needs one theme and the longest content.
- **Cost S** (one component, a few states), **M** (one screen or a shared
  component and its users), **L** (several screens or the full app). Ask the owner
  before any L.

At stage seed or sprout (`starter.md`) use tiers 0 and 1 only; a full check
starts at rooted. Tier 0 is whatever the project has (type check, lint) plus
`scripts/check-raw-values.mjs` from sprout on. At those stages the points table in section 3 is advisory:
log changes if a ledger exists, but don't treat a threshold as "full check now".

## 2. Depth tiers

Use the lowest tier that answers the question.

| Tier | What | When |
|---|---|---|
| **0** | Type check, lint, token/raw-value scan on the diff | Always, after any change |
| **1** | The changed component or section: its states, in the library or the running app, read as text (DOM, console, scripts) first | After each build step |
| **2** | The affected screens, found from "used by": one screenshot per state that changed, at the widths the change needs | When a shared component, a token or a layout changed |
| **3** | The full app: every screen, both themes, four widths, the detector scripts, 200% zoom | On purpose (section 3) |

## 3. Full checks are scheduled by change volume

A full check is a decision, not a habit. Keep a **ledger** of UI changes since the
last full check in `design/system/check-ledger.md`: one line per change (date,
what, size, tier run). The size decides when the next full check is due:

| Size | What counts | Points |
|---|---|---|
| **Small** | Copy, one spacing or color on one screen, a bug in one component | 1 |
| **Medium** | A variant or state added, a screen layout changed, one shared component changed | 3 |
| **Large** | A token or global CSS changed, a new screen, a new atom or molecule used widely, a theme change | 8 |

- **0 to 4 points since the last full check:** it can wait for next week.
- **5 to 9:** run a full check this week, before the next PR to main.
- **10 or more, or any single large change:** run a full check now, scoped to
  everything the large change reaches.
- **Never** more than four weeks without one if anything changed.
- A full check always runs before a release or a PR to main that carries UI
  changes the last full check has not seen.

The numbers are a starting point: adjust them after a few weeks of the ledger.

Suggest, don't start: when the points cross a line, say so and give the plan.
The owner decides when it runs.

## 4. More rules in the same spirit

1. **Cheapest read first.** Page text, the accessibility tree, console and
   scripts before screenshots. A screenshot is for a visual claim only (spacing,
   color, alignment), never to read text.
2. **Shrink the picture.** Screenshot a region, or scale it down, instead of the
   whole viewport at full size, unless the whole layout is the question.
3. **Resolution ladder.** Start at the width where the change matters. Move to
   another width only if the layout can differ there. Four widths are for full
   checks.
4. **Don't recheck the unchanged.** Note the commit each area was last checked
   at, in the ledger. If nothing in its files, tokens or users changed since,
   skip it and say so.
5. **One pass, then fix.** Run the check once, collect every finding, fix them
   all, then re-run only what failed.
6. **Stop at a systemic failure.** If the same cause shows in the first two
   places, stop, fix the cause, and then continue. Don't catalog it ten times.
7. **Grep before you read.** Find the lines first, read a range, never a whole
   large file for one fact.
8. **Name the cost before a big one.** Anything L, a full check, or a sub-session
   gets an estimate and the owner's yes first. A sub-session starts cold and re-reads
   what you already know, so use one only for work that is separate.
9. **Low-limit mode.** When the owner says the limits are low, run only tiers 0 and 1,
   write everything deferred into **Owed checks** in the ledger, and say so.
   Nothing is silently skipped; it is moved.
10. **Say what was not checked.** Every report ends with what was skipped, what
    is owed, and the risk of waiting (this extends the line already in SKILL.md).

## 5. The ledger

`design/system/check-ledger.md`, one short file:

```
## Since last full check (date, commit)
| Date | Change | Size | Points | Checked at tier | Owed |
## Owed checks
- <check>  (reason deferred)
## Full checks
| Date | Commit | Scope | Findings |
```

Keep it short; it is read at the start of a check and updated at the end.
