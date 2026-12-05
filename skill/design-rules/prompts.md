# Saved prompts

The requests that repeat in this project, and what each one asks for. The skill's
steps (SKILL.md) still apply to all of them.

## Start a design
> Start a design for [what it is].

For a project with no design (`starter.md`). Ask at most three questions, then
draft three directions that differ in kind, one deliberately odd, on one page.
Write nothing to `DESIGN.md` beyond the stage line and "Not yet decided" (and a short
`product.md`), and don't build. After the owner picks (a mix is drawn and confirmed first), extract the seed:
write `DESIGN.md` with only the values the pick used, marked `provisional`.

## Ratify
> Ratify.

Build the system sheet (`components.md`, section 4c): the colors, type, radii,
spacing and parts as they look, with their status. Ask one question: "Make this the
system?" On yes, everything becomes `ratified`; with three screens built, set
`Stage: rooted`. With fewer screens, ratify only what the owner names. Nothing is
shown or asked after each build; `settled` is set by the agent from use.

## Draft
> Draft [screen or component]. Find every state first. Don't build.

List the states, then make a draft page in `design/<topic>/` with two or three
options, in both themes, with real-length data. Stop and ask which one.

## Mix
> Mix [A] and [B]: [which part from each].

Combine exactly the named parts. Change nothing else, and say if two parts
conflict before drawing.

## Audit
> Final: [draft]. (or) Audit [draft].

Don't build yet. Go through every element of the picked draft against the
component library and write `design/<topic>/AUDIT.md`: reused, hand-drawn with
a component to replace it, close to one (a variant), new (level, what it nests,
states), one-off. Ask the owner to answer each new or changed part. See `components.md`.

## Build
> Build it.

Build the approved draft in `src/`. Afterwards, list every place the build differs
from the draft and why. Check it in the running app against the "done" list.

## Fix
> [screenshot] fix

Name the problem in one line, find its cause, and check where else the same cause
shows up. Fix it everywhere, or ask if the other places look deliberate.

## From Figma
> Bring [Figma link or frame] into the system.

Treat the frame like a picked draft: read it through the Figma connection, then
audit it against the library and map its colors, sizes and radii to the project
tokens (`components.md`, section 4a). Write `design/<topic>/AUDIT.md`: what is
reused, what is hand-drawn with a component to replace it, which values are the
same, nearest or a proposed addition, and what is new. Don't add anything to the
system or build; ask the owner about each proposed addition.
