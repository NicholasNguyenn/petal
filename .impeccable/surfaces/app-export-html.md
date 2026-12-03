---
version: 1
slug: "app-export-html"
primary_target: "app/export.html"
related_targets: ["app/export.css", "app/export.js", "app/plate-viewer.js", "app/print-guide.js"]
---

Scope: Petal's export page (choose digital card or 3D print kit, the card form, print preparation) and the downloadable plate guide. The recipient page is a separate surface. Mode: Operate.

Audience and job: someone who has finished a bouquet and wants to take it away, either as an animated card for another person or as a checked print kit for their printer. They pick a route, fill in a short form, and download.

States: no bouquet (fresh tab), choose, digital card (empty and with a message, link copied, file downloading), print before a printer is chosen (reference model plate), measuring, plan ready, parts that do not fit, building the kit, measurement failed with retry, 3D preview unavailable.

Constraints: user chose (2026-11-29) to bring this page into the builder's Flower Market Stall rather than keep a separate cream page, and rejected its old vibe-coded tells: letterspaced eyebrows, 01/02 step numbers, same-size pastel icon cards, arrow glyphs, hover lift, the big-number summary card, slogans. Every element id stays stable for export.js. Nothing is print-tested and the copy keeps saying so.

## Direction contract

THESIS: The same stall as the builder. Each view puts the thing itself on the green stage and the choices on a cream sheet beside it.

OWN-WORLD: Inherited from DESIGN.md: awning header band and scalloped cream/pink awning, deep-green stage, cream paper sheet, marigold/pink card stock, ink hairlines, green-tinted soft shadows, Figtree for everything operable, marker only on the logo and the empty-state line.

FIRST VIEWPORT: Header with the hanging tag logo and Back to bouquet. Choose: the bouquet picture on the stage; the sheet has "Share your bouquet", a one-line caption and two hairline route rows (ink drawing, name, note, chevron). Digital: the card lying tilted on the stage; the form on the sheet. Print: the plate viewer as a pinned paper print-out on the stage; the sheet opens with "3D print kit", the pink pieces burst and kit-style rows, then Printer, Fit test first, Filament colors, and a sticky download bar.

SIGNATURE: the hung market-tag logo, and the card settling onto the stall with a small swing. Motion is that one moment; reduced motion collapses it.

FINISH: reviewed by the finish reviewer against DESIGN.md and the craft floor; screenshots in .impeccable/review/export/.
