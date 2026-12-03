# Content

What the screen says, and whether it can be trusted.

### C1. Text has room
Our own words are never cut. Text from outside (such as titles) may be cut only when the full text is one step away. Paragraphs have space between them, lines have room for highlights, icons have room from edges. When text and decoration clash, add space instead of removing style.

- **Pass if:** with the longest real content, no label, button or message of ours is cut or wraps by accident; long text has paragraph spacing; no highlight, icon or border touches text.
- **Check:** script finds cutting styles; eye with the longest content.
- **Why:** cut text leaves the reader to guess. Our own words can be written to fit, so if they are cut the layout is wrong.

### C2. Summary first, detail on request
Navigation, tabs and choices carry a short summary: a count, a status or the first line. Messages have one shape everywhere: a picture, a headline, one line and the next step. The rest opens.

- **Pass if:** a newcomer can say what each section holds without opening it, and a closed message is at most two lines with at most one action.
- **Check:** eye, with a first-time user; script for message length.
- **Why:** people scan before they read. The key fact and the next step must land in a glance.

### C3. What the screen says is true
Every count matches what is listed, every sort matches its label, and progress measures real progress.

- **Pass if:** a test with known data gives the same numbers as the screen.
- **Check:** script.
- **Why:** the product only works if people trust what it reads for them. One wrong count makes them doubt every score.

### C4. One control per decision, and the choice updates everything
- **Pass if:** each decision can be made in one place, and every view that depends on it changes at once.
- **Check:** eye, clicking through.
- **Why:** two controls for one choice can disagree, and then the screen shows two truths.

### C5. Errors say what happened and what to do
An error names what went wrong in plain words, says the next step, and keeps what the person typed. It never shows raw system text. A failure the system caused says so and does not blame the person.

- **Pass if:** each error has a cause in plain words and an action; the form keeps its values; no stack trace, code or JSON appears.
- **Check:** eye, by forcing each error; script searches for raw error strings in the UI.
- **Why:** an error with no next step ends the task.
