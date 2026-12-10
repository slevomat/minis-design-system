# `<minis-deal-card>` — AI Agent Reference

> **Beta.** API approved 2026-12-03 (plan `todo-plans/002-deal-card-and-promo-card.md`). Visuals may still change; the API is the contract.

**Custom element**: `minis-deal-card`
**Package**: `@minis/components`
**Figma**: [Deal Card](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-768) (page `↳ Banners, Cards`)
**Composes**: [`<minis-sale-label>`](./sale-label.md), [`<minis-price-label>`](./price-label.md), [`<minis-tag>`](./tag.md)

---

## Purpose

Promotes one Slevomat deal: photo, title, rating, sale + price labels, provider / location / distance and feature chips. **The page sends the same markup everywhere**; the card decides what to show for its `usage` and its own width.

| `usage` | Use it for | What changes |
|---|---|---|
| `list` (default) | Search results, category pages, any vertical list of deals | No chrome. Container query on the card's width (below). |
| `carousel` | Inside a carousel / card grid | Bordered text box under the photo, 16px title. Hides `variants`, `distance`, `features`. Sets slotted labels to `size="sm"` (the price label then shows `stay-short`). |

**`list` density follows the card's own width** (container query, not the viewport):

| Card width | Title | Photo | Text and tag inset |
|---|---|---|---|
| ≥ 400px | 18px (Heading/md) | full width, rounded 12px | 8px left / right |
| < 400px | 16px (Heading/sm) | full width, square corners | 8px left / right |

The card owns **no outer spacing**: gutters and gaps belong to the parent. The photo is always 2:1 (`object-fit: cover`).

---

## API

| Attribute | Type | Default | Description |
|---|---|---|---|
| `usage` | `"list" \| "carousel"` | `"list"` | Figma `Usage`. |
| `href` | `string` | `""` | Deal URL. Photo + texts become one `<a>`. Without it they are plain content. |
| `heading-level` | `number` | `3` | `aria-level` of the title (2–6). |

There is **no `type` or `width` attribute**. Figma `Width` (`wide | narrow`) is the card's own 400px container query in code; Figma `Sale label` and the label content set on the exposed `Sale Label` / `Price Label` instances are just which label components you slot.

### Slots

| Slot | Content | Shown in |
|---|---|---|
| `image` | `<img>` / `<picture>` | both |
| `action` | Favourite: `<minis-tag variant="toggle" icon-only in-color aria-label="…">`. Sits over the photo, **outside the link**. | both |
| `title` | Deal name (text) | both |
| `variants` | "3 varianty nabídky" | list |
| `rating` | Rating line (`<minis-icon name="star-fill">` + text) | both |
| `labels` | `<minis-sale-label>` then `<minis-price-label>` | both |
| `provider` | Provider name — never truncated | both |
| `location` | Location — truncates with "…" when the row is too narrow | both |
| `distance` | "cca 90 km / 1 h 15 min" | list |
| `features` | `<minis-tag variant="clickable">` chips, **outside the link**, one row that scrolls sideways | list |

Empty slots collapse with no leftover gap.

---

## Spacing ("Updated spacing vol. 2", 2026-12-03; 8px blocks and wide inset, 2026-12-08)

| Part | list ≥ 400 | list < 400 | carousel | Token |
|---|---|---|---|---|
| Photo → title | 4 | 4 | 4 | `--deal-card-title-padding-top` |
| Title / variants / rating | 2 | 2 | 2 | `--deal-card-title-gap` |
| Between title, labels, info blocks | 8 | 8 | 8 | `--deal-card-texts-gap` / `--deal-card-carousel-texts-gap` |
| Sale label ↔ price label | 4 | 4 | 4 | `--deal-card-labels-gap` |
| Provider row ↔ distance | 2 | 2 | — | `--deal-card-info-gap` |
| Text inset (left / right) | 8 | 8 | 8 | `--deal-card-inset` |
| Carousel text box bottom padding | — | — | 4 | `--deal-card-carousel-padding-bottom` |
| Feature row padding (top / bottom) | 4 | 4 | — | `--deal-card-features-padding-y` |
| Feature row inset (left / right) | 8 | 8 | — | `--deal-card-inset` |

The spacing is **fixed**, not the responsive `--spacing-layout-*` scale: the card sits in a grid, so it must not grow with the viewport. In Figma the same values are the `.Components` variables `Deal-card/texts-gap`, `Deal-card/carousel-texts-gap`, `Deal-card/inset` and `Deal-card/features-padding-y` (→ `linear/sp-linear-2` / `-1`); the group is named `Deal-card` so the exporter writes `--deal-card-*`.

Other tokens: `--deal-card-image-radius` (12px), `--deal-card-carousel-radius` (8px), `--deal-card-carousel-border` (`--color-border-subtle`), `--deal-card-surface`, `--deal-card-title-text`, `--deal-card-meta-text`, `--deal-card-meta-icon-size` (14px), `--deal-card-rating-padding-top` (2px), `--deal-card-info-row-gap` (16px), `--deal-card-features-gap` (8px), `--deal-card-action-inset` (8px).

Measured in Storybook against the 2026-12-08 target (Paní Výhodnost `3658:14182`): carousel 288px **288.2** (Figma 288), carousel 244px **266.2** (266); list 304px **423.4** (421) and 414px with a two-line title **482.1** (480). The 2px over on list is the feature row: `<minis-tag>` is 32px, Figma 30px (see Known gaps).

---

## Equal heights in a row

In a listing or a carousel every card in a row is as tall as the tallest one. The card fills its host's height, so this works whenever the parent stretches its items: a CSS grid or a flex row with the default `align-items: stretch`. Don't set `align-items: start` / `flex-start` on the row.

- **list**: the spare height goes under the info rows; the `features` chips sit on the bottom edge, so they line up across the row.
- **carousel**: the bordered text box grows to the bottom, so the borders end on one line.
- Outside a stretching parent (a block, `align-items: start`) the card keeps its own height.

## Example

```html
<minis-deal-card href="/deal/123">
  <img slot="image" src="resort.webp" alt="">
  <minis-tag slot="action" variant="toggle" icon-only in-color aria-label="Přidat do oblíbených">
    <minis-icon slot="icon" name="heart"></minis-icon>
  </minis-tag>
  <span slot="title">Moderní resort v polských Beskydech s jídlem a wellness</span>
  <span slot="variants">3 varianty nabídky</span>
  <span slot="rating">Skvělé <minis-icon name="star-fill"></minis-icon> 4,7 / 5 (657 hodnocení)</span>
  <minis-sale-label slot="labels">Až 30 %<span slot="detail">Koupit do 23:12:22</span></minis-sale-label>
  <minis-price-label slot="labels">
    2 007 Kč
    <s slot="original">2 867 Kč</s>
    <span slot="stay">1 noc / 2 os.</span>
    <span slot="stay-short">1 noc</span>
  </minis-price-label>
  <span slot="provider">Vislow Resort</span>
  <span slot="location">Wisła - Polsko</span>
  <span slot="distance">cca 90 km / 1 h 15 min</span>
  <minis-tag slot="features" variant="clickable">Platba na zálohu</minis-tag>
</minis-deal-card>
```

Same markup in a carousel: add `usage="carousel"`. Don't remove the list-only slots.

## Don'ts

- Don't wrap the card in a link or put links / buttons in the `title` slot — the card renders the link itself; `action` and `features` are outside it on purpose.
- Don't add padding to the card for the page gutter — use the parent (`gap`, `--container-padding`).
- Don't set `size` on the labels yourself — `usage` does it.
- `<minis-sale-label>` and `<minis-price-label>` belong to this card only. Never use them outside a `<minis-deal-card>`.
- Not the same as the `.deal-section` panels in `layouts/deal-detail.md` (renamed from `.deal-card` on 2026-12-03).

## Open points (beta)

Tracked in `todo-plans/002-deal-card-and-promo-card.md`. Don't work around them silently; mention them when they matter for your task.

- **Feature chips:** `<minis-tag>` is 32px; production / Figma uses 30px (plan 002, phase 4). The Figma tag text is SF Pro Text, not Inter.
- **Raw colours in the Figma component:** the favourite button (white circle, red `#bc0000` heart), the feature tags (white, `#cbccce` border, black text) and the meta icons (`#006eb9`) are not bound to variables yet. The code uses tokens; Figma catches up in plan 002 phase 3.
- **Dark mode:** the labels follow the Figma bindings, which gives light text on the fixed orange and blue label surfaces: low contrast. Needs a design decision.
- **Carousel container:** the carousel track (`<minis-card-grid>`) is plan 002 question 10.
- **Figma migration:** instances of the 25 Deal Card variants removed on 2026-12-04 in other files need a manual swap to `Usage` × `Width`.
