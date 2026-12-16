# Textarea

Multi-line text field as production renders it today (slevomat `app/stylus/_base.styl` `textarea`),
on Mini*S tokens. Same skin, states, field anatomy and form behaviour as
[`<minis-input>`](input.md) — it subclasses the shared `MinisFormField` — plus the two production
textarea behaviours: **auto-resize** and the **character counter**.

- Custom element: `<minis-textarea>`
- Source: `packages/components/src/components/textarea/`
- Figma: [`textarea` component set, node 6929:1053](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-1053)
  on the 📁 Inputs page (`Size` = `md | lg` × `State` = `Default | Hover | Focus | Error | Disabled | Readonly | Loading` × `Counter` = `off | on`)
- Storybook: *Components → Inputs → Textarea*
- Plan: `todo-plans/036-inputs-from-production.md` (session 4)

## API

Everything from `<minis-input>`'s field anatomy — `label`, `description`, `error`, `value`, `name`,
`placeholder`, `required`, `disabled`, `readonly`, `loading`, `size`, `aria-label`, the `label` /
`description` / `error` slots and the form behaviour — works the same way (see [input.md](input.md)).
Textarea adds:

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `rows` | number | `2` | Visible rows: the starting height (and the smallest one with `autoresize`). Production review forms use `4`. |
| `autoresize` | boolean | `false` | Grows the field to fit its text and shrinks it back, from the `rows` height up to `--textarea-max-height` (then it scrolls). Production `.js-autoresize-textarea`. Turns the resize handle off. |
| `maxlength` | number | — | Hard native limit. Also shows the `n/max` counter right-aligned in the description row (on by default here). |
| `no-counter` | boolean | `false` | Keeps `maxlength` but hides the counter. (`counter` exists too, from the base class, and is a no-op here.) |
| `minlength` | number | — | Native; reported as `tooShort` after the user edits. |
| `autocomplete`, `wrap` | string | — | Passed to the native `<textarea>`. |
| `size` | `md \| lg` | `md` | `md`: min-height 40 px, 16 px text on 20 px lines; **from 1008 px** min-height 32 px, 14 px text on 22 px lines (production `desktop()`). `lg`: always 16 px on 20 px lines, min-height 40 px. |

Methods: `checkValidity()`, `reportValidity()`, `select()`, `focus()` (delegated). Getters: `form`,
`validity`, `validationMessage`, `willValidate`.

CSS parts: `label`, `control` (the native `<textarea>`), `control-wrap`, `meta` (the description row),
`description`, `counter`, `error-message`.

Events: `input` (native, composed), `change` (re-dispatched from the host on commit).

## Character counter

The counter lives in the shared base class `MinisFormField`, so `<minis-input>` has it too (opt-in
there with `counter`; see [input.md](input.md) → "Character counter"). On a textarea it is on by default.

- Shown whenever `maxlength` is set (hide with `no-counter`), as `120/500`, right-aligned on the
  description row; the description, if any, sits on its left. Tabular figures, 12 px, secondary text.
- Linked to the textarea through `aria-describedby`, so screen readers read it with the field. It
  is not a live region — announcing every keystroke would be noise.
- The limit is hard (native `maxlength`), so the user can't type past it. A longer value set from
  code turns the counter red (`--input-counter-over-text`, medium weight).

## Usage

```html
<!-- Review form, as production (Voucher rating) -->
<minis-textarea label="Co se vám líbilo" name="positive" rows="4" autoresize
                placeholder="Byli jste spokojeni? Podělte se o svou zkušenost."></minis-textarea>

<!-- Message with a limit and help text -->
<minis-textarea label="Vzkaz pro obdarovaného" maxlength="200" rows="3"
                description="Vytiskneme ho na voucher."></minis-textarea>

<!-- Stop growing at 240 px, then scroll -->
<minis-textarea style="--textarea-max-height: 240px; width: 100%" autoresize label="Poznámka"></minis-textarea>
```

- Always a visible label; help text in `description`, never in the placeholder.
- Width: 220 px like every production field (`--input-width`); in a form column set `width:100%`.
- Prefer `autoresize` for free text (reviews, notes); keep the resize handle for long fixed fields.
- Out of scope: the AI prompt textarea in the listing filters (`_filters.styl:281-341`) is a special
  case and isn't built on this component.

## Tokens

Reuses every `--input-*` token (skin, states, label, description, counter, error box). New (2026-12-16):

| Token | Value | Production |
|---|---|---|
| `--textarea-min-height` | `var(--pixel-px-40)`, `var(--pixel-px-32)` from 1008 px | `min-height 40px`, desktop 32 px |
| `--textarea-lg-min-height` | `var(--pixel-px-40)` | `.input--big` |
| `--textarea-padding-y` | `var(--linear-sp-linear-2)` 8 px | `padding 8px` (x reuses `--input-padding-x`) |
| `--textarea-line-height` | `var(--typography-line-height-125)`, `var(--pixel-px-22)` from 1008 px | UA `normal`, desktop `line-height 22px` |
| `--textarea-lg-line-height` | `var(--typography-line-height-125)` | — |
| `--textarea-max-height` | `none` | `max-height` read by the autoresize script |

The counter tokens are shared: `--input-counter-gap` (8 px), `--input-counter-text` (secondary text),
`--input-counter-over-text` (`--color-text-accent-danger`, production `.v-alert` `$color-red-40`).

Figma: `.Components` `Textarea/padding/y`, `Input/counter/gap`, `Input/counter/text`; Layout
`textarea/min-height` (40 → 32 from `lg`). The value text's line height binds the Figma-only
`figma-only/textarea/line-height` (20 → 22 px from `lg`) and `figma-only/textarea/lg-line-height`
(20 px), because Figma applies a bound line height as pixels; they are never exported.

## Differences from production

Every skin difference of `<minis-input>` applies (error red, hover grey, dark surface… — see
[input.md](input.md) → "Differences from production"). Textarea-specific:

| What | Production | Mini*S | Note |
|---|---|---|---|
| Line height, mobile | UA `normal` (≈ 1.2 with Inter) | 125 % (20 px at 16 px) | Nearest token. Desktop 22 px identical. |
| Counter look | `.max-length-indicator`: yellow-95 chip, 13 px, padding 3, radius 4, inserted after the field | plain 12 px secondary text, right-aligned on the description row | Follows the field anatomy's "Counter area"; the chip would clash with the description row. |
| Counter source | `textarea[data-max-length]` — a soft limit (you can type past it, then it turns red); `input[maxlength]` | `maxlength`, a hard limit | Production's counter is admin/TinyMCE-only today; a soft limit can follow when a frontend form needs it. |
| Counter over limit | red-95 chip, red-40 text, medium | `--color-text-accent-danger` text, medium | Only reachable from code with a hard limit. |
| Autoresize | grows only (resets to the CSS height when text fits), keeps `resize: vertical` | grows **and shrinks** between `rows` and `--textarea-max-height`; resize handle off while `autoresize` | Same intent, no fight between the script and a dragged handle. |
| Loader | — (no loading textarea in production) | three dots on the first line, right | Comes with the shared field anatomy. |

Kept as production on purpose: 220 px default width, padding 8 px, min-height 40 / 32 px,
`resize: vertical` without `autoresize`, italic placeholder.

## Copy-paste prompt

> Use Mini*S `<minis-textarea>` for multi-line text. Visible `label`, help text in `description`,
> errors in `error`. Free text (reviews, notes): `rows="4" autoresize`. If the text has a limit,
> set `maxlength` — the counter appears on its own. In a form column set `width:100%`.
