---
version: alpha
name: <product name>
kit: <design kit version, e.g. 0.3.0>
stage: <seed, sprout or rooted: rooted if the project already has a design; see starter.md>
description: >-
  <Two sentences: the product's character and what it is for. The rules that
  apply to any product live in .claude/skills/design-rules.>
colors:
  primary: "<the one signal color; or omit if there is none>"
  on-primary: "<text color on it>"
  light:            # one value per role; add roles only when a rule needs one
    bg: ""
    surface: ""
    raised: ""
    line: ""
    text: ""
    muted: ""        # secondary text, must meet 4.5:1
    faint: ""        # disabled and decoration only, never text
    good: ""
    warn: ""
    bad: ""
  dark:              # delete this block if there is one theme only
    bg: ""
    # ...same roles as light
typography:
  # One scale. Few steps, rem sizes, line heights on a 4px grid.
  # Name steps by role (small, body, lead, title), not by pixel size.
  body:
    fontFamily: ""
    fontSize: 0.875rem
    fontWeight: 400
    lineHeight: 1.25rem
rounded:
  # Name by role: control, input, card, pill. No one-off values.
  control: ""
components:
  # One entry per atom that exists: button-primary, button-secondary, chip, input.
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "{colors.on-primary}"
    typography: "{typography.body}"
    rounded: "{rounded.control}"
---

# <Product name>

Read this before building or changing any screen. Tokens above must match the
code; if they differ, fix whichever is wrong in the same change.

## Overview
- **Character:** <three words, in the owner's own words>.
- **One loud color with one meaning:** <what it means>.
- **Themes:** <one or two; each designed, not inverted>.
- **Voice of the machine vs the person:** <which text uses which family>.

## Colors
What each role is **in this product**: where the primary color is allowed (one
primary action per screen, real wins) and where it is not. Which color is text-safe.
What `faint` may and may not do. What `good`, `warn`, `bad` carry.

## Typography
The scale as a table: token, size, use. A screen shows at most seven sizes.
Hierarchy changes weight or color before it adds a size.

## Elevation & Depth
When a shadow is allowed (only something lifted above the page).

## Shapes
The radii by role and what each is for.

## Motion & Micro-interaction
When motion appears, durations and easings, what loops, and that reduced motion
turns it off.

## Components
Button hierarchy (one primary per screen), and a pointer to `product.md` for
product patterns and to `design/components/library.html` for the catalog.
