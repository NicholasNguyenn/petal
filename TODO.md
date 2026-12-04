# Petal: improvement to-do list

Started 2026-12-03, after the five design-review fixes (commit `78d9950`). Most important first within each group. Sources: the design review (`.impeccable/critique/2026-12-03T05-38-41Z__app-index-html.md`, scored 26/40 before the fixes), `PLAN.md`, `docs/presentation/future-direction.md` and this round's notes in `DECISIONS.md`. Ticked items were finished on 2026-12-03, with what was done after each one.

## Check what this round changed

- [x] Open the gift page with reduced motion turned on and confirm the card opens straight to the bouquet. *Checked in the browser with reduced motion emulated: it opened with no click.*
- [x] Send a card with a recipient name and confirm the heading reads "For Name". *Checked: "For Ana", and the tab title matches.*
- [x] Check the new pieces at phone width (390 × 844). *The gift page, "Make one back" and the 3:4 share preview fit. The vase note covered the vase, so on phones it now sits under the awning.*
- [x] Make sure the idle turn never starts while the flower card, Compare earlier or a camera view is open. *Confirmed in `garden.js`. Compare earlier only exists for the pegged crown, which never idle-turns.*
- [ ] Run the design review again and compare the score with 26/40.

## Builder: easier to use

- [x] Give the icon-only flower and reset buttons in the top bar a visible label or tooltip. *"Ready-made" and "Replay" (or "Skip" while a build plays) now show as text. Under 520 px they keep the icons, with the names as accessible labels.*
- [x] Keyboard shortcuts. *Ctrl+Z (⌘Z on Mac) undoes. Delete removes the chosen flower, the arrow keys turn the bouquet, + and − zoom, and ? opens the help card. None of these fire while you're typing.*
- [x] Drag a bloom from its bucket into the vase to add it. *Works with a mouse or pen, and the stage shows a dashed drop outline. On touch, a tap still adds, since dragging there scrolls the page.*
- [ ] Drag a flower out of the bouquet to remove it. *Not done. For now the Delete key and the card's Remove button do this.*
- [x] On phones, keep the bouquet in view while changing counts below it. *This already worked: the stage stays pinned while you scroll (checked at 600 px down).*
- [x] Show fewer controls at once on the flower card. *Petal width and bloom now fold under one line that shows their current values, so colour and size lead.*
- [x] Use plain names in the flower card's parts list. *The plate keeps the printed kit's names so they match the parts list. Clicking a piece now also says what it does in plain words.*
- [x] Add a short first-visit help card. *It opens on a first visit in place of the one-line hint. Reopen it with ? or Tools › Help and keys.*
- [x] Let stems give way a little when the mouse touches them, and let heads bump. *Only a real touch counts: the pointer's path is hit-tested against the flowers. A touched stem follows the pointer a short way and springs back, by at most about 4.6°. Swaying heads bump their neighbours instead of passing through them, using one ball per head (`app/sway.js`, tested in `app/sway.test.mjs`). Off for touch screens and reduced motion. Lavender, baby's breath and the stems themselves don't bump yet.*
- [ ] Settling after one add still takes 3 to 6 s. Show the stems moving while it settles, or make it faster.

## Stage feel

From a ranking of ten ideas on 2026-12-03. The top five were done that day (see `DECISIONS.md`).

- [x] Keep the turned angle when the bouquet is reframed, and glide there.
- [x] A warm glow and a hand cursor on the flower under the pointer.
- [x] Petals fall when a flower lands in the vase or leaves it.
- [x] Fade a flower from its old colour to its new one.
- [x] Buttons press in, counts roll, and stall bunches lift smoothly.
- [ ] Dappled light that drifts slowly across the table, as if under a tree. It must stay cheap and stop on hidden pages.
- [ ] Faster settling, or showing the stems move while they settle (the item under "Builder" above).
- [ ] A golden-hour lighting choice: a warmer, lower sun with longer shadows.
- [ ] Let the awning and the stall bunches stir in a breeze now and then.
- [ ] A glass vase. Not planned: the extra render pass would roughly double the cost of every frame.

## Share and gift pages

- [x] Fix the older detector findings on `export.html`. *Nothing to fix. Both were checked earlier and are recorded in `.impeccable/config.json` as intentional: images that fill in once loaded, and the floor the vase stands on.*
- [x] Add one line on the gift page saying what Petal is. *"Made with Petal, where you build a bouquet of flowers to send as a card or 3D print." It shows under "Make one back".*
- [ ] Host gift links online (GitHub Pages or similar), so they work beyond this computer. Put off for now on 2026-12-03.

## Printing

- [x] Bring the status table in `PLAN.md` up to date. *The README, slides, print test 1, local-model and known-limits rows are updated.*
- [ ] Record the results of print test 2 (the rose from separate petals) in `print_tests/round2/README.md`, including which coupon slot held. Needs your print.
- [ ] Print the calibration kit, write the measured fit into `profile.json`, and keep the measurements in `docs/evidence/`. Needs your printer.
- [ ] Print the demo bouquet and compare its sizes with the slicer's. Needs your printer.
- [ ] Test joint strength. Socket walls on 9 mm stems are 1.85 mm, printed across layer lines. Needs a print.
- [x] Check that no stem passes through another flower's head. *This was already covered: the collision check tests every part of every flower, stems included. `PLAN.md` was out of date.*
- [x] Make the joint fit test opt-in. *2026-12-04: an unticked box under "Your build plates" adds the fit coupon and test peg on their own plate. Kits leave them out unless it's ticked; the small calibration kit always has them.*
- [x] Download the small calibration kit from the builder's Tools menu. *2026-12-04: "Get small calibration kit" sits beside Save and Open bouquet.*
- [x] Cap the OpenSCAD worker's memory. *It's 2 GB per render (`PETAL_OPENSCAD_MEMORY_MB`): a job object on Windows, RLIMIT_AS elsewhere. A render that runs out says so. Tested in `test_bouquet.py`.*

## Later: custom flowers with a local model

- [ ] Run the first experiment from `docs/presentation/future-direction.md`. Use a fixed, labelled set of requests to compare a local model's parsing with today's rules, and record failures and speed on your own machine.
- [ ] If that works, try bounded head recipes for new flowers, with a private preview, automatic checks and a human review before anything joins the library.

## Housekeeping

- [ ] Push `design/curved-petals` and open a pull request into `main`. The branch has never been pushed and is 7 commits ahead of `main`, from the slides through this round's fixes.
