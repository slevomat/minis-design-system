# Search

The one search field Mini*S ships in place of production's three, on Mini*S tokens. It is
`<minis-input>`'s skin plus a magnifier, a clear button and an optional submit button.

- Custom element: `<minis-search>`
- Source: `packages/components/src/components/search/` (subclass of `MinisFormField`, see [input.md](./input.md))
- Figma: [`search` component set, node 6933:534](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6933-534) on the 📁 Inputs page (`Size` = `md | lg` × `State` = `Default | Filled | Focus | Error | Disabled` × `Submit` = `false | true`)
- Storybook: *Components → Inputs → Search*
- Plan: `todo-plans/036-inputs-from-production.md` (session 10a; the autocomplete is 10b)

## Which production field it replaces

| Production | Where | What Mini*S took from it |
|---|---|---|
| `.header-search__form` (`_header-search.styl:88-153`) | site header | the submit button with the magnifier on the right |
| `.search__form` (`_search-form.styl`) | 404 / error page, search results | the submit turning blue with a white icon while the field has focus (`--active`) |
| `.autocomplete--filters` (`components/_autocomplete.styl`) | filter panels | the leading magnifier (12 px in, 10 px from 1008 px, text from 32 px) and the clear button (`.autocomplete__clear`) |
| `input[type=search]` (`_base.styl`) | everywhere | the base skin, no native decorations |

Owner's decisions (2026-12-16): the skin is the **base input skin** (not the 34 px header look),
and with a submit button the **magnifier moves right into it** (no leading magnifier then).

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `label` | string | — | Accessible name. **Visually hidden** unless `label-visible`; always give one. |
| `label-visible` | boolean | `false` | Shows the label above the field (forms where search is one field among others). |
| `placeholder` | string | — | Italic, 0.92 em, as production. Never the only label. |
| `submit-label` | string | — | Adds the submit button and is its accessible name (production `value => 'Vyhledat'`). |
| `clear-label` | string | `Smazat` | Accessible name of the clear button. |
| `size` | `md \| lg` | `md` | As `<minis-input>`: `md` 40 px / 16 px, 32 px / 14 px from 1008 px; `lg` always 40 px / 16 px. |
| `value`, `name` | string | — | Submitted under `name` (use `q` or production's own name). |
| `description`, `error` | string | — | Field anatomy from `MinisFormField`. |
| `required`, `disabled`, `readonly`, `loading` | boolean | `false` | As `<minis-input>`. `loading` hides the clear button. |
| `autocomplete`, `minlength`, `maxlength` | — | — | Passed to the native input. |
| `counter` | boolean | `false` | From the shared base: shows the `n/max` counter (needs `maxlength`). See [input.md](./input.md). |

Methods: `clear()`, `submit()` (fires `search`, then `form.requestSubmit()`), `select()`, `focus()`,
plus the form API of `MinisFormField` (`checkValidity()`, `reportValidity()`, `form`, `validity`…).

### Events

| Event | When |
|---|---|
| `input` | Every keystroke (native, composed); also after the clear button or Escape. |
| `change` | On commit (blur after editing). |
| `search` | Enter or the submit button. `detail.value`. **Cancelable**: `preventDefault()` keeps the form from submitting (search in place). |
| `clear` | The clear button or Escape emptied the field. |

Enter always fires `search` and submits the surrounding form, with or without a submit button:
an input inside a shadow root can't do the browser's implicit submission itself.

### Slots and parts

| Slot | Description |
|---|---|
| `label`, `description`, `error` | As `<minis-input>`. |
| `results` | **Reserved for `<minis-autocomplete>`** (plan 036, 10b): absolutely positioned under the field, full width, `z-index: 1`. Empty in 10a. |

Parts: `label`, `control`, `control-wrap`, `icon`, `clear`, `submit`, `results`, `description`, `error-message`.

## Keyboard

- **Enter** — `search` + form submit.
- **Escape** — clears the field when it has a value (focus stays in the field).
- **Tab** — field → clear button (when shown) → submit button (when present). Both buttons are real
  `<button>`s with a focus ring.

## Usage

```html
<!-- Site header / page search: submit button, label read by screen readers only -->
<form action="/hledani" role="search">
  <minis-search name="q" label="Hledat" submit-label="Vyhledat" placeholder="Hledat zážitky, hotely…"></minis-search>
</form>

<!-- Filter panel: filters as you type, no submit -->
<minis-search label="Hledat v lokalitách" placeholder="Hledat"
              @input=${e => filter(e.target.value)}></minis-search>

<!-- Search in place without a page load -->
<minis-search label="Hledat" @search=${e => { e.preventDefault(); run(e.detail.value); }}></minis-search>
```

- Put a site or page search in a `<form role="search">` (or the `<search>` element) — the landmark
  belongs to the form, not to the field.
- Width: fills its column (`width: 100%`). Production's error page uses 280 / 360 px; set
  `width` on the element where a fixed width is wanted.
- Suggestions are not part of this component — use `<minis-autocomplete>` once 10b ships.

## Tokens

**None of its own** (owner, 2026-12-29: as few tokens as possible, 1:1 between code and Figma). The
component uses the `--input-*` tokens and, for the icons and the submit button, the general colour
tokens. The Figma `search` set binds the same ones:

| Part | Code | Figma variable |
|---|---|---|
| Side padding, magnifier inset | `--input-padding-x` (8 px) | `Input/padding/x` |
| Gap after the magnifier | `--linear-sp-linear-2` (8 px) | `linear/sp-linear-2` |
| Height, clear and submit width | `--input-height`, `lg` `--input-lg-height` | Layout `input/height`, `Input/lg/height` |
| Submit corners | from `--input-border-radius` | `Input/border/radius` |
| Magnifier | `--color-text-accent-link` | `Color/Text/accent/link` |
| Clear icon, hover | `--color-text-secondary`, `--color-text-primary` | `Color/Text/secondary` (no hover variant) |
| Submit with focus | `--color-interaction-primary-surface` / `-accent` | `Color/Interaction/primary/default/surface` / `accent` |

Not bindable as they are, shared with every Mini*S field: the focus / error glow (`--input-focus-shadow`,
`--input-invalid-shadow`) and `--input-disabled-opacity` are typed values in Figma (see input.md).

## Differences from production

Everything from [input.md → Differences](./input.md#differences-from-production) applies. On top:

| What | Production | Mini*S | Note |
|---|---|---|---|
| Height | header 34 px wrapper / 32 px input, 16 → 13 px at 768 → 14 px; error page 40 px, 16 → 14 px | `md` 40 → 32 px at 1008, 16 → 14 px; `lg` 40 px | Base input skin (owner). No 13 px tablet step. |
| Border | header grey-80 / **transparent** in dark, hover blue-45 / blue-65; error page border-subtle, no hover; filters none | `--input-border`, hover `--input-field-border-hover` (grey) | One skin for all. |
| Inset shadow | none on all three (`box-shadow none`) | `--input-shadow` (light only), as every Mini*S field | Override `--input-shadow: none` on the element if needed. |
| Focus | header: border stays as is; error page: only the submit turns blue | blue border + glow **and** blue submit | Base skin focus + error-page `--active`. |
| Value text | header grey-50 / grey-90 | `--input-value` (black / grey-95) | |
| Surface | filters white 90 % / grey-35 | `--input-surface` | |
| Submit button | header 35 × 32, error page 40 × 40, both outside the input | square, as high as the field, inside its border, inner corners square | |
| Magnifier | icon-font glyph `\e013` 16 px | `<minis-icon name="search">` 16 px, vertically centred | |
| Clear button | `<a href="#">` with glyph `\e209`, right 16 px (13 px desktop) | `<button>` with `close` 16 px in a field-high square at the right edge | Real button; Escape clears too (production: only the native Chrome behaviour). |
| Text padding left | filters 32 px with the magnifier at 12 px (10 px from 1008 px); header / error page 12 px | 32 px with the magnifier at 8 px; 8 px with submit | `--input-padding-x`, so search lines up with the other fields. |
| Text padding right | 4 px | room for the clear / submit button (one field height each) | |
| Label | header and error page: none (placeholder only); filters: none | visually hidden label, required for screen readers | Accessibility fix. |

## Copy-paste prompt

> Add a Mini*S `<minis-search>` with a `label` (it stays visually hidden) and a placeholder. For a
> site search wrap it in `<form role="search" action="…">` and set `name="q"` and
> `submit-label="Vyhledat"`. For filtering in place, listen to `input`, or to `search` with
> `preventDefault()`. Page background `var(--color-background)`.
