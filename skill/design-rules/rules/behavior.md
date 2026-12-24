# Behavior

Waiting, motion, flows and control.

### B1. Waiting never blocks
The layout appears at once. Long work goes on while the person moves around. Progress shows how far it is and how long is left. The result is marked where the person will look for it.

- **Pass if:** the person can keep using the product during any wait over a second, and see its progress.
- **Check:** eye on a slow network.
- **Why:** a page that stops responding while data loads loses the person's trust and time.

### B2. Motion explains a change
Motion shows that something changed and how. It eases, keeps shapes intact and plays once. It loops only while work is going on, and it stops when the person asks for reduced motion.

- **Pass if:** each animation can be named as a change of state, and reduced motion turns it off.
- **Check:** script for reduced motion; eye for the rest.
- **Why:** motion pulls the eye. For a real change it shows what happened; as decoration it distracts and tires.

### B3. Multi-step flows are state machines
A flow with steps (a run, a generation, adding a source) lists its states and the allowed moves between them. Each state has one look; a move not in the list cannot happen. Work with many parts has a "some failed" state: how many worked, which did not and why, and a retry for those only. The parts that worked stay usable.

- **Pass if:** the states and moves are written down; the code cannot reach a state outside them; every state is shown in the library or a draft; each multi-part flow has a visible partial-failure state with counts, reasons and a retry for the failed parts.
- **Check:** eye on the list and by forcing one failure among several; script or test walks every allowed move.
- **Why:** flows built from loose flags drift into impossible states ("working" and "done" together). Treating one failure as total throws away good work. The written list is also the state list drafting starts from.

### B4. Undo beats confirm
Prefer making an action undoable over asking "are you sure". Use a confirm only for what cannot be undone, and make it name the thing and the consequence.

- **Pass if:** every destructive action is undoable, or its confirm names the item and says it cannot be undone; no confirm asks about something undoable.
- **Check:** eye, on every delete, remove and send.
- **Why:** people click through confirms without reading, so they protect little and slow every use. Undo protects and costs nothing when unused.

### B5. The URL holds the view
What the person sees (filters, selected item, tab, sort, search) lives in the address, so Back, reload and a shared link return to the same view.

- **Pass if:** reloading the page, or opening its link in a new tab, shows the same view; Back steps through views, not out of the app.
- **Check:** script reloads and compares; eye on Back.
- **Why:** view state kept only in memory is lost on reload and cannot be shared.

### B6. Input meets people where they are
Offer quick choices, leave room for their own words, and accept files they already have, several at once, dropped anywhere on the page.

- **Pass if:** each question has choices and a way to answer in your own words, and each upload takes several files by drop.
- **Check:** eye.
- **Why:** so people can go through faster.

### B7. The machine proposes, the person decides (AI features)
Nothing goes out without the person's say. Each generated part can be made or remade on its own, with an optional instruction. What the person already has can be used as it is. Every step can be undone.

- **Pass if:** no action that sends or changes something outside the product happens without the person, and each such action can be undone or is clearly final.
- **Check:** eye, on every AI action.
- **Why:** what goes out carries the person's name, and a mistake can't be taken back. The machine can draft but never decide or send.
