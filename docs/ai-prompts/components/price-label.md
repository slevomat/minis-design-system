# `<minis-price-label>` — AI Agent Reference

> **Beta.** Built for [`<minis-deal-card>`](./deal-card.md); whether it is reused elsewhere is plan 002 question 4.

**Custom element**: `minis-price-label` · **Package**: `@minis/components`
**Figma**: [`_Price Label`](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6567-492) (page `↳ Banners, Cards`), used inside the [Deal Card](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-768).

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
| `size` | `"sm" \| "md"` | `"md"` | Figma `Size` (`sm` 30px, `md` 38px tall). Inside a deal card the card sets it. |
| `original-label` | `string` | `"Původní cena"` | Screen-reader text read before the original price (a strikethrough alone is not announced). |

| Slot | Content | Figma |
|---|---|---|
| default | Current price, 16px semibold | `Price` |
| `original` | Original price, use `<s>`; filled → sale look | `Content` `Price` ↔ `Sale` |
| `stay` | Stay configuration + optional icon; empty → price only | `Just Price` / `Just Sale` |
| `stay-short` | Shorter stay text shown at `size="sm"` (carousels); falls back to `stay` | — |

Figma `Highlight` / `Reverse` are not in v1 (plan 002 question 11).

## Tokens

`--price-label-surface` (`--color-feedback-info`), `--price-label-text` (`--color-interaction-primary-accent`), `--price-label-stay-surface` (`--color-surface-primary`), `--price-label-stay-border` / `--price-label-stay-text` (`--color-feedback-info`), `--price-label-border-radius` (8px, outer corners), `--price-label-padding-x` (8px), `--price-label-padding-y` (8px), `--price-label-sm-padding-y` (4px), `--price-label-gap` (4px), `--price-label-stay-gap` (2px), `--price-label-icon-size` (16px).
