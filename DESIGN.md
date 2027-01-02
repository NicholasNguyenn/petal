---
name: Petal
description: Describe a bouquet by tapping words, turn it in 3D, take away the kit — set at a flower-market stall.
colors:
  awning: "#0f4a3b"
  awning-deep: "#0a3328"
  marigold: "#ffd83d"
  pink: "#ff7ba2"
  paper: "#fff9ec"
  paper-edge: "#eadfc6"
  ink: "#17211d"
  ink-soft: "#46544c"
  on-green-soft: "#cfe3d7"
typography:
  display:
    fontFamily: "Permanent Marker, Segoe Print, cursive"
    fontSize: "clamp(34px, 4vw, 54px)"
    fontWeight: 400
    lineHeight: 1.1
  logo:
    fontFamily: "Permanent Marker, Segoe Print, cursive"
    fontSize: "54px in a 260×100 SVG tag, drawn 56px tall"
    fontWeight: 400
    lineHeight: 1
  headline:
    fontFamily: "Permanent Marker, Segoe Print, cursive"
    fontSize: "clamp(23px, 2.2vw, 31px)"
    fontWeight: 400
    lineHeight: 1.05
  title:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "25px"
    fontWeight: 800
    lineHeight: 1.1
    letterSpacing: "-0.01em"
  numeral:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "19px"
    fontWeight: 800
    fontFeature: "tnum"
  body:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "16px"
    fontWeight: 500
    lineHeight: 1.4
    fontFeature: "tnum"
  label:
    fontFamily: "Figtree, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 700
rounded:
  flag: "3px"
  row: "4px"
  tag: "6px"
  control: "8px"
  bar: "12px"
  pill: "99px"
spacing:
  xs: "6px"
  sm: "8px"
  md: "12px"
  lg: "16px"
  xl: "20px"
  2xl: "24px"
components:
  logo-tag:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    typography: "{typography.logo}"
  button-primary:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "0 18px"
    height: "44px"
  button-primary-hover:
    backgroundColor: "#ffe56e"
  button-send:
    backgroundColor: "{colors.awning}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "0 20px"
    height: "44px"
  button-send-hover:
    backgroundColor: "#17694f"
  button-undo:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    height: "44px"
  button-undo-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  chip-idea:
    backgroundColor: "rgb(10 51 40 / 0.78)"
    textColor: "{colors.paper}"
    rounded: "{rounded.pill}"
    padding: "0 12px"
    height: "36px"
  chip-idea-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
  input-request:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.bar}"
    padding: "7px 7px 7px 12px"
  tag-target:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.tag}"
  card-flower-marigold:
    backgroundColor: "{colors.marigold}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "10px 14px"
  card-flower-pink:
    backgroundColor: "{colors.pink}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "10px 14px"
  card-flower-cream:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    typography: "{typography.headline}"
    padding: "10px 14px"
  reply:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.tag}"
    padding: "8px 14px"
  flag-part:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.flag}"
    padding: "0 5px"
---

# Design System: Petal

## Interaction principle: show, don’t tell

Guide behavior with the object itself: shape, placement, proximity, light and a restrained response to interaction. Prefer direct manipulation to an extra control. Do not add slogans, catchphrases, onboarding prose or duplicate instructions to fill space. Personal notes and names are content; labels that clarify a real choice, error messages and accessible names remain useful.

For receiving a digital card, the card is the opening target. Moving toward it eases the cover further ajar; hovering gives it a small jiggle; clicking, tapping or keyboard activation opens it. The closed stage has no visible opening button or explanatory headline. This gift scene uses the user-approved sparkling flight; the market-stall motion guidance below applies to the builder.

## Overview

**Creative North Star: "The Flower Market Stall"**

Petal is a bouquet being put together at a market stall. The ground is deep awning green. A scalloped awning with cream and pink stripes runs across the top, and blurred buckets of blooms fill the distance behind a real 3D bouquet standing in a galvanised zinc bucket. Your words come back as hand-lettered card-stock signs. The kit is a cream paper sheet pinned at the right, with an ink line drawing of every part, a count for each, and a pink price-burst holding the total.

Pages are colourful and full, but every working control stays plain. Abundance comes from the stall: the stripes, the card stock and the blooms. Controls do not supply it. Anything you can press or type in uses a quiet sans on paper or green. Marker lettering is reserved for signage. The layout refuses two familiar patterns: a prompt panel beside a gray viewer, as in AI generators, and the toolbars of CAD.

Motion is physical and small. Cards settle with a short swing, numbers roll in place, and the reply rises into view. Nothing slides in from off-screen and nothing bounces.

**Key Characteristics:**
- An awning-green field with paper surfaces placed on it.
- Marigold, pink and cream card stock, each card at its own slight tilt.
- Marker for signage only; Figtree for everything operable.
- One 1px hairline weight.
- Soft, green-tinted shadows. Paper floats over the green; nothing is cut out with a hard edge.
- No raster assets. The zinc spangle, the stall backdrop and the contact shadow are canvases drawn by code.

## Colors

A market palette: deep awning green for the ground, three card-stock colours over it, and green-black ink for text.

### Primary
- **Awning Green** (awning): The page field and the Make it send button. It is the stall itself. Every other colour sits on it or is printed on paper placed over it.
- **Deep Awning** (awning-deep): The header band and the stage behind the 3D stall, one step darker than the field so the awning has a shadow side.

### Secondary
- **Marigold** (marigold): The loudest card stock. It is used for the logo's tag, the main Download button, the selected-flower tag, the bouquet string and its tie, flower cards, the busy reply, and the focus ring on green. The ring around the request bar while it has focus is also marigold.

### Tertiary
- **Market Pink** (pink): The second card stock. It is used for the pink awning stripes, flower cards, the total burst, the refusal reply, and text selection.

### Neutral
- **Cream Paper** (paper): The kit sheet, the request bar, cream cards, the awning's light stripes, and text on green.
- **Paper Edge** (paper-edge): The hairline dividers between kit rows and above the test status.
- **Ink** (ink): All text on paper and card stock, outlines of the part drawings, the dark outline around the string, and the New/Changed flags.
- **Soft Ink** (ink-soft): Secondary text on paper: the request that produced the kit, part notes, the status body, and placeholders.
- **Pale Green** (on-green-soft): The demo label and other quiet text on the green field.

Bloom colours, such as rose red, daisy white, tulip pink and lavender, are data in `app/model.js`. They colour the 3D flowers and the kit drawings, and are not UI tokens.

### Named Rules
**The Card Stock Rule.** Marigold, pink and cream are paper you could hold. They are flat fills on signage, cards, tags and the burst, and they never become gradients or tints. The awning's stripes are hard stops between the same papers.

**The Green Field Rule.** Awning green is the ground, never a panel colour on paper. Text set directly on green is cream (#fff9ec) or pale green; ink text appears only on paper or card stock.

## Typography

**Display Font:** Permanent Marker (with Segoe Print, cursive)
**Body Font:** Figtree (with system-ui, sans-serif)

**Character:** A felt-tip sign-writer's hand next to a friendly, sturdy grotesque. The marker is the stallholder writing a card; Figtree is everything you actually use. Both load from Google Fonts.

### Hierarchy
- **Display** (Permanent Marker 400, clamp(34px, 4vw, 54px), 1.1): The empty-bucket line on the stage, in marigold.
- **Logo** (Permanent Marker 400, lettered in ink on the marigold market tag; see Components): The Petal wordmark.
- **Headline** (Permanent Marker 400, clamp(23px, 2.2vw, 31px), 1.05, 21px on mobile): The count and flower name on each card, such as "3 ROSES".
- **Title** (Figtree 800, 25px, 1.1, -0.01em): The "Your kit" heading. The burst total uses the same voice at 26px, -0.02em.
- **Numeral** (Figtree 800, 19px, tabular): The quantity in each kit row, right-aligned and rolling in place when it changes.
- **Body** (Figtree 500, 16px/1.4, tabular numerals): All running text. The request input uses 17px (16px on mobile). Part names and the request source use 600 at 15px.
- **Label** (Figtree 700, 12–14px): Card colour names, the selected-flower tag, the "pieces" label in the burst, flags and suggestion chips. Labels are sentence case and never letterspaced.

### Named Rules
**The Marker Is Signage Rule.** Permanent Marker appears only on the logo, flower-card headings and the empty-state line. Every button, input, chip, row and status uses Figtree.

**The Tabular Rule.** Body text uses tabular figures, so counts that change never shift the layout.

## Layout

On desktop the page is a full-viewport stall with no page scroll. The header band holds the logo, demo label and Download button. The awning overlaps the top 44px of the stall. Below it, a two-column grid places the stage on the left (flexible) and the kit sheet on the right (372px, 320px under 1080px).

The stage is one 3D scene: the bouquet stands in the stall itself (see Elevation & Depth), so turning it or looking from the top always shows one consistent space. Rounded crowns stand there too. Flower cards stack top-left, starting 60px down and 20px in, 12px apart. The hint is top-right. The ask group is centred at the bottom, 20px up and up to 760px wide, stacking the reply, then the suggestion chips, then the request bar, 8px apart.

The sheet is a column with 14px gaps and padding of 54px 22px 20px; the top padding clears the awning. The test status is pushed to the bottom with `margin-top: auto`, and the Undo button sticks to the sheet's bottom edge.

At 780px and below, the page scrolls and the stall becomes a single column. The stage is `min(80dvh, 660px)` tall, and the kit sheet follows below it with no shadow. Cards become one horizontally scrolling row under the awning, and the suggestion chips scroll sideways in one line. When a flower is selected, its tag takes a full-width row above the input. On coarse pointers the flower dots grow from 28px to 36px targets.

Spacing is set close by eye; the steps used most are 6, 8, 12, 16, 20 and 24px.

### Export page
The export page is the same stall: the header band (logo and a Back to bouquet outline button), the awning, then one two-column view at a time.
- **Stage (left, deep green):** shows the thing itself. The choose view shows the bouquet picture. The digital card lies on the stall, tilted 1.6deg, and settles with the card swing. The print view shows the plate viewer as a cream print-out held to the green with two strips of masking tape. The print-out itself stays level because it holds controls.
  - **Plate carousel:** inside the print-out, the plates are one live 3D scene. The selected plate is centred. The previous and next plates peek in from the sides, a little smaller, turned about 9deg toward the centre and fading into the paper. Move between plates with the arrow buttons on the stage edges, the arrow keys (Home and End jump to the ends), a drag or swipe, or a tap on a side plate. Each move follows an under-damped spring (stiffness 220, damping 16): about 11% overshoot, settling in under a second. Reduced motion jumps straight to the plate. Only the selected plate and its neighbours stay on the GPU. Stage content sticks to the top while the sheet scrolls.
- **Sheet (right, cream, 440px; 380px under 1080px):** holds the choices.
  - **Choose:** a hairline list of two route rows (ink line drawing, bold name, soft-ink note, drawn chevron). Hovering a row turns it the changed-row yellow.
  - **Print kit:** opens with the title, the pink pieces burst, and kit-style rows for build plates and filament colours. Then come Printer, Fit test first and Filament colors, each topped by a hairline. The download buttons sit in a sticky bar at the sheet's bottom edge, like the builder's Undo.
- **Mobile (820px and below):** one column, with the stage above the sheet. The print view puts the sheet first and the plates after it.
- **Plate guide:** a cream document with the tag masthead, facts rows, ink-outlined beds and parts in bloom colours, and hairline part lists. It prints on white.

## Elevation & Depth

Depth comes from paper resting over a deep green field, lit from above. Every shadow is tinted with very dark green (rgb(4 28 22)), never black, and every shadow is soft and blurred. The awning casts a double drop shadow onto the stage. Flower cards, the reply and the request bar float over the scene. The kit sheet casts a soft shadow leftward onto the stage on desktop and lies flat on mobile. Inside the sheet, everything is flat and separated only by hairlines.

The 3D stage brings its own depth, all drawn by code:
- **The stall is real space (`garden.js` `stallWorld`).** A floor receives the bouquet's cast shadows, with a pool of light under the vase falling into shade. A tiered ring of shelves stands behind it: blurred buckets painted as one seamless strip, 650 units out at the floor and leaning back to 1150, so they stay in view from the usual 30° downward camera.
- **The key light is fixed in the world,** so shadows don't swing as the bouquet turns.
- **The exported bouquet picture hides the stall,** so cards keep a clear background.
- **Also drawn by code:** a metallic zinc bucket with a procedural spangle texture, and a canvas contact shadow under the vase.

Never put a flat picture behind the scene: it stays still while the bouquet turns.

### Shadow Vocabulary
- **Awning cast** (`filter: drop-shadow(0 2px 1px rgb(4 28 22 / .5)) drop-shadow(0 7px 7px rgb(4 28 22 / .4))`): Only under the scalloped awning edge.
- **Card lift** (`box-shadow: 0 3px 2px rgb(4 28 22 / .25), 0 12px 22px -8px rgb(4 28 22 / .55)`): Flower cards placed on the stage.
- **Reply lift** (`box-shadow: 0 8px 20px -8px rgb(4 28 22 / .7)`): The reply bubble.
- **Bar lift** (`box-shadow: 0 16px 34px -14px rgb(4 28 22 / .85)`): The request bar, the highest element on the stage.
- **Sheet edge** (`box-shadow: -10px 0 26px -14px rgb(4 28 22 / .7)`): The kit sheet's left edge on desktop.

### Named Rules
**The Pinned Paper Rule.** Only paper and card stock lying over the green get a shadow, and the shadow is soft and green-tinted. Elements inside a paper surface are flat.

## Shapes

The awning ends in a row of round scallops (36px stripes with 18px half-circles), drawn with a CSS mask. Card stock is cut square: flower cards have no radius and are hung at small individual tilts (-2.5, 1.8, -1.2, 2.4, -1.8, 1.2 degrees in order). The total sits in a twelve-point burst, rotated 6deg. Controls are rounded rectangles (8px). The request bar is softer (12px), suggestion chips are full pills, and tags and flags are small (6px and 3px). Every outline and divider is the single 1px hairline. The flower dots are 14px circles with a 2px ink ring, the only heavier stroke.

**The One Hairline Rule.** Every border and divider is 1px. Weight comes from colour and fill, not from heavier lines.

**The Hung Card Rule.** Tilt belongs to signage: cards, the logo and the burst. Controls, rows and the request bar are always level.

## Components

### Logo (signature)
"Petal" lettered in ink Permanent Marker on a marigold price tag, hung from two strands of twine (user's choice, 2026-11-29; the studies are in `concepts/logo/index.html`).
- **Drawing:** one inline SVG (viewBox 260×100). The tag has a cut left end with a punched eyelet (an even-odd hole, so the ground shows through), a faint ink ring around the eyelet, and the whole tag tilted -3deg.
- **Twine:** cream on the green header, soft ink on paper.
- **Size:** 56px tall in the header (50px under 780px, 46px under 600px). It is shifted 18px down so the tag hangs over the awning's top edge, and it carries the card-lift shadow.
- **Favicon:** the same tag rotated -9deg with a drawn marker P and an ink outline, readable on light and dark tabs.
- **Use:** the builder header, the export header and the plate guide's masthead. The tag is the only logo form; don't set the name in marker text without it.

### Buttons
Buttons are plain and sturdy, and always at least 44px tall (40px for the header button on mobile).
- **Shape:** Rounded rectangle (8px).
- **Primary (Download):** Marigold with ink text, weight 700, 18px side padding. It lightens to #ffe56e on hover. When disabled it turns muted green (#5b8173) with a not-allowed cursor.
- **Send (Make it):** Awning green with cream text, weight 700, 20px side padding, sitting inside the request bar. It turns #17694f on hover. While a reply is coming it turns soft ink with a wait cursor.
- **Undo:** A cream button with an ink hairline outline, sticky at the bottom of the sheet so it covers rows scrolling underneath. On hover it fills ink with cream text. When disabled the outline becomes paper-edge and the text muted.
- **Focus:** A 3px marigold outline at 2px offset. On paper surfaces (the sheet and the request bar) the outline is awning green instead.

### Chips
- **Suggestion chips:** Pills 36px tall. They are translucent deep green (0.78) with a cream hairline at 55% and cream 14px text. On hover they fill cream with ink text. They wrap and centre on desktop and scroll sideways on mobile.
- **Selected-flower tag:** A marigold tag (6px radius) at the start of the request bar, holding the flower name and a 32px clear button with an inline SVG cross.
- **Part flags:** Small ink labels with cream text, reading "New" or "Changed", inline after a part name.

### Flower Cards (signature)
One card per flower type, in marigold, pink or cream rotating in order. Each has a marker headline ("3 ROSES"), a 13px bold colour label, and one dot button per bloom. A pressed dot fills ink and grows to 1.25 times its size. Cards settle into place with a 0.7s swing from 7deg, pivoting on a point above the card as if hung from a pin.

### The String (signature)
Selecting a flower draws a curve from its tag's eyelet to the bloom in 3D: a 2.5px marigold line over a 5.5px ink outline at 75%, ending in a marigold tie with an ink ring at the bloom's shoulder. The bloom is outlined the same way, and where other flowers hide it, it shows through them as a faint marigold tint. "All 6 roses" outlines all six. Under 1000px the tag takes the sheet's place and the outline does alone; on a phone the picture also closes in on the flower.

### The Sentence
Step 1 is one plain sentence ("A medium bouquet of roses and tulips in red & berry"). Each word you can change is a button; tapping it opens its choices below, and a choice changes the bouquet at once. There is no text box: never add one that only matches fixed words. Above it, six **occasion** buttons: pressing one shows a small, a medium and a large bouquet for it on pale cards, each with its piece count; "Three more" swaps them. **Hide** puts them away. With no occasion picked, **Show me three bouquets** draws three of the sentence's size. The one on show has a green edge. Below the sentence, **Add or remove flowers** lists every kind as a tile, with the flower count beside that heading.

### Loading
The wait shows the real bouquet, out of focus, and sharpens as the work goes on. The page opens on a soft picture of the last bouquet (or `first-look.webp`), which dissolves into the 3D view. A new bouquet stands in the vase from the first second, its stems shifting into place. A small paper label low on the stage names the step over a thin line that fills. An edit keeps the bouquet sharp and shows only the label. Never draw a cartoon stand-in for the flowers, and don't show a percentage.

### Reply
A cream bubble (6px) centred above the chips, in Figtree 600. It is pink when Petal refuses a request and marigold while busy. It rises 8px into place.

### Kit Sheet and Rows
Each row is a three-column grid: a 38×28 ink-outlined drawing in the bloom's colour, the part name with an optional soft-ink note, and the quantity. Rows are separated by paper-edge hairlines. A changed row turns warm yellow (#ffeb99) and stays lit until the person has noticed it, and its number rolls up 45% into place. A pink twelve-point burst beside the heading holds the total piece count.

## Do's and Don'ts

### Do:
- **Do** set the page on awning green (#0f4a3b) and place every working surface on cream paper (#fff9ec) or card stock over it.
- **Do** use Permanent Marker only for the logo, flower-card headings and the empty-state line; set everything operable in Figtree.
- **Do** give signage its own small tilt, within about ±2.5deg, and keep controls level.
- **Do** tint every shadow with very dark green (rgb(4 28 22)) and keep it soft and blurred.
- **Do** keep a changed kit row lit (#ffeb99) until it has been noticed, and roll numbers in place instead of swapping them.
- **Do** say plainly what is demo data and what has been tested, in the sheet's status block and the header's demo label.
- **Do** draw textures and backdrops with code at runtime (zinc spangle, stall backdrop, contact shadow); ship no raster images.
- **Do** honour reduced motion: every animation and transition collapses to near-zero.

### Don't:
- **Don't** put a prompt panel beside a gray 3D viewer, or add CAD-style toolbars; the request lives in a bar on the stage.
- **Don't** set buttons, inputs, chips or rows in Permanent Marker.
- **Don't** use more than one border weight; every border is the 1px hairline.
- **Don't** fill paper surfaces with gradients or tints; marigold, pink and cream stay flat.
- **Don't** set ink text directly on the green field.
- **Don't** add letterspaced eyebrows above headings, decorative step numbers, same-size icon cards as page structure, arrow glyphs standing in for icons, or a big-number summary card. The user rejected these on the old export page as vibe-coded.
