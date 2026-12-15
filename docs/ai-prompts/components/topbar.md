# Topbar Component — AI Prompt Reference

## Component Overview

**Tag:** `<minis-topbar>` (Figma: **TopBar**)
**Description:** The top bar is meant to be used at the top of any Slevomat web page or vibe-coded app — both purposes have their own variant. On the website it is logo, search and actions; in a vibe-coded app it is the logo and the app name, side by side on the left, plus optional app-level actions (typically a toggle group) on the right. It sits above `<minis-navigation>` and `<minis-page-header>`.

> **Naming.** The tag was `<minis-header>` until 2026-03-20, when it was renamed to `<minis-topbar>` so it would not be confused with `<minis-page-header>` (the hero). The Figma component followed on 2026-08-07 (*Header* → *TopBar*), so both sides now use the same name.

> **Every Mini*S page has one.** Whatever you vibe-code — prototype, internal tool, client app — it opens with `<minis-topbar>` on a `var(--color-background)` page. See [principles.md](../principles.md#every-prototype-starts-with-the-background-token-and-a-topbar).

### Variants — one per place it is used

| `variant` | Used for | Layout |
|---|---|---|
| `web` (default) | The Slevomat website | Logo, optional search, action buttons on the right — shortcuts, account, cart |
| `vibe-apps` | Vibe-coded apps and prototypes built on this design system | Logo, then the app's own name (`app-name`) beside it on the **left**; optional `actions` on the **right**, typically a toggle group of icon-only `<minis-tag variant="toggle">`. No search. |

---

## Figma

- Component set: `5156:9287` (variant property `Property 1` = `web` \| `vibe-apps`)
- File: `mfiAVMWkxiBRGnegjqLMNW`
- URL: https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5156-9287

---

## Component files

| File | Purpose |
|---|---|
| `packages/components/src/components/topbar/topbar.ts` | Lit component |
| `packages/components/src/components/topbar/topbar.styles.ts` | Scoped CSS |
| `packages/components/src/components/topbar/topbar.stories.ts` | Storybook stories |
| `packages/components/src/components/topbar/topbar.figma.ts` | Figma Code Connect |

---

## API

### Attributes

| Attribute | Type | Default | Description |
|---|---|---|---|
| `variant` | `'web' \| 'vibe-apps'` | `'web'` | Where the header is used. Reflected. |
| `app-name` | `string` | `''` | App name shown on the left, next to the logo. **`vibe-apps` only** — ignored in `web`. |

### Slots

| Slot | Description |
|------|-------------|
| `logo` | Brand logo (left) — an inline `<svg>` whose shapes use `fill="currentColor"`, max-height 30px. The topbar colours it (see **Logo colour**) |
| `search` | Optional search field, **`web` variant only**. The design system has no input component yet, so nothing is rendered for you — slot your own. The slot reserves no width while it is empty. |
| `actions` | Right-side actions. `web`: several `<minis-button>` elements (shortcuts, account, cart). `vibe-apps`: app-level controls, typically a toggle group — icon-only `<minis-tag variant="toggle">` with a `label` on each icon. Empty by default in both. |

### CSS Custom Properties

| Token | Default | Description |
|-------|---------|-------------|
| `--topbar-height` | `64px` | Minimum bar height (`min-height`, so tall slotted content grows it) |
| `--topbar-logo-gap` | `16px` | Space after the logo |
| `--topbar-search-width` | `300px` | Search slot width (shrinks on narrow bars) |
| `--topbar-search-gap` | `48px` | Space between search and the actions group |
| `--topbar-actions-gap` | `10px` (`web`), `--linear-sp-linear-2` 8px (`vibe-apps`) | Gap between action items |
| `--topbar-app-name-gap` | `--linear-sp-linear-4` (16px) | Space between the logo group and the app name (`vibe-apps`) — on top of `--topbar-logo-gap`, so 32px from the logo artwork |
| `--topbar-app-name-size` | `--typography-heading-lg-size` | App name font size (`vibe-apps`) |
| `--topbar-app-name-color` | `--color-text-primary` | App name colour (`vibe-apps`) |

### CSS shadow parts

`topbar`, `logo`, `app-name` (`vibe-apps`), `search` (`web`), `actions`

---

## Placement

```
<minis-topbar>          ← this component (Figma: TopBar)
<minis-navigation>      ← main category navigation
<minis-page-header>     ← hero, first content element
… rest of the page …
```

The topbar is **layout-neutral**: no background and no max-width of its own. Wrap it in `<minis-container>` (or your own full-bleed white band) to get the page's 1240px measure and responsive padding. `<minis-page-header>`, by contrast, is full-bleed and must stay *outside* the container.

---

## Usage Examples

### Web — logo, search and actions

```html
<minis-container>
  <minis-topbar variant="web">
    <svg slot="logo" viewBox="0 0 124 30" width="124" height="30" role="img" aria-label="Slevomat"><!-- logo paths, fill="currentColor" --></svg>
    <input slot="search" type="search" aria-label="Hledat" placeholder="Co potřebujete nalézt?" />
    <minis-button slot="actions" variant="tertiary" size="sm">
      <minis-icon slot="icon" name="heart-fill" size="16"></minis-icon>
      Oblíbené
    </minis-button>
    <minis-button slot="actions" variant="tertiary" size="sm">
      <minis-icon slot="icon" name="stick" size="16"></minis-icon>
      Neoblíbené
    </minis-button>
    <minis-button slot="actions" variant="cta-buy" size="sm">
      <minis-icon slot="icon" name="cart-fill"></minis-icon>
      Košík
    </minis-button>
  </minis-topbar>
</minis-container>
```

### Vibe apps — logo, app name, optional toggle group

Logo and app name on the left; the `actions` slot on the right takes app-level controls, typically a small toggle group (view mode, light/dark). Keep it to a few icon-only toggles — no search field, no user menu, no primary CTA; those belong in the page body.

```html
<minis-container>
  <minis-topbar variant="vibe-apps" app-name="My app">
    <svg slot="logo" viewBox="0 0 124 30" width="124" height="30" role="img" aria-label="Slevomat"><!-- logo paths, fill="currentColor" --></svg>
  </minis-topbar>
</minis-container>
```

With a toggle group on the right (keep one option pressed; release the others in the `toggle` handler):

```html
<minis-container>
  <minis-topbar variant="vibe-apps" app-name="My app">
    <svg slot="logo" viewBox="0 0 124 30" width="124" height="30" role="img" aria-label="Slevomat"><!-- logo paths, fill="currentColor" --></svg>
    <minis-tag slot="actions" variant="toggle" icon-only pressed>
      <minis-icon slot="icon" name="sun" label="Světlý režim"></minis-icon>
    </minis-tag>
    <minis-tag slot="actions" variant="toggle" icon-only>
      <minis-icon slot="icon" name="moon" label="Tmavý režim"></minis-icon>
    </minis-tag>
  </minis-topbar>
</minis-container>
```

### Combined with navigation (typical page layout)

```html
<minis-container>
  <minis-topbar>
    <svg slot="logo" viewBox="0 0 124 30" width="124" height="30" role="img" aria-label="Slevomat"><!-- logo paths, fill="currentColor" --></svg>
    <minis-button slot="actions" variant="cta-buy">
      <minis-icon slot="icon" name="cart-fill"></minis-icon>
      Košík
    </minis-button>
  </minis-topbar>
  <minis-navigation variant="main-nav">
    <minis-navigation-item href="/" active>Home</minis-navigation-item>
    <minis-navigation-item href="/deals">Deals</minis-navigation-item>
  </minis-navigation>
</minis-container>
```

---

## Design Notes (from Figma)

- Bar height is 64px (`min-height`), background is `--color-surface-primary` on the band that wraps it
- Logo area has 16px right padding; the logo itself is 124×30
- **Logo colour** is `--color-interaction-primary-surface` — `#006eb9` light, `#00b2e5` dark, and the schema's colour in other schemas — exactly as production (`.logo--mask`, `$color-interaction-primary-surface`) and Figma (`.logo-slevomat`, bound to `Color/Interaction/primary/default/surface`). The topbar sets it as `color` on the logo area (override: `--topbar-logo-color`), so an inline SVG with `fill="currentColor"` gets it in every mode. **Never hardcode the logo colour** and never slot a coloured logo file as `<img>`: a fixed fill is right in one mode only (the old `#00B2E5` artwork was the dark-mode colour on a light page). Need a file? Use it as a CSS mask painted with the token, as production does.
- Right-side buttons use `variant="tertiary" size="sm"` for secondary actions (Oblíbené, Neoblíbené) and `variant="cta-buy"` for the cart button
- Icons in tertiary buttons use `size="16"` (sm button size)
- Actions gap is 10px
- `vibe-apps` is logo + app name on the left and an **Actions** slot on the right (Figma default: a sun/moon `tag/toggle` icon-only pair, 8px apart) — no search, no avatar. The toggles don't group themselves: release the others in your `toggle` handler, as the *Vibe apps — with a toggle group* story does
- `vibe-apps` app name: **left-aligned**, directly after the logo — 32px from the logo artwork (the logo's own 16px right padding + a 16px gap). Heading/lg — `--typography-heading-lg-size` (20px → 24px at ≥768px), `--typography-weight-semibold`, line-height 1.25, letter-spacing −1% (`--typography-spacing-n1`, `-0.01em`)
- The search field in the Figma frame is a **screenshot of the live site**, not a design-system component (Roboto italic, hardcoded black border) — do not copy its styling. Slot a real input and style it with the DS tokens.
- The avatar + credit pill in the Figma frame are likewise a pasted screenshot; build them from `<minis-button>` / your own markup in the `actions` slot.

---

## Known gaps (from the Figma roadmap, 2026-08-07)

- **The `web` variant is not yet fully aligned with production.** Treat it as the design-system approximation of the live Slevomat header, not a pixel-accurate copy.
- **No breakpoint variants yet.** Both variants are desktop layouts — there is no mobile/`xs` arrangement in Figma or in code, so the bar simply stays a single row and its contents shrink. Don't invent a mobile layout; wait for the Figma variants.

---

## Accessibility

- The topbar is a structural wrapper — add `role="banner"` or use a `<header>` element around it for landmark navigation.
- Logo should have meaningful `alt` text.
- Give the slotted search input an `aria-label` (or a visually hidden `<label>`) — the placeholder is not a label.
- In `vibe-apps` the app name renders as a `<span>`, not a heading, so it does not compete with the page's `<h1>`.

---

**Last updated:** 2026-08-11
