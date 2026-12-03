"""Writes the direction sketches and decision-page payload."""
import json

D = ".impeccable/mocks/decision"


def bloom(x, y, kind, a, b, c, s=1.0):
    o = [f'<g transform="translate({x} {y}) scale({s})">']
    if kind == "daisy":
        for r, n, rx, ry, col in ((0, 13, 15, 46, a), (6.9, 13, 14, 41, b)):
            for i in range(n):
                o.append(f'<ellipse cy="-58" rx="{rx}" ry="{ry}" fill="{col}" stroke="#00000018" transform="rotate({i * 360 / n + r * 2})"/>')
        o.append(f'<circle r="25" fill="{c}"/>')
    else:
        for rot, col in ((-30, a), (30, a), (-13, b), (13, b), (0, a)):
            o.append(f'<path d="M0 62C-58 52-50-24-13-76 0-96 0-96 13-76 50-24 58 52 0 62Z" fill="{col}" stroke="#00000018" transform="rotate({rot} 0 62)"/>')
    o.append("</g>")
    return "".join(o)


def bouquet(w, h, petal="#fffaf0", petal2="#f4efe2", eye="#f2b21f", t1="#e8678b", t2="#f492ad", stem="#3f7a4e", vase="#7f9fb2"):
    cx = w / 2
    base = h - 165
    stems = "".join(f'<path d="M{cx} {base + 40}Q{cx + dx * .2} {base - 140} {cx + dx} {y}" fill="none" stroke="{stem}" stroke-width="9"/>' for dx, y in ((-190, 230), (10, 150), (190, 245)))
    leaves = "".join(f'<path d="M{cx} {base}C{cx + dx * .5} {base - 65} {cx + dx * .8} {base - 65} {cx + dx * 1.25} {base - 18}C{cx + dx * .8} {base + 12} {cx + dx * .4} {base + 12} {cx} {base}Z" fill="{stem}"/>' for dx in (-170, 170))
    vz = f'<path d="M{cx - 58} {base}C{cx - 52} {base + 26} {cx - 104} {base + 50} {cx - 98} {base + 112}C{cx - 92} {base + 152} {cx + 92} {base + 152} {cx + 98} {base + 112}C{cx + 104} {base + 50} {cx + 52} {base + 26} {cx + 58} {base}Z" fill="{vase}"/>'
    return (f'<svg viewBox="0 0 {w} {h}" width="{w}" height="{h}" role="img" aria-label="Sketch of two daisies and one tulip in a vase">'
            f'{stems}{leaves}{bloom(cx - 190, 230, "daisy", petal, petal2, eye, 1.08)}{bloom(cx + 190, 245, "daisy", petal, petal2, eye, 1.0)}{bloom(cx + 10, 130, "tulip", t1, t2, "", 1.2)}{vz}</svg>')


PARTS = [("Daisy petals", 52, "white"), ("Daisy centers", 2, "yellow"), ("Tulip petals", 6, "pink"), ("Sepals", 10, "green"), ("Stems", 3, "green")]


def page(name, style, body, fonts):
    html = (f'<!doctype html><meta charset="utf-8"><title>Sketch</title>'
            f'<link rel="stylesheet" href="https://fonts.googleapis.com/css2?{fonts}&display=swap">'
            f'<style>*{{box-sizing:border-box;margin:0}}html,body{{width:1440px;height:900px;overflow:hidden}}{style}</style><body>{body}</body>')
    with open(f"{D}/{name}.html", "w", encoding="utf-8") as f:
        f.write(html)


HEAD = '<header><span class=logo>Petal</span><span class=demo>Demo data</span><span class=dl>Download kit</span></header>'
STAGE = "main{position:relative;overflow:hidden}main svg{position:absolute;left:50%;top:-10px;transform:translateX(-50%) scale(.82);transform-origin:top}"

rows = "".join(f"<tr><td>{n}</td><td>{c}</td><td class=q>{q}</td></tr>" for n, q, c in PARTS)
page("market", """body{background:#0f4a3b;color:#fff9ec;font:16px Figtree,sans-serif;display:grid;grid-template:64px 1fr/1fr 340px}
header{grid-column:1/3;display:flex;align-items:center;gap:14px;padding:0 24px;border-bottom:1px solid #ffffff2a}
.logo{font:400 30px 'Permanent Marker';color:#ffd83d}.demo{font-size:13px;border:1px solid #ffffff66;border-radius:99px;padding:3px 10px}
.dl{margin-left:auto;background:#ffd83d;color:#17211d;font-weight:700;padding:10px 16px;border-radius:7px}""" + STAGE + """
.cards{position:absolute;z-index:1;left:24px;top:22px;display:flex;gap:12px}.card{padding:10px 16px;color:#17211d;font:400 30px/1 'Permanent Marker';transform:rotate(-2deg);box-shadow:0 2px 0 #0003}.card small{display:block;font:600 13px Figtree;margin-top:4px}
.req{position:absolute;left:50%;bottom:24px;width:720px;margin-left:-360px;background:#fff9ec;color:#17211d;border-radius:10px;padding:16px;display:flex;align-items:center}.req b{margin-left:auto;background:#0f4a3b;color:#fff9ec;padding:9px 16px;border-radius:7px}
aside{background:#0a382d;padding:22px}h2{font-size:17px;margin-bottom:12px}table{width:100%;border-collapse:collapse;font-size:14px}td{padding:10px 0;border-top:1px solid #ffffff22}.q{text-align:right;font-weight:700}.tot{margin-top:14px;font-weight:700}.note{margin-top:18px;font-size:13px;color:#d2e2d8}""",
     f"""{HEAD}<main><div class=cards><div class=card style="background:#ffd83d">2 daisies<small>white</small></div><div class=card style="background:#ff7ba2;transform:rotate(2deg)">1 tulip<small>pink</small></div></div>{bouquet(900, 780)}<div class=req>wider petals on the left daisy<b>Change it</b></div></main>
<aside><h2>Your kit</h2><table>{rows}</table><div class=tot>73 pieces, before connectors</div><p class=note>Not yet print-tested.</p></aside>""",
     "family=Permanent+Marker&family=Figtree:wght@400;600;700")

rows2 = "".join(f"<li><span>{n}</span><span>{c}</span><b>{q}</b></li>" for n, q, c in PARTS)
page("ticket", """body{background:#f2c3cf;color:#2a2320;font:16px 'Work Sans',sans-serif;display:grid;grid-template:64px 1fr/1fr 400px}
header{grid-column:1/3;display:flex;align-items:center;gap:12px;padding:0 24px;background:#2f5a43;color:#fff}.logo{font:700 26px Bitter}.demo{font-size:13px;border:1px solid #fff8;border-radius:99px;padding:3px 10px}.dl{margin-left:auto;background:#fff;color:#2f5a43;font-weight:600;padding:10px 16px;border-radius:7px}""" + STAGE + """
aside{margin:24px 24px 24px 0;background:#b98d5e;padding:20px;border-radius:4px;color:#21170f}h2{font:700 20px Bitter;margin-bottom:12px}.in{background:#fff7ea;border-radius:6px;padding:14px;margin-bottom:10px}.go{background:#2f5a43;color:#fff;text-align:center;padding:11px;border-radius:7px;font-weight:600;margin-bottom:18px}ul{list-style:none;padding:0;font-size:14px}li{display:grid;grid-template-columns:1fr 60px 34px;padding:9px 0;border-top:1px dashed #21170f88}b{text-align:right}.tot{margin-top:10px;font-weight:700}""",
     f"""{HEAD}<main>{bouquet(900, 780, vase='#2f5a43')}</main><aside><h2>Order ticket</h2><div class=in>two daisies and one tulip</div><div class=in>wider petals on the left daisy</div><div class=go>Update bouquet</div><ul>{rows2}</ul><div class=tot>73 pieces, before connectors</div></aside>""",
     "family=Bitter:wght@700&family=Work+Sans:wght@400;600")


def plate(name, n, line, col):
    return f'<div class=cell><div class=por style="background:{col}"></div><strong>{name}</strong><span>{n}</span><small>{line}</small></div>'


page("roster", """body{background:#fde3ec;color:#3a2340;font:16px Nunito,sans-serif;display:grid;grid-template:64px 1fr/300px 1fr}
header{grid-column:1/3;display:flex;align-items:center;gap:12px;padding:0 24px;background:#fff}.logo{font:400 32px Chango;color:#e8467c}.demo{font-size:13px;border:1px solid #3a234055;border-radius:99px;padding:3px 10px}.dl{margin-left:auto;background:#e8467c;color:#fff;font-weight:800;padding:10px 16px;border-radius:99px}
aside{padding:20px;display:grid;gap:14px;align-content:start;background:#fff4c9}.cell{background:#fff;border-radius:16px;padding:12px;display:grid;grid-template-columns:64px 1fr;column-gap:12px;outline:2px solid #3a234022}.por{grid-row:span 3;width:64px;height:64px;border-radius:50%}strong{font:400 19px Chango}span{font-weight:800}small{font-size:13px}""" + STAGE + """
.req{position:absolute;left:50%;bottom:24px;width:680px;margin-left:-340px;background:#fff;border-radius:99px;padding:15px 22px;display:flex}.req b{margin-left:auto;color:#e8467c}""",
     f"""{HEAD}<aside>{plate("Daisy", "x 2", "66 pieces for the pair", "#ffd83d")}{plate("Tulip", "x 1", "7 pieces", "#ff9fbe")}<p style="font-weight:800">73 pieces, before connectors</p></aside><main>{bouquet(900, 780, vase='#9ad0c2')}<div class=req>wider petals on the left daisy<b>Change it</b></div></main>""",
     "family=Chango&family=Nunito:wght@400;800")

items = "".join(f"<li><span>{n}</span><b>{q}</b></li>" for n, q, c in PARTS)
page("canon", """body{background:#fff;color:#111827;font:15px Inter,sans-serif;display:grid;grid-template:56px 1fr/360px 1fr}header{grid-column:1/3;display:flex;align-items:center;gap:10px;padding:0 20px;border-bottom:1px solid #e5e7eb}.logo{font-weight:700;font-size:19px}.demo{font-size:12px;background:#f3f4f6;border-radius:6px;padding:3px 8px}.dl{margin-left:auto;background:#2563eb;color:#fff;font-weight:600;padding:9px 14px;border-radius:7px}aside{border-right:1px solid #e5e7eb;padding:20px}.in{border:1px solid #d1d5db;border-radius:8px;padding:12px;height:96px;margin-bottom:10px}.go{background:#111827;color:#fff;text-align:center;padding:10px;border-radius:7px;margin-bottom:20px}li{list-style:none;display:flex;justify-content:space-between;padding:8px 0;border-top:1px solid #f3f4f6;font-size:14px}""" + STAGE + "main{background:#f9fafb}",
     f"""{HEAD}<aside><div class=in>two daisies and one tulip</div><div class=go>Generate</div>{items}</aside><main>{bouquet(900, 780, vase='#94a3b8')}</main>""",
     "family=Inter:wght@400;600;700")

DECLINED = [
    ("challenger-splitflap", "signals-instruments-split-flap-concourse", "Split-Flap Board", "rail concourse boards", ["#111111", "#ffffff", "#f2a900"], ["painted flaps", "brushed steel"], "Gift-makers don't see themselves in a departures board, and it hides the flowers.", "Quantities change in place, character by character, instead of the list reloading."),
    ("challenger-reference", "rw-centre-rail-reference-setting", "Centre-Rail Reference Setting", "wide-margin reference editions", ["#1b1a18", "#b5301f", "#e9e2d0"], ["ruled ink", "bone paper"], "A scholarly page fights both beauty and an easy first request.", "One exact line weight across every rule on the screen."),
    ("challenger-transit", "wayfinding-cartography-signage-midnight-transit-diagram", "Midnight Transit Diagram", "enamel rail maps", ["#0d1b3f", "#e0332b", "#f2a900", "#f5f5f5"], ["fired enamel", "porcelain ticks"], "Assembly steps could map to it, but it reads as navigation rather than flowers.", "Focusing one flower keeps the others in view, never shrinking the whole bouquet."),
    ("challenger-laban", "notation-diagram-systems-labanotation", "Labanotation Score", "dance notation", ["#ffffff", "#111111", "#d9d9d9"], ["score paper", "symbol blocks"], "Elegant, but too abstract for someone with no CAD knowledge.", "Shape carries meaning: each kit row shows the part's real silhouette."),
    ("challenger-boarding", "vernacular-ephemera-boarding-pass-and-gate-board", "Boarding Pass and Gate Board", "travel documents", ["#111111", "#ffffff", "#e8452c"], ["segmented pass", "fixed columns"], "A clean kit document, but a travel world says nothing about gifts or flowers.", "A changed row stays lit until you've noticed it."),
]
payload = {
    "title": "Choose Petal's look",
    "question": "The roll assigned the Flower Market Stall. Keep it, take an alternate, or re-roll.",
    "options": [
        {"id": "assigned", "kind": "assigned", "label": "Flower Market Stall", "kicker": "THE ROLL", "lineage": "hand-lettered flower market cards",
         "thesis": "Your request becomes the stall's hand-lettered cards, with the bouquet as the only thing on display.",
         "palette": ["#0f4a3b", "#ffd83d", "#ff7ba2", "#fff9ec"], "materials": ["marker on bright card", "awning green"],
         "viewport": "A deep green screen with the bouquet center stage and the request box beneath it. Bright marker cards show \"2 daisies\" and \"1 tulip\". A standard kit list and download button sit alongside.",
         "risk": "The marker lettering can tip into rustic or novelty if it spreads past the count cards.",
         "raised": [{"from": d[0], "raise": d[7]} for d in DECLINED],
         "html": f"{D}/market.html"},
        {"id": "model-pick", "kind": "pick", "label": "Florist's Order Ticket", "kicker": "IMPECCABLE’S PICK", "lineage": "florist order tickets and wrapping tissue",
         "thesis": "Designing a bouquet feels like placing an order at a florist's counter.",
         "palette": ["#f2c3cf", "#b98d5e", "#2f5a43", "#fff7ea"], "materials": ["wrapping tissue", "kraft ticket stock"],
         "viewport": "A tissue-pink stage holds the bouquet. A kraft order ticket on the right takes the request, the changes and the parts list.",
         "risk": "It's the most familiar option here, and kraft paper is a warm, expected look for anything handmade.",
         "html": f"{D}/ticket.html"},
        {"id": "challenger-roster", "kind": "challenger", "catalogId": "pop-culture-shelf-character-goods-catalog", "label": "Character Goods Roster", "verdict": "competitive", "lineage": "character goods catalogs",
         "thesis": "Each flower is a character on your roster, with a name plate and its own piece count.",
         "palette": ["#fde3ec", "#fff4c9", "#e8467c", "#3a2340"], "materials": ["pastel grounds", "white keylines"],
         "viewport": "A pastel roster of flower name plates on the left, with the bouquet and a rounded request box filling the rest.",
         "case": "The most delightful and gift-friendly option, but the roster explains the kit less clearly than a parts list.",
         "risk": "Closest to looking childish, which could undercut the gift-worthy feel.",
         "html": f"{D}/roster.html"},
    ] + [{"id": i, "kind": "challenger", "catalogId": c, "label": l, "verdict": "declined", "lineage": n, "palette": p, "materials": m, "case": cs, "kept": k} for i, c, l, n, p, m, cs, k in DECLINED],
    "reroll": {"registers": ["safer", "bolder"]},
    "buildPath": {"value": "code", "toggle": False},
    "canon": True,
    "canonCard": {"kind": "canon", "label": "The category standard", "thesis": "A clean AI tool: prompt panel on the left, 3D viewer on the right.", "palette": ["#ffffff", "#111827", "#2563eb"], "materials": ["clean grid", "neutral panels"], "viewport": "The arrangement anyone expects from an AI generator, at full craft.", "risk": "Reads as the generic AI product you said would feel wrong.", "html": f"{D}/canon.html"},
    "steer": True,
}
with open(f"{D}/payload.json", "w", encoding="utf-8") as f:
    json.dump(payload, f, indent=1)
