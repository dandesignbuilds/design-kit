# Accessibility

Contrast is E4, text sizes are T2, text spacing and zoom are T3. These cover the rest.

### A1. Replace a default only if nothing is lost
A custom control may replace a browser or platform default only if it keeps keyboard use and screen-reader support, and follows the other party's rules.

- **Pass if:** each custom control works by keyboard, is announced by a screen reader, and follows the provider's guidelines.
- **Check:** script for accessibility; read the provider's terms.
- **Why:** browser controls come with keyboard use, screen-reader support and platform rules built in. A custom one that drops them locks people out or breaks a provider's terms.

### A2. Focus is designed
Focus always goes somewhere sensible. A dialog takes focus and returns it to what opened it. Escape closes only the top overlay. After removing an item, focus moves to the next one. Progress that changes without the person acting is announced. Shortcuts are shown where they work and never clash.

- **Pass if:** walking every flow by keyboard never loses focus to the page top; each dialog returns focus on close; with two overlays open Escape closes the top one only; changing progress is announced to a screen reader.
- **Check:** script for focus order; eye, by keyboard only.
- **Why:** focus is the keyboard and screen-reader user's cursor. A lost cursor makes the product unusable for them and is invisible to everyone else.

### A3. Controls work for any input
Anything clickable has a hit area of at least 24px in each direction, and at least 44px on touch; the visible shape may be smaller. Hover may add comfort, never information or actions: anything shown on hover is also reachable by touch and by keyboard.

- **Pass if:** every control measures 24px or more (44px at phone width) in hit area, or has that much free space around it; every hover-only element has a tap and a keyboard equivalent.
- **Check:** script measures hit areas and searches for hover-only styles; eye at phone width and by keyboard.
- **Why:** small targets are missed, touch has no hover, and many people do not use a mouse. A fact or action reachable only one way is lost to the rest.
- **Sources:** WCAG 2.2, 2.5.8 (target size, minimum).

### A4. State is never carried by color alone
Every state shown by color (good, warn, bad, selected, on, off, error) also has a word, a shape or an icon. It still reads in forced-colors mode and for color-blind people.

- **Pass if:** with all color removed, each state can still be told apart; the page works with forced colors on.
- **Check:** script screenshots in grayscale and in forced-colors; eye.
- **Why:** about one in twelve men cannot tell some colors apart, and anyone can be on a washed-out screen in sunlight.
- **Sources:** WCAG 1.4.1 (use of color).
