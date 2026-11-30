# Product

> Current local product status (2026-11-29): see README.md and DECISIONS.md. Editing, saved designs, standalone digital cards and printer-aware export work without a paid service. The original AI/course proposal below is historical context; it does not describe required runtime services.


<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Hosted web app, with the setup delegated to the agent's recommendation. The intended design runs OpenSCAD in the browser and uses a small hosted function for AI calls, so generated CAD code doesn't run on a server and model keys stay private. In-browser OpenSCAD still has to be verified as workable before this is committed. The hosting provider and frontend framework are undecided.

## Users

Anyone who wants to design a custom flower gift or decoration, whether or not they own a 3D printer. They aren't assumed to know CAD. Staff and classmates also evaluate Petal as a CS 378AC final project demo.

## Product Purpose

Petal turns a typed bouquet request into a modular flower kit someone can print, assemble and keep. Example: "two daisies and one tulip". Success means the person gets a bouquet they find beautiful, with the exact parts it needs and instructions for putting it together.

## Positioning

Petal connects generative AI to a physical object: an existing LLM generates or revises editable flower CAD, and application code controls connectors, quantities and validity checks before anything is exported.

## Operating Context

1. The person types a request.
2. They rotate the resulting bouquet in 3D.
3. They type changes, such as wider petals on one flower.
4. They download the STL parts with a quantity list and assembly guidance.

People without a printer get the same files, with guidance for using a friend's printer, a library or makerspace, or a print service. Petal doesn't take orders, payments or fulfill kits.

The course demo needs one working path, a test that could catch a wrong result, a specific case Petal can't handle, a replay that works without the model service, and a printed, assembled sample.

## Capabilities and Constraints

- Flowers assemble with Petal's own connectors. LEGO compatibility isn't required.
- Quantities are exact. Invalid quantities and out-of-range sizes are rejected.
- Generated CAD must compile and pass mesh checks before export. A valid mesh doesn't prove physical fit.
- Prompts, code changes, failed cases, test results and scope changes stay in the repository.
- Course-approved scope: two flower types, one connector design, one printer and material combination.
- Fallback: one tested parametric flower template with LLM-controlled parameters.

Open decisions:

- LLM provider and how model access is paid for.
- Connector design. The October pin-and-socket values are unreviewed agent proposals.
- How individual curved petals are constructed and joined, pending print test 1.
- How a finished bouquet holds together.
- The test printer model, nozzle and filament. Bambu Studio is installed, but the printer hasn't been confirmed.

Scope changes from the proposal, with reasons to record for the writeup: hosted rather than local-only, and curved layered blooms, which the proposal listed as outside the initial scope. Maximizing prettiness is the reason for the second change.

## Brand Commitments

- The name is Petal.
- Prettiness is the top design priority, ahead of ease of printing when the two conflict.
- Real LEGO flowers are the stated bar for beauty. Flat stacked-plate flowers were tried and rejected as ugly.

## Evidence on Hand

- Working daisy prototype in `bouquet.py`, built before the current direction, with passing geometry tests in `test_bouquet.py`.
- Look studies in `concepts/`, including the approved curved-petal study `concepts/pretty.html`.
- Print test 1 in `print_tests/round1/`: six pieces that slice with no warnings on a stand-in printer profile.

Nothing has been printed yet. No LLM-generated design exists. There are no users, testimonials, benchmarks or press, and future work must not imply otherwise.

## Product Principles

1. Beauty is the point. A correct kit nobody wants to display has failed.
2. No CAD knowledge required. People describe and refine flowers in plain language.
3. Application code owns correctness. The AI proposes designs, while quantities, connectors and validity stay deterministic.
4. Be honest about the physical world. Geometry checks, slicer results and real prints are separate claims, and untested designs say so.
5. Every kit must be buildable: exact parts, clear assembly steps, and a path for people without a printer.
6. Show, don’t tell. Guide behavior through the object, layout and responsive motion. Remove decorative catchphrases, redundant instructions and extra buttons when direct interaction is clear. Keep words for personal content, meaningful choices, errors and accessibility.
