# `<minis-promo-card>` — AI Agent Reference

> **Beta.** Built 2026-12-04 (plan `todo-plans/002-deal-card-and-promo-card.md`, phase 2). Visuals may still change; the API is the contract.

**Custom element**: `minis-promo-card`
**Package**: `@minis/components`
**Figma**: [Promo Card](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-409) (page `↳ Banners, Cards`)
**Sits next to**: [`<minis-deal-card>`](./deal-card.md)

---

## Purpose

A campaign banner that takes a Deal Card's place in a **listing** row: a photo with the campaign name on a cog-shaped badge, then a title and a short description. Production calls it `.campaign`.

**Listings only, never carousels** (owner, 2026-12-04). There is no `usage` attribute.

It uses the same spacing as `<minis-deal-card usage="list">` (vol. 3, 2026-12-08: 8px between title and description, 8px text inset at both widths), so in a row the photos and titles line up. Density follows **the card's own width** (container query, not the viewport):

| Card width | Figma `Width` | Title | Photo | Text inset |
|---|---|---|---|---|
| ≥ 400px | `wide` | 18px (Heading/md) | rounded 12px | 8px left / right |
| < 400px | `narrow` | 16px (Heading/sm) | full-bleed, square corners | 8px left / right |

The photo always spans the card. The spacing tokens are fixed (Figma `.Components` → `Promo-card/*`), never the responsive `--spacing-layout-*` scale. The card owns **no outer spacing**. The photo is always 2:1 (`object-fit: cover`).

---

## API

| Attribute | Type | Default | Description |
|---|---|---|---|
| `theme` | `"pink" \| "brand" \| "yellow" \| "summer" \| "green" \| "blue"` | `"pink"` | Badge colour (`--color-branding-*`). Headline text is white on pink / green / blue and dark blue on brand / yellow / summer — the same pairs as `<minis-page-header>`. Figma has `pink` only. |
| `href` | `string` | `""` | Campaign URL. The whole card becomes one `<a>`. Without it, plain content. |
| `heading-level` | `number` | `3` | `aria-level` of the title (2–6). |

There is **no `width` attribute**: Figma `Width` is the 400px container query.

### Slots

| Slot | Content |
|---|---|
| `image` | `<img>` / `<picture>`, cropped to 2:1 |
| `headline` | Campaign name on the badge, brand font, uppercase. Short; `<br>` for line breaks. Without it, no badge. |
| `title` | Card title (rendered as a heading) |
| `description` | One or two sentences, or the offer count ("128 nabídek") |

### Tokens

| Token | Value |
|---|---|
| `--promo-card-image-radius` | `var(--border-radius-lg)` (12px) |
| `--promo-card-texts-gap` | `var(--linear-sp-linear-2)` (8px, title ↔ description) |
| `--promo-card-title-padding-top` | `var(--linear-sp-linear-1)` |
| `--promo-card-inset` | `var(--linear-sp-linear-2)` (8px, text inset at both widths) |
| `--promo-card-headline-padding-x` / `-y` | `var(--linear-sp-linear-4)` / `var(--linear-sp-linear-3)` |
| `--promo-card-title-text` | `var(--color-text-primary)` |
| `--promo-card-description-text` | `var(--color-text-secondary)` |

The badge geometry (66% wide, −10% / −40% offset) and the headline size `clamp(20px, 7.4cqi, 48px)` are production's values; the headline uses `--typography-font-family-brand`, `--typography-brand-weight`, `--typography-line-height-110`, `--typography-spacing-3`.

## Example

```html
<minis-promo-card href="/kampan/last-minute">
  <img slot="image" src="last-minute.webp" alt="">
  <span slot="headline">Last minute<br>pobyty<br>se slevou</span>
  <span slot="title">Klikněte a jeďte třeba hned. Tady mají volno.</span>
  <span slot="description">Prázdný diář? Užijte si spontánní únik z každodenní rutiny.</span>
</minis-promo-card>
```

In a listing, put it in the same grid as the Deal Cards; give both the same column width.

**Equal heights:** the card fills its host's height, so in a grid or flex row with the default `align-items: stretch` it is as tall as the Deal Cards next to it. The photo and title stay level with theirs; the spare height goes under the description. Don't set `align-items: start` on the row. Outside a stretching parent it keeps its own height (306 / 292px).

## Don'ts

- Don't use it in a carousel or a card-grid track — listings only.
- Don't wrap it in a link or put links / buttons inside — the card renders the link itself.
- Don't add padding for the page gutter — the parent owns it.
- Don't bake the headline into the image — it is live text.

## Open points (beta)

Tracked in `todo-plans/002-deal-card-and-promo-card.md`.

- **Themes in Figma:** Figma has the pink badge only; the other five themes come from production's campaign colour schemes.
- **Dark text on light themes** is the primitive `--color-blue-25` (no semantic token yet), as in `<minis-page-header>`.
- **Headline text style:** the Figma headline has no brand text style (Kensington can't be scripted); its letter spacing is 0.32%, the code uses `--typography-spacing-3` (3%) like Page Header.
