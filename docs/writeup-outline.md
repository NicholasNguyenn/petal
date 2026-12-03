# Petal: writeup outline

The plan for the six-slide writeup and the 20-minute demo. For each slide it gives the text for each template box (short enough to fit), a picture, what to say, evidence links and likely questions. `TODO(you)` marks what only you can supply.

**Repo:** <https://github.com/NicholasNguyenn/petal>. `start` = `2c54c90`, `main` = `7c38f99` (as of 2026-12-01).
**Link patterns:** commit `…/petal/commit/<sha>` · file `…/petal/blob/main/<path>` · everything since the start <https://github.com/NicholasNguyenn/petal/compare/start...main>

---

## The story in one paragraph

Petal started as "an LLM writes CAD for each flower." Printing showed us that good-looking flowers only came from designs a person judged and test-printed, so Petal became a library of designed flowers read by simple rules. The hard engineering then moved somewhere else: arranging the stems so printed parts don't collide, checking every part before export, and producing a gift file that works offline. Each slide backs up part of this.

## The deck at a glance

| # | Slide title | What it proves | Picture | Demo moment |
|---|---|---|---|---|
| 1 | Petal | It's real software with one clear workflow | Builder screenshot | Live run of the core workflow |
| 2 | What we contributed | What was given, what we added, who did it | Component diagram | Open the compare link |
| 3 | Decision 1: a designed flower library instead of LLM-generated flowers | A design choice backed by printed evidence | Round 1 print beside round 4 render | Pass the printed pieces around |
| 4 | Decision 2: loose stems instead of a pegged stand | A design choice backed by measurements | Vase bouquet screenshot | Big bouquet settles in the vase |
| 5 | Debugging story: the gift that still loaded a script from the network | Found the cause, fixed it, tested it | Two-line diff | Plant the bug and watch the test fail |
| 6 | What remains | We know where it breaks | Request box with the wrong result | Type the request that fails |

Optional backup slides after slide 6 (not presented): print rounds timeline, test inventory, scope change from the proposal.

---

## Slide 1: Petal

**What we built** (on slide)
> Petal turns the flowers you pick into a 3D bouquet you can send as an animated card or print as a kit of push-together parts. For anyone making a flower gift. No CAD skills, account or AI service needed.

**Why we wanted to make it** (on slide)
> TODO(you). A starting point to rewrite in your own words: "I wanted a flower gift that lasts. LEGO's botanical sets set the bar for looks, but I wanted bouquets you design yourself and print at home."

**The demo** (on slide)
> Pick two daisies and a tulip, recolor them, undo. Download the card and open it. Then plan the print: plates, checked STL files, calibration kit.

**Footer:** TODO(you) name and EID · github.com/NicholasNguyenn/petal · `7c38f99` (update if you push again)

**Picture:** a builder screenshot with a finished bouquet (TODO(you): take one), or `print_tests/round4/trio.png`.

**Say** (about 1 minute)
- One sentence on what Petal is, then go straight to the live run. Don't read the slide.
- Say early that requests are read by built-in rules, not an AI model, and that slide 3 explains why. Graders will be thinking about the proposal.

**If asked**
- *Who is it for?* People giving a personal gift, with or without a printer. The card needs nothing installed.
- *What does it run on?* Python 3.10+ with NumPy, a browser with WebGL, and OpenSCAD for print export. Setup is in the README.

---

## Slide 2: What we contributed

**Starting point** (on slide)
> `start` (2c54c90): Claude Code's Oct 15 prototype. A command-line daisy generator, one connector and mesh tests. No web app, arrangement or gift.
> Reused: Three.js 0.160.0, OpenSCAD, NumPy, esbuild 0.25.12.

**Our changes** (on slide)
> - Browser builder: five flowers × three stages, colors, undo, save/open
> - Arrangement with a collision model and a vase
> - Checked print kit: plates, calibration kit, assembly guide
> - Standalone digital card
> - Four rounds of real test prints

**Major components** (on slide, as a diagram)
```
 picks / typed request
          │
 ┌────────▼─────────────────────────────┐
 │ 1 Flower library + arrangement        │  app/model.js, settle.js, dome.js
 │   recipes, bounds, stem lengths,      │  check: node app/model.test.mjs
 │   collision model                     │         node app/settle.test.mjs
 └───────┬──────────────────────┬────────┘
         │                      │
 ┌───────▼───────────┐  ┌───────▼────────────────────┐
 │ 2 Print pipeline   │  │ 3 Digital card             │
 │ serve.py, scad/,   │  │ portable-gift.js,          │
 │ mesh checks, plates│  │ gift-scene.js, gift-wrap.js│
 │ check: test_bouquet│  │ check: portable-*.test.mjs │
 └────────────────────┘  └────────────────────────────┘
```

**Who did what** (on slide)
> TODO(you): solo or pair. You: direction, every looks call, all test prints, the connector choice, retiring the pegged stand. Claude Code wrote most of the code. Codex built the loose-stem vase prototype. Every agent session and its failed cases is logged in `docs/agent-log.md`.

**Picture:** the diagram above, redrawn in Slides.

**Say** (about 1.5 minutes)
- The starting point had no browser app at all. Everything in the diagram came after `start`.
- For each component, name the decision our code makes that no library makes: which stem lengths avoid collisions, whether a part is printable, what the gift file contains.
- Agent use, plainly: the agents wrote most of the code. You set the goals, judged every design, did all the physical testing, and turned down agent proposals (fused petals, clip joints, the pegged stand).

**Evidence links**
- Starting point: <https://github.com/NicholasNguyenn/petal/commit/2c54c90>
- All changes since: <https://github.com/NicholasNguyenn/petal/compare/start...main>
- Agent log: <https://github.com/NicholasNguyenn/petal/blob/main/docs/agent-log.md>

**If asked**
- *Why is so much in one commit (`f9a6aa6`)?* Work from Nov 2 to 29 wasn't committed as it happened, and it was captured in one commit on Nov 29. The decisions from that stretch are dated in the agent log and `print_tests/`. Commits after that are small.
- *How much did you write yourself?* Answer honestly from your own experience. TODO(you).

---

## Slide 3: Decision 1: a designed flower library instead of LLM-generated flowers

**Choice and alternative** (on slide)
> Proposal: an LLM writes OpenSCAD for each requested flower. We chose a library of five designed flowers, each with three stages and a bounded range of sizes and petal widths. Requests are read by built-in rules. Also considered: AI text-to-3D services, which return meshes you can't edit.

**Change** (on slide)
> Nov 3: the LLM's job shrank to choosing petal numbers, and screen and print now share one recipe. Nov 6: three stages per flower. Nov 29: model removed from the app. Nov 30: redesigned flowers (21843f9).

**Evidence and result** (on slide)
> - The LLM path produced no designs (0 of 2, HTTP 429).
> - Print test 1 passed every mesh and slicer check, and still looked bad.
> - Print problems were solved flower by flower (dahlia bud overhang 391 → 3 mm²).
> - The library passes offline: 48-case tulip matrix, 48 daisy variants.

**Our response** (on slide)
> We kept the library. It can't make new kinds of flower ("sunflowers" is refused), and we never compared it against an LLM-generated design.

**Picture:** `print_tests/round1/photos/rose-ring-held.webp` ("passed every check") beside `print_tests/round4/trio.png` ("what we designed toward"). If Slides won't accept .webp, convert it to PNG.

**Say** (about 2 minutes)
- Looks were the top priority. Print test 1 is the turning point: every automated check passed, and the flowers were still ugly. Only printing and judging showed that.
- A generator gives you a new, unprinted design on every request. A library lets each flower be judged once and reused, with its print problems already solved and tested.
- Print problems were solved one flower at a time: rose overhang 288 → 161 mm² while thickening thin edges, the closed dahlia bud 391 → 2–3 mm², the tulip bud 39.5 → 6.0 mm².
- The model access failure was real, but it was the smaller reason. TODO(you): confirm the balance between looks and model access.
- The agent's role: it proposed and built each design and measured it. You judged the prints and chose the direction, including keeping petal-number edits over AI meshes on Nov 3.

**Evidence links**
- The original LLM contract: <https://github.com/NicholasNguyenn/petal/blob/main/experiments/contract.md>
- Round 1 results and photos: <https://github.com/NicholasNguyenn/petal/blob/main/print_tests/round1/README.md>
- Redesign checks: <https://github.com/NicholasNguyenn/petal/blob/main/docs/flower-redesign-2026-11-30.md>
- Redesign commit: <https://github.com/NicholasNguyenn/petal/commit/21843f9>
- Agent log, Oct 15 (LLM test), Nov 3 (petal description), Nov 6 (stages)
- Check today: `node app/floral.test.mjs` (preview and print share the same numbers)

**If asked**
- *So you dropped the AI part?* The proposal's own fallback was a fixed template with LLM-chosen numbers. We went one step further and used rules, because the bounded edits we support didn't need a model.
- *How do you know an LLM would do worse?* We don't have a measurement, and the slide says so. The claim we can back: every library flower passes the print checks and was judged in print. The next check is on slide 6.
- *Is there enough of your own code without a model?* The course allows that. The decisions are in our code: recipes, arrangement, collisions, print checks and plate packing.

---

## Slide 4: Decision 2: loose stems instead of a pegged stand

**Choice and alternative** (on slide)
> A pegged stand (a bucket insert with one angled peg per stem) or loose stems that settle in a vase. We ran both for three weeks, then kept only loose stems.

**Change** (on slide)
> Nov 6: Codex added a loose-stem settling solver as an option (`settle.js`). Nov 30: loose stems became the only mode, and saved designs migrate automatically (608b3cb).

**Evidence and result** (on slide)
> - Stand: 12 roses gave 5 collisions (worst 3.7 mm). Even at the widest fan, 20 roses still had 14 collisions and 28 daisies 48.
> - Loose: five test bouquets settle with under 1 mm overlap (worst 0.855 mm).
> - Still failing loose: 20 roses (47 contacts).

**Our response** (on slide)
> Retired the stand. Large rose bouquets use the tested 12/18/24/30-rose crowns. Big bouquets get 120 s to arrange (af08577). Remaining contacts are reported, not hidden.

**Picture:** a screenshot of a mixed bouquet in the vase (TODO(you)), or `docs/prototypes/vase/baluster-30.png`.

**Say** (about 2 minutes)
- How collisions are measured: every part is modeled as capsules (rounded rods) built from the same data that draws and prints it. Parts closer than 1 mm count as a collision, because printed parts can't pass through each other.
- The stand had a hard limit. Twelve or more blooms around a 37 mm insert overlap whatever the stem lengths. The agent tried swapping pegs (no gain), searching for bends (made it wider) and a wider fan (helped only partly).
- The alternatives were a bigger insert, which would lose the tall, narrow look you wanted, or loose stems. You compared the two and chose loose stems.
- What we did next: a real 31-flower bouquet hit the 60-second limit after the switch, so bouquets over 20 flowers now get 120 seconds.

**Evidence links**
- Retire commit: <https://github.com/NicholasNguyenn/petal/commit/608b3cb>
- Timeout commit: <https://github.com/NicholasNguyenn/petal/commit/af08577>
- Agent log, Nov 6: "one collision model…" and "loose stems in a vase" (Codex)
- DECISIONS.md, "Retire the pegged builder option": <https://github.com/NicholasNguyenn/petal/blob/main/DECISIONS.md>
- Check today: `node app/settle.test.mjs`

**If asked**
- *Is a loose bouquet physically stable?* Not proven. The vase has a calibration sleeve, but balance needs a real print (slide 6).
- *Why not just make the insert bigger?* That trades away the tall, narrow look. Loose stems fixed the mid-size bouquets without that cost.

---

## Slide 5: Debugging story: the gift that still loaded a script from the network

**Symptom** (on slide)
> The card must be one self-contained HTML file. A real downloaded `petal-gift.html` still contained `<script src="receive.js">`, so it would break as an email attachment. The unit test passed.

**Finding the cause** (on slide)
> We inspected the actual generated file instead of the test template. `html.replace(tag, string)` treats `$&` in the string as "the matched text". The minified renderer contains `I!==$&&(…)`: a variable named `$` followed by `&&`. So the original script tag was pasted back in. The small test template had no `$`.

**Fix or next diagnostic check** (on slide)
> Pass a function instead of a string, so the text is inserted literally (87f1b66). TODO(you): what you asked the agent to do.

**Check and result** (on slide)
> - Regression test: a runtime containing `$& $$` must stay literal.
> - Whole-file test: a gift built from the real renderer has two inline scripts and no external resources.
> - Both pass. Undoing the fix makes the test fail.

**Picture:** the two-line diff:
```diff
- .replace('<script type="module" src="receive.js"></script>', `<script>…${runtime}</script>`)
+ .replace('<script type="module" src="receive.js"></script>', () => `<script>…${runtime}</script>`)
```

**Say** (about 1.5 minutes)
- The lesson: test the file you actually deliver, not a stand-in. The small test template passed because it had no `$`.
- The trigger came from minifying: esbuild renamed a Three.js variable to `$`, and `$&&` in that code reads as the `$&` replacement pattern. You can see it in the runtime before the fix: `git show 87f1b66^:app/gift-runtime.js` contains `I!==$&&(`.
- Live: run `node app/portable-gift.test.mjs` (passes). Delete the `() =>` on that line in `app/portable-gift.js` and run it again (fails). Then restore it. TODO(you): rehearse this once.

**Evidence links**
- Fix commit: <https://github.com/NicholasNguyenn/petal/commit/87f1b66>
- Tests: `app/portable-gift.test.mjs`, `app/portable-runtime.test.mjs`
- DECISIONS.md, "Verify the generated artifact, not just the template"

**Backup story** if asked for another: the mesh checker counted sealed air pockets in the rose bud as four separate parts. Fixed by counting only positive-volume shells; a cube-in-cube test now covers it (agent log, Nov 3).

---

## Slide 6: What remains

**A case we cannot handle** (on slide)
> With two daisies and a tulip, "make every flower except the tulip pink" is accepted, but the daisies stay white. "A dozen roses" is refused because "dozen" is treated as a color.

**What our checks do not establish** (on slide)
> Passing the mesh and slicer checks isn't a printed fit. No full bouquet has been printed and assembled, so joint fit, stem strength and vase stability are unproven. Opening the card from mail or phone apps was only checked by hand.

**Next test or change** (on slide)
> Print the calibration kit and a three-flower kit, assemble them, and record which hole fits and whether the vase stands. For requests, write labeled phrasings and count right and wrong. To test decision 1, ask a model for five tulips and score them with the same checks.

**Picture:** a screenshot of the request box after the "except the tulip" request, with the white daisies. TODO(you): confirm it in the app first.

**Say** (about 1 minute)
- Type the failing request live. Explain that the rules only know a fixed set of phrasings, so they can't handle "except".
- Be clear about the boundary: software checks stop at the mesh, and anything about the physical object needs a print.

---

## Optional backup slides (after slide 6)

- **A. Print rounds.** One row per round: what it tested, the result and the photo. Round 1 (fused rings, ugly), 2 (separate petals), 3 (stack connectors, crush ribs), 4 (the app's petal shape printed). TODO(you): which rounds were actually printed.
- **B. Test inventory.**

  | Command | What it checks | Where the expected answer comes from |
  |---|---|---|
  | `node app/model.test.mjs` | Part counts for "two daisies and one tulip" | Worked out by hand from the printed pieces |
  | `node app/settle.test.mjs` | Loose bouquets settle under 1 mm overlap and stay in the vase | The physical rule: printed parts can't overlap |
  | `node app/floral.test.mjs` | Preview and print use the same flower numbers | The OpenSCAD source |
  | `node app/portable-gift.test.mjs` | Gift text stays literal | The slide 5 bug |
  | `python -B test_bouquet.py` | Real meshes are closed, one body, flat on the bed, low overhang | OpenSCAD output plus planted broken parts |

- **C. Scope change from the proposal.** Proposal vs. what shipped: LLM CAD → designed library; two species → five; hosted → local. One reason each.

---

## 20-minute demo plan

| Time | What | Slide |
|---|---|---|
| 0:00–1:30 | What Petal is, who it's for | 1 |
| 1:30–3:00 | Starting point and components | 2 |
| 3:00–8:00 | **Live:** build "two daisies and one tulip", recolor, undo, download the card and open it, prepare the print and download the STL kit | 1 |
| 8:00–10:00 | **Live:** `node app/model.test.mjs` with its hand-worked counts, then plant the slide 5 bug and watch the test fail | 5 |
| 10:00–14:00 | Both decisions, passing the printed pieces around | 3, 4 |
| 14:00–15:30 | Debugging story (if not already shown) | 5 |
| 15:30–17:00 | **Live:** the failing request, plus what the checks don't cover | 6 |
| 17:00–20:00 | Questions | |

**Before the demo**
- [ ] Rehearse from a fresh clone: `git clone https://github.com/NicholasNguyenn/petal`, `python -m pip install -r requirements.txt`, `python serve.py`.
- [ ] OpenSCAD on PATH. If it fails on the day, show the card path and the plate review screen.
- [ ] Printed pieces in a bag. Photos ready in case the pieces don't make it.
- [ ] Test commands in a terminal, ready to paste.
- [ ] Note about `model.test.mjs`: its hand-worked example still uses the bucket-and-insert kit retired on Nov 30. Say so before graders spot it, or lead with `settle.test.mjs` instead.

---

## Requirements check

| Canvas "Prepare to" item / guide checklist | Where |
|---|---|
| Run the core workflow from known data | Demo 3:00–8:00 (slide 1) |
| A test that could catch a wrong result, and where its answer comes from | Demo 8:00–10:00, backup slide B |
| Two decisions: alternatives, evidence, next step, the agent's role | Slides 3 and 4 |
| Debugging story: symptom, how you narrowed it, fix, check | Slide 5 |
| Contribution, components, one case it can't handle | Slides 2 and 6 |
| One command runs the demo; setup in the README | README "Run locally" |
| Scope change recorded in the README | Done in `7c38f99` (README "Scope changes from the course proposal") |
| Every cited file is committed | Yes for print tests and docs. Confirm the `app/` work is pushed before the edit close |

---

## Scope-change paragraph for the README

> **Scope change from the proposal.** The proposal had an LLM generate OpenSCAD for each requested flower. Petal instead uses a library of five designed flowers (rose, daisy, tulip, dahlia, lavender), each in three stages with bounded sizes and petal widths, and reads requests with built-in rules. Reasons: looks were the top priority and could only be judged by printing (four print rounds); printability had to be solved for each species; and the October model test produced no design (HTTP 429). A model-backed request reader could later sit behind the same interface. See DECISIONS.md and docs/agent-log.md.

---

## Everything still marked TODO(you)

1. Name and EID; solo or pair.
2. Why you wanted to make it (slide 1).
3. How much of the code you wrote yourself (slide 2 questions).
4. The balance between looks and model access as the reason for decision 1.
5. Which print rounds you actually printed (slide 3, backup slide A).
6. What you asked the agent to do for the slide 5 fix.
7. Screenshots: the builder with a bouquet, the vase bouquet, the failing request.
8. Rehearse planting the slide 5 bug.
