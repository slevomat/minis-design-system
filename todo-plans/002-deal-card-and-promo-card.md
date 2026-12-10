---
id: 002
title: Deal Card and Promo Card components
status: draft
created: 2026-09-10
updated: 2026-12-08
owner: Lexislav
---

# 002 — Deal Card and Promo Card components

## ▶ Where we left off (2026-12-03) — start here

**State:** the owner approved the Proposed API on 2026-12-03 and asked to build v1 straight away,
with the **"Updated spacing vol. 2"** values (see the section of that name below). The spacing
source is a colleague's file, not the Mini*S library. Phases 0.5 and 1 are being built. The Figma
component gets the same spacing through a Figma-agent prompt, which Claude checks afterwards.

**Answered 2026-12-03:** Proposed API approved · question 8 (`stay-short` slot) yes · question 9
(label `Size` → `sm | md`) yes · vol. 2 is final, full-bleed narrow photo included · questions 2
(400px threshold) and 6 (`.deal-card` → `.deal-section`) taken at their recommendation.

**Still open, not blocking v1:**

1. **Question 4** — are the sale / price labels used elsewhere on the site?
2. **Question 10** — the carousel container. Blocks only real `usage="carousel"` stories inside
   a scroll track; v1 stories show carousel cards in a plain flex row.
3. **Question 11** — `Highlight`, `Reverse`, `Just …` on the price label.
4. **Question 7** — static countdown text in v1 (recommendation taken; a live timer is additive).

**Figma to-dos on the owner's side:** Deal Card cleanup done 2026-12-04 (see Phase 3);
Promo Card `Breakpoint` → container query + semantic colour.

**Decided so far:** ship as beta and iterate · `usage="list | carousel"` · the card hides the
carousel rows itself · no `type` on the card — the label components carry that state · labels
are separate components · feature chips are `<minis-tag>` · no outer padding · container query
for density · 2:1 image · vol. 2 spacing.

## Updated spacing vol. 2 (adopted 2026-12-03)

Source: a colleague's working file *Paní Výhodnost* (`oRKWNtkNijRvblVSA84FdO`): examples in section
`3305:11139` (target instances in `3306:11820`), change table `3634:11895`. Those instances are
remote instances of the Mini*S Deal Card set `5495:768`; Claude read the layers and they match the
table. **Spacing only, about 9–10 % shorter cards:** photo height, labels, tags, the favourite
button, typography and colours are unchanged.

| Part | list, wide (≥ 400px) | list, narrow (< 400px) | carousel |
|---|---|---|---|
| Card root padding | 0 | 0 | 0 |
| Image | 2:1, radius `lg` (12) | 2:1, **full width, radius 0** | 2:1, top radius `lg` |
| Texts padding T/R/B/L | 0/0/0/0 | 0/8/0/8 | 0/8/4/8, bottom radius `md` + border |
| Texts gap (between blocks) | 6 | 6 | 4 |
| Title block padding-top / inner gap | 4 / 2 | 4 / 2 | 4 / 2 |
| Sale + price labels gap | 4 | 4 | — |
| Info rows gap | 2 | 2 | — |
| Features row padding | 4/0/4/0 | 4/8/4/8 | hidden |

Heights in Figma: Desktop/Sale 494 → 450, Mobile/Urgent (304 wide) 459 → 415, Carousel HP
308 → 280, Carousel Výpis 286 → 258.

The narrow list card changes structurally: the photo goes edge to edge with radius 0 and the 8px
inset moves from the card root onto the text block and the tag row. That **replaces** the earlier
"radius `lg` → `md` below the threshold" idea.

Every value already has a token: 0 `--linear-sp-linear-0` / `--border-radius-none`, 2
`--pixel-px-2`, 4 `--linear-sp-linear-1`, 6 `--pixel-px-6`, 8 `--linear-sp-linear-2`. The
colleague's values are unbound in their file. The Figma update binds them.

Drift noticed: the colleague's table gives the library Mobile variant as 320 wide with 8/8 root
padding; the Mini*S main component already reads 304 / 0. Their file most likely shows an older
library version. The target is unaffected.

## Spacing vol. 3 — 8 px blocks, wide inset, larger list price (adopted 2026-12-08)

Source: Marian's working file *Paní Výhodnost* (`oRKWNtkNijRvblVSA84FdO`), sections `3658:13892`
("state z DS") and `3658:14182` ("kam se chceme dostat"). Claude compared the four instance pairs
on 2026-12-08; they matched the brief.

- **List wide:** the texts and the feature row get the 8 px inset too (photo stays full width,
  radius `lg`). Wide and narrow now differ only in title size and photo corners.
- **Gap between title / labels / info blocks:** 8 px in list (was 6) and carousel (was 4).
- **Price Label `md`:** the amount is Heading/md, 18 / 24 (was Heading/sm 16 / 22); the label is
  40 px tall (was 38). `sm` (carousel) unchanged.
- Heights in Figma (main components): wide 415 → 421, narrow 380 → 386, carousel 280 → 288. A
  long title can wrap one line earlier on wide (16 px less text width).

**Token decision (owner, 2026-12-08):** the brief asked for `spacing/layout/sm`, but that token is
responsive (8 / 12 from 360 / 16 from 600 px), which would make the card grow with the viewport.
Instead the Deal Card got fixed component variables in `.Components`: `Deal-card/texts-gap`,
`Deal-card/carousel-texts-gap`, `Deal-card/inset` (→ `linear/sp-linear-2`) and
`Deal-card/features-padding-y` (→ `linear/sp-linear-1`). The group is `Deal-card` (hyphen) because
the exporter strips spaces; they export as the `--deal-card-*` names `tokens.css` already has.
Check them by name after the next token export.

**Promo Card followed the same day (2026-12-08):** title ↔ description 8 px (`--promo-card-texts-gap`
`var(--pixel-px-6)` → `var(--linear-sp-linear-2)`) and the 8 px text inset at both widths
(`--promo-card-inset`, was below 400 px only); the photo still spans the card. Nothing else in the
Promo Card copied a changed vol. 2 value (it has no Price Label; image → title stays 4 px). Heights:
wide 304 → 306, narrow 290 → 292 (Figma main components and Storybook agree). In a listing row its
photo and title stay level with the Deal Card at both widths. Figma: new `.Components` variables
`Promo-card/texts-gap` (`VariableID:6720:146`) and `Promo-card/inset` (`VariableID:6720:147`)
→ `linear/sp-linear-2`, bound on `div.product__texts` of both variants (`5495:418`, `5495:432`);
Promo Card docs card (`6145:541`) and the `.Components` changelog card updated.

## The problem

Two new components are designed in Figma (page `161:8120`, "↳ Banners, Cards"):

- **Deal Card** (`5495:768`) — promotes a Slevomat deal/product in listings and carousels.
- **Promo Card** (`5495:409`) — a banner that can take a Deal Card's slot in the same grid.

Both are already hand-built on production. The Figma file is a first iteration, and it is
**not a component spec — it is a snapshot of production DOM at four page widths.** Layer names are
production HTML classes (`article.product`, `a.product__link`, `::before`,
`span.__h2d-remove-before`), which points to an HTML-to-Figma import. That explains why values are
hardcoded and why the variant axes mirror the pages the snapshots were taken on, not how the
component should behave.

## Decision: ship first, iterate after — but get the API right up front

Agreed 2026-09-10. Production already runs these cards hand-built, so waiting for a perfect Figma
file costs more than it saves. We build the components now, label them **beta**, and fix the
visuals over the following weeks.

The dividing line is **API vs. visuals**:

- **Visuals** (colours, spacing, font sizes, token bindings) live inside the component. Fixing them
  later changes nothing for consumers → safe to ship imperfect.
- **API** (attribute names, variant values, slot structure) gets copied into every production
  template. A wrong API means every later fix is a breaking change → must be right in v1.

Code Connect absorbs the gap in the meantime: `figma.enum('Type', …)` can map one Figma value onto
several attributes, so Dev Mode shows correct code while Figma is still being cleaned up.

## Measured state (2026-09-10, Deal Card)

Read from the Figma file via the Plugin API. Nothing in the file was changed.

### The variant matrix

28 variants = `Content` (4) × `Type` (7).

- `Content`: `Desktop` · `Mobile` · `Carousel HP` · `Carousel Vypis`
- `Type`: `Default` · `Bundle` · `Sale` · `Sale Last Minute` · `Sale Firts Minute` ·
  `Sale Countdown` · `Sale Countdown Urgen` (typos are in the file)

### The four `Content` values are really two layouts

| | Desktop | Mobile | Carousel HP | Carousel Výpis |
|---|---|---|---|---|
| Frame width | 414 | 320 (**304 content + 8 + 8 root padding**) | 288 | 244 |
| Image | 2:1, radius 12 | 2:1, radius 8 | 2:1, top 12 / bottom 0 | 2:1, top 12 / bottom 0 |
| Card chrome | none | none | text box bordered, bottom radius 8 | same |
| Text padding / gap | 0 / 16 | 0 / 16 | 8 all sides / 12 | 8 all sides / 12 |
| Title | 18px `Heading/md` | 16px `Heading/sm` | 16px `Heading/sm` | 16px `Heading/sm` |
| Features row, "N varianty nabídky", distance line | yes | yes | — | — |
| Price unit | "1 noc / 2 os." | "1 noc / 2 os." | "1 noc" | "1 noc" |

Findings:

1. **Carousel HP and Carousel Výpis are identical** in every measured value; only the width
   differs. Different title wrapping and the "Be.." truncation are width effects. → one variant.
2. **Desktop and Mobile differ only in title size, image radius and the gutter.** → one variant +
   a container query on the card's own width.
3. **List vs. carousel is not a width effect.** The carousel card gains chrome and drops three
   content rows. At 304 vs 288px the two are 16px apart; a width threshold would flip a 300px
   carousel card into the list look. → an explicit attribute.
4. **The Mobile variants bake in the page gutter.** All 7 Mobile variants have `0 8 0 8` root
   padding; none of the other 21 do. As a result the sticky note's "Mobile výpis >320px" is
   measured *including* the gutter — the real card is 304px, which would fall into the "<320"
   tier. Media-query thinking inside what must be an element query.
5. **The image is 2:1 in every variant** → `aspect-ratio: 2 / 1`, no per-variant heights. (The
   inner `picture` layer is 207px tall everywhere and clipped — an import artefact.)
6. **Sticky notes disagree with the file on label sizes.** Notes say carousels use
   "sale label size: small / price label size: small"; in the file `_Sale Label` is identical in all
   four layouts (50px wide, 14px text). Likely a Figma limitation — responsive typography is weak
   there — so **the file is not a reliable source for label sizes; production is.**
   *Update 2026-09-10:* both library labels have a real `Size` = `Small | Medium` variant, so the
   notes describe an existing option — the carousel instances were simply left at `Medium`. In
   code, `carousel` usage sets the labels to `small`; confirm against production.
7. **Corner radii don't match inside the carousel card:** image top corners 12, bordered text box
   bottom corners 8.

### Variable bindings → code tokens

The card's own chrome is bound to variables. The raw values sit only in sub-elements that came in
with the import. Every value — bound or raw — already has a code token; nothing new is needed yet.

| Where | Figma | Code token |
|---|---|---|
| Carousel card border (`div.product__texts`) | bound `Color/Border/subtle` | `--color-border-subtle` |
| Price label border (`div.product__label`) | bound `Color/Feedback/info` | `--color-feedback-info` (via the price label component) |
| Title | `Heading/md` / `Heading/sm` text styles | `--typography-heading-md-*` / `-sm-*` |
| Meta text | `Caption/sm` text style | `--typography-size-sm` |
| Feature tags border (`a.tags__item`) | **raw** `#cbccce` (grey-80) | replaced by `<minis-tag>` clickable → `--color-interaction-secondary-border` |
| Feature tag labels | **raw** 14px, raw fill | replaced by `<minis-tag>` |
| Feature-scroll chevron ring | **raw** `#e3e4e6` (grey-90) | `--color-border-subtle` |
| "1 noc / 2 os." price unit | raw 14px semibold, fill bound `Color/Feedback/info` | part of the price label component |
| Image radius, Desktop & carousel | 12px | `--border-radius-lg` |
| Image radius, Mobile; carousel bottom | 8px | `--border-radius-md` |

Radii were not checked for variable bindings. Feature tags are 30px tall in Figma; `--tag-height`
is 32px.

### Promo Card (less investigated)

*Owner, 2026-12-04:* **listings only, never in carousels** (no `usage` attribute). It sits in a
listing row next to Deal Cards, so it uses the same spacing as the Deal Card `list` (vol. 2): the
photo and title line up with the Deal Card's. The description is its own block, 6px under the title.

- `Breakpoint` axis (`Desktop` 414×316 / `Mobile` 320×306) — same problem as Deal Card's
  `Content`: should be a container query, not an attribute.
- Uses the primitive `Color/pink/pink-45` directly instead of a semantic token.
- Is 316px tall next to 457–518px Deal Cards, yet it is meant to take a Deal Card's slot.
- The headline ("Last minute pobyty se slevou") is **live text**, not part of the image — uppercase
  condensed brand type (Kensington / Bebas Neue fallback) with raw size and fill, no text style.
  In code it is text content in the brand font (`--typography-font-family-brand`,
  `--typography-brand-weight`, `text-transform: uppercase`).

## Constraints

- **Production must keep working.** Production already renders these cards hand-built. v1 matches
  current production pixels; visual changes come after, one at a time, so nothing moves on
  production by surprise.
- **v1 API is the target API.** No attribute may be named after a Figma axis we already know is
  wrong (`content="carousel-hp"`, `type="sale-countdown-urgent"`, `breakpoint="mobile"`).
- **The card owns no outer spacing.** Gutter and gap belong to the parent (`gap`,
  `--container-padding`, `<minis-card-grid>` / carousel track).
- **Container queries are hardcoded** from the `--breakpoint-*` scale with a comment — CSS custom
  properties cannot be used in `@container` conditions (see `CLAUDE.md`).
- **Figma ↔ code naming:** the attribute uses the Figma property's exact value strings.

## Approach

### Deal Card

```html
<minis-deal-card usage="list">…</minis-deal-card>      <!-- default -->
<minis-deal-card usage="carousel">…</minis-deal-card>
```

- **Card usage `list | carousel`** — decided 2026-09-10. Figma already has the property:
  `Card usage` = `list | carousel` (default `list`) on the Deal Card set. It carries the chrome and
  content-density choice (finding 3). Attribute: **`usage`** (decided 2026-09-10); the Figma
  property is renamed `Card usage` → `Usage` to keep the match one-to-one.
- **When to use which** (goes into the AI doc and Storybook, in these words):
  - `list` — general listings: search results, category pages, any vertical list of deals.
  - `carousel` — inside `<minis-card-grid>`. "Carousel" and "card grid" are the same thing here:
    Deal and Promo Cards are placed in card grids / the small navigation, and `<minis-card-grid>`
    is being renamed to *carousel* because that name is easier to understand. **Figma: done
    2026-09-10** (`navigation-small` → `Carousel`). Code: still `variant="navigation-small"` —
    renaming it is a breaking change to card-grid, tracked in question 10.
- **Rows hidden in `carousel`** — the component hides the features row, the "N varianty nabídky"
  line and the distance line itself (decided 2026-09-10), so production renders the same markup
  in every context.
- **Container query on the card's own width** — inside `list` only: title `Heading/md` → `Heading/sm`,
  and below the threshold the photo goes full-bleed with radius 0 while the texts and the tag row
  get an 8px inset (vol. 2; replaces the earlier radius `lg` → `md` idea).
- **No root padding** (finding 4).
- **No `Type` in code.** Inspected 2026-09-10: every Deal Card `Type` is a pass-through of the
  library `_Sale Label` `Content` variant, plus `_Price Label` switching `Price` ↔ `Sale`. The card
  slots the two label components and owns none of their state:

  | Deal Card `Type` | `_Sale Label` `Content` | `_Price Label` `Content` | Example text |
  |---|---|---|---|
  | `Default` | `Sale` (empty — not shown) | `Price` | 5 960 Kč · 1 noc / 2 os. |
  | `Sale` | `Sale` | `Sale` | - 8 % · 2 190 Kč ~~2 390 Kč~~ |
  | `Sale Countdown` | `Sale Countdown` | `Sale` | Až 15 % · do 23. března |
  | `Sale Countdown Urgen` | `Sale Countdown Urgent` | `Sale` | Až 30 % · Koupit do 23:12:22 |
  | `Sale Last Minute` | `Sale Last Minute` | `Sale` | Až 7 % · Last minute |
  | `Sale Firts Minute` | `Sale First Minute` | `Sale` | Až 7 % · First minute |
  | `Bundle` | `Bundle` | `Price` | Výhodný balíček |

  All `_Price Label` instances in the card use `Size=Medium, Highlight=True, Reverse=False`.
- Feature tags are `<minis-tag>` instances, not a new chip.
- **Sale label and price label become their own components** (decided 2026-09-10). Deal Card
  composes them. Whether they are reused elsewhere on the site is being checked (question 4) — it
  decides their API breadth and Storybook placement, not whether they exist.

Figma follows the same model: `Card usage` (`list`, `carousel`) replaces `Content`, carousels
merged, Desktop/Mobile collapsed, `Type` split into boolean / instance props.

### Promo Card

- Container query instead of `Breakpoint`.
- Semantic surface token instead of `pink-45`.
- Stretches to the grid row height when placed next to Deal Cards. *Built 2026-12-04 differently:* the photo stays 2:1 and level with the Deal Cards' photos; the spare height goes under the description.

### Why not the alternatives

- **Port the Figma variants as-is** (`content` × `type` attributes) — fastest, but every
  later cleanup renames attribute values in production templates.
- **Fix Figma fully before writing code** — blocks on a design iteration while production
  keeps running hand-built, untokenised cards.
- **Drive list vs. carousel purely by container width** — the two layouts overlap in width
  (304 vs 288px); the chrome difference is contextual, not a function of size.
- **`placement="list | carousel"`** — `placement` already means dropdown alignment
  (`start | end`) on `<minis-menu>`; reusing it with a different meaning confuses people and agents.

## Proposed API — approved 2026-12-03 (drafted 2026-09-10)

Derived from the Figma instances inside the Deal Card. It covers only what the card uses;
everything else is additive later (non-breaking). Nothing here is built yet.

### `<minis-sale-label>`

```html
<minis-sale-label>- 8 %</minis-sale-label>
<minis-sale-label>Výhodný balíček</minis-sale-label>
<minis-sale-label>Až 7 %<span slot="detail">Last minute</span></minis-sale-label>
<minis-sale-label>
  Až 30 %
  <span slot="detail">Koupit do 23:12:22 <minis-icon name="circle-info-fill" size="16"></minis-icon></span>
</minis-sale-label>
```

| API | Values | Figma |
|---|---|---|
| `size` | `sm \| md` (default `md`) | `Size` = `sm \| md` (renamed from `Small \| Medium`, question 9) |
| default slot | main segment (filled) | discount / bundle text |
| `detail` slot | second segment (outlined); empty → single segment | countdown / urgent / last- / first-minute text |

- Figma `Content` (6 values) maps to **which slots are filled**, not to an attribute — Code Connect
  translates. In Figma, `Sale Countdown` and `Sale Countdown Urgent` differ only in their text.
- Tokens (from the bound variables): main surface `--color-feedback-warning`, text
  `--color-text-primary`; detail surface `--color-surface-primary` with a 1px
  `--color-feedback-warning` border; radius `--border-radius-md` on the outer corners only;
  padding 6px / 8px; 14px `--typography-weight-semibold` (no text style in Figma). Component
  tokens `--sale-label-*` get logged when built.

### `<minis-price-label>`

```html
<minis-price-label>5 960 Kč<span slot="stay">1 noc / 2 os.</span></minis-price-label>
<minis-price-label>
  2 190 Kč
  <s slot="original">2 390 Kč</s>
  <span slot="stay">1 noc / 2 os. <minis-icon name="circle-info-fill" size="16"></minis-icon></span>
</minis-price-label>
```

| API | Values | Figma |
|---|---|---|
| `size` | `sm \| md` (default `md`) | `Size` = `md \| sm` (renamed, question 9) |
| default slot | current price, `Heading/sm` | `Price` text |
| `original` slot | struck-through original price, 14px regular; filled → sale look | `Content` `Price` ↔ `Sale` |
| `stay` slot | outlined segment: stay configuration + optional icon; empty → price only | `Just Price` / `Just Sale` |
| `stay-short` slot | shorter stay text ("1 noc") shown at `size="sm"`; falls back to `stay` | — (question 8) |

- `Highlight` and `Reverse` are **not in v1** — the card only uses `Highlight=True, Reverse=False`,
  and what the others look like is unknown (question 11).
- Tokens: price segment surface `--color-feedback-info`, text `--color-interaction-primary-accent`;
  stay segment surface `--color-surface-primary`, 1px border and text `--color-feedback-info`.
- Accessibility: the original price goes in `<s>`, plus visually hidden context ("původní cena"),
  because a strikethrough alone is not announced.

### `<minis-deal-card>`

```html
<minis-deal-card usage="list" href="/deal/123">
  <img slot="image" src="…" alt="…">
  <minis-tag slot="action" variant="toggle" icon-only in-color aria-label="Přidat do oblíbených">…</minis-tag>
  <span slot="title">Luxusní apartmány v Beskydech až pro 6 osob</span>
  <span slot="variants">3 varianty nabídky</span>
  <span slot="rating">…</span>
  <minis-sale-label slot="labels">…</minis-sale-label>
  <minis-price-label slot="labels">…</minis-price-label>
  <span slot="provider">Apartmány Domovjanka</span>
  <span slot="location">Beskydy</span>
  <span slot="distance">cca 50 km / 45 min</span>
  <minis-tag slot="features" variant="clickable">Platba na zálohu</minis-tag>
</minis-deal-card>
```

| API | Values | Notes |
|---|---|---|
| `usage` | `list \| carousel` (default `list`) | Figma `Usage` |
| `href` | URL | The card renders one `<a>` around image + texts — matches the Figma/production structure (`a.product__link`). |
| slots | `image`, `action`, `title`, `variants`, `rating`, `labels`, `provider`, `location`, `distance`, `features` | |

- **`action` and `features` sit outside the link** — interactive elements can't be nested in an
  `<a>`. Figma has the same structure: the features row is a sibling of `a.product__link`.
- **`carousel`** hides `variants`, `distance` and `features`, adds the border + inset text, and
  sets `size="sm"` on the slotted labels. It pushes the value down the same way
  `<minis-accordion>` pushes `size` to its items.
- **`list`** has a container query on the card's own width: title `Heading/md` → `Heading/sm`, and
  below 400px the photo is full-bleed with radius 0 and texts / tags get the 8px inset (vol. 2).
- No `type`, no `size`. The image is `aspect-ratio: 2 / 1`.
- The favourite button is proposed as `<minis-tag variant="toggle" icon-only in-color>`. The Figma
  button is a white 32px circle over the photo, so check visually before relying on it.

## Phases

### Phase 0 — Verify against production (no code)

- [ ] Real label sizes (sale label, price label) per layout — the Figma file can't be trusted here.
- [ ] Real width threshold between list-desktop and list-mobile, measured on the card.
- [ ] Which rows production hides in carousels, and whether they are omitted or CSS-hidden.
- [x] Inspect every `Type` in detail — done 2026-09-10: `Type` is a pass-through of the label
      components, see Approach → "No `Type` in code".
- [ ] Does production already name these variants/states? Prefer its names where sane.

### Phase 0.5 — Sale label and price label (beta)

Deal Card composes these, so they land first. Each gets the full file set (`.ts`, `.styles.ts`,
`.stories.ts`, `.figma.ts`), an `index.ts` export, an AI doc, and changelog entries.

- [x] Collect every state — they already exist as Figma library components (2026-09-10):
      - `_Sale Label` (set key `f4f4aa0a806ae7627e31dc762ad600de80961604`, 12 variants):
        `Content` = `Sale | Sale Countdown | Sale Countdown Urgent | Sale Last Minute |
        Sale First Minute | Bundle`, `Size` = `Small | Medium`, one TEXT prop per content.
      - `_Price Label` (set key `d2695423a6ccb27b8ef2379364dba3477e7d51f6`, 15 variants):
        `Content` = `Price | Sale | Just Price | Just Sale`, `Size` = `Medium | Small`,
        `Highlight` = `True | False`, `Reverse` = `False | True`; TEXT props `Price`,
        `Original price`, `Stay configuration`.
- [x] API proposal for `<minis-sale-label>` and `<minis-price-label>` — approved 2026-12-03.
- [x] Check for overlap with `<minis-badge>` / `<minis-tag>` — none. Badge is a decorative seal;
      tag is a single-segment pill. Neither has two segments or a price layout.
- [x] Built 2026-12-03: `<minis-sale-label>` and `<minis-price-label>` (beta), with `stay-short`.
- [x] Moved into MiniS DS 2026-12-04 (owner: every subcomponent must be part of Mini*S). Local
      copies `_Sale Label` `6567:429` and `_Price Label` `6567:492` (hidden, Deal Card only) on `↳ Banners, Cards`, every
      variable and the `Heading/sm` style rebound to MiniS, the hidden SF Pro "N varianty" layers
      dropped, `Size` renamed `Small | Medium` → `sm | md`. The Deal Card and all its instances in the
      file point at them; Code Connect and the AI docs link them; Storybook dev resources added.
      The icon stays from Slevomat Icons (the Mini*S icon library). The team-library originals
      are untouched; other files keep using them until they swap.
- [x] Figma: the labels are `_`-prefixed. *Decided 2026-12-04 (owner):* they stay hidden
      (`_Sale Label`, `_Price Label`) and are **Deal Card only**: the AI docs, Storybook and the
      Figma descriptions say never to use them on their own. Briefly published without the prefix
      the same day, then reverted.

### Phase 1 — Deal Card v1 (beta)

- [x] `deal-card.ts`, `deal-card.styles.ts`, `deal-card.stories.ts`, `deal-card.figma.ts` — 2026-12-03, vol. 2 spacing.
- [x] Export from `packages/components/src/index.ts` — same commit as the component directory.
- [x] `docs/ai-prompts/components/deal-card.md`, listed in `CLAUDE.md` and `docs/ai-prompts/index.md`.
- [ ] Stories: `list` and `carousel`, a resizable container demo, inside `<minis-card-grid>` and a
      carousel track. Container-query stories use `layout: 'fullscreen'`.
- [x] Beta label in Storybook, the AI doc, and the changelog entry.
- [x] `CHANGELOG.md` + Storybook Changelog story.

### Phase 2 — Promo Card v1 (beta)

- [x] Same file set and docs as Phase 1 — 2026-12-04: `<minis-promo-card>` (`theme`, `href`,
      `heading-level`; slots `image`, `headline`, `title`, `description`), `--promo-card-*` tokens,
      `promo-card.md`. Measured 303.9 / 290.2px at 414 / 304px (Figma 304 / 290). `theme` follows
      production's campaign colour schemes; Figma has pink only.
- [x] Story showing a Promo Card in a row of Deal Cards, both variants — 2026-12-04.
- [x] Stretch to the row height next to Deal Cards — 2026-12-04: both cards fill a stretching
      parent (grid / flex row). Promo Card: spare height under the description, photo stays 2:1.
      Deal Card list: feature chips on the bottom edge; carousel: the bordered text box grows.
      Measured equal in Storybook (390 / 332px rows; carousel 334px).

### Phase 3 — Figma cleanup (parallel, does not block code)

- [x] `Card usage` property added (`list | carousel`, default `list`) — 2026-09-10.
- [x] Rename `Card usage` → `Usage` (matches the `usage` attribute) — 2026-12-04.
- [x] Remove the `Content` axis — 2026-12-04. Replaced by `Width` = `wide | narrow`, the
      code's 400px container query (Desktop → `list/wide`, Mobile → `list/narrow`, the two
      carousels merged into `carousel/narrow`).
- [x] Remove the 8px root padding from Mobile — done with vol. 2 (2026-12-03).
- [x] Split `Type` into props — 2026-12-04: a `Sale label` boolean (default off) plus the exposed
      `_Sale Label` / `_Price Label` instances, where the content is picked. The typos went with
      `Type`. 28 variants → 3. The kept nodes are the old `Type=Default` ones (`5495:769`,
      `5495:939`, `5495:1024`), so the 97 homepage-rebuild instances of Carousel HP keep working;
      instances of the 25 removed variants in other files need a manual swap after publishing.
- [ ] Bind the unbound text and colour values listed above.
- [x] Promo Card: drop `Breakpoint` — 2026-12-04, renamed to `Width` = `wide | narrow` (both
      variant nodes kept, so the 42 instances in the file keep working), vol. 2 spacing applied and
      bound: texts 0 (narrow 0/8/0/8), texts gap 6, title padding-top 4; narrow photo full-bleed,
      radius 0, title `Heading/sm`. Desktop 316 → 304, Mobile 306 → 290. Docs card `6145:541` rebuilt.
- [x] Promo Card: pink shape bound to `Color/Branding/pink` (`--color-branding-pink`) instead of
      the raw `pink-45` — 2026-12-04.
- [x] Promo Card: the headline text was a raw `#FFFFFF`. *Owner, 2026-12-04:* new semantic token
      `--color-text-on-branding` (Figma `Color/Text/on-branding`, white in both modes); headline bound
      to it. `<minis-page-header>` still uses `--color-core-white` for the same case and could switch.
- [ ] Promo Card: put the headline on a brand text style (manual — Kensington can't be scripted).
- [x] Fill in the `xxx` placeholders in the doc frames — docs card rebuilt 2026-12-03.
- [x] Update `.figma.ts` mappings to the cleaned-up props — 2026-12-04 (`Usage`, `Sale label`).

### Phase 4 — Visual iteration

- [x] Updated spacing vol. 2 — code and Figma done 2026-12-03. Code measured 415.6 / 280.2 / 258.2px vs 415 / 280 / 258; Figma: all 28 variants, paddings and gaps bound to `linear/*` / `pixel/*`, Mobile photo bound to `border/radius/none`. Docs card `6145:530` rebuilt from the docs kit; Storybook dev resource added. **The library still needs publishing.**
- [ ] Dark mode: the labels follow the Figma bindings, which gives white text on orange (sale) and on light blue (price) — low contrast. Needs a design decision.

- [ ] Align carousel radii (12 top vs 8 bottom).
- [ ] Feature tag height 30px vs `--tag-height` 32px. The Figma tag text is also SF Pro Text, not Inter.
- [ ] Feature row that scrolls sideways inside the card, with a chevron button — keep, wrap, or truncate?
- [ ] Label sizes per Phase 0 findings.

### Phase 5 — Out of beta

- [ ] Remove beta labels once the API has survived Phase 4 without a breaking change.

## Open questions

1. ~~**Attribute name for Card usage.**~~ *Answered 2026-09-10:* `usage="list | carousel"`; the
   Figma property is renamed `Card usage` → `Usage`.
2. ~~**List threshold.**~~ *Answered 2026-12-03:* 400px (the recommendation).
   **List threshold.** The sticky note says 400px. The spacing tokens step at 408px. Use 400, or
   snap to the breakpoint scale? Either works for current widths (304 vs 414).
3. ~~**Hidden rows in `carousel`**~~ *Answered 2026-09-10:* the component hides them itself.
4. **Are the sale and price labels used elsewhere on the site?** *Partly answered 2026-09-10:*
   they will be separate components either way. Being checked with production (owner: Lexislav).
   If yes → general-purpose API, own Storybook section. If card-only → narrow API, documented
   under Deal Card. A hint: the Slevomat team library already has a `global/sale-percentages`
   component (2024), which suggests production already shows sale percentages outside the cards.
5. ~~**Promo Card headline** — live text or part of the image?~~ *Answered 2026-09-10:* live text
   in Figma. Remaining: slot or attribute? A slot allows line breaks and markup; an attribute keeps
   the brand styling locked.
6. ~~**Naming collision:**~~ *Answered 2026-12-03:* rename to `.deal-section`.
   **Naming collision:** `docs/ai-prompts/layouts/deal-detail.md` and the create-minis template use
   a `.deal-card` CSS class for *section panels on the deal detail page* — a different concept.
   Rename that class (e.g. `.deal-section`) before `<minis-deal-card>` ships, so agents don't
   conflate them?
7. **Does the urgent countdown tick?** "Koupit do 23:12:22" looks like a live timer. Does
   `<minis-sale-label>` run the countdown itself (needs an end-time attribute), or does it show
   whatever text it is given? *Recommendation:* static text in v1. Adding an end-time attribute
   later is non-breaking.
8. ~~**Short stay text in carousel.**~~ *Answered 2026-12-03:* yes, a `stay-short` slot.
   **Short stay text in carousel.** The carousel price label shows "1 noc" where the list shows
   "1 noc / 2 os.". A component can't shorten text, and "same markup everywhere" (question 3)
   rules out the page sending different text. *Recommendation:* a second slot `stay-short`; the
   price label shows it at `size="sm"`, falling back to `stay`.
9. ~~**Label `Size` values are full words in Figma**~~ *Answered 2026-12-03:* yes, rename to `sm | md`. Done in Figma 2026-12-04 on the MiniS copies.
   **Label `Size` values are full words in Figma** (`Small | Medium`), while every other
   component uses `sm | md`. The `CLAUDE.md` rule says the attribute uses the Figma string, which
   would give `size="Small"`. *Recommendation:* rename the Figma values to `sm | md`.
10. **`<minis-card-grid>` can't hold Deal Cards today.** Every variant has a fixed height
    (`navigation-small` = 296px for 2 rows, i.e. ~144px per row) and square 172px cells on mobile,
    and it paints a faded background behind each slot — it was built for image tiles. Carousel
    Deal Cards are 244–288px wide and 286–349px tall. `usage="carousel"` needs a container with
    content height and a horizontal scroll track: a new card-grid mode, or the carousel rename
    turned into its own component. Needs a decision, probably its own plan, before the Deal Card
    carousel stories can be real.
    *Update 2026-09-10:* Figma renamed the card-grid `navigation-small` variant to `Carousel`.
    Follow-ups on the code side (none started):
    - rename `variant="navigation-small"` → `variant="carousel"` in `<minis-card-grid>`. This is
      breaking: changelog entry, AI doc, stories, `.figma.ts` mapping. Decide whether the old
      value stays as a deprecated alias;
    - give the carousel variant content height and a horizontal scroll track with a fixed card
      width (244 / 288px from the Deal Card carousel sizes), and no faded slot background behind
      cards;
    - update `docs/ai-prompts/components/card-grid.md` and the Deal Card "when to use" wording to
      say `<minis-card-grid variant="carousel">`.
    - **The Figma link in `card-grid.md` is dead** — node `3583:12247` no longer exists (checked
      2026-09-10), so the rename above comes from the owner and hasn't been checked in the file yet.
      Find the current Card grid component set, fix the link, and check the new variant names
      before touching `card-grid.figma.ts`.
      *Update 2026-10-09:* link fixed. Card grid is now three separate published component sets
      on the `↳ Card Grids` page (`2513:7484`): `card grid/navigation` `3729:5817`,
      `card grid/photogallery` `3729:5830`, `card grid/carousel` `3729:5897`. So `carousel`
      exists in Figma, but as its own set rather than a variant. Their properties are still
      unchecked, and the component has no `card-grid.figma.ts` yet.
11. **What do `_Price Label` `Highlight`, `Reverse` and `Just Price` / `Just Sale` look like, and
    which file are the label sources in?** They are unpublished (`_` prefix), so they can't be
    imported by key or found through library search. Not needed for v1.
