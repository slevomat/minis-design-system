# `<minis-price-label>` — AI Agent Reference

> **Beta.** A part of [`<minis-deal-card>`](./deal-card.md).

> **Deal Card only.** Use `<minis-price-label>` only in the `labels` slot of a `<minis-deal-card>`. Never put it on its own: not in page headers, tables, banners, checkout or a hand-built card. A price or discount shown outside a deal card is not a Mini*S component yet, so say so and ask instead of reaching for this one (owner's decision, 2026-12-04). The card sets `size` for you; don't set it inside a card.

**Custom element**: `minis-price-label` · **Package**: `@minis/components`
**Figma**: [`_Price Label`](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6567-492) (page `↳ Banners, Cards`), a hidden component (not published on its own), only inside the [Deal Card](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-768).

## Purpose

The blue price label: current price, optionally the struck-through original price (the sale look), and an outlined stay segment ("1 noc / 2 os.").

```html
<minis-price-label>5 960 Kč<span slot="stay">1 noc / 2 os.</span></minis-price-label>

<minis-price-label>
  2 190 Kč
  <s slot="original">2 390 Kč</s>
  <span slot="stay">1 noc / 2 os. <minis-icon name="circle-info-fill"></minis-icon></span>
  <span slot="stay-short">1 noc</span>
</minis-price-label>
```

## API

| Attribute | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md"` | `"md"` | Figma `Size` (`sm` 30px, `md` 40px tall). Inside a deal card the card sets it. |
| `original-label` | `string` | `"Původní cena"` | Screen-reader text read before the original price (a strikethrough alone is not announced). |

| Slot | Content | Figma |
|---|---|---|
| default | Current price, semibold: 18px / 133% at `md` (Figma Heading/md), 16px / 138% at `sm` (Heading/sm). Fixed sizes, not the responsive heading scale. | `Price` |
| `original` | Original price, use `<s>`; filled → sale look | `Content` `Price` ↔ `Sale` |
| `stay` | Stay configuration + optional icon; empty → price only | `Just Price` / `Just Sale` |
| `stay-short` | Shorter stay text shown at `size="sm"` (carousels); falls back to `stay` | — |

Figma `Highlight` / `Reverse` are not in v1 (plan 002 question 11).

## Tokens

`--price-label-surface` (`--color-feedback-info`), `--price-label-text` (`--color-interaction-primary-accent`), `--price-label-stay-surface` (`--color-surface-primary`), `--price-label-stay-border` / `--price-label-stay-text` (`--color-feedback-info`), `--price-label-border-radius` (8px, outer corners), `--price-label-padding-x` (8px), `--price-label-padding-y` (8px), `--price-label-sm-padding-y` (4px), `--price-label-gap` (4px), `--price-label-stay-gap` (2px), `--price-label-icon-size` (16px).

## Open points (beta)

Tracked in `todo-plans/002-deal-card-and-promo-card.md`.

- **Deal Card only** for now (owner, 2026-12-04).
- **Figma `Highlight` / `Reverse`** variants have no attribute in v1 (question 11).
- **Dark mode:** the label follows the Figma bindings, with low contrast on the fixed blue surface. Needs a design decision.
