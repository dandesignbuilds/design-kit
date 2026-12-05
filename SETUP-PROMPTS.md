# Setup prompts

Paste these into Claude Code, in the project you are setting up, **one at a time,
in order**. Wait for each to finish before the next. They assume nothing about the
project: the AI asks you.

> **Rule for the AI, repeated in every prompt:** never copy values (colors, fonts,
> sizes, names) from any example or from another project. Ask the owner.

Before you start: copy `skill/design-rules/` from this kit into the project at
`.claude/skills/design-rules/`, and keep this kit's `templates/` folder somewhere
Claude can read it (for example `design/kit-templates/`, which you can delete after
setup). Treat the skill as read-only.

---

## 0. Install check

```
Read .claude/skills/design-rules/SKILL.md and HOW-IT-WORKS from the design kit if
present. Confirm in five lines: who "the owner" is, the seven phases, what counts
as a go-ahead to build, and where project files go. Don't change anything yet.
```

## 0b. No design yet (use instead of 2 and 3)

```
Read .claude/skills/design-rules/starter.md. This project has no design yet. Start a
design for <what it is, who uses it, any hard constraints>. Follow the starter flow:
three directions that differ in kind, one odd, in design/<topic>/. Write nothing to
DESIGN.md beyond the stage line and "Not yet decided", and don't build.
```

After you pick, the AI extracts `DESIGN.md` from your pick. Run prompts 1, 4 and 5 as
usual; skip 6 until a second screen needs a shared part.

## 1. Agent file

```
Add the block from templates/AGENTS.design-block.md to AGENTS.md (create the file
if missing; if the project uses CLAUDE.md, put it there). Keep the rest of the file
as it is.
```

## 2. Interview, then DESIGN.md

```
Interview me before writing anything. Ask one short group of questions at a time,
and wait for my answers:
1. The product in one sentence, who uses it, and its character in three words.
2. The one action that should look primary on a screen, and the one color (if any)
   that carries a real meaning. What does that color mean?
3. Themes: light only, or light and dark? If both, each is designed, not inverted.
4. Typography: families, and which text is "the machine's voice" vs text people read.
5. Shape: how rounded, and any shapes with meaning.
6. Motion: when it appears, how fast, and whether it loops.
7. Anything I already have: a Figma file, brand guide, existing CSS or Tailwind config.
Then write DESIGN.md from templates/DESIGN.template.md: fill the front matter
(colors per theme, typography scale, rounded scale, components) and all seven prose
sections. State in Colors what each role means in this product, and in Typography
that a screen shows at most seven sizes. Set the kit version at the top. Do not
copy values from any example. Show me the file and ask what to change.
```

## 3. If the project already has code

```
This project already has UI code. Find its tokens (CSS variables, Tailwind config,
theme file). List every color, font size, radius and spacing value in use. Propose
which become DESIGN.md tokens, which are the same value written twice, and which
are one-offs. Don't change src/. Ask me which to keep.
```

(Skip this prompt for a new project.)

## 4. product.md

```
Interview me, then write product.md from templates/product.template.md: the voice
(how the product speaks, words to avoid), a glossary (each product word and the one
thing it means), the main flows written as lists of states (including failed and
partly failed), how AI-written text is marked if the product has AI, and any
product-specific components or rules. Ask for anything you can't infer. Don't
invent product facts; put what is undecided under "Open".
```

## 5. Folders and ledger

```
Create the project folders: design/decisions/, design/components/, design/system/,
design/evidence/. Copy templates/check-ledger.template.md to
design/system/check-ledger.md. Copy templates/evidence/README.md to
design/evidence/README.md, and the other evidence templates to design/evidence/ as
rule-history.md, decisions-log.md and design/evidence/case-studies/ and
audit-reports/ (empty folders; keep their templates there as *.template.md).
```

## 6. Library

```
Create design/components/library.html as a single viewable page that lists the
project's components by level (atoms, molecules, organisms, pages), each with name,
states, what it is made of, and which file implements it. Start with the atoms the
code already has or DESIGN.md names (button, input, chip, if present). Build it from
this project's own tokens, in both themes if the project has them. Don't add
components that don't exist yet. Explain in a note at the top how a component is
added (see components.md).
```

## 7. Verify the setup

```
Check the setup and report in a table: AGENTS.md has the design block; DESIGN.md
exists with front matter and all seven prose sections; product.md exists; the
skill is at .claude/skills/design-rules; the folders and ledger exist; library.html
opens. If DESIGN.md can be linted (npx @google/design.md lint), run it. List
anything missing. Don't fix without asking.
```

## 8. First draft

```
Draft [screen or component]. Find every state first. Don't build.
```

---

## Day-to-day prompts

The same requests are saved in `skill/design-rules/prompts.md`: **Draft**, **Mix**,
**Audit**, **Build** (say "build it"), **Fix** (a screenshot and "fix"), **From Figma**.

## Evidence prompts

Use these when the situation comes up. Evidence is not read by default.

**Log a decision** (after the owner approves a draft):
```
Record the decision for [topic] in design/decisions/[topic]/ using
templates/decision.template.md: the options, each round of changes, the owner's
answers in their own words, and the final pick. Add a line to
design/evidence/decisions-log.md.
```

**Record why a rule exists** (when a rule is added or changed):
```
Add an entry to design/evidence/rule-history.md for rule [id]: the owner's words,
the date, what prompted it. Don't put the quote in the rule file itself.
```

**Case study** (a finished piece of work worth keeping):
```
Write design/evidence/case-studies/[name].md: the problem, what was tried, what
was decided and why, with links to the drafts and decisions.
```
