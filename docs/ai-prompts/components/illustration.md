# Illustration — AI Prompt Reference

**Beta.** [Illustrations docs card in MiniS DS ↗](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6490-1026) · library components live in MiniS DS, page `↳ Illustrations` (`6486:3063`), each the first illustration in its `<Name> – animace` section (`email` is still only in the designer's WIP file `9xKbc2sMwDZS1Tq9Thg5zu`, `3129:3056`).

A static illustration from the Slevomat library: 16 pieces, each optionally on the brand cog. Purely
visual — no slots, no events. Decorative unless you give it a `label`. When to use one, and the rules
for motion, are in [Illustrations](../illustrations.md).

---

## Quick Copy-Paste Prompt

```
Empty state, full screen (224 px, cog on top):
<minis-illustration name="no-internet" size="xl" cog="top"></minis-illustration>

Bottom sheet with a key action (120 px):
<minis-illustration name="gift" size="lg" cog="top"></minis-illustration>

Dashboard card (64 px, never a cog at this size):
<minis-illustration name="calendar" size="sm"></minis-illustration>
```

---

## API

### Element

`<minis-illustration>`

### Properties / Attributes

| Attribute | Type | Default | Description |
|---|---|---|---|
| `name` | see the list below | `'lightbulb'` | Which illustration |
| `size` | `'sm' \| 'md' \| 'lg' \| 'xl'` | `'md'` | Width of the whole illustration, cog included: sm 64 · md 96 · lg 120 · xl 224 px |
| `cog` | `'none' \| 'top'` | `'none'` | Brand cog: none (frame 400 × 400) or a 360 px cog above the drawing (frame 400 × 457). `'centred'` is **deprecated** — the centred-cog version was dropped on 2026-12-08; it still parses but renders as `top` |
| `label` | `string` | `''` | Accessible name. Empty = decorative (`aria-hidden`); set = `role="img"` |

**Names:** `lightbulb` · `map` · `compass` · `heart` · `heart-blue` · `coins` · `suitcase` · `bell` ·
`calendar` · `gift` · `lock` · `no-internet` · `feedback` · `cart` · `email` · `rate-app`.

### CSS custom properties

| Property | Default | Description |
|---|---|---|
| `--illustration-size` | from `size` | Width; set it for a size between the steps. Overrides `size` |
| `--illustration-cog-color` | the piece's `-95` tint | Cog fill. Each piece picks the tint of its main colour: `--color-yellow-95` (lightbulb, compass, coins, bell, lock, email), `--color-blue-95` (heart-blue, suitcase, calendar, no-internet, feedback, cart, rate-app), `--color-red-95` (heart, gift), `--color-green-95` (map). Override only on a background where the tint disappears |

### Slots / Events

None.

---

## Sizes and the cog

| Where | `size` | `cog` |
|---|---|---|
| Full screen: empty states, offline, password change, onboarding | `xl` (224) | `top` |
| Bottom sheet with a key action | `lg` (120) | `top` |
| Light bottom sheet (rating) | `md` (96) | `top` |
| Dashboard card | `sm` (64) | `none` |

Cog **yes** on full screens, in bottom sheets, and when the illustration stands alone on white or light
grey. **No** at 64 px and smaller, on colour or photo backgrounds, in rows of illustrations, and next
to another brand object (`<minis-badge>`, a checkmark).

Never make the illustration bigger than the text and the button it accompanies.

---

## Accessibility

Most illustrations repeat what the heading says, so they stay decorative. Give `label` only when the
picture carries meaning the text doesn't (e.g. an illustration standing alone as a status).

```html
<minis-illustration name="no-internet" size="xl" cog="top"></minis-illustration>
<h2>You're offline</h2>
```

---

## Adding a piece

Not by hand. A new illustration is drawn with `/minis:illustration`, handed in as a proposal and moved
into the library by the illustration designer. Once it is a library component:

1. Export it as SVG (Figma MCP `download_assets`, format `svg`) and read the component's
   `absoluteBoundingBox` and `absoluteRenderBounds` — the export starts at the render bounds.
2. `python3 -I packages/components/scripts/illustration-svg.py <export.svg> <name> <dx> <dy> packages/components/src/components/illustration/svg`
   with `dx` / `dy` = frame x/y − render bounds x/y (0 when nothing reaches outside the frame).
3. Register it in `illustration-registry.ts` (cog tint, cog-on-top x — from
   `plugins/minis/skills/illustration/references/library.md`), add it to the `IllustrationName` union
   and to `illustration.figma.ts`, then log it in both changelogs.

---

## Not yet

- **Motion.** The approved animations (Figma Motion, `/minis:animate`) come to code later, with Reduce
  Motion support. Until then the component is static — the same picture as an animation's last frame.
- **Dark mode.** The drawings are made for light surfaces; the cog tints are not remapped in dark mode.
