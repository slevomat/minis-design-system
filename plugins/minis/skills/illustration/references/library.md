# The illustration library — where it is and what it measures

Measured on the final library on 2026-11-27 by the illustration designer's skill; component keys
and node IDs checked 2026-12-06. **The live Figma file wins over this page**: before drawing, read
2–3 neighbours again with `scripts/tree.js` and `scripts/measure.js`. When a number here disagrees
with Figma, Figma is right — say so in your summary so this page gets fixed.

## Where things are

| What | Where |
|---|---|
| Illustration file (the designer's, **never write here**) | `9xKbc2sMwDZS1Tq9Thg5zu` "WIP – Slevomat – Illustration" |
| Library components (16 × 400 × 400) | frame `2414:1295` on page `1741:530` "AI Playground" |
| Animation sections | page `794:1253` "🖼️ Illustration library", sections `<Name> – animace` |
| Rules presentation | frame `3261:4570` on page `794:1253` (12 slides, Czech) |
| Approved example of a new piece | sushi set v4 `3331:4838` (not a library component yet) |
| Docs card in MiniS DS | `mfiAVMWkxiBRGnegjqLMNW`, page `↳ Illustrations` `6486:3063`, card `6490:1026` |
| Owners' proposals | MiniS DS, page `6486:3063`, section `Illustration proposals` (create it right of the card if missing) |

Node IDs drift — the library section `2765:1654` and cog components `2888:1487 / 2888:1494` that
older notes mention no longer exist. Look things up by name when an ID fails.

## Component keys

**The illustration file is not a published library** (checked 2026-12-06: `importComponentByKeyAsync`
fails in MiniS DS, and `search_design_system` doesn't find the pieces). The instances on the MiniS DS
docs card were pasted in. So getting a neighbour into a file works in this order
([scripts/proposal-section.js](../scripts/proposal-section.js) does 1 and 2):

1. `importComponentByKeyAsync(key)` — works only if the file is published one day;
2. clone an instance of that piece already in the file (matched by main-component key) — in MiniS DS
   the docs card has bell, rate app, gift and heart blue;
3. otherwise ask the user to copy the piece from the illustration file
   (`https://www.figma.com/design/9xKbc2sMwDZS1Tq9Thg5zu`, frame `2414:1295`) and paste it into the
   section, then run the script again — it finds the pasted instance by key.

| Piece | Key in code | Component | Component key |
|---|---|---|---|
| Lightbulb | `lightbulb` | `2756:1497` | `c103945048fcce8ffbc5e19b56fe63f354136253` |
| Map | `map` | `2888:1283` | `7e3228a830be512af50c7bbe8458154fbac7a3a8` |
| Compass | `compass` | `2888:1628` | `f5e621b8bb1d9647360dabf730dfc4893efe6330` |
| Heart (red) | `heart` | `2888:1712` | `a6e223712333bf73a7d7601f779bee2bcf6fef71` |
| Heart blue | `heart-blue` | `2888:1713` | `3070b58356a5646aeca6763b35e5eec4e70102c7` |
| Coins | `coins` | `2888:1496` | `11a8a7affed8e1009792119d8d6c0c1ca1320c8f` |
| Suitcase | `suitcase` | `2888:1804` | `83ae83328c315bbbed097a88cf9dc9756ff9f04b` |
| Bell | `bell` | `2888:1805` | `7b462a6809fab4d9b5b1107f25004464c53f1a73` |
| Calendar | `calendar` | `2888:1885` | `401b8f0a491a87d2a8aeae3d2cc21d0ebac0d72d` |
| Gift | `gift` | `2888:1806` | `66137aea96e2b668488e477a7f456cc8e766bb96` |
| Lock | `lock` | `2888:1997` | `55b4419b5fe403ff1d539d231500a6b90115adae` |
| No internet | `no-internet` | `2888:1998` | `49a837ee62771456febfb04f7b5be74f4c260a35` |
| Feedback | `feedback` | `2888:1886` | `33d0bb8cc391fc8cdb3cf8575975903979cd97da` |
| Cart | `cart` | `2888:1887` | `c35f8c9e174b44440f474e61d4bcb2a1447528bc` |
| Email | `email` | `3129:3056` | `bf54306cd9a5adf56f597271e8807fcd1a84f20a` |
| Rate app | `rate-app` | `3238:3525` | `0718dd9d386b7e1fe154792298fae06fb486dfc8` |

Where each one belongs in the app: cart → empty cart · heart → empty Favourites · bell → empty
Notifications and "Don't let it expire" panels · lock → password change · email → "Check your
inbox" · no internet → offline · map → Location, Welcome, Location panels · rate app → app rating ·
coins → credits · gift → dashboard card, gift vouchers. The rest wait for confirmation.

## Overview

| Piece | Drawing w × h | Longer side | Ratio | B | Nodes | Anchors | Max anchors |
|---|---|---|---|---|---|---|---|
| Lightbulb | 201 × 314 | 314 | 0.64 | 280 | 29 | 105 | 15 |
| Map | 289 × 260 | 289 | 0.90 | 281 | 43 | 229 | 18 |
| Compass | 269 × 269 | 269 | 1.00 | 269 | 25 | 74 | 5 |
| Heart / heart blue | 288 × 265 | 288 | 0.92 | 282 | 13 | 50 | 9 |
| Coins | 272 × 251 | 272 | 0.92 | 267 | 41 | 210 | 11 |
| Suitcase | 207 × 314 | 314 | 0.66 | 283 | 21 | 206 | 27 |
| Bell | 267 × 290 | 290 | 0.92 | 284 | 29 | 106 | 11 |
| Calendar | 250 × 268 | 268 | 0.93 | 263 | 49 | 305 | 9 |
| Gift | 248 × 283 | 283 | 0.88 | 274 | 24 | 93 | 9 |
| Lock | 290 × 279 | 290 | 0.96 | 287 | 25 | 137 | 15 |
| No internet | 296 × 280 | 296 | 0.95 | 292 | 35 | 195 | 15 |
| Feedback | 286 × 266 | 286 | 0.93 | 281 | 23 | 319 | 44 |
| Cart | 295 × 255 | 295 | 0.86 | 284 | 33 | 495 | 77 |
| Email | 294 × 289 | 294 | 0.98 | 293 | 29 | 111 | 10 |
| Rate app | 278 × 286 | 286 | 0.97 | 284 | 20 | 145 | 21 |

B: minimum 263, median 282, maximum 293. Longer side 268–314, median 289. Margins 43–100 px.
Left / right symmetric within 1 px except email (63 / 43, badge). Top / bottom within 1.5 px except
map 68 / 71, cart 74 / 71, rate app 52 / 62, email 62 / 49. Components: `fills = []`,
`clipsContent = false`, no effects, no blend modes. Feedback (44 anchors in one shape) and cart (77)
are older vectoriser pieces: **not a model for construction**.

## Stroke weights in the library

| Weight | Where |
|---|---|
| **6** | outer contour in every piece except the feedback bubbles (older build: contour as a filled shape) |
| **3** | inner contours and details (not in the hearts or Wi-Fi) |
| 2 | calendar days (14×), letter paper edge |
| 4, 5 | light and shadow arcs on badges, line on the phone |
| 3.3–3.6 | rim lights on Wi-Fi and envelope (left over from rescaling — not an excuse in a new piece) |
| 10.2 | map paths |
| 10.35 + 13.75 | refresh arrows: white stroke over a tonal one |
| 15 + 8 | shade and reflection rims of the heart, clipped by the body |

Stroke align is CENTER. OUTSIDE only in older pieces; INSIDE on two rectangles (cart rim, rating panel).

## Cog versions and colours

Each library piece also exists with the brand cog. Draw these only when the designer asks.

| Version | Frame | Cog | Drawing (400 × 400) |
|---|---|---|---|
| No background | 400 × 400 | — | 0, 0 |
| Centred cog | 500 × 500 | 500 × 500 at 0, 0 | per piece, below (optically centred) |
| Cog on top | 400 × 457 | 360 × 360 at x 20 (lock x 12), y 0 | 0, 57 |

Drawing offsets in the centred version (x, y): lightbulb 50,60 · map 50,42 · compass 50,50 ·
heart / heart blue 50,62 · coins 50,50 · suitcase 50,50 · bell 47,44 · calendar 50,55 · gift 50,46 ·
lock 58,38 · no internet 50,60 · feedback 50,58 · cart 50,39 · email 50,60 · rate app 50,58.

Cog colour = the `-95` tint of the object's main colour: `--color-yellow-95` `#FFF3E0` (lightbulb,
compass, coins, bell, lock, email) · `--color-blue-95` `#E6F7FC` (heart blue, suitcase, calendar, no
internet, feedback, cart, rate app) · `--color-red-95` `#FFEFEC` (heart, gift) · `--color-green-95`
`#E9FCE9` (map). Copy the cog from an existing cog frame (it is one vector, 37 anchors, no stroke);
never redraw it.

Optical centring: cog centre = drawing canvas centre + half the drawing's centre-of-mass offset
(ignore shifts under 3 px). The cog always fills its frame; the drawing moves.

## Recipes per piece

⚠️ Hex values below are the **original colours before the recolour onto Mini*S tokens** (blue and
gold were recoloured on 2026-11-27). Take the structure, gradient angles and opacities from them;
translate every colour to a token with the palette table in SKILL.md.

Notation: `L55` = linear, direction 55° (0° right, 90° down); `R` = radial; `colour:position %`;
`/92` = stop opacity 92 %; `@55` = opacity of the whole paint; `w6` = stroke weight.

**Lightbulb.** Glass `L54 FDE8AA:0 FED76C:26 F5BB33:78 F5BB33:100`, contour `#A8660C` w6, 15
anchors. Gloss 38 × 21 rot 40 `R FDF9E9/92:0 FDEDB9/85:62 FDEDB9/40:88 FDEDB9/0:100`; dot 12 × 14.
Filament: two strokes, `#A9690C` w6 under `#E4A529` w3 (round). Neck `L0 FFE59A:0 FFD354:30
F8C63D:75 D99C20:100`. Base `L0 4C6D92:0 EAF6FF:14 A8C2DA:58 4C6D92:100`, contour `#153B6A` w6; grooves
as strokes w6. "Floor" inside the glass: ellipse `#884400` at 40 %.

**Map.** Paper `L41 98E057:0 80CE46:100`, contour `#088107` w6 as a separate top layer, 18 anchors.
Inside the paper mask: terrain `#44B04B`, water `L90 12B8F8:0 0094DE:100`, paths `#F5F1E1` w10.2
(round), folds `#22873D` at 23 / 36 / 55 %. Pin `L57 FF8FA3:0 EC6178:20 CF2E41:100`, contour
`#A81E30` w6, eye w3; gloss 35 × 17 rot 40 at 50 %, dot 13 × 7. (The map has the pin's silhouette cut
out under it — a mistake that cost an animation round; never repeat it.)

**Compass.** Case `L45 FFDE8C:0 F5BB33:55 BE7C0B:100` + shade `R 8A4E08/0:55 8A4E08/50:100`,
contour `#9A5A0A` w6. Dial `L45 FBEECB:0 DFC58B:100`, contour w3 + inner rim `#D8BA7B` w7.6; ticks
w3. Needle (group rotated 18°): red half `#EC6178` / `#A81E30`, bottom `#FFFBEE` / `#7A5A2E`, contours
w3. Glass gloss 81 × 40 rot 40, clipped by the dial.

**Heart (red / blue).** Body `L59 FF8FA3:0 CF2E41:100` / `L59 5BA8FF:0 2E62CF:100`, 9 anchors. In the
body mask: shade rim stroke w15 `L43 A81E30/0:30 A81E30/50:100` (blue `1E3FA8`), reflection rim w8
`L90 FF8494/0:0 FF8494/70:100` (blue `84AEFF`). Gloss 84 × 42 rot 40, softer fall-off
`78 / 56 / 28 / 7 / 0 %`. Contour as a separate top layer, w6.

**Coins (5 × the same group `coin-N`).** Side `L0 C57C0C:0 F3B22C:22 C57C0C:70 A96609:100`, contour
w6. Face: ellipse 253 × 85 `L25 FFE9A8:0 F5BB33:100`, contour w6; inner ring w3 at 35 %; inner ellipse
`#FFDC80` at 50 %. Gloss 59 × 25 rot 15. Lower coins darkened by an overlay `#9A5A0A` at 0 / 7 / 14 /
21 / 28 % (top to bottom). Offsets x 68 · 78 · 64 · 83 · 72, step y 33–34.

**Suitcase.** Shell `L65 5BA8FF:0 2E62CF:100`, contour `#0B4A8F` w6; handle w6, light `#84AEFF` 90 %.
In the shell mask: ribs + stroke w3, overall shade `L51 0B4A8F/0:0 /0:66 /24:100`, top light band,
corner gloss 25 × 42 rot −27. Corner guards `L63 FED45E:0 FEC42D:26 FEC42D:78 EFA50E:100`, contour
`#996600` w3. Wheels anthracite, contour `#222222` w6.

**Bell.** Loop `L41 FFDC80:0 F5BB33:65 DE9A1C:100`; body `L55 FFDC80:0 F7C140:33 F5BB33:72
DE9A1C:100`; contours w6; body 6 anchors. Shadow under the badge `#C58A14` at 34 %. Gloss 30 × 46 rot
−36. Rim `L90` + rim light w4; mouth `L90 754007:0 A8660D:100` w3. Clapper `L90 C57C0C:0 DE9A1C:24
DE9A1C:100`. **Badge** ⌀ 100: `L64 FF8FA3:0 EC6178:20 CF2E41:100`, contour w6; lower arc w5, upper
arc `#FFB6BC` 55 % w4; numeral: shape `#A81E30` under white, offset 3 px. Copy the badge from the bell
(groups `Badge` + `Badge / numeral 1`); never redraw it.

**Calendar.** Sheet stack `#D0D1D3`, front sheet `#FAFBFD`, edges `#A3A3A3` 45 %. Header `#3A76DB`,
light band `#5BA8FF`, lower band `#2A5AB8`; one continuous contour `#0B4A8F` w6 (9 anchors). Rings
gold, contour w3. Days: 14 × square 26 × 26, stroke w2, grid x 103 / 145 / 187 / 228 / 270, y 176 /
213 / 252.

**Gift.** Box and lid `L90 FF8FA3:0 CF2E41:100`, outer contour **gold** `#9A5A0A` w6 (the one
exception to "one part = one contour colour"; don't generalise it); inner line `#A81E30` w6. Ribbon
`L90 FFDC80:0 F5BB33:22 F5BB33:75 F3B22C:100`, contour w3; bow w6. Glosses: loop 23 × 15 rot 25,
knot 15 × 7 rot 5.

**Lock.** Body `L39 FFDC80:0 F5BB33:30 F5BB33:80 DE9A1C:100`, contour w6; shade and light overlays.
Shackle steel `L37 D0DDED:0 A8C2DA:45 7F9AB6:100`, contour `#4C6D92` w6, 15 anchors. Keyhole `L90
4C6D92:0 1B4778:50`, gold rim w4. Badge ⌀ 153 blue, contour w6; refresh arrows: white w10.35 over tonal
w13.75.

**No internet.** Bars and dot `L47 5CA7FF:0 4389EB:42 2B59C6:100`, contour `#1555A6` w6 (13–15
anchors); rim light w3.3. Slash `L41 FF8FA3:0 CF2E41:100`, contour `#A81E30` w6; gloss 51 × 20 rot −45.

**Feedback (older build — not a model).** Gold bubble `L63`, blue bubble `L57`; white star and dots.
Glosses as crescents in the corner.

**Cart (older build — not a model).** Basket `L42`, rim rectangle 295 × 45 radius 15; handles
anthracite.

**Email.** Back flap `L43 FFDC80:0 F5BB33:52 DE9A1C:100` w6; inside `L69 DE9A1C:0 9A5A0A:100`. Side
flaps contour w3, front flap w6; rim lights `#FFF2C8` 45–82 % w3–4. Letter `#FAFBFD`; `@` is text in
`#006EB9`. Badge "1" = exact copy of the bell's badge, bottom right.

**Rate app.** Phone `L60 5BA8FF:0 3A76DB:30 3A76DB:76 2A5AB8:100`, contour `#0B4A8F` w6. Screen
`#FAFBFD`, contour w3; text lines `#0B4A8F` 25 %. Panel 278 × 76, radius 18, gold `L20`, contour w6
INSIDE. Stars 5 × 41 × 40, fill `#FAFBFD`, contour w3, pitch 49 px.

**Sushi set (approved new piece, v4, 2026-11-27).** Drawing 288 × 289, B 289, 33 nodes, 143 anchors,
max 9. Board: top face trapezoid `L25`, front wall starting at the top face's widest point, contours
`#9A5A0A` w6. Chopsticks: tapering shape with a round end. Nigiri: rice = a round bun in cream
(`L FFFDF2:0 FBEECB:50 DFC58B:100`) with a **brown** contour (`yellow-25`), fish overhanging the ends,
red contour. Maki: anthracite nori, cream cut with a green filling. Rejected on the way: v1 three tiny
pieces (read as emoji), rice-grain marks (read as a face), v3 white rice with a steel contour and boxy
shapes ("style at 90 %").

## Original colours before the Mini*S recolour (history — don't use)

| Material | Light → mid → dark | Contour | Gloss | Rim light |
|---|---|---|---|---|
| Gold / brass | `#FFDC80` → `#F5BB33` → `#DE9A1C` | `#9A5A0A` | `#FFF2C8` → `#FFE9A8` | `#FFF2C8` 45–65 % |
| Blue | `#5BA8FF` → `#3A76DB` → `#2A5AB8` | `#0B4A8F` | `#B6D2FF` → `#98BEFF` | `#84AEFF` |
| Red | `#FF8FA3` → `#EC6178` → `#CF2E41` | `#A81E30` | `#FFB6BC` | `#FFB6BC` 55–65 % |
| Steel | `#D0DDED` → `#A8C2DA` → `#7F9AB6` | `#4C6D92` / `#153B6A` | `#EAF6FF` | `#F4FAFF` |
| Green (map) | `#98E057` → `#80CE46` | `#088107` | — | — |
| Anthracite | `#646464` → `#4C4C4C` → `#222222` | `#222222` | `#909090`, `#B4B4B4` | — |
| Cream | `#FFFDF2` → `#FBEECB` → `#DFC58B` | `#9A5A0A` | `#FFFDF2` → `#FFF2C8` | — |
