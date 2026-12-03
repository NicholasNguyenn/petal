# Petal: plan and status

> Current local product status (2026-11-29): see README.md and DECISIONS.md. Editing, saved designs, standalone digital cards and printer-aware export work without a paid service. The original AI/course proposal below is historical context; it does not describe required runtime services.


Petal is the CS 378AC final project: an AI-assisted bouquet-to-brick flower generator. A user enters flower types and quantities, previews a modular bouquet in 3D, and downloads STL parts with a quantity and assembly list. The approved scope is the project proposal (kept outside this repo because it has personal details). Early research notes are in [docs/handoff-2026-10-15.md](docs/handoff-2026-10-15.md), and agent work is recorded in [docs/agent-log.md](docs/agent-log.md).

## Scope from the proposal

- Two flower types, one original connector design, one printer/material combination.
- An existing LLM generates or revises editable flower-head CAD code. Application code adds the standard connectors and expands quantities.
- Live demo: generate "two daisies and one tulip", request wider petals on one flower, inspect the updated preview, export the parts, and show a printed, assembled sample.
- Checks: part quantities against a hand-calculated recipe, exported dimensions in a slicer against requested sizes, and printed joint fit. An invalid quantity or out-of-range size must be rejected.
- Generated CAD must compile and pass mesh checks before export. A valid mesh is not proof of physical fit.
- Saved inputs and outputs allow a replay if the model service is unavailable.
- Prompts, code changes, failed cases, test results, and scope changes with reasons stay in the repo.
- Fallback: one tested parametric flower template with LLM-controlled parameters, exact quantities, preview, and STL export.
- Outside the initial scope: other printers and complex layered blooms.

## Course deliverables

- Own GitHub repository, with instructor and TA access if private, and no course homework material in it or its history.
- Working demo: one path with a visible result, a test that could catch a wrong result, a specific case it can't handle, and runnable setup instructions.
- About six slides as a PDF: what was built, contributions, two decisions with evidence, a debugging story, and what remains.
- Link diffs or commits for each decision. Keep cited checks, inputs, and results in the repo. Rehearse from a clean start.

## Status, 2026-11-05 (rows updated 2026-12-03)

| Proposal item | State |
|---|---|
| Look | Rebuilt: curved petals, Flower Market Stall interface (`app/`, `DESIGN.md`). The October flat-petal daisy and command line (`bouquet.py`) are superseded but kept |
| Request page | Working: type, rotate, select one flower, change, undo, reject, download print files. Requests still go through the scripted reader. Design review: all fixes resolved except the phone card row |
| Spec to STL kit, inventory, and assembly steps | Done in the app, for all five species: `python serve.py` renders each distinct piece with OpenSCAD (`scad/parts.scad`), checks it, and returns a ZIP of STLs, a parts list and a manifest. The kit includes the holder (a bucket and an insert with one peg per stem), fillers, and a stem-by-stem build list |
| Geometry checks | Working; tests include deliberately broken parts |
| "two daisies and one tulip" input | Done in `app/model.js`: every piece, fillers and holder included, is checked against a hand calculation in `app/model.test.mjs` |
| Second flower type | Done: tulip, plus rose, dahlia and lavender. Printable heads designed (print test 4), none printed |
| LLM writes the flower head only | **Gap:** the contract has it write the whole flower, including sockets |
| LLM generation | **Gap:** no design generated. The October smoke test got HTTP 429 (see Open decisions). A local-model route is proposed in `docs/presentation/future-direction.md` |
| Wider petals on one flower | Done: the widened flower gets its own STL |
| Out-of-range size rejected | Done in the app: 40 to 110 mm per bloom, 40 flowers max. The server also range-checks every petal number and rejects petals that would hang over air |
| Three.js preview and app workflow | Done, local only. The preview draws the same petal data that gets printed. Hosting not started |
| trimesh inspection | **Changed:** numpy checks instead (see Scope changes) |
| Replay without the model service | **Gap** |
| Slicer check, test print, assembled sample | Print test 1 printed 2026-11-03, with photos and verdicts (`print_tests/round1/`). Tests 2 to 4 are designed, and their notes say none has been printed. No bouquet assembled yet |
| README, slides | Done: `README.md`, and the final slides in `docs/presentation/` |

## Work order

1. **Review the connector (Nicholas).** The proposal makes these your decisions, and the current values are agent proposals: a separate 5 mm D-flat pin 12 mm long, sockets 6.5 mm deep, 0.15 mm radial clearance, 1.2 mm minimum wall. Accept or change them and record why.
2. **Connector test print (Nicholas).** Set the printer and material in `profile.json`, slice and print `scad/coupon.scad` plus 6 pins, and set `socket_clearance_mm` from the result. Keep the measurements in `docs/evidence/`.
3. **Print one daisy and test the joints.** This tests the riskiest assumption before more is built on it.
4. **Flower-head boundary.** Application code owns the stem, leaf, pin, and head mounting. Generated code provides only the bloom geometry. Update `experiments/contract.md` to match.
5. **Spec and sizes.** Accept number words, add a size input with a documented range, and allow per-flower overrides so one flower can differ. Add a hand-calculated expected-quantity fixture.
6. **Tulip.** Add it as the second type, through the same head interface.
7. **LLM generation and revision.** Resolve model access, run the smoke test, add the "wider petals" edit, and save replay fixtures. A bounded pilot provides evidence for one slide decision.
8. **Local app.** A small local server with a Three.js preview, using a local copy of the library so the demo works offline, and a ZIP export.
9. **Full print and slicer check.** Print the demo bouquet and compare slicer dimensions against requested sizes.
10. **Submission.** README with setup and pinned versions, slides, GitHub repo with staff access, and a clean-start rehearsal.

## Open decisions

1. **Model access.** In October, `claude -p` returned HTTP 429 "individual spend limit" because the CLI is signed into an Enterprise seat rather than the Pro plan used by the desktop app. It hasn't been retried since, and the limit may have reset. Alternatives are an Anthropic API key, signing the CLI into the Pro account, or another provider. Keep the model swappable.
2. **Printer and material details.** A personal printer is available; the model, nozzle, and filament still need to go in `profile.json`.
3. **How the bouquet holds together.** Decided 2026-11-05: a printed bucket, plus an insert that wedges just below its rim. Pegs lean out at most 25°. Only short outer stems bend (up to 30°), so the bouquet stays tall and narrow. Joints are keyed so bends face outward. See the agent log. Untested in print.
4. **Revision method.** "Wider petals" could be an LLM code edit, or a parameter change as in the fallback.

## Scope changes

| Change | Reason | Status |
|---|---|---|
| numpy mesh checks instead of trimesh | Written before the proposal was applied to this code, and the socket ray checks are tested | Decide at step 5: replace with trimesh, or keep and add trimesh as an independent cross-check |
| Direct-mesh and multi-model comparison from the handoff not planned | Not in the proposal; only worth adding if time remains | Optional |

## Architecture as built

```
spec text -> parse_spec -> recipe (scad/<species>.json + .scad)
  -> OpenSCAD renders each unique part (-D part, params, clearance from profile.json)
  -> PORT / CONNECTOR echoes -> validate_mesh -> solve_assembly
  -> inventory (geometry x color) -> manifest.json, kit.md, assembled.scad, preview.png
```

- `scad/connector.scad`: the only connector definition. The pin prints lying on its flat so layer lines run along it. Printed flower parts carry sockets only, and two sockets mate through one pin. The D-flat keys rotation.
- `scad/daisy.scad` + `daisy.json`: geometry per part, plus colors and an assembly list. Each part is modeled in print orientation on z = 0. `socket()` echoes its frame, so Python solves assembled transforms from one source of port positions.
- `bouquet.py`: spec parsing, rendering, validation, assembly, inventory, kit outputs.
- `profile.json`: printer assumptions. `socket_clearance_mm` is the calibration knob.
- `scad/coupon.scad`: fit coupon with sockets at 0.05 to 0.30 mm clearance.
- `experiment.py` + `experiments/contract.md`: the LLM design harness. A failed model call aborts the run and isn't scored as a design failure.

Geometry identity is a hash of scad source, connector source, params, part name, and clearance. Color is separate, so red and white petals share one STL.

### What validation covers

| Check | Covers | Does not cover |
|---|---|---|
| Closed and consistently oriented | Watertight mesh | Self-intersections inside one shell |
| Bodies == 1 | No detached fragments | |
| min z == 0, fits build volume | Print orientation sanity | Bed adhesion |
| Socket ray casts | Cavity present, unblocked, correct size, wall >= `min_wall_mm` | Real fit; whether fingers can reach the joint |
| Overhang area | Downward faces steeper than 45° above the bed (socket ceilings excluded) | Bridges elsewhere, thin features below nozzle width |
| Connector echo | Connector dimensions were not changed | |
| Assembly | Ports exist and are used once; transforms are consistent | Collisions between parts or between flowers |

## Known limits

- OpenSCAD worker limits are a 120 s timeout, a 2 GB memory cap per render (`PETAL_OPENSCAD_MEMORY_MB`, tested) and the source allowlist.
- Collisions use one capsule model for every part of every flower: heads, stems, leaves and fillers (`app/model.js`). A stem passing through another flower's head counts as a clash, and every stem clears the vase or bucket rim (tested).
- Socket walls on 9 mm stems are 1.85 mm, and printed upright the joint is across layer lines. Strength is untested.
- Without an API key, `claude -p` isolation is best effort: tools off, no MCP, no user settings, empty working folder.

## Commands

```bash
python serve.py            # the app with print-file export, http://127.0.0.1:8770
node app/model.test.mjs
python bouquet.py "3 red daisies, 2 white daisies" -o out
python test_bouquet.py
python experiment.py tulip --dry-run
```

OpenSCAD 2026.10.05 goes in `tools/openscad/` (portable zip from files.openscad.org, not committed). `bouquet.py` finds it automatically, or set `OPENSCAD`.
