# Breadcrumbs — `<minis-breadcrumbs>` + `<minis-breadcrumbs-item>`

The trail from the home page to the current page, as on production's deal detail and listing pages
(`app/ui/_breadcrumb.latte`, `app/stylus/components/_breadcrumb.styl`). An optional `action` slot
holds one trailing control — on a deal detail, the "Uložit" save toggle.

**Figma**: [breadcrumbs](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6898-1032) ·
[breadcrumbs-item](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6898-1031) (Navigations page).
In the `page template/deal detail` it fills the Breadcrumbs slot.

**Storybook**: Components → Navigations → Breadcrumbs.

## Usage

```html
<minis-container>
  <minis-breadcrumbs>
    <minis-breadcrumbs-item href="/cestovani">Cestování</minis-breadcrumbs-item>
    <minis-breadcrumbs-item href="/cestovani/wellness">Wellness pobyty</minis-breadcrumbs-item>
    <minis-breadcrumbs-item>Hotel Marvelous</minis-breadcrumbs-item>

    <!-- optional: one trailing control -->
    <minis-tag slot="action" variant="toggle" in-color>
      <minis-icon slot="icon" name="heart" size="20"></minis-icon>
      Uložit
    </minis-tag>
  </minis-breadcrumbs>
</minis-container>
```

- First item first (production starts at the top category, not "Home"), **current page last**.
- The **last item is always the current page**: plain text with `aria-current="page"`, even if you
  give it an `href`.
- Put the breadcrumbs inside `<minis-container>`: below desktop the trail runs into the container
  padding (`--breadcrumbs-bleed` = `--container-padding`).
- The save toggle swaps its icon itself only if you listen for `toggle` (`heart` ↔ `heart-fill`),
  see `tag.md`.

## API

### `<minis-breadcrumbs>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `label` | `string` | `'Drobečková navigace'` | Accessible name of the `<nav>` landmark |

| Slot | Purpose |
| --- | --- |
| (default) | `<minis-breadcrumbs-item>` elements |
| `action` | One trailing control, e.g. `<minis-tag variant="toggle">`. Reflects `has-action` on the host |

### `<minis-breadcrumbs-item>`

| Prop | Type | Default | Description |
| --- | --- | --- | --- |
| `href` | `string` | `''` | Link target. Ignored on the current (last) item |
| `first`, `current` | `boolean` | — | Set by the parent (no chevron on the first, current page on the last). Never write them yourself |

CSS parts: `link` (the `<a>`), `current` (the current-page `<span>`).

## Behaviour

| Width of the breadcrumbs | Behaviour |
| --- | --- |
| < 944px (viewport < 1008px in a container) | One line that scrolls sideways (no scrollbar), bleeding into the container padding. Starts **scrolled to the end** so the current page shows; edges with more to scroll fade into `--color-background` |
| ≥ 944px (desktop) | The trail wraps, no bleed, no fades |

The switch is a container query on the component's own width (944 = 1008 − 2 × 32px container
padding), per the "two responsive mechanisms" rule.

## Tokens

| Token | Value | Production |
| --- | --- | --- |
| `--breadcrumbs-text` | `var(--color-text-primary)` | `.u-text-black`: `$color-text-primary` |
| `--breadcrumbs-separator` | `var(--color-text-secondary)`, dark `var(--color-grey-70)` | `.u-text-grey`: `light-dark($color-grey-50, $color-grey-70)` |
| `--breadcrumbs-fade` | `var(--color-background)` | `#fff` / `$color-dark-background` |
| `--breadcrumbs-gap` | `var(--linear-sp-linear-2)` (8px) | chevron `margin 0 8px` |
| `--breadcrumbs-separator-size` | `var(--pixel-px-10)` | icon-font chevron, `font-size 10px` |
| `--breadcrumbs-item-padding-y` | `var(--linear-sp-linear-3)` (12px) | `padding 12px 0` |
| `--breadcrumbs-line-height` | `var(--pixel-px-24)` | `line-height 24px` |
| `--breadcrumbs-bleed` | `var(--container-padding)` | scroller margins −8 / −16px |

Text is `--typography-size-sm` (14px) regular. Links underline on hover and focus (production
`.u-link-reverse-decoration`), focus also shows a `--color-border-focus` ring.

**The chevron differs from the semantic token in dark mode on purpose.** Production draws it with
`.u-text-grey`, whose dark value (grey-70) is not `text-secondary` (grey-60), so
`--breadcrumbs-separator` carries its own dark override. Figma binds `Color/Text/secondary` (its
component variables have one mode), so the dark chevron in Figma is a shade off; the docs card
roadmap tracks it. The text needs no override: production uses `$color-text-primary` since
2026-12-21 ([issue 46](https://github.com/slevomat/minis-design-system/issues/46)).

## Differences from production

- Separator is the `arrow-right` icon at 10px, not the icon-font glyph `\e900`.
- The current page is never a link (production keeps an `<a>` without underline when the last
  category has a URL).
- The save toggle is `<minis-tag variant="toggle" in-color>` in the `action` slot on every width.
  Production shows a secondary button "Uložit / Uloženo" on desktop and moves a round favourite
  button onto the gallery on mobile.
- No employee "bubble info" slot (staff-only on production).
- The scroll fades only fade (opacity); production also scales them.

## Copy-paste prompt

> Add breadcrumbs with `<minis-breadcrumbs>` inside `<minis-container>`: one
> `<minis-breadcrumbs-item href>` per level, the current page last without `href`. On a deal
> detail put the save toggle in the `action` slot:
> `<minis-tag slot="action" variant="toggle" in-color><minis-icon slot="icon" name="heart"></minis-icon>Uložit</minis-tag>`.
> Never hand-roll a `<nav>` with `›` characters.
