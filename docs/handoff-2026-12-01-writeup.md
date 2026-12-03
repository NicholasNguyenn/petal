# Handoff for Codex: Petal final writeup and demo prep (2026-12-01)

Workspace: `C:\Users\glitc\OneDrive\Documents\bouquet-flowers`, branch `design/curved-petals`. Written by a Claude Code session that stopped because the shared 5-hour usage limit was about 83% used.

## The task

This is the CS 378AC final project. Two things are due **Tue Dec 1, 3:00 pm**: the repo URL and the slide PDF. Both are submitted on Canvas. Edits are allowed until **Dec 6, 6:00 pm**, and staff grade the default branch and the last PDF submitted at that point. There's also a live demo of about 20 minutes.

The course guide asks for six slides: what we built, our contribution, two decisions (each with its alternative, change, evidence and response), a debugging story, and what remains. The demo must show the core workflow from known data, a test that could catch a wrong result, a case the project can't handle, and a README you can run.

## Repo state

- **GitHub:** <https://github.com/NicholasNguyenn/petal> (public). `origin/main` = `7c38f99`. Tag `start` = `2c54c90` (pushed).
- Local `design/curved-petals` and `main` were both at `7c38f99` at the last check. To publish new commits:
  ```
  git fetch . design/curved-petals:main && git push origin main
  ```
  The user approves each push.
- **Uncommitted `app/` changes** (`index.html`, `main.js`, `assembly-*`, `export.*`, `ready-made*.js`, etc.) belong to another Claude session, "Views & Build corner UI", which was still editing them. Don't commit, revert or format them unless the user asks.
- `.claude/launch.json`: I added an `app-shots` config (port 8784). The rest of the file's changes came from another session.
- **Untracked, leave alone:** `.claude/agents/`, `.claude/skills/`, `.impeccable/`, `concepts/elements.*`.
- **Untracked deliverables** (not committed): `docs/writeup-outline.md`, `docs/screenshots/`, and this file.
- Commits carry the user's personal email as the author. The user chose not to rewrite history. Don't rewrite it.

## Done

- `0e9cc82`: committed the print-test results, the round 1 photos, and print rounds 2–5.
- `7c38f99`: added a README section, "Scope changes from the course proposal".
- `docs/writeup-outline.md`: the full plan, with per-slide text, speaker notes, GitHub evidence links, likely questions, a 20-minute demo plan, a requirements check and a TODO list. **Start here.**
- **Slide deck:** a Claude artifact at <https://claude.ai/artifact/9n3VmU4vLaA9y319qrE3vg>. It has 8 slides (6 plus 2 backups) with speaker notes. Codex can't edit it; the user is editing it in the browser. Its layout was never checked by rendering.
- `docs/screenshots/` (3200×1800):
  - `01-builder-30-rose-crown.jpg` and `06b-export-choose-30-roses.jpg`: the prettiest scenes
  - `36-ready-made-red-dozen.jpg`: 12 roses in a vase
  - `04-request-two-daisies-and-a-tulip.jpg`, `05-request-except-the-tulip-full.jpg` and `05b-request-except-the-tulip-reply.png`: request evidence
  - `20-tests-passing.png` and `21-planted-bug-test-fails.png`: terminal images rendered from real test runs

## Verified facts the slides rely on

- **Decision 1, a designed flower library instead of LLM-generated flowers.**
  - The LLM test (`experiment.py`) produced 0 designs because of HTTP 429.
  - Print test 1 passed every mesh and slicer check, but looked bad.
  - Overhang was fixed one species at a time: rose 288 → 161 mm², dahlia bud 391 → 2–3 mm², tulip bud 39.5 → 6.0 mm².
  - A 48-case tulip matrix and 48 daisy variants pass. `21843f9` is the redesign commit.
- **Decision 2, loose stems instead of the pegged stand.**
  - Parts are modeled as capsules, and anything closer than 1 mm counts as a collision.
  - With the stand, 12 roses gave 5 collisions (worst 3.7 mm). Even at a 40° fan, 20 roses still had 14 collisions and 28 daisies had 48.
  - Loose stems: five test bouquets settle under 1 mm (worst 0.855 mm). 20 roses still fail, with 47 contacts.
  - Commits: `608b3cb` (pegged stand retired) and `af08577` (timeout raised to 120 s for bouquets over 20 flowers).
- **Debugging story** (`87f1b66`): `html.replace(tag, string)` treats `$&` as "the matched text". The minified gift runtime contains `I!==$&&(`, so the original `receive.js` script tag got pasted back in. The fix passes a function instead of a string.
  - Undoing the fix makes `portable-gift.test.mjs` fail with "library replacement tokens must stay literal". This was checked on a scratch copy.
- **Limitation:** with two daisies and one tulip, "make every flower except the tulip pink" gets the reply **"Changed one tulip to pink."** It changes the very flower it was told to skip. Also, "a dozen roses" fails because "dozen" is read as a color, and "twenty-five roses" isn't understood (while "25 roses" is).
- `model.test.mjs`'s hand-worked example still uses the bucket-and-insert kit that was retired on Nov 30.
- **Tests passing today:** model, settle, floral, portable-gift, portable-runtime, assembly-steps, assembly, ready-made and export-flow (all `node app/<name>.test.mjs`).
- **Not run this session:** the Python suites (`test_bouquet.py`, `test_print_export.py`, `test_web.py`) and the full browser workflow.

## User preferences

- **Looks come first.** The user finds tulips and daisies ugly. Use **roses and dahlias** in any visuals.
- Ask before committing, pushing or publishing anything. Don't touch another session's uncommitted work.
- Keep slide text short and plain.

## Next steps, in order

1. **Rose and dahlia screenshots** (the user asked for these, and they're unfinished):
   - The capture script is `.usage-handoff/bfc8e8e9202d13fdd514/shots.mjs`, a copy of the scratchpad original. Run it as `node shots.mjs <outDir> <repoRoot>` with `ONLY=<step labels>`, against `python serve.py 8784`. Don't use port 8770, which belongs to the other session.
   - In headless Edge with SwiftShader, live arrangement of a typed bouquet never finishes. Both "five blush roses and three peach dahlias" and "seven roses and five dahlias" left an empty scene with the share button off.
   - **Use the ready-made bouquets instead**, which have stored layouts. "Red dozen" worked. "Peach & cream" (18 roses) wasn't found by button text on the second page load; open the Ready-made menu first or find the item another way.
   - Still wanted: a Peach & cream scene, the share page and an opened digital card for a rose bouquet, plus a rose-and-dahlia bouquet if a normal (non-headless) browser can arrange it.
2. **Print-kit screenshots** (printer, plates, files): in headless mode, clicking the "3D print kit" route didn't open the print panel, and plates need OpenSCAD. These are best taken by hand.
3. **Tell the user** that the deck's cover image (`print_tests/round4/trio.png`) shows a tulip and should be swapped for `36` or `01`. Also, slide 6 should use the exact wording of the "except the tulip" reply.
4. **After the other session finishes:** commit its `app/` work (with the user's OK), fast-forward `main` and push before Dec 6.
5. **Remaining user-only TODOs** are listed at the end of `docs/writeup-outline.md`: name and EID, solo or pair, the reason for the project in their own words, which print rounds were printed, and what they asked the agent for the fix.
6. **Optional,** to strengthen Decision 1: ask a working model for five tulips through `experiment.py` and score them with the same mesh checks.

## Usage at handoff

Claude desktop `get_usage`, about 09:55 UTC Dec 1: the 5-hour limit was 83% used, resetting at 12:59 UTC. The weekly limit was 23% used.

## Resume prompt

> Read `docs/handoff-2026-12-01-writeup.md` and `docs/writeup-outline.md` in `C:\Users\glitc\OneDrive\Documents\bouquet-flowers`. Check `git status` and `git log -1 main`, and leave the other session's uncommitted `app/` work alone. Then continue with next step 1: capture rose and dahlia screenshots into `docs/screenshots/` using the ready-made bouquets. Ask before committing or pushing.
