# Stepper

Production's **dynamic counter** (slevomat `app/stylus/_dynamic-counter.styl`,
`app/ui/Product/_dynamicCounter.latte`, `app/js/input/dynamic-counter.ts`) on Mini*S tokens: a number
field between a − and a + button, for counts — persons and rooms in travel deals, pieces of goods,
items in the cart.

- Custom element: `<minis-stepper>`
- Source: `packages/components/src/components/stepper/` — subclass of `MinisFormField`
  (`components/field/form-field.ts`), so label, description, error, form association and validity work
  exactly as in [Input](./input.md).
- Figma: [`stepper` component set, node 6929:1666](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-1666) on the 📁 Inputs page (`State` = `default | at-min | at-max | disabled`
  × `Layout` = `stacked | one-line`, text property `Label`)
- Storybook: *Components → Inputs → Stepper*
- Plan: `todo-plans/036-inputs-from-production.md` (session 7)

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `value` | string | `""` → `min` or `0` | Current value. Always normalised to a number between `min` and `max` (production `validateCount`). Submitted under `name`. |
| `min` / `max` | number | — | Limits. Unset = no limit. At a limit the matching button turns grey. |
| `step` | number | `1` | Change per ± click or arrow key. |
| `layout` | `stacked \| one-line` | `stacked` | `one-line` = production `--one-line` (travel persons): label beside the counter, 48 px field, full width up to 360 px. |
| `input-width` | `narrow \| default \| wide` | `default` | Field width: 44 px (rooms), 80 px (cart), 142 px (open-voucher term, production `--wide`). Ignored in `one-line`. For a fluid field (production `--goods`) set `--stepper-input-width` on the element. |
| `unit` | string | — | Count text while the field isn't focused: `unit="ks"` → "2 ks" (production `countText`). Focusing shows the bare number for editing. |
| `formatValue` | `(value: number) => string` | — | JS property. Richer count text ("3 noci"); wins over `unit`. Also the field's `aria-valuetext`. |
| `max-hint` | string | — | Shown for 2 s in the description area when + is pressed at `max` (production's max-count tooltip). Announced through `role="status"`. |
| `label`, `description`, `error` | string | — | Field anatomy, with slots — see [Input](./input.md). |
| `name`, `required`, `disabled`, `readonly` | — | — | As in Input. `disabled` dims the whole counter to 50 % (production `.s-disabled`). |
| `size` | `md \| lg` | `md` | Only the number's font size: `md` 16 px → 14 px from 1008 px, `lg` always 16 px. The counter is always 40 px tall (production uses `.input--big`). |
| `decrement-label` / `increment-label` | string | `Decrease` / `Increase` | Accessible names of the buttons — localise them (`Ubrat` / `Přidat`). |
| `aria-label` | string | — | For a counter without a visible label (production `isLabelVisible => false` in the cart and on goods). |

Methods: `stepUp()`, `stepDown()`, plus the Input form API (`checkValidity()`, `reportValidity()`,
`focus()`…). Getter `valueAsNumber`. Host attributes `at-min` / `at-max` reflect the limits (for styling
and tests).

### Behaviour

- **± buttons** change the value by `step` and fire `input` + `change`. At a limit they stay clickable
  but grey (`aria-disabled="true"`), so + at `max` can show `max-hint` — production keeps them clickable
  for the same reason. They are out of the tab order (`tabindex="-1"`); keyboard users step with arrows.
- **Keyboard** on the field: Arrow Up / Down step, Home / End jump to `min` / `max`, Escape reverts what
  was typed, Enter or blur commits.
- **Typing** is free until committed; then the number is clamped to `min`…`max`, and anything that
  isn't a number reverts to the last value (production `handleInputActivation` + `input-type-number.ts`).
- **Mouse wheel** over a focused field blurs it, so scrolling the page never changes a count
  (production `input-type-number.ts`).
- **Events**: `input` on every keystroke and step; `change` when a new value is committed.

### CSS parts

`label`, `control` (the native `<input type="number">`), `control-wrap`, `decrement`, `increment`,
`display` (the count text), `description`, `error-message`, `hint`.

## Usage

```html
<!-- Cart: no visible label -->
<minis-stepper aria-label="Počet kusů" name="count" value="1" min="1" max="10" unit="ks"
  max-hint="Víc kusů objednat nelze." decrement-label="Ubrat" increment-label="Přidat"></minis-stepper>

<!-- Travel persons -->
<minis-stepper layout="one-line" label="Dospělí" name="adults" value="2" min="1" max="6"></minis-stepper>
<minis-stepper layout="one-line" label="Děti" name="children" value="0" min="0" max="4"></minis-stepper>

<!-- Rooms -->
<minis-stepper label="Počet pokojů" input-width="narrow" value="1" min="1" max="4"
  description="Pro 2 dospělé doporučujeme 1 pokoj."></minis-stepper>
```

- Use it for small whole-number counts with obvious limits. For free numbers (a price, a postcode) use
  `<minis-input type="number">`.
- Always give `min` (and `max` when stock or capacity limits it) and a `max-hint` explaining *why* the
  limit is there — never just a grey button.
- Spacing around it is the page's job (production's `.dynamic-counter` margins 16 / 24 px aren't part
  of the component).

## Why the buttons aren't `<minis-button>`

The counter needs square inner corners with shared borders (only the outer corners are rounded, the
field draws the inner edges), a fixed 44 px width, a grey at-limit look that stays clickable, and no
hover shadow. `<minis-button>` rounds all four corners and has none of the rest, so the ± buttons are
plain `<button>`s styled with `--stepper-button-*` tokens.

## Tokens

The number field reuses `--input-*` (border, hover, focus, invalid, surface, value, font size,
radius). Without production's inset shadow and glows: the stepper sets `--input-shadow`,
`--input-focus-shadow` and `--input-invalid-shadow` to `none` on its host, so focus and error are a
border colour only (production `.dynamic-counter__input { box-shadow: none }`).

New (2026-12-16):

| Token | Value | Production |
|---|---|---|
| `--stepper-height` | `var(--pixel-px-40)` | buttons 40 px, field `.input--big` |
| `--stepper-button-width` | `var(--pixel-px-44)` | `width 44px` |
| `--stepper-button-border` | `var(--color-border)`; dark `var(--color-border-subtle)` | grey-80 #cbccce / grey-50 #6b6b70 |
| `--stepper-button-surface` | `var(--color-interaction-secondary-surface)` | `.button--secondary` #fff / #51585d |
| `--stepper-button-hover-surface` | `var(--color-interaction-secondary-hover-surface)` | #e6f7fc / #363b3e |
| `--stepper-button-accent` | `var(--color-text-accent-link)` | `$color-text-accent-link` |
| `--stepper-button-font-size` | `var(--typography-size-xl)` (20 px) | `font-size 20px` |
| `--stepper-button-font-weight` | `var(--typography-weight-bold)` | `$font-weight-bold` |
| `--stepper-button-disabled-surface` | `var(--color-grey-95)`; dark `var(--color-background)` | grey-95 #f1f3f5 / `$color-dark-background` |
| `--stepper-button-disabled-accent` | `var(--color-grey-80)`; dark `var(--color-grey-70)` | grey-80 / grey-70 |
| `--stepper-input-width` | `80px` | `.dynamic-counter__input` |
| `--stepper-input-wide-width` | `142px` | `--wide` |
| `--stepper-input-one-line-width` | `var(--pixel-px-48)` | `--one-line` |
| `--stepper-one-line-max-width` | `360px` | `--one-line` `max-width` |
| `--stepper-disabled-opacity` | `0.5` | `.s-disabled` |

Figma: `Stepper/*` variables in `.Components` (single mode, aliases of Foundation / scales); the field
uses the `Input/*` variables. Two dark values can't be expressed by one alias there:
`Stepper/button/border` → `Color/Border/default` (code: `--color-border-subtle` in dark) and
`Stepper/button/disabled-surface` → grey-95 (code: `--color-background` in dark).
`Stepper/button/disabled-accent` aliases `Color/Interaction/secondary/default/border`, which is grey-80 / grey-70
like the code.

## Differences from production

Production values are light / dark.

| What | Production | Mini*S | Note |
|---|---|---|---|
| Button border, dark | grey-50 #6b6b70 | `--color-border-subtle` grey-35 #51585d | Nearest semantic token for a quiet edge (light identical, grey-80). |
| Field surface, dark | #51585d (base skin) | `--input-surface` grey-25 #363b3e | Inherited from Input's accepted difference. |
| Field border / focus / error | Input's production values | Input's Mini*S tokens | See [Input → Differences](./input.md#differences-from-production). |
| Max-count tooltip | dark tooltip bubble above +, 2 s | text in the description area, 2 s, `role="status"` | No tooltip component in Mini*S yet; the redesign can move it. |
| Count text | `.dynamic-counter__input-placeholder` div shows `countText` ("2 ks", nights), click activates the field | same overlay (`part="display"`) from `unit` / `formatValue`, `pointer-events: none` so the click lands on the field; text exposed as `aria-valuetext` | Overlay border / surface follow Input's tokens; production dark hover border grey-90 → `--input-field-border-hover`. |
| Buttons | `<a href="#">` links, focusable, blurred after click | `<button type="button" tabindex="-1">`, arrows on the field | Accessible spinbutton pattern. |
| Keyboard | only typing + Enter / Escape | + Arrow Up / Down, Home / End | Additions, no change to production behaviour. |
| Update callback | deferred 500 ms (`deferUpdate`) before the server call | `change` fires at once | Debouncing server calls is the app's job. |
| Margins | `16px 0` (tablet `24px 0 16px`) | none | Layout belongs to the page. |
| Label gap, stacked | 4 px | 4 px (`--input-gap`), not Input's 6 px | Kept as production. |

Kept as production: 44 × 40 buttons with only outer corners rounded (8 px), bold 20 px link-coloured
glyphs (`–` and `+`, nudged 1 px down on press), field 80 / 142 / 44 / 48 px with radius 0 and no
shadow, grey at-limit buttons that stay clickable, whole counter at 50 % when disabled, `one-line`
layout with a 16 px regular label.

## Copy-paste prompt

> Use Mini*S `<minis-stepper>` for small counts (persons, rooms, pieces): always set `min`, set `max`
> with a `max-hint` that says why, localise `decrement-label` / `increment-label`. In a list of
> traveller types use `layout="one-line"`. Listen to `change` for the committed value. Page background
> `var(--color-background)`.
