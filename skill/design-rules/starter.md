# Starter: a project with no design yet

The rest of the kit assumes a system exists. This file is for the project that has
none. The system is **extracted from decisions, not written before them**: you draw
freely, the owner picks, and only then are the values that were really used named.
It grows as screens are built, and the full kit applies once it has roots.

## 1. Stages

The project's stage is one line at the top of `DESIGN.md` (a `Stage: sprout` line,
or `stage: sprout` in its front matter): seed, sprout or rooted. If `DESIGN.md` is
missing or has no stage line, the project is at **seed**.

| Stage | Means | Drafting | What may enter the system |
|---|---|---|---|
| **seed** | No picked direction | Fully free. Nothing to start from | Nothing |
| **sprout** | A direction is picked; 1 to 3 screens built | Free, compared against the picked direction | What the picked draft used, marked `provisional` |
| **rooted** | At least 3 screens, the system ratified on the system sheet, a library | The normal kit (SKILL.md) | Through the audit (`components.md`) |

## 2. The contract

A project is generated freely (section 5). Only these things are fixed, because the
ratify step, the checks and the other sessions look for them by name:

- `DESIGN.md` starts with a stage line (seed, sprout or rooted), as in section 1.
- Every token and component entry has a status: `provisional` (extracted),
  `settled` (used on two screens, set by the agent, reversible) or `ratified`
  (approved by the owner on the system sheet). A component entry also names the
  screens that use it; a ratified entry has a date.
- `DESIGN.md` has a **Not yet decided** section. A gap is written there, never guessed.
- Files stay where the kit expects them: `DESIGN.md`, `product.md`,
  `design/components/library.html`, `design/system/check-ledger.md`.
- Decisions go in `design/decisions/<topic>/`.

Section names, role names and the library layout are the project's own.

## 3. The flow

1. **Explore (seed).** List every state first; a state that doesn't apply to this
   product (phone width on a desktop-only tool) is marked *not applicable* and
   skipped. Then draw three directions on one page, with the same real-length
   content, both themes. They must differ in kind (structure, density, voice), not
   only in color. Make one of them deliberately odd. Show the states **once**, in a
   strip under the options, not per option. The drafts carry their own values in a
   `<style>` block; there is no token file to link yet. No rule about values applies;
   the universal rules (section 4) still do. Read the rules index and only the topics
   the draft touches, not every rule file. Change nothing in `src/`. The only files
   written besides the draft are the seed `DESIGN.md` and `product.md` of section 5.
   Stop.
2. **Pick.** The owner picks, mixes or corrects, as in SKILL.md. A pick is not a
   go-ahead. If the owner is unsure, run another round: three options that differ in
   kind from each other, one of which also breaks the direction of the last round
   (it can be the odd one), so the first pick doesn't lock in.
   - **A mix is a new draft.** Draw it, show it, and wait for the owner to confirm the
     drawing. Then extract from it. "Voice" or "tone" means copy and manner unless the
     owner says visual.
   - **A mix that contradicts itself** (an odd option "with the density of" one it
     contradicts): draw the nearest reading, name the other one in a line, and don't
     wait for an answer.
3. **Extract the seed.** For the picked (or confirmed mixed) draft only, write
   `DESIGN.md` v0: the colors by role, the type sizes, radii, spacing steps and motion
   it actually uses, and the words it uses for things. Name what is there; don't
   invent or tidy (6px stays 6px). Everything is `provisional`; whatever the draft
   didn't settle goes in **Not yet decided**. Run the sprout rules (T1, S1, E4) on the
   seed once and list what they flag, so the owner sees the cost before building; flags
   are for the owner, they don't change the values. Set `Stage: sprout`. Show it
   before building.
4. **Build the first screen.** Only after "build". Tokens first, then parts. A part
   becomes a library component when it is needed on a **second screen** (the rule of
   two), atoms first. A repeat within one screen is that screen's own part, not
   yet a component; list it in the `DESIGN.md` status table as `provisional`, with
   the one screen that uses it. The library page
   is created when the first part enters it, not before. Moving identical rules
   into a shared file is not a change to a built component.
   A later draft may start from the provisional values, which are a starting point,
   not a limit: each option may add or replace values, and says which.
5. **Settle, without asking.** After each build the agent updates `DESIGN.md` by
   itself. A token or component used on two screens, with nothing contradicting it,
   becomes `settled`. **Used on a screen** means it appears on that screen when it
   runs, not that a file defining it is loaded there. **Contradicting** means another
   entry or use does the same job differently (two radii for cards, one color meaning
   two things). A value that is merely off the scale is a proposed addition, not a
   contradiction. This is by use only, never by the owner's silence, and it is
   reversible: the owner says "change radius" and it is changed everywhere. The build
   summary mentions it in one line ("settled: green accent, 6px radius; say
   'change <x>' to reopen"). **No list of provisional items is shown and nobody is
   asked to approve or drop anything.** The agent asks only when a decision is
   **forced**: a new screen needs a value that conflicts with an entry (a second
   radius, a button that doesn't fit). One question, two options, at that point, before
   that part is built; the answer sets the entry. Rules that wait on a scale (the
   "From" column in `rules/INDEX.md`) apply to **settled** values; a provisional
   value is listed as a proposed addition and never fails a check.
6. **System sheet, then graduate.** When three screens are built (or when the owner
   says "Ratify"), build the **system sheet** (`components.md`, section 4c): one page
   showing the colors, type, radii, spacing and parts as they look. Ask one question:
   "Make this the system?" The sheet opens with any **unresolved contradictions**,
   each with the options; a plain yes does not cover them, and the owner picks one
   per contradiction. On yes, every other entry becomes `ratified` with the date, the
   stage becomes `rooted`, and a short entry goes in `design/decisions/system-v1/`.
   Anything the owner wants changed is fixed first and the sheet is shown again. A
   "Ratify" before three screens shows the sheet as it is and ratifies only what the
   owner names; the stage stays sprout. The agent never ratifies on its own. The full
   audit applies from rooted.

## 4. Rules by stage

- **Universal, from seed:** rules that need no system. In drafts they apply to what
  is drawn; in builds, to what runs. See the "From" column in `rules/INDEX.md`.
- **From sprout:** rules about scales and names (T1, S1, N1, E4, L7). Checked against the
  *settled* values (and, in the first screen, the provisional ones). A value outside
  them is a **proposed addition** to list, not a failure.
- **From rooted:** the lifecycle, baselines and performance budget (Y1 to Y3).

A rule that can't be checked yet is **skipped and said so**, never marked as passed.
A rule that doesn't apply to this product is marked **not applicable** and the reason
is given once.

Draft the sprout rules in from the start: after the first pick, later drafts begin
from the provisional scales, so T1 and S1 guide the drawing instead of flagging it
afterwards.

## 5. What to generate on "Start a design"

Ask only what is missing from three things: what it is for, who uses it, and hard
constraints such as an existing brand or platform. If the owner has already given
them, ask nothing. Then create only what the current stage needs:

- **Seed:** `product.md` with a few lines on purpose, users and voice;
  `DESIGN.md` with the stage line and **Not yet decided** (the open questions) and
  nothing else; `design/<topic>/` for the first draft round.
- **Sprout:** the extracted `DESIGN.md` (step 3), and the library page when the first
  part enters it (step 4). The library's "Duplicates and gaps" list starts then.
- At **rooted**, when there is something to write: the ledger (`check-budget.md`) and
  decisions. Before rooted, don't keep a ledger, round logs or per-change lines;
  the draft pages, `AUDIT.md` and the owner's answers in the decision entry are the record.

Create nothing that has no content yet, and keep the project's own words in headings.
The fixed files of the contract exist once they have content: `library.html` after the
first part enters it, the ledger at rooted.

## 6. Checks and the audit

- **Checks:** at seed and sprout use tier 0 and 1 only (`check-budget.md`), and its
  points table is advisory. Tier 0 is whatever the project has (type check, lint) and,
  from sprout, `scripts/check-raw-values.mjs` (on `src/`, not on draft pages). A full
  check starts at rooted, or earlier if the owner asks. The points table and
  thresholds are ignored until rooted: record no points.
- **Audit:** at seed and sprout, **New** is the expected verdict, not a problem. The
  question changes from "is it in the library?" to "does it earn a token or a
  component, by the rule of two?" Write the answer in `AUDIT.md` before building.
  When every verdict is New or One-off, it is one short table and the owner's "build"
  counts as the answer. Stop and ask only for a **Close to** verdict or a change to a
  component that is already built.
- **"Final" and "build" in one message:** write the audit, build the parts that need
  no answer, hold the rest and list them. A "build" with no pick, after a draft round
  that had options, gets one question: which option?
- **"Final" or "build" with no draft** ("your recommendation is final, build"): draw one
  recommended option and one alternative on a draft page, write the audit, then build the
  recommended one. Don't skip the draft.
- **A held part** is left out of the build and listed. The screen must still work
  without it: show an honest placeholder, never a hand-drawn copy of the missing part.
- **Changing provisional or settled values** is free and needs no rule change. Changing a
  ratified one follows "When a rule is wrong" in SKILL.md.
- **Moving a project in:** an app that already has a design starts at **rooted**, or
  at **sprout** if its values are scattered; extract them the same way as step 3.
