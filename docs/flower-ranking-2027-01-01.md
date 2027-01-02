# Which flowers to make next (2027-01-01)

Plan for the flower set: what is wrong with the flowers drawn in code, which flowers to remake or add, and the
parts of each. Workflow, prompts and costs are in [`flowers/README.md`](../flowers/README.md).

## Critique of the code-made flowers

![Top rows: from the side. Bottom rows: from above. Rose, daisy, tulip and (top right) the old flat lavender, then dahlia, ranunculus, anemone, cosmos](screenshots/flowers-before-2027-01-01.png)

Judged at 360 px a flower (close) and 140 px (bouquet distance), from 25, 40 and 75 degrees.

| Flower | What is wrong, worst first | What works |
|---|---|---|
| **Anemone** | From the side it is a 7 mm slab with vertical walls: six biscuits round a button. Every petal is the same, and the bud is the same flower only thicker. The centre is a ball with pegs, not a dome inside a ring of stamens | Dark centre on white reads at any distance. Prints flat with no overhang |
| **Dahlia** | The open one is two storeys: an upright cup standing on a flat skirt, with a step between. Petals are straight faceted blades. Close up the heart is a tangle of crossing edges. Half-open and bud look like a water lily or an artichoke | Full from above |
| **Ranunculus** | The silhouette is a straight-sided funnel; a real one is a ball. Petals are flat and pointed, so it reads as a succulent. Real ones are paper-thin rounded petals wrapped round a closed heart. Zigzag foot where the petals meet the stem | Right size and density |
| **Cosmos** | Eight separate paddles with see-through gaps down to the stem, and vertical 5 mm edges. The teeth look cut with a saw. The centre is a smooth egg with pips | Colour and outline say "cosmos" from above |

All four share one fault: **they are a different toy.** Each petal is one formula repeated round a circle, with sharp
edges and straight walls, next to Meshy petals that overlap, lean and have rounded rims. Foliage sprays have the same
plain blades, but sit low between flowers, where it hardly shows: leave them.

## Ranking

0 to 5 each. **Demand** in gift bouquets; **adds** a colour, size or shape the set lacks; **reads** at 45 to 70 mm;
**prints** without supports; **cost** in parts and credits; **one image** shows enough for Meshy. Demand comes from the
sources below; the rest is judgement.

| # | Flower | | Demand | Adds | Reads | Prints | Cost | Image | Sum |
|---|---|---|---|---|---|---|---|---|---|
| 1 | **Sunflower** | add | 5 | 5 | 5 | 5 | 5 | 5 | **30** |
| 2 | **Anemone** | remake | 2 | 5 | 5 | 5 | 5 | 5 | **27** |
| 3 | **Dahlia** | remake | 4 | 4 | 4 | 4 | 5 | 4 | **25** |
| 4 | **Peony** | add | 5 | 4 | 3 | 4 | 5 | 4 | **25** |
| 5 | **Ranunculus** | remake | 2 | 3 | 4 | 4 | 5 | 5 | **23** |
| 6 | Gerbera | add | 4 | 1 | 3 | 5 | 5 | 5 | 23 |
| 7 | Hydrangea | add | 4 | 5 | 3 | 2 | 5 | 4 | 23 |
| 8 | Cosmos | remake | 1 | 2 | 4 | 5 | 5 | 5 | 22 |
| 9 | Chrysanthemum (pompon) | add | 4 | 2 | 3 | 3 | 5 | 4 | 21 |
| 10 | Eucalyptus | add | 2 | 4 | 4 | 3 | 4 | 4 | 21 |
| 11 | Lily | add | 4 | 5 | 5 | 1 | 3 | 2 | 20 |
| 12 | Carnation | add | 4 | 2 | 3 | 2 | 5 | 4 | 20 |
| 13 | Orchid | add | 2 | 4 | 5 | 1 | 3 | 3 | 18 |

- **Ties.** Dahlia goes before peony because a weak flower already in the app hurts more than a missing one.
  Ranunculus leads its tie because three ready-made bouquets use it; a gerbera is close to a coloured daisy.
- **Lily and orchid** have long thin petals that bend back: they need supports or several parts.
- **Carnation** is all fine ruffles, which the shared STYLE block forbids.
- **Hydrangea** would add mass and a blue the palette lacks, but its round underside and tiny florets need a test first.

**Demand evidence.** Sunflower: recognised by 76% of Americans, more than the rose at 68%
([Talker, 2025, n=2,000](https://talkerresearch.com/nearly-20-of-americans-have-never-receive-flowers-from-their-partner/)),
where ranunculus got 9% and orchid 38%. Dahlia liked by 72%, peony by 69%, hydrangea by 52%
([Utah State University, 2024, n=221](https://extension.usu.edu/apec/research/utah-consumer-preferences-for-local-cut-flowers)).
Dutch auction, Mother's Day week 2026: spray chrysanthemum 2nd, gerbera 3rd, peony 5th
([Floral Daily](https://www.floraldaily.com/article/9836417/154-million-flowers-already-sold-in-mother-s-day-week/)).
No figures were found for anemone, cosmos or eucalyptus. Pages were read through an extraction tool, and no yearly
ranking per flower turned up.

## Step 0: part plans

Each is **one Meshy job, sculpted whole, then cut** along the colour line. Code makes only the sockets, seats and the
45 degree fill underneath. Every peg tip ends under a cap or inside the head.

| Flower | Part | Colour | Seen | Joint |
|---|---|---|---|---|
| **Sunflower**, 65 mm | Petal ring: two rows of pointed rays, overlapping at the roots | yellow | top, edges | 2 mm floor, 5.4 mm slide hole |
| | Seed disc: wide low dome of beads, about 42% of the width | brown (new) | top | 6.4 mm rib hole, covers the peg tip |
| **Anemone**, 60 mm | Petal bowl: 8 broad round petals in two rows, gently cupped | white or any | top, edges | 2 mm floor, slide hole |
| | Centre: smooth button inside a ring of short stamens, one piece | ink | top | 6.4 mm rib hole |
| **Dahlia**, 70 mm | Whole head, a low dome: rings of cupped petals that get smaller and close over the heart | any | top, sides | 8 mm rib hole in a solid core; stands on the sepal star |
| **Peony**, 70 mm | Whole head: large guard petals in a bowl round a full ball of folded petals | blush or any | top, sides | 8 mm rib hole in a solid core; on the sepal star |
| **Ranunculus**, 50 mm | Whole head: a ball of thin round petals wrapped round a small closed heart | any | top, sides | 8 mm rib hole in a solid core; on the sepal star |
| **Cosmos**, 60 mm | Petal ring: 8 overlapping petals with soft notched ends; beaded centre | any, yellow | top, edges | as the daisy |

- **Order:** as ranked, each finished in the app before money goes to the next. Six jobs are 60 credits, the limit.
- **Stages:** one sculpt serves open, half-open and bud at their own sizes, as the daisy's does.
- **Views:** the flat ones from straight above. Dahlia, peony and ranunculus from about 35 degrees above, so Meshy sees
  the dome's side too.

## Done (1 January 2027)

![The whole set after the work: rose, peony, dahlia, ranunculus, sunflower; daisy, anemone, cosmos, half-open and open tulip](screenshots/flowers-after-2027-01-01.png)

- **In the app:** sunflower, anemone, dahlia, peony, ranunculus and cosmos. No flower is code-made any more. The cosmos went ahead of
  gerbera and hydrangea because it was the last code-made flower left.
- **Spent:** 60 Meshy credits (6 jobs), 7 images, 6 downloads. 200 credits and 4 downloads were left.
- **Next, if more credits are allowed:** gerbera and hydrangea, as ranked above.
- **Still to do:** print one of each. None of the six has been printed yet.
