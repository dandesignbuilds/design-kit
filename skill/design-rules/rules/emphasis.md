# Emphasis

What stands out, and when.

### E1. One primary action per view
Actions come in three levels: primary, secondary, tertiary. Back and Cancel are always tertiary.

- **Pass if:** no state of a view shows more than one primary action.
- **Check:** script counts them; eye on states that appear together.
- **Why:** two main actions compete.

### E2. Information never looks like an action
The style of the primary action belongs to actions. Status, tags, steps and readouts use other styles.

- **Pass if:** nothing that can't be clicked uses the primary action's fill or color.
- **Check:** script.
- **Why:** people click things that do nothing, and the real next step stops standing out.

### E3. Emphasis follows state
Calm at rest. Strong while working, or when the person is needed. Results are graded too: an ordinary good ending is quieter than a real win.

- **Pass if:** each state of a component has its own level, and no resting state is louder than an active one.
- **Check:** eye, state by state.
- **Why:** something loud at rest is learned and ignored, then missed when it really needs the person.

### E4. Every theme is designed, not derived
Each theme keeps the same order of emphasis and passes contrast on its own. The lowest-contrast color is only for disabled states and decoration, never for text people need.

- **Pass if:** text reaches 4.5:1 (3:1 for large text and controls) in every theme, and the same element ranks the same in each.
- **Check:** script for contrast; eye for emphasis.
- **Why:** inverting colors is not enough: dark themes have different contrast to the eye, so each is curated.
- **Sources:** WCAG 1.4.3 (contrast), 1.4.11 (non-text contrast).
