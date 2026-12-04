# `<minis-sale-label>` — AI Agent Reference

> **Beta.** A part of [`<minis-deal-card>`](./deal-card.md).

> **Deal Card only.** Use `<minis-sale-label>` only in the `labels` slot of a `<minis-deal-card>`. Never put it on its own: not in page headers, tables, banners, checkout or a hand-built card. A price or discount shown outside a deal card is not a Mini*S component yet, so say so and ask instead of reaching for this one (owner's decision, 2026-12-04). The card sets `size` for you; don't set it inside a card.

**Custom element**: `minis-sale-label` · **Package**: `@minis/components`
**Figma**: [`_Sale Label`](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6567-429) (page `↳ Banners, Cards`), a hidden component (not published on its own), only inside the [Deal Card](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-768).

## Purpose

The orange discount / urgency label. A filled main segment, optionally followed by an outlined `detail` segment. Figma `Content` = which slots you fill:

| Figma `Content` | Markup |
|---|---|
| `Sale` | `<minis-sale-label>- 8 %</minis-sale-label>` |
| `Sale Countdown` | `<minis-sale-label>Až 15 %<span slot="detail">do 23. března</span></minis-sale-label>` |
| `Sale Countdown Urgent` | `<minis-sale-label>Až 30 %<span slot="detail">Koupit do 23:12:22 <minis-icon name="circle-info-fill"></minis-icon></span></minis-sale-label>` |
| `Sale Last Minute` / `First Minute` | `…<span slot="detail">Last minute</span>` |
| `Bundle` | `<minis-sale-label>Výhodný balíček</minis-sale-label>` |

Countdown text is static — the page renders and updates it.

## API

| Attribute | Type | Default | Description |
|---|---|---|---|
| `size` | `"sm" \| "md"` | `"md"` | Figma `Size` (`sm` 27px, `md` 31px tall). Inside a deal card the card sets it. |

| Slot | Content |
|---|---|
| default | Main segment text |
| `detail` | Second segment; empty → single segment with all corners rounded |

## Tokens

`--sale-label-surface` (`--color-feedback-warning`), `--sale-label-text` (`--color-text-primary`), `--sale-label-detail-surface` (`--color-surface-primary`), `--sale-label-detail-border` (`--color-feedback-warning`), `--sale-label-border-radius` (8px, outer corners), `--sale-label-padding-x` (8px), `--sale-label-padding-y` (6px), `--sale-label-sm-padding-y` (4px), `--sale-label-gap` (2px), `--sale-label-icon-size` (16px). Text: 14px semibold, line-height 138%.

## Open points (beta)

Tracked in `todo-plans/002-deal-card-and-promo-card.md`.

- **Deal Card only** for now (owner, 2026-12-04). A sale badge anywhere else needs a design decision first.
- **Dark mode:** the text uses `--color-text-primary`, which turns light in dark mode while the orange surface stays: low contrast. Needs a design decision.
- **Countdown is static text** (question 7); a live timer would be additive.
