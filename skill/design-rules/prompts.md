# Saved prompts

The requests that repeat in this project, and what each one asks for. The skill's
steps (SKILL.md) still apply to all of them.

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
