# Agent log

Agent contributions, decisions, and failed cases, for the project writeup. Add an entry whenever an agent changes the design or a check fails.

## 2026-10-15: prototype, Claude Code (Opus 5.5)

Written by the agent from a pasted planning handoff, before the course proposal was applied to this code:

- `bouquet.py`, `test_bouquet.py`, `experiment.py`, `experiments/contract.md`
- `scad/connector.scad`, `scad/daisy.scad`, `scad/daisy.json`, `scad/coupon.scad`, `profile.json`

Proposed by the agent and not yet reviewed by Nicholas:

- Separate D-flat pins with sockets on every printed part, instead of pegs built into the parts.
- All connector dimensions, the clearance value, and the minimum wall.
- Modeling every part in print orientation, with assembly transforms solved from socket frames.

Checks run: `python test_bouquet.py` passed. It includes a blocked socket, thin wall, two bodies, floating part, and changed connector dimension. No slicer check or physical print has been done.

### Failed case: LLM smoke test

- **Input:** `python experiment.py tulip --attempts 2`
- **Symptom:** the harness reported "first-pass valid 0/2".
- **Cause:** both model calls were refused with HTTP 429 "individual spend limit". Plain `claude -p` failed the same way. `claude auth status` showed the CLI on an Enterprise seat, not the Pro plan used by the desktop app. No design was generated, so 0/2 was wrong: it counted a service failure as a design failure.
- **Fix:** `experiment.py` now aborts on a failed model call and scores nothing.
- **Check:** `python experiment.py tulip --attempts 1` printed the HTTP 429, wrote no score, and exited 1.
- **Evidence gap:** the agent deleted the two run folders afterward, and the fix predates this repository, so no diff exists for it. Run folders are now kept and committed.

## 2026-11-02: scope aligned to the proposal, Claude Code (Opus 5.5)

The agent compared the prototype with the proposal and course guide, then rewrote `PLAN.md` around the proposal. Nicholas chose the repository setup and reported more than 4 weeks to the deadline and access to a personal printer.

## 2026-11-02: restart direction and print test 1, Claude Code (Opus 5.5)

Nicholas rejected the October flower look and the command-line feel, and wants to maximize prettiness. The agent rendered style concepts in `concepts/`. Nicholas first preferred lobed plates, then rejected flat plates as ugly next to real LEGO flowers, and approved a curved-petal look study (`concepts/pretty.html`). The agent had recommended the plate style; that recommendation prioritized printability over the goal Nicholas stated. The software restart hasn't started.

The agent then wrote print test 1 (`print_tests/round1/`). Nothing has been printed.

### Failed cases caught before printing

- **False "not closed" mesh.** `daisy_center` was reported as open. Testing vertex welding at 3 to 6 decimals showed duplicate edges only at 3 and 4, and none at 5 and 6. The cause was `mesh_stats` rounding to 4 decimals, which merged tiny features. It now rounds to 5. Check: the piece reports closed, and `python test_bouquet.py` passes.
- **Steep petal edges too thin.** Rose and tulip measured 0.35 mm and 0.44 mm (5th percentile). Thickness was applied along z, so steep curves got thinner. It now compensates for slope. Check: tulip rose to 0.66 mm. The rose stayed at 0.33 mm, probably at seams where petals overlap, which is not confirmed.
- **Daisy ring below the bed.** Petal tip droop pushed the flat-backed ring to z = -0.279. The flat-backed petal now has no droop. Check: it rests on z = 0.
- **Rose overhang.** At a 46° tilt the rose layer had 484.8 mm² of overhang. At 56° with less tip curl it has 28.5 mm². That makes the printed layer steeper than the look study's more open layers.
