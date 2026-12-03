# Final project presentation

The slide deck covers the bouquet builder, contributions, two design choices, the tall-vase collision bug, and remaining tests.

## Pegged insert illustration

`../screenshots/54-pegged-insert-cad.png` is an actual OpenSCAD preview of `insert()` in `scad/parts.scad`. The seven peg positions are an illustrative layout, not a measurement of a historical bouquet. The slide adds editable labels and a transition arrow.

Rebuild the render from the repository root with OpenSCAD installed:

```console
python docs/presentation/render_insert.py
```

The script records the peg coordinates, camera, image size and color scheme. It accepts `--openscad PATH` when OpenSCAD is not on PATH.

The other images come from the local UI draft described in `../screenshots/README-2026-12-01.md`. Committing those images does not commit the pending application changes shown in them.

## Final six-slide PDF

`Petal-Nicholas-Nguyen-nn8524.pdf` is the reviewed six-slide deck. The contribution slide includes the browser/printing/build stack and an editable starting-to-added arrow. The second design decision compares the original pegged insert with loose stems in a vase.

The December 3 revision follows committed application snapshot `78d9950b6ff07b5ae10640c6f6c2c7fb8f6e0ab5`. The screenshots retain their documented December 1 provenance and show flower geometry, not a capture of every latest UI change. The presentation commit is separate from its evidence commit so sources can use stable references. Uncommitted application changes remain outside this review.

The saved editable presentation is the Spaces deck shared in the chat. `slide-content.json` preserves text, notes and links; `slides/*.layout.json` preserves the native object layouts. The matching 2560 x 1440 slide PNGs preserve the reviewed visual appearance for PDF reproduction.

Rebuild the PDF without an account or API key:

```console
python -m pip install reportlab pillow pypdf
python docs/presentation/build_pdf.py
```

The PDF includes searchable slide text and clickable evidence links. The builder verifies six pages, the expected slide content and link count. Arial is used for the invisible search layer on Windows, with ReportLab's bundled Vera font as a portable fallback. The visible slides always use the saved renders.

Evidence links point to repository code, commits, print results and the historical solver log. New evidence links require these local documentation commits to be pushed before they can resolve for other people. No push is part of this change.

## Tall-vase debugging regression

The debugging slide replaces the offline gift story with a collision-detector false negative. The historical fix is documented in `../agent-log.md` at the November 17 tall-vase entry. `app/dome.test.mjs` has a probe at z=150 mm that must touch the vase wall. Its current committed preset is 245 mm tall, while the old shared cutoff was 105 mm.

```console
python docs/presentation/reproduce_vase_bug.py
```

The script archives committed application source into a temporary folder, reintroduces only the documented global cutoff, and leaves the working app unchanged. `vase-bug-evidence.json` records the actual profile and probe used in the diagram. The lower control contact is detected by both versions. The old condition misses the upper contact and exits 1; the per-vase condition detects it and exits 0. This is a regression reproduction, not a claimed physical print failure.

The closing slide explores a proposed local model and human-reviewed library workflow in `future-direction.md`. Model generation and public sharing are not currently implemented.

## December 3 critique and patch check

The older deck understated the contribution, retained a stale five-flower count, and implied that loose stems themselves established fewer collisions. This revision names the eight-species library, connects editing to recipient pose preservation, qualifies the loose-stem benefit as freedom to resolve clashes, and makes the local-model evaluation and maintainer approval explicit. The debugging figure is an isolated reintroduction of the documented cutoff, not an entire historical-app replay.

Reproduce the committed patch checks with the project dependencies installed:

```console
npm --prefix app ci
python docs/presentation/verify_latest_patch.py
```

The script archives committed `app/` and `scad/`, copies only the matching installed Three.js dependency, and leaves the working app untouched. Both floral and gift tests passed. In one six-flower bouquet followed by a rose removal, re-settling the remaining flowers moved one position by 97.4073 mm. Encoding/decoding the stored arrangement limited maximum position error to 0.0015493 mm, below the 0.01 mm check. This is one case illustrating the pose contract, not a whole-version comparison or a speed benchmark. Warm-start results may depend on edit history.

The reported warm-start timing improvements in DECISIONS.md are not promoted to slide claims because this review does not include their reproducible benchmark fixture. The slide's narrower measurement is recorded in `latest-patch-evidence.json`.
