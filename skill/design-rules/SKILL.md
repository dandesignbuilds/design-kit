---
name: design-rules
description: How to draft, build and check UI so it follows the project's design system. Use before drafting UI, building an approved draft, fixing a UI problem from a screenshot, bringing in an outside design (such as a Figma frame), or reviewing a UI change. Gives the workflow phases, the general rules with pass checks, the atomic component system and how to check without wasting tokens.
---

# Design rules

The **owner** is the person who decides: picks drafts, answers audits, says "build".

## Parts

General (the same in every project):

- `rules/INDEX.md`: the rules by topic, each with a **Pass if**. Read the index, then only the topic files the change touches.
- `components.md`: atomic levels, draft freedom, the audit of a picked draft, adding a component, outside designs.
- `check-budget.md`: checks cost tokens, so they are planned; tiers and the ledger.
- `prompts.md`: the saved requests.
- `scripts/`: `check-raw-values.mjs` (the tier 0 check for S1 and T1), `contrast.mjs`
  (colour pairs for E4 and T2) and `gate.mjs`
  (hooks that enforce the build gate and print the first line of a session). See
  `scripts/README.md`.
- `commands.md`: when to offer the builder a slash command (`/compact`, `/rewind`,
  `/code-review`, `/ship` and so on), in one line, once per reason.
- `starter.md`: for a project with no design yet. The stages (seed, sprout,
  rooted), how a system is extracted from picked drafts, and what each stage
  requires. **Read it first when `DESIGN.md` is missing or its stage line isn't
  rooted.**

The project's own (a project fills these in):

- `DESIGN.md`: tokens and what each role is in this product.
- `product.md`: voice, glossary, flows, product patterns.
- `design/`: drafts in `design/<topic>/`, `design/decisions/<topic>/`, the catalog
  `design/components/library.html`, `design/system/check-ledger.md`, and
  `design/evidence/` (history; not read by default).

When a general file and a project file disagree, stop and ask.

## Phases

1. **Draft.** List every state first (empty, loading, working, done, failed,
   needs you, long text, phone width, both themes). Read the component library,
   then draft in `design/<topic>/`: two or three named options on one page, both
   themes, real-length data. Start from the system, not limited by it. Where
   there is no system yet (stage seed), start from nothing: `starter.md`. Never
   change `src/`. Stop.
2. **Decide.** The owner picks, mixes or corrects. Combine exactly the named
   parts, change only what was asked, say if parts conflict. Answer questions
   and update the draft. A pick, a question or a correction is **not** a go-ahead.
3. **Audit.** When the owner names the final draft (or brings a design from
   outside), check every element against the library (`components.md`,
   sections 4 and 4a). Write `design/<topic>/AUDIT.md` and ask about each new or
   changed part. (Before the system is rooted, a short audit and "build" may be
   the answer: `starter.md`, section 6.)
4. **Gate.** Build only when the owner says "build" in so many words. If "build"
   comes with "final", write the audit, build the parts that need no answer, and
   hold the rest. If "build" comes with no pick after a round with options, ask which.
   If it comes with no draft at all, draw one recommended option and one alternative,
   audit, then build.
   With no system yet, `starter.md` section 6 says when the audit may be short.
5. **Build.** Only what was approved, bottom-up (atoms first). Fix a cause
   everywhere it shows, not only where it was seen. Afterwards list anything
   that came out different from the draft.
6. **Check.** Write a check plan first, then run the lowest tier that answers
   the question (`check-budget.md`). A full check runs on purpose: when the ledger
   says it is due, and before a commit or PR that carries UI changes no full
   check has seen. Use the list below. Say what you could not check.
7. **Record.** Save approved designs in `design/decisions/<topic>/` with the
   rounds and answers; add new or changed components to the library; update the
   ledger. Ask before any commit or PR.

## Done list

On the running app, not only in the code:

- [ ] Every rule the change touches passes its **Pass if**.
- [ ] No raw type size, color, radius or spacing in components (S1, T1); at most
      seven sizes per screen.
- [ ] At most one primary action per screen, and nothing that can't be clicked
      is styled as one (E1, E2).
- [ ] Both themes look right; the phone width has no sideways scroll.
- [ ] Every state from phase 1 is visible somewhere you checked.
- [ ] Text at the longest real length is not cut or wrapped by accident (C1).
- [ ] The audit was answered, no hand-drawn copy of an existing component
      remains, and every new or changed component is in the library.

## When a rule is wrong

Don't work around it. Name the rule, say why it fails, and propose the change to
the owner in the chat. After approval, edit the topic file and the index.
