---
description: >-
  Draw a new vector illustration for the Slevomat illustration set (the 16-piece library behind empty states, offline, password change, onboarding and bottom sheets) so that it can't be told apart from the rest — same 6 px tonal contour, light, gloss, Mini*S token palette, size and layer build — and hand it in as a PROPOSAL the illustration designer approves. Use when someone wants a new illustration "in our style" / "for the set", asks why a drawing doesn't match the set, or asks about contour, gloss, colours, size or the brand cog behind an illustration. Draws in the user's own Figma file (design-system owners: a proposals section in MiniS DS); never edits the illustration library. Animation is /minis:animate. Needs the Figma tools (Figma MCP in Claude Code, the Figma connector in claude.ai).
---

# Slevomat illustrations — drawing a proposal

> **Beta.** This skill works and has been tested, but its steps and options may still change between plugin releases. Tell the design-system team when something goes wrong.

> **Step 0 — check the tools.** This skill draws in Figma, so it needs the Figma tools (`use_figma`,
> `get_screenshot`). If you don't have them, **stop** before anything else and tell the user how to
> connect Figma: in Claude Code, `claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user`;
> in claude.ai chat or Claude Design, turn on the Figma connector. Load `figma:figma-use` (and
> `figma:figma-generate-design` before the first call that draws) before any `use_figma` call. A
> shell is optional: it's only used to file the review issue with `gh`.

Answer in the language the user writes in. Figma layer and frame names stay as they are in the files
(some are Czech: `bez pozadi`, `kolo nahore`). Every piece has two versions: no background
(400 × 400) and the cog on top (400 × 457). There are no other versions.

The goal: **a new piece laid next to the sixteen in the library must not stand out.** The numbers
here were measured on the final library (2026-11-27); the measured tables, component keys and
per-piece recipes are in [references/library.md](references/library.md).

When not everything can be satisfied, the priority is: **match the set → clean, editable shapes →
fidelity to the reference.** The user's instruction beats the skill's rules; when they clash, say so
and do what they want — except the proposal rule below, which is not negotiable.

## 1. The proposal rule — read first

Every new or changed illustration is a **proposal**. There are no Figma branches at Slevomat, so a
proposal is a frame plus a review request, and **only the illustration designer (currently Jiří
Klíma) moves a piece into the library.** The skill:

- **never writes to the illustration file** (`9xKbc2sMwDZS1Tq9Thg5zu`, the designer's WIP file) and
  never edits a library component in place — not even "just to fix a colour". The library's main
  components live in MiniS DS (page `↳ Illustrations`, `6486:3063`) and **only the illustration
  designer (Jiří Klíma) changes them**. The one exception: the illustration designer working at
  their explicit request;
- never calls a proposal finished, approved or "in the library";
- always ends with the review request (step 8).

**Where the proposal goes** — ask once, then decide:

| Who | Where |
|---|---|
| **Anyone** (default) | **The user's own current Figma file.** Ask for its link if you don't have it. A section named `Illustration proposal — <name>` on the page they choose (default: the current page) |
| **A design-system owner** — someone who can edit MiniS DS and says they're working on the set | **MiniS DS** (`mfiAVMWkxiBRGnegjqLMNW`), page `↳ Illustrations` (`6486:3063`), section `Illustration proposals` right of the docs card. Never inside the docs card |

Only design-system owners can edit MiniS DS. If a write to MiniS DS fails with a permission error,
you're not talking to an owner: switch to the user's own file and say so.

## 2. Fixed brief — never ask about these

From the designer (2026-11-27); they apply every time:

- Always drawn on a **400 × 400** canvas. No other size.
- **The level of detail is the same for every piece** and doesn't depend on where it will be used.
  The neighbours in the set are the measure.
- Draw **only the no-background version.** The cog versions are made when the designer asks.
- **Animation comes later**, when the designer asks for it (`/minis:animate`). Don't bring it up while
  drawing; just keep the layers clean (section 10).

## 3. Steps

Production has four steps: **1 drawing** (this skill) → **2 curves** (the details tightened) →
**3 animation** (`/minis:animate`) → **4 Lottie** (exported by the designer). It is never done in one
go; drawing and animation go round in loops.

1. **Ask about the composition.** Before drawing, **always ask the user what the illustration should
   show**: the main object, what's next to it or on it, how the parts are arranged (side by side,
   stacked, overlapping), and whether there's a reference. If they say "you suggest", describe your
   composition in one or two sentences and get it confirmed before the first node. With a reference,
   keep its composition and proportions exactly (measure, don't estimate). **Don't ask** about the
   placement in the app, the target size, animation or cog versions (section 2).
2. **Set up the proposal section** (section 1) with
   [scripts/proposal-section.js](scripts/proposal-section.js): it creates the section and places
   2–3 library neighbours under the draft slot as instances. It imports them by key, uses the main
   component directly when the section is on the MiniS DS Illustrations page, or clones an instance
   already in the file; for any piece in `failed`, ask the user to paste it from MiniS DS (see
   [references/library.md](references/library.md) → Component keys).
3. **Pick the neighbours**: 2–3 pieces with the same material and a similar build. Read their layers
   and colours with [scripts/tree.js](scripts/tree.js) on the imported instances and look at them
   with `get_screenshot`.
4. **Write a parts list** before the first node: part → shape → material. 6–25 visible parts.
5. **Draw** per sections 5–10 as SVG and insert it with `figma.createNodeFromSvg` (section 11).
6. **Measure** with [scripts/measure.js](scripts/measure.js) and fix what fails (section 12).
7. **Check three times** (section 13): numbers, side by side with the neighbours, details zoomed in.
8. **Hand it in for review** (section 14). Show it to the user next to 2–3 pieces of the set and say
   what you didn't dare decide.

Never overwrite an existing component or frame. A new piece and a change both start as a new frame.

## 4. What the set looks like

- **One bold object** in the middle, front view, no background and no cast shadow on the ground. At
  most one smaller extra object (badge, pin, panel) overlapping the main mass.
- **A strong tonal contour, 6 px,** around every part. Not black: a dark shade of the material (gold
  has brown, blue has dark blue, red has wine).
- **Soft volume:** the fill is a gradient from light top-left to darker bottom-right. Never a flat
  colour on a large area, never a lacquered full-range gradient.
- **Gloss** is a small tilted ellipse top-left with a soft fade to transparent, often with a small
  dot under it. Never solid white with a hard edge.
- **A rim light** just under the top edge of boxy parts (gift lid, envelope, phone, Wi-Fi bars).
- **Rounded, friendly shapes.** No sharp points, rounded corners, round stroke caps.
- **A narrow, saturated palette:** gold, royal blue, raspberry red, steel, white paper, map green,
  anthracite. No pale or pastel areas (except paper and the compass dial).
- **Little detail, coarse scale.** Same level of detail across the set.
- Cylindrical things (coins, bell mouth) are seen slightly from above, everything else from the front.

## 5. Hard constants

| Thing | Value |
|---|---|
| Canvas | frame **400 × 400**, `fills = []`, `clipsContent = false`, no effects |
| Outer contour | **6 px**, `strokeAlign: CENTER`, the material's tonal colour, joins ROUND |
| Inner contour / detail | **3 px**, same colour (phone screen, dial, cart slots, stars, ribbon) |
| Rim light | **3–4 px** (5 on a large badge), light tone of the material, opacity mostly 45–65 %, `strokeCap: ROUND` |
| Small UI details | 2 px (calendar days, paper edge) |
| Other weights | only where the stroke is the shape: map paths 10, lock arrows 10 + 14 under them |
| Gloss | ellipse ≈ **2 : 1**, rotated 40° (SVG `rotate(-40)`), radial fade of opacity **92 → 85 → 40 → 0 %** at 0 / 62 / 88 / 100 %; other pieces follow their shape (coin face 15°, bow 25°, suitcase corner −27°, bell upright −36°) |
| Light direction | top-left; the body gradient runs to the bottom-right at **40–65°** |
| Longer side of the drawing | **268–314 px** including the contour, at least 43 px from the canvas edge |
| Optical size B | target **≈ 284** (set 263–293), see section 8 |
| Nodes | 13–49; anchors in total 50–320; per shape up to 15, at most 27 |

Never use: drop shadow, blur, blend modes, black `#000000` (outside masks), solid white as gloss.

## 6. Palette: Mini*S tokens only

> ⛔ **Every fill, gradient stop and stroke of a new piece is a Mini*S token** (designer's rule,
> 2026-11-27), or a mix of two **neighbouring** tokens of the same ramp (a gradient midtone). No
> custom hex, no "similar" colour by eye. Heritage tokens count too (`blue-c`, `blue-l`, `green-d` …).
> Hex values: `https://slevomat.github.io/minis-design-system/tokens/tokens.rgb.css` (or
> `packages/tokens/dist/tokens.rgb.css` in a Mini*S checkout). When the MiniS DS library is enabled in
> the file, bind to its variables (`Color/blue/blue-45` …); otherwise use the token hex and name the
> token in the layer name (`body / base — yellow-55`).

| Material | Light → mid → dark | Deeper shade | **Contour** | Gloss / rim light | Note |
|---|---|---|---|---|---|
| **Gold** | `yellow-75` → `yellow-55` → `yellow-45` | `yellow-35` | **`yellow-25`** `#996600` | `yellow-95` (gloss, rim), `yellow-85` | library recoloured 2026-11-27 |
| **Blue** | `blue-65` → `blue-55` → `blue-45` | `blue-35` | **`blue-c`** `#004778` (Heritage) | `blue-l` `#B3D4FC` (gloss), `blue-75` / `blue-85` (rim, reflection) | library recoloured 2026-11-27 |
| **Red** | `pink-75` → `pink-65` → `pink-45` | — | **`pink-35`** `#A02444` | `pink-85` | |
| **Steel** | `grey-90` → `grey-80` → `grey-60` | `grey-40` | **`grey-40`** `#616266` | `blue-95` | Mini*S has no steel: metal is neutral grey, not blue-grey |
| **Paper** | `grey-98` | edge `grey-80` | the material it belongs to | — | |
| **Green** | `green-75` → `green-65` → `green-55` | `green-45` (fold) | **`green-45`** `#088107` | `green-85` | |
| **Water** | `blue-65` → `blue-55` | — | — | — | |
| **Anthracite** | `grey-40` → `grey-30` → `grey-10` | `grey-30` | **`grey-10`** `#1B1C20` | `grey-60`, `grey-70` | |
| **Cream (light body)** | `gold-95` → `gold-85` → `gold-65` | shade `yellow-35` at 34 % | **`yellow-25`** | `gold-95`, highlight `grey-98` | |
| **Glyph / white** | `grey-98` | — | the material's contour | — | |

The contour keeps the set's lightness ratio to the mid tone (≈ 0.3–0.4): gold `yellow-25 / yellow-55`
0.29, blue `blue-c / blue-45` 0.40, red `pink-35 / pink-65` 0.31. **Don't use `blue-25` as a contour**:
at 0.18 it's half as light again and reads as ink. Opacities (gloss 92 / 85 / 40 / 0 %, rim light
45–65 %, shades 20–35 %) never change — only the colour moves to a token.

**One part = one material = one contour colour.** The gift is the one exception (box and lid have a
gold outer contour, the same as the bow); don't generalise it.

**A light body (rice, dough, snow, cotton) = cream with a brown contour (`yellow-25`)**, not white
with a blue-grey one (approved on the sushi set, 2026-11-27). Paper white `grey-98` is only for paper,
screens and glyphs inside another part.

**A material the set doesn't have** (purple, orange, wood): first ask whether an existing one would
do. If not, build a five-step set from one Mini*S ramp in the same relations as gold / blue / red
(OKLCH: light L ≈ 0.72–0.90 · mid 0.08–0.14 lower · dark another 0.09 lower · contour L ≈ 0.41–0.53
with the same hue and slightly lower chroma · gloss L ≈ 0.85–0.97 at half the chroma). The contour has
about 5× less lightness than the light tone and 3× less than the mid. Show the new set to the user for
approval, and flag it in the review request.

## 7. Anatomy of a part

Every part is a group named after the part. Layers bottom to top:

| Layer | How | Values |
|---|---|---|
| **base** | shape with gradient and contour | linear gradient per section 8's table, 6 px stroke in the contour colour |
| **shade** | darker tone on the side away from the light, clipped by the body | the dark colour at 20–35 %, or an opacity gradient 0 → 24–60 % |
| **inner contour** | edge of an inset part | 3 px, contour colour; on coins at 35 % |
| **rim light** | open line 6–10 px from the outer edge, along the top (and left) | 3–4 px, light tone 45–65 %, round caps, doesn't touch the corners |
| **gloss** | ellipse top-left | below |
| **glint** | small dot diagonally under the gloss | ⌀ 12 px, same gradient as the gloss or solid light |

**Gloss, exactly:** its centre sits **20–33 % from the left and 17–26 % from the top** of the part's
bounding box. The long axis is **19–30 % of the part's width** (lightbulb 38 × 21, heart 84 × 42, pin
35 × 17; the bell has an upright one 30 × 46 at −36°), default rotation 40°. On a surface seen from
above (coin face) it flattens and turns only 15° (59 × 25). On a small part (bow knot) 15 × 7 is
enough. A large matte piece (heart) has a softer fade 78 / 56 / 28 / 7 / 0 %.

Derived layers (shade, gloss over an edge, inner shadow) **are always clipped by the body**: a group
whose first child is a copy of the body with `isMask = true`. Never trace them along the contour by hand.

Proven part skeleton (the import keeps gradients, opacities and strokes; colours here are tokens):

```xml
<g id="Body">
  <path id="body / base" d="…" fill="url(#gBody)" stroke="#996600" stroke-width="6" stroke-linejoin="round"/>
  <path id="body / rim-light" d="M130 96H270" stroke="#FFF3E0" stroke-opacity="0.65" stroke-width="4" stroke-linecap="round"/>
  <ellipse id="body / gloss" cx="150" cy="130" rx="24" ry="12" transform="rotate(-40 150 130)" fill="url(#gGloss)"/>
</g>
<defs>
  <!-- yellow-75 → yellow-55 → yellow-45 -->
  <linearGradient id="gBody" x1="100" y1="80" x2="300" y2="320" gradientUnits="userSpaceOnUse">
    <stop stop-color="#FFD666"/><stop offset="0.3" stop-color="#FFBA08"/>
    <stop offset="0.8" stop-color="#FFBA08"/><stop offset="1" stop-color="#FFA400"/>
  </linearGradient>
  <!-- yellow-95 → yellow-85 -->
  <radialGradient id="gGloss" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse"
      gradientTransform="translate(150 130) rotate(-40) scale(24 12)">
    <stop stop-color="#FFF3E0" stop-opacity="0.92"/><stop offset="0.62" stop-color="#FFEB99" stop-opacity="0.85"/>
    <stop offset="0.88" stop-color="#FFEB99" stop-opacity="0.4"/><stop offset="1" stop-color="#FFEB99" stop-opacity="0"/>
  </radialGradient>
</defs>
```

## 8. Light by shape, composition and size

The body gradient follows how the surface lies. Angle = direction from light to dark (0° right, 90° down).

| Surface | Gradient | Example from the set |
|---|---|---|
| Round volume (ball, drop, heart, bell) | **40–65°**, light → mid (30–55 %) → dark | bell 55°, heart 59° two-stop |
| Boxy solid, front view | 39–60°, flat mid 30–80 % | lock 39°, phone 60° |
| Flat front wall | **90°** top to bottom | gift box and lid, bell rim |
| Cylinder side | **0°** left to right, with a light band at 14–22 % | coin side, bulb base |
| Surface seen from above (coin face) | 25°, two-stop light → mid | |
| Round badge | 64° with a break at 20 % | |
| Inside / cavity | 70–90°, dark tones | bell mouth 90°, envelope inside 69° |

Two faces of one solid differ only in lightness, never in hue. Neighbouring faces in perspective
(coin face and side) each have their own 6 px contour.

**Composition.** The drawing is **centred** on the 400 × 400 canvas: left and right margins equal
(within 1 px), top and bottom within 3–4 px. Centre exactly unless a badge shifts the centre of mass
(email, rate app). Depth without perspective comes from overlap (pin over map, panel over phone,
letter in envelope) — the cheapest and most readable depth the set uses.

**Size** follows **B = longer side × (shorter / longer)^0.25**, measured with the contour. Target
**284**. Solid compact shapes (circle, stack, square) go lower, sparse and line-like ones higher. Tall
slim pieces (lightbulb, suitcase) end at height **314** and share top and bottom edges (y 43 and 357).
After computing B, **always lay the piece next to its neighbours** and judge by eye — the number is a
start, not a verdict. When you resize with `rescale()`, Figma scales the strokes too: set them back to
6 / 3 and measure again.

**Second object (badge):** circle ⌀ 100 with contour (red "1") up to ⌀ 153 (the lock's blue badge),
own 6 px contour, top-right or bottom-right, overlapping the main mass by about a third, with a soft
shade under it in a darker body tone (34 %). Copy the red "1" badge from the bell instance (groups
`Badge` + `Badge / numeral 1`, detach a copy) — never redraw it.

**Cylinder from above:** coin face is an ellipse 253 × 85 (ratio 0.34), side 33 px high; coins in a
stack shift sideways (x 68 · 78 · 64 · 83 · 72 from the top), step 33–34 px, each lower one darkened by
an overlay at 7 · 14 · 21 · 28 %. The bell mouth is flatter (264 × 44).

## 9. Clean shapes

"Squiggles that are hard to edit" are unacceptable (designer). So are bare rectangles without
volume. Aim for the middle: a regular shape with few anchors and every layer from section 7.

- Build shapes from circles, ellipses, rounded rectangles or curves **with anchors only at extremes
  and inflections**. Draw a symmetric part as a half and mirror it, then check both sides.
- **Up to 15 anchors per shape** is normal (the set's median), 27 is the ceiling. Cart (77) and the
  feedback bubbles (44) are older vectoriser pieces and **not a model**.
- **The contour is a live stroke** on the shape, not a traced ring, so its weight is one number.
- Repeated parts (calendar days, stars, slots, coins) are **copies of one part** on a regular grid.
  Two "identical" parts with different geometry are a bug.
- A thick line that needs volume (Wi-Fi bars, shackle) is a **filled shape** with a contour, not a
  stroke. Strokes are for lines and for paths / arrows where the line itself is the motif.
- Anchor coordinates to 1 decimal place, sizes and strokes to whole numbers.
- A piece from a vectoriser or a raster gets **redrawn part by part** — never patch the shards.

## 10. Layers ready for animation

The piece will move one day, so a clean layer build is part of the drawing. Do it silently, as craft —
don't ask about or propose animation while drawing:

- **What will move on its own is its own group** (badge, lid, bow, shackle, clapper, needle, each coin,
  each star). Name groups in English after the part: `Body`, `Lid`, `Badge`, `Left-bow-loop`,
  `Clapper`; inside, `part / role`.
- **Draw a part that lies under another part whole.** Never cut the upper part's silhouette out of the
  body — then the upper part can never move (the map did this and it cost a whole round).
- A shadow cast by a moving part is a separate layer, so it can be hidden and shown.
- Think about the pivot: a part that swings or tilts needs a bounding box that lets an invisible
  rectangle move its pivot (see `/minis:animate`).
- No effects or anything Lottie can't carry: fills, gradients, strokes, masks, opacity only.

## 11. Drawing in Figma

```js
// use_figma — skillNames: "figma-use,figma-generate-design"
const page = await figma.getNodeByIdAsync(PAGE_ID); await figma.setCurrentPageAsync(page);
const section = await figma.getNodeByIdAsync(SECTION_ID);           // from scripts/proposal-section.js
const f = figma.createNodeFromSvg(svg);        // svg = the whole <svg viewBox="0 0 400 400">…</svg>
f.name = 'illu / <name> (proposal v1)';
f.fills = []; f.clipsContent = false;          // the import adds a white fill and clipping
section.appendChild(f); f.x = SLOT.x; f.y = SLOT.y;   // the draft slot the script returned
return { createdNodeIds: [f.id] };
```

- SVG `rotate(-40)` = Figma rotation 40. Group and path `id`s become layer names.
- `clipPath` imports as a group with a mask; keep helper shapes inside the silhouette.
- **A rotated gloss ellipse's radial gradient drifts on import** (it turns into a clipped leaf). After
  the import, reset it to the ellipse's own box: copy the paint, set
  `gradientTransform = [[1, 0, 0], [0, 1, 0]]`, reassign `fills`. Check the gloss at 2× every time.
- Give gradients `gradientUnits="userSpaceOnUse"` and bake transforms into the coordinates, not into
  `<g transform>` (a gradient inside a transformed group drifts).
- A `<clipPath>` and a gradient must not share an `id`.
- `use_figma` code is limited to 50 000 characters; insert a large piece part by part into one frame.
- A new version is a new frame next to the old one (`(proposal v2)`), never an edit of v1.
- Text in the brand typeface (Kensington) can't be scripted; avoid lettering, or leave it to the designer.

## 12. Measure (the gate before showing anything)

Run [scripts/measure.js](scripts/measure.js) on the new frame and on the 2–3 neighbour instances.

| Gate | Limit |
|---|---|
| Frame | 400 × 400, `fills` 0, `clip` false |
| Margins | each ≥ 43; left = right (± 1 px), top ≈ bottom (± 4 px) unless a badge sits outside the mass |
| Longer side / B | 268–314 / 263–293, target 284 and in line with the neighbours |
| Stroke weights | contours 6 and 3; rim lights 3–5; small details 2; whole numbers only. Other weights only as a justified exception from section 5 |
| Stroke colours | Mini*S tokens only; contours (6 and 3) in the material's contour colour from section 6 |
| Fill colours | Mini*S tokens only, or a mix of two neighbouring tokens of one ramp; no `#000000` outside masks. Check every hex in `fillColors` and `strokeColors` against `tokens.rgb.css` |
| Anchors | per shape ≤ 27 (target ≤ 15), total ≤ 320 |
| Nodes | ≤ 50 |
| `bad` | no effect or blend; stroke align other than CENTER only deliberately (INSIDE on a rectangle) |

Older library pieces fail a few of these (cart and feedback anchors, email and rate-app vertical
centring, non-integer rim-light weights from rescaling). That's no excuse for a new piece.

## 13. Check three times

1. **Numbers.** `measure.js` on the new piece and the neighbours, compared line by line; every fill
   and stroke colour in the palette table.
2. **Next to the set.** `get_screenshot` of the new piece and three neighbours at the same scale. Is it
   as heavy? As thick a contour? As saturated? As glossy? Does it read flatter or more "clip-art"?
   Same level of detail — not more small bits, not fewer?
3. **Details.** 3× crops: rim-light ends, joins between parts, gloss edges, edges under the badge. Look
   for steps, teeth, doubled contours, gaps between parts, sharp points.

**When a piece "fits at 90 %",** check these three (from comparing the sushi set with the bell and
the envelope; confirmed by the designer):
- **One warm contour holds the whole.** Bell and envelope have everything in one brown contour. A
  second contour colour only where a second material really differs (red fish, anthracite nori).
- **No straight edges or rounded rectangles as bodies.** A body is a round, slightly irregular shape
  (a rice bun, a fish overhanging the ends), not a `rect` with a radius.
- **Every part has every light layer:** gradient, rim light, gloss and dot, a shade under a part that
  lies on it. A part with only a gradient and a contour looks flat next to the set.

The Figma preview is only 400 px; an impression from it is not a finding. When something "looks
different", measure it. Say explicitly what failed or couldn't be checked.

## 14. Hand it in for review

The proposal isn't done until the designer has been asked. Prepare all of this, then show it:

1. **A review note on the canvas** inside the proposal section (plain text frame, no Mini*S docs kit
   in a user's file): piece name, version, the measurement table (yours vs. the neighbours), anything
   you didn't dare decide, any new material set.
2. **A Figma comment for the designer.** You can't post Figma comments. Give the user a ready text
   to paste as a comment on the proposal frame, starting with an @-mention of the illustration
   designer (currently Jiří Klíma): *"@Jiří Klíma — illustration proposal <name> v<N>, measured
   against <neighbours>; please review."* plus the frame link.
3. **A GitHub issue** in `slevomat/minis-design-system`, title `Illustration proposal: <name>`, body:
   what it is for, the Figma link to the proposal frame, the measurement table, open points, and
   "Approval: the illustration designer moves it into the library; nothing is merged by this issue."
   With a shell and `gh`, **ask the user before creating it** (it's public to the repo's readers),
   then `gh issue create --repo slevomat/minis-design-system --assignee JirkaKlima --title … --body-file …`
   — `JirkaKlima` is the illustration designer's GitHub login, so the issue lands in his queue. If
   `gh` refuses that assignee (no access, renamed login), try the backup illustrator next:
   `--assignee michalstrnadel` (Michal Strnadel). If GitHub refuses him too, create it without
   `--assignee` and tell the user to assign the designer by hand. Tell the user who it went to. When
   the designers change, change these two logins (and the names in this section). Without a shell,
   give them the text and the link `https://github.com/slevomat/minis-design-system/issues/new`, and
   say to assign `JirkaKlima` (or `michalstrnadel` if Jiří can't be assigned).

Then tell the user plainly: it's a proposal; it reaches the library only when the designer takes it
there (or asks you, explicitly, to do it).

## 15. Common mistakes (from the set's history)

- **Tracing instead of drawing.** A vectoriser clone has hundreds of anchors, steps and shards.
  Redraw the part.
- **Too simple.** Bare rectangles without gradient, rim light and gloss read as another set.
- **Pale body.** "Snow is white" doesn't apply: the set's rule beats the subject. White is for paper
  and glyphs only. A pale object gets a saturated material from the set (snowman = steel).
- **Doubled contour.** A parallel line close to the contour reads as a second contour. A shade at an
  edge needs an opacity fade, not a hard edge.
- **Contour in a foreign hue or too dark.** Take the material's contour from the table.
- **Gloss as a sticker:** solid white, hard edge, wrong place. Gloss goes where light falls.
- **Shade across a part of another colour** (it goes grey). Clip the shade by its own body.
- **Distorting the reference** to hit the size rule. The given composition's proportions don't
  change; say the piece comes out lighter, or offer a variant.
- **A silhouette cut out under an upper part** — it blocks animation.
- **Judging from the preview.** Before fixing, prove the fault with a number.
- **A tiny scene instead of one bold object.** Sushi v1 (three small pieces on a board, thin
  chopsticks) passed every gate (B 287) and still read as an emoji next to the gift. The gates don't
  measure mass: for a "set", draw fewer, bigger parts, and judge mass by eye next to the neighbours.
- **Marks on a white surface read as a face.** Two "rice grain" arcs side by side = closed eyes. Skip
  texture on light bodies.
- **A shade band with hard ends** reads as a pasted rectangle. Fade its opacity to zero.
- **A board seen from above:** the front wall must start at the top face's widest point, or a tooth
  sticks out at the sides.
- **Editing the original.** Always a new frame beside it; approved pieces never change in place.
