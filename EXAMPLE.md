# What a set-up project looks like

Structure only. Do not copy values from any project; the point is the shape.

```
AGENTS.md                      has the Design block (templates/AGENTS.design-block.md)
DESIGN.md                      front matter (colors, type, rounded, components) + 7 prose sections
product.md                     voice, glossary, patterns, flows as states, open list
.claude/skills/design-rules/   the kit's skill, read-only
design/
  onboarding/                  a draft page, two or three options, both themes
    AUDIT.md                   written after the owner names the final draft
  decisions/onboarding/
    ONBOARDING.md              the approved design, rounds and answers (decision.template.md)
  components/library.html      the catalog, grows through each audit
  system/check-ledger.md       small, read at the start of a check
  evidence/                    history, not read by default
    rule-history.md  decisions-log.md  case-studies/  audit-reports/
```

## After a few weeks, expect

- `DESIGN.md` has real values and an "Open" list of what is still undecided.
- Each approved screen has a decision file; the library has more atoms than at
  the start, each with "used by".
- The ledger shows small and medium changes, and one full check on a schedule.
- Rule changes have an entry in `design/evidence/rule-history.md`.

## Common first-week mistakes

- Building after "I like B". Only "build" counts.
- Copying colors or fonts from another project instead of answering the interview.
- Editing the skill inside the project. Propose the change upstream instead.
- Drafting without reading the library, so every draft hand-draws a button.
