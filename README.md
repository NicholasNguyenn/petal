# Petal

An account-free bouquet studio: choose flowers, colors and an arrangement in 3D, then give an animated digital card or prepare a modular 3D-print kit. It is for people making a personal gift, without needing to know CAD.

The core workflow is built: ten flower types, selected-flower edits and undo, rose presets, loose stems, assembly animation, saved designs, digital cards, and measured printer-aware STL export. Step 1 is a sentence whose words you tap to change size, flowers and colors, and **Show me three** offers finished bouquets to pick from; **no AI service** is involved. There is no paid API, login, email service or order fulfillment.

## Run locally

Requirements: Python 3.10+ and NumPy. OpenSCAD is needed for measuring/exporting print parts; the editor and digital cards work without it.

```sh
python -m pip install -r requirements.txt
python serve.py 8779
```

Open <http://127.0.0.1:8779>. To use the default port 8770, run `python serve.py` instead, or `npm start` from the repo root. The server listens only on this computer.
On Windows, double-click `start.bat` (optionally `start.bat <port>`): it starts the server if it isn't running and opens the builder.

For print export, install [OpenSCAD](https://openscad.org/downloads.html), put `openscad` on PATH, and restart Petal. Alternatively set the `OPENSCAD` environment variable to the executable. The optional ignored `tools/openscad/` folder is another supported installation location; no bundled tool is required. Printer assumptions in `profile.json` are geometry-check limits, not a calibrated physical printer profile.

Three.js and the built gift runtime are included, so normal use needs no Node install or CDN connection. Optional Google Fonts fall back to installed fonts when offline. Use a modern browser with JavaScript and WebGL.

## Make and keep a bouquet

- Pick an occasion for a small, a medium and a large bouquet, and tap one to start from it. Dahlias, peonies and ranunculus can have a second color inside.
- Pick baby's breath like a flower. Its sprigs go into the gaps between the others, so there is room for a few.
- Tap a word in the sentence, such as “A **medium** bouquet of **roses and tulips** in **red & berry**”, to change the size, flowers or colors. The sentence always describes the bouquet on show. Select a bloom or its card dot to edit just that flower. Petal has roses, daisies, tulips, dahlias, ranunculus, anemones, cosmos and lavender: up to 40 flowers, with 40–110 mm blooms.
- Follow Flowers → Colors → Arrangement, with one active section and a live preview. Click bunches rendered from the actual 3D flowers to pick one stem at a time. The whole stem lifts from the bucket and flies into its solved bouquet position. Counters and number fields support precise quantities. Choose a palette, or tap a row to recolor one kind or color, then choose In a vase or Loose bouquet. Any step can be reopened from the steps at the top.
- Menu contains New bouquet, My bouquets (a named shelf kept in this browser), saving or opening a bouquet file, and help. View angles are a button beside the zoom. A flower's tag changes just that flower or every flower of its kind, swaps the kind, or duplicates it. Undo and redo cover the whole design and survive a reload and a trip to the share page.
- Edits autosave on this device. Saving as a file downloads a versioned JSON design that can be opened on another device. Empty designs and invalid files have explicit handling. No design or message is uploaded.
- Export bouquet keeps the exact editing draft for the return trip.

## Give a digital card

Choose Digital delivery, add optional names/message and choose kraft, cream or newspaper. The recipient gets a wrapped bouquet on a table and unwraps it. See it full screen opens the animated receiving experience; its back arrow returns to the editor. Blank messages leave the flowers centered.

**Save video** is the easiest way to send a card: a portrait MP4 of the unwrapping, made on your device, that chat apps accept. **Download gift file** is for email. It produces `petal-gift.html`: a standalone card containing its renderer, styles and bouquet. Recipients open the attachment in a browser; it needs no running Petal server, account or network request. Some mail/messaging apps restrict HTML attachments or only show a preview; the recipient should open the file in a full browser. Reduced motion, keyboard opening, replay and Save image are supported.

A gift link made on localhost would only work on this computer, so the Send step offers the video and the gift file there. If the contents of `app/` are publicly hosted, ordinary gift links work for recipients too; their data is in the URL fragment. Petal does not send messages itself. Static hosting supports the editor and gifts; checked STL export still requires the Python/OpenSCAD service.

## Prepare a print

Choose a printer or enter usable build dimensions, single-spool or automatic color printing, and the available color slots. Petal measures real checked mesh bounds before estimating plates. It separates the joint test and spiral-vase setup, reserves spacing and optional tower space, and blocks oversized parts. A loose bouquet can omit the vase if you use your own.

Download print kit downloads a ZIP of unique STLs, `manifest.json`, `parts-list.md` with assembly instructions, and the numeric `print-plan.json`. Save plate guide downloads a readable HTML guide with layouts and quantities; use your browser’s Print command for paper/PDF. The guide is a planning estimate, not sliced files or G-code. Use your slicer for final packing, print time, material weight and printer-specific instructions.

**Test-print the coupon and a few joints first.** Closed meshes and bed checks do not prove physical fit, friction or vase stability. Test your material and printer; add suitable ballast to a loose-stem vase. Filament brand/color links are examples, not promises of an exact color match.

## Development and tests

Node 22+ is required for rebuilding browser assets and running the JavaScript tests. The full Python geometry regression also uses Node to read the actual app flower recipes. Dependencies are pinned and need no account.

```sh
npm ci --prefix app
npm run build --prefix app
npm test --prefix app
python -B test_web.py
python -B test_print_export.py
python -B test_bouquet.py
```

Run the build after changing recipient/flower code, so downloaded cards contain the latest version. It copies the existing Three.js 0.160.0 modules/license and builds the portable renderer with esbuild 0.25.12. The server serves source modules directly during development; no frontend framework or bundler server is needed. The geometry suite invokes OpenSCAD and takes longer than the data/HTTP tests.

Main files: `app/main.js` editor, `model.js` flower shapes and geometry, `settle.js`/`dome.js` arrangements, `export.js` delivery/printing, `receive.js` and `gift-scene.js` receiving experience, `gift-wrap.js` paper, `serve.py` checked STL API, and `scad/parts.scad` printed parts. `bouquet.py` also contains the older CLI and shared mesh checks.

## Product status and next work

This pass prioritizes complete local editing → saved design → digital gift or checked print export, mobile/accessibility basics, and recoverable errors. [DECISIONS.md](DECISIONS.md) records non-obvious tradeoffs. PLAN.md and the older handoffs preserve the original course proposal; their AI/hosting ambitions are historical, not a dependency of this version.

Remaining external work, in priority order: calibrate and photograph a small physical print; test file attachments on more phone browsers and messaging apps; optionally deploy the static gift/editor pages for public links. No fake sending, ordering, authentication or AI success state is implemented.

A generated gift file was opened straight from disk in desktop Chrome and unwrapped without errors. Phone browsers and messaging apps still need a manual check.

## Scope changes from the course proposal

The approved scope is summarized in [PLAN.md](PLAN.md). What changed, and why:

- **No LLM generates flowers.** The proposal had a model write OpenSCAD for each requested flower. Petal instead uses a library of ten designed flowers, each in three stages (open, half-open, bud) with bounded sizes and petal widths. Looks were the top priority and could only be judged by printing: print test 1 passed every mesh and slicer check and still looked bad ([print_tests/round1](print_tests/round1/README.md)). Printability then had to be solved for each species ([flower verification](docs/flower-redesign-2026-11-30.md)). The October model test produced no design at all (HTTP 429, [agent log](docs/agent-log.md)). Because no model runs, the planned replay fixture isn't needed.
- **Ten flower types instead of two:** rose, daisy, tulip, dahlia, lavender, ranunculus, anemone, cosmos, sunflower and peony.
- **A digital card was added** alongside the print kit, so a bouquet can be given without a printer.
- **No printed, assembled bouquet yet.** The proposal's demo included one. Individual test pieces were printed ([photos](print_tests/round1/photos/)), but joint fit, stem strength and vase stability for a full bouquet remain untested.

## Verification record (2026-11-29)

The full 15-suite JavaScript run and 11 Python geometry checks passed, alongside 4 HTTP and 3 print-export regressions. Browser checks covered the core desktop workflows and 390 px layouts. A downloaded 3-flower test kit contained 18 distinct parts and 35 pieces; its manifest agreed with the 3-plate automatic-color plan (7 single-spool plates). The final gift artifact was inspected for exact poses, two syntactically valid inline scripts and absence of external resource tags. Direct attachment opening remains a manual check because the automation browser blocks file: URLs. Touch hardware and physical calibration were not tested.


Print preparation shows actual checked STL parts on one build plate at a time, in a spring carousel with neighbouring plate previews, arrow/keyboard/swipe navigation and an image download. Before choosing a printer, the labeled model uses a 256 × 256 mm reference bed. Upright parts retain their exported support-free orientation.

Use the **small test kit** on the Files step before a full print. Test the keyed peg in coupon holes 3/4/5 and choose the best hand fit; this setting changes the exported production sockets. If the bouquet includes a vase, the kit also contains a 12 mm neck sleeve. Print that sleeve alone in spiral-vase mode with zero bottom/top layers and no infill, measure its smallest inner diameter, and enter it in preparation. Mesh checks do not establish physical fit or vase stability. The sleeve tests the opening; a few full stems and the complete weighted vase still need a real trial.

The recipient's wrapping automatically clears the actual bouquet geometry, including foliage, and shares the bouquet's reveal transform to preserve that clearance during opening.


## Completion check (2026-11-30)

Preserved the market-stall branding, redesigned export sheet, printable guide and 3D plate carousel. Finished GPU cleanup during a continuous drag and reliable centered PNG capture even while the carousel is moving. Rebuilt the portable gift after the renderer snapshot adjustment.

Focused plate placement, print planning, guide, paper-clearance and portable-gift/runtime tests pass; all 9 HTTP/export checks and the actual socket/coupon/round-and-fluted-neck calibration check pass. Browser verification covered all 11 reference plates for the 260-piece bouquet, Home/End/arrows/swiping, a PNG saved during navigation, the 390 px layout without horizontal page overflow, and the card reveal with fitted paper. The main 3D preview stayed active through the final check with no new app console errors. Real joint fit and full-vase stability still require the physical test kit.


## Guided editing and delivery

The builder introduces Flowers → Colors → Arrangement, with a live preview, editable previous choices, saved step progress and undo. Rounded crowns use the verified rose sets of 12, 18, 24 or 30; natural bouquets accept any flower mix. Both can be shown in a vase or as a loose bouquet. Fine tuning, printed checks and view/build tools open on demand. Share or print appears at the arrangement step and opens the two delivery choices.

Print preparation introduces the printer, colors, plate review, then test/files one step at a time. Completed choices remain editable. Standard dimensions and filament advice are optional details. The final step recommends the small physical test kit, supports entering results on a later visit, and offers an explicit untested route to the full kit. Measurement errors and oversized parts still prevent a checked-kit download.

Digital cards introduce the optional note, wrapping and preview/download separately. Drafts save before navigation, and browser Back/Forward preserves choices. Step URLs and saved progress resume the same bouquet; a valid saved printer setup can jump to plate review. No account or service is added.


## Flower redesign (2026-11-30)

Lavender has fuller tapered clusters; tulips have broad overlapping cups; daisies have distinct gently raised rays and a taller textured golden center. The catalogue, bouquet, standalone gift and print recipes share these shapes. Loose lavender presents its flowered face rather than its thin edge. Reopen a saved bouquet and export again to receive the new shapes; old downloaded gifts/STLs retain their original version.

The redesigned pieces passed real mesh checks, including a 48-case tulip matrix covering 45/50/60/110 mm, narrow/standard petals and classic/tight forms. Every checked piece was closed, one body and flat on the bed, with no support warning. This remains software verification; physical filament, joint fit and vase stability need the existing test-print workflow. Details are in [the flower verification record](docs/flower-redesign-2026-11-30.md).


## Vase or loose bouquet

The pegged stand is retired from the builder. **In a vase** includes the vessel in the preview and print kit; **Loose bouquet** gathers the stems in a spiral grip and omits the vessel. Paper wrapping is chosen only when exporting a digital card. Rounded/Natural shape is independent of that choice. Saved older designs automatically reopen with loose stems, and older pegged print sessions return to the builder for a fresh kit. The flower geometry, colors and counts are preserved.

Presentation choices survive undo, saving, reloading and returning from export. The print planner only receives the parts in the selected kit; no insert, bucket or stand feet are generated by the current builder. Physical fit tests still cover the modular stem joints. Previously downloaded gifts and STL files keep their original embedded geometry.
