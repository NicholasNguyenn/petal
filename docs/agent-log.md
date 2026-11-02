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
