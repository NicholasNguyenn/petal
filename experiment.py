"""LLM -> OpenSCAD flower design pilot (handoff Phases B/C, code-generation arm).

    python experiment.py tulip rose --attempts 5 --repairs 2 --model opus
    python experiment.py tulip --dry-run     # write the prompts only, no model call

Each try is a fresh, tool-less `claude -p` call, so every prompt and response is
logged and can be replayed. Repairs resend the previous reply plus validation
errors. Candidates go through the same render and validation as bouquet.py.
Writes experiments/runs/<stamp>/results.jsonl (one line per attempt, failures kept)
and each try's prompt, raw response, candidate files and kit/preview.png.
Recognizability still needs a human looking at the previews.
"""
import argparse
import json
import os
import re
import shutil
import subprocess
import tempfile
import time
from datetime import datetime

import bouquet as b

HERE = b.ROOT / "experiments"


def system_prompt():
    return ((HERE / "contract.md").read_text(encoding="utf-8")
            .replace("{{DAISY_SCAD}}", (b.SCAD / "daisy.scad").read_text(encoding="utf-8").strip())
            .replace("{{DAISY_JSON}}", (b.SCAD / "daisy.json").read_text(encoding="utf-8").strip()))


def ask(prompt, system, model):
    """One isolated call: no tools, no MCP servers, no user settings/hooks, empty cwd."""
    cmd = [shutil.which("claude") or "claude", "-p", "--output-format", "json", "--model", model,
           "--tools", "", "--strict-mcp-config", "--setting-sources", "project",
           "--no-session-persistence", "--system-prompt", system]
    if os.environ.get("ANTHROPIC_API_KEY"):
        cmd.append("--bare")  # cleanest isolation; needs API-key auth
    start = time.time()
    with tempfile.TemporaryDirectory() as cwd:
        r = subprocess.run(cmd, input=prompt, capture_output=True, text=True, encoding="utf-8",
                           errors="replace", cwd=cwd, timeout=900)
    try:
        resp = json.loads(r.stdout)
    except json.JSONDecodeError:
        resp = {"is_error": True, "result": "", "cli_error": (r.stderr or r.stdout)[-2000:]}
    return resp, time.time() - start


def evaluate(species, text, d):
    """Returns (ok, errors, warnings) for one reply."""
    scad = re.search(r"```(?:openscad|scad)[^\n]*\n(.*?)```", text, re.S)
    recipe = re.search(r"```json[^\n]*\n(.*?)```", text, re.S)
    if not scad or not recipe:
        return False, ["reply must contain one ```openscad block and one ```json block"], []
    c = d / "candidate"
    c.mkdir()
    try:
        rec = json.loads(recipe[1])
        rec.update(species=species, scad=f"{species}.scad")
        (c / f"{species}.scad").write_text(scad[1], encoding="utf-8")
        (c / "recipe.json").write_text(json.dumps(rec, indent=1), encoding="utf-8")
        m = b.build_kit(f"1 {species}", d / "kit", recipe_dirs=[c])
    except Exception as e:  # untrusted candidate: any failure is a result, not a crash
        return False, [f"{type(e).__name__}: {e}"], []
    errors = [f"{k}: {e}" for k, p in m["parts"].items() for e in p["errors"]]
    warnings = [f"{k}: {w}" for k, p in m["parts"].items() for w in p["warnings"]]
    return not errors, errors, warnings


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("species", nargs="+")
    ap.add_argument("--attempts", type=int, default=5)
    ap.add_argument("--repairs", type=int, default=2, help="repair tries after a failed first pass")
    ap.add_argument("--model", default="opus")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()

    system = system_prompt()
    run = HERE / "runs" / datetime.now().strftime("%Y%m%d-%H%M%S")
    run.mkdir(parents=True)
    (run / "system.txt").write_text(system, encoding="utf-8")
    first = "Design a {s}. It must be recognizable as a {s} from an untextured render."
    for s in args.species:
        for a in range(1, args.attempts + 1):
            tries, reply, errors = [], "", []
            for k in range(args.repairs + 1):
                d = run / f"{s}-{a}" / f"try{k}"
                d.mkdir(parents=True)
                prompt = first.format(s=s) if k == 0 else (
                    f"{first.format(s=s)}\n\nYour previous reply failed validation:\n- " + "\n- ".join(errors)
                    + f"\n\nPrevious reply:\n{reply}\n\nReturn the corrected design in the same two-block format.")
                (d / "prompt.txt").write_text(prompt, encoding="utf-8")
                if args.dry_run:
                    print(f"dry run: prompts in {run}")
                    return
                resp, secs = ask(prompt, system, args.model)
                (d / "response.json").write_text(json.dumps(resp, indent=1), encoding="utf-8")
                reply = resp.get("result") or ""
                if resp.get("is_error"):  # auth/limit/API trouble is not a design result: stop, don't score
                    raise SystemExit(f"model call failed (HTTP {resp.get('api_error_status')}): "
                                     f"{resp.get('cli_error') or reply}\nrun aborted; nothing scored. See {d}")
                ok, errors, warnings = evaluate(s, reply, d)
                tries.append({"ok": ok, "errors": errors, "warnings": warnings, "seconds": round(secs, 1),
                              "cost_usd": resp.get("total_cost_usd"), "usage": resp.get("usage")})
                print(f"{s}-{a} try{k}: {'ok' if ok else 'FAIL'} ({secs:.0f}s) {'; '.join(errors)[:200]}")
                if ok:
                    break
            result = {"species": s, "attempt": a, "model": args.model, "bare": bool(os.environ.get("ANTHROPIC_API_KEY")),
                      "first_pass_ok": tries[0]["ok"], "ok": tries[-1]["ok"], "tries": len(tries),
                      "seconds": round(sum(t["seconds"] for t in tries), 1),
                      "cost_usd": sum(t["cost_usd"] or 0 for t in tries), "detail": tries}
            with open(run / "results.jsonl", "a", encoding="utf-8") as f:
                f.write(json.dumps(result) + "\n")
    rows = [json.loads(l) for l in open(run / "results.jsonl", encoding="utf-8")]
    for s in args.species:
        r = [x for x in rows if x["species"] == s]
        print(f"{s}: first-pass valid {sum(x['first_pass_ok'] for x in r)}/{len(r)}, "
              f"valid after repair {sum(x['ok'] for x in r)}/{len(r)}")
    print(f"results: {run / 'results.jsonl'} (geometry validity only; review previews for species, print to test fit)")


if __name__ == "__main__":
    main()
