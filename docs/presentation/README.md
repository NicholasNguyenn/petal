# Final project presentation

The slide deck covers the bouquet builder, contributions, two design choices, the offline gift bug, and remaining tests.

## Pegged insert illustration

`../screenshots/54-pegged-insert-cad.png` is an actual OpenSCAD preview of `insert()` in `scad/parts.scad`. The seven peg positions are an illustrative layout, not a measurement of a historical bouquet. The slide adds editable labels and a transition arrow.

Rebuild the render from the repository root with OpenSCAD installed:

```console
python docs/presentation/render_insert.py
```

The script records the peg coordinates, camera, image size and color scheme. It accepts `--openscad PATH` when OpenSCAD is not on PATH.

The other images come from the local UI draft described in `../screenshots/README-2026-12-01.md`. Committing those images does not commit the pending application changes shown in them.
