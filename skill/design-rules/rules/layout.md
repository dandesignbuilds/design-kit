# Layout

Where things sit and how they behave when the screen changes.

### L1. A container means something
Content you read sits on the page. A container marks something you can select, move or work on.

- **Pass if:** every box can be named as a thing the person acts on.
- **Check:** eye.
- **Why:** a box says "this is a thing you can act on". Boxes around reading text hide what is really clickable.

### L2. A decision holds at every size
The layout may reflow. Styles, order of emphasis and available actions stay the same.

- **Pass if:** screenshots at phone, tablet, laptop and wide widths show the same treatment of each element.
- **Check:** screenshots at four widths (fewer for a small change, see `check-budget.md`).
- **Why:** a resized app should look and act the same way.

### L3. The frame stays still
Headers and action bars stay put. Each region scrolls on its own, the page does not scroll around it, and scroll indicators show only when needed. Details open over the page or into space kept for them, and a component keeps its height across states.

- **Pass if:** no region has two scrollbars, no scrollbar shows on content that fits, and opening or closing anything leaves every other element where it was.
- **Check:** script counts scrolling areas and compares positions before and after; eye.
- **Why:** if the page jumps when something opens, people lose their place.

### L4. Actions sit by their object, in reach, wherever it appears
An object's actions are visible while the object is, in the same place on every screen. Common actions work wherever the object is shown, in its list and on its page. They are buttons, not only links or hidden menus.

- **Pass if:** the actions for an object stay visible while it is, the same action sits in the same place on every screen, and the three most common actions work from the list and from the page.
- **Check:** eye; scroll a long page.
- **Why:** when an action always sits by its object, the hand finds it without reading. Every extra page or menu between seeing and acting slows the work.

### L5. Space is planned
Work areas fill the height they have. An empty area says what goes there, or offers the next step.

- **Pass if:** no work area leaves blank space by accident, and every empty state has a message and an action.
- **Check:** eye, with no data and with a lot.
- **Why:** unplanned blank space reads as broken. An empty area that says what goes there turns a dead end into the next step.

### L6. One state at a time
A component shows one situation. When the situation changes, the component changes with it.

- **Pass if:** no component shows actions for two situations at once, such as approving and rejecting.
- **Check:** eye.
- **Why:** two situations on one panel make people work out which one is true now.

### L7. Layout parts own the spacing
A component does not set its own outer margin. Shared layout parts (a stack, a row, a grid, the page frame) set the gaps between components, so a component sits correctly wherever it is placed.

- **Pass if:** no component sets margin on its outer edge; the gap between two components comes from their parent layout.
- **Check:** script searches component roots for outer margins; eye after moving a component to another screen.
- **Why:** a component that carries its own margin looks right in one place and wrong in the next, and each screen then patches it.
