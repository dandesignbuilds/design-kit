# Type

One scale, readable small text, text that grows. Checked against IBM Carbon,
Material 3 and WCAG; the differences are noted.

### T1. One scale, few sizes per screen
Every size comes from one scale: few steps, every size an even whole number (no fractions). The 4px grid applies to line heights and spacing: line heights are multiples of 4. A one-off size is a missing step: add it to the scale, or use the nearest one. A screen uses at most seven sizes, open overlays included. App-wide parts shown on every screen (a rail, a dock) are checked as their own surface. Logos and wordmarks are artwork, not text, and are not counted. Change weight or color before adding a size.

- **Pass if:** every font size and line height in the code is a scale token, and no screen, in any of its states, shows more than seven sizes.
- **Check:** script on the code; script page by page, with panels open.
- **Why:** without a scale every new screen invents its own sizes and the product stops looking like one thing. Each extra size is one more level to decode; weight and color can do the rest.
- **Sources:** Carbon, Zebra and Shoptet all build on a 4px unit with no fractional values.
- **Changed 5 Dec 2026:** the text said sizes sit "on a 4px grid", and two dry runs could not tell whether that meant font sizes (14 and 22 are even but off the grid) or only line heights. Sizes are now even whole numbers; the 4px grid is for line heights and spacing.

### T2. Small text stays readable
Size has a floor set by the text's job, weight rises as size falls, and small text never uses the faintest color.

- **Actionable text** (clicked, typed into, or needed to finish a task, including errors): 12 at least.
- **Text people read** (descriptions, messages, anything over one line): 14 at least.
- **Supporting text** (meta, counts, timestamps, keyboard hints): 10 at least. Never the only place a needed fact appears.

| Size | Weight | Tracking |
|---|---|---|
| 10 | Medium (500) | Open, more if all caps |
| 12, actionable | Medium (500) | Slightly open |
| 12 to 14, reading | Regular (400) | Normal |
| 16 and up | Regular for text, Medium for titles | Normal, tighter from 24 |

- **Pass if:** no text is below its floor; nothing at 10 is clickable or required; nothing at 12 or below is lighter than Medium when actionable; no weight is lighter than Regular under 16; no text people need uses the faintest color.
- **Check:** script for sizes, weights and colors; eye for the text's job.
- **Why:** text people click or need must be readable by everyone on any screen; only text they can skip may be smaller. Low contrast on top of small size makes it unreadable for many.
- **Sources:** Carbon's smallest label and helper text are 12; Material 3 goes to 11, which even steps rule out. Material 3 sets labels Medium and body Regular. The 14 floor for reading follows Carbon and Material body sizes.

### T3. Text grows with the person
Sizes are set in rem so browser settings and zoom work. Text spacing can be raised to WCAG's test values (line height 1.5, letter spacing 0.12em, word spacing 0.16em, paragraph spacing 2em) without losing content.

- **Pass if:** at 200% zoom and with those spacing overrides, nothing is cut or overlaps.
- **Check:** script injects the spacing styles; screenshots at 200%.
- **Why:** the people who enlarge text need it most. If the layout breaks when they do, the product fails the people with the least room to work around it.
- **Sources:** WCAG 1.4.12 (text spacing), 1.4.4 (resize text). Fixed heights are the usual failure; they also break L3.
