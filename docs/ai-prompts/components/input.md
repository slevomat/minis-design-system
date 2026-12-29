# Input

Single-line text field as production renders it today (slevomat `app/stylus/_base.styl`), on Mini*S
tokens. It also carries the **field anatomy** — label, description (help text), inline error
message — that every later form control (textarea, select, password, stepper, phone…) reuses.

- Custom element: `<minis-input>`
- Source: `packages/components/src/components/input/` (field anatomy + form plumbing in
  `packages/components/src/components/field/`)
- Figma: [`input` component set, node 6923:622](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-622)
  on the 📁 Inputs page (`Size` = `md | lg` × `State` = `Default | Hover | Focus | Error | Disabled | Readonly | Loading`)
- Storybook: *Components → Inputs → Input*
- Plan: `todo-plans/036-inputs-from-production.md` (session 1)

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `type` | `text \| email \| tel \| url \| number \| search \| date \| time` | `text` | Native input type. For passwords use [`<minis-password>`](./password.md). |
| `size` | `md \| lg` | `md` | `md`: 40 px / 16 px, **32 px / 14 px from 1008 px** (production default). `lg`: always 40 px / 16 px (production `.input--big`, ~89 uses: OTP, checkout, filters). |
| `label` | string | — | Visible label above the field. Or use the `label` slot. |
| `description` | string | — | Help text under the field. Or use the `description` slot. |
| `error` | string | — | Error message. While set: red border + glow (also when focused), the inline error box, and a custom validity error reported to the form. |
| `value` | string | `""` | Current value (submitted under `name`). |
| `name` | string | — | Form field name. |
| `placeholder` | string | — | Italic, 0.92 em, as production. Never use it as the label. |
| `required`, `disabled`, `readonly` | boolean | `false` | Native behaviour. Disabled and readonly render at 60 % opacity. |
| `loading` | boolean | `false` | Three-dot loader inside the field (production `.s-loading`, the e-mail checker). Sets `aria-busy`. |
| `maxlength` | number | — | Native hard limit. With `counter`, also shows the `n/max` counter. |
| `counter` | boolean | `false` | Shows the `n/max` character counter right-aligned on the description row (needs `maxlength`). Off by default on inputs: codes, phone numbers and e-mails don't need one. |
| `pattern`, `min`, `max`, `step`, `minlength`, `autocomplete`, `inputmode` | — | — | Passed to the native `<input>`. |
| `aria-label` | string | — | Forwarded to the native input — only for fields without a visible label. |

Methods: `checkValidity()`, `reportValidity()`, `select()`, `focus()` (delegated). Getters: `form`,
`validity`, `validationMessage`, `willValidate`.

### Slots

| Slot | Description |
|---|---|
| `label` | Rich label (e.g. with a link or tooltip trigger). |
| `description` | Rich help text. |
| `error` | Rich error message. Shows the invalid skin like `error`. |

### CSS parts

`label`, `control` (the native `<input>`), `control-wrap`, `meta` (the description row), `description`, `counter`, `error-message`.

### Events

| Event | When |
|---|---|
| `input` | Native, every keystroke (composed — bubbles out of the shadow root). |
| `change` | Re-dispatched from the host on commit (blur after editing, Enter, picker choice). |

## Form behaviour

Form-associated through `ElementInternals`, like `<minis-checkbox>`:

- Submits `value` under `name`; `form.reset()` restores the initial `value` and clears the error skin.
- `<fieldset disabled>` disables it.
- Mirrors the native validity (`required`, `type="email"`, `pattern`, `min`/`max`, lengths…), so
  `form.checkValidity()` / `requestSubmit()` block submit and the browser bubble points at the field.
- **Invalid skin follows `:user-invalid`**: it appears after the user changed the value or after a
  submit attempt — never on first render. A focused field is blue, as in production, unless `error`
  is set (production `.with-inline-error` stays red).
- Native validity shows only the red border; the inline message box appears for `error` / the
  `error` slot (production shows client-side validation in a modal, so Mini*S documents the inline
  message only).

## Field anatomy — one base class, not a wrapper

Decision (2026-12-16, plan 036): label, description and error are **attributes + slots on each
control**, rendered by the shared base class `MinisFormField`
(`components/field/form-field.ts`) with the shared skin `fieldStyles`
(`components/field/field.styles.ts`). No `<minis-field>` wrapper.

Why: the label, help text and error box must live in the **same shadow root** as the native control,
or `<label for>` and `aria-describedby` can't reach it — ID references don't cross shadow
boundaries. A wrapper would need ARIA reflection hacks in every control; the base class gives every
later control the anatomy, form association, validity mirroring, `size`, `loading` and
`:user-invalid` behaviour for free. A subclass only renders its native control with
`class="control"` through `this.renderField(html\`…\`)` and returns it from `get control()`.

Layout: label (16 px, 14 px from 1008 px, in both sizes; 150 % / 700) → 6 px → field → 4 px →
description (12 px, secondary) with the optional counter on its right, and/or error box (padding 4 8, radius 8, line-height 130 %). No
required marker (production has none on the frontend).

### Character counter (shared)

`MinisFormField` renders an `n/max` counter right-aligned on the **description row** (`.meta`:
description on the left, counter on the right, 8 px apart) whenever `maxlength` is set and the
counter is on. Each control picks the default: `<minis-input>` off (turn on with `counter`),
`<minis-textarea>` on (turn off with `no-counter`). It is linked to the control through
`aria-describedby`, not a live region. A value longer than `maxlength` set from code turns it red.
A subclass passes `maxlength` to its native control; production's look and the differences are in
[textarea.md](textarea.md) → "Character counter".

## Usage

```html
<minis-input label="E-mail" type="email" name="email" autocomplete="email" required></minis-input>

<minis-input label="Kód z SMS" size="lg" inputmode="numeric" pattern="[0-9]{6}"
             description="Poslali jsme ho na +420 777 123 456"></minis-input>

<minis-input label="E-mail" value="jan.novak@" error="Zadejte platný e-mail."></minis-input>

<!-- width: 220px by default (production); set it on the element -->
<minis-input style="width:100%" label="Adresa"></minis-input>
```

- Always a visible label. Help text goes in `description`, never in the placeholder.
- Width: production fields are 220 px (`--input-width`); in a form layout set `width` on the element.
- Prefer keeping the field active and showing `error` over `disabled` (`principles.md`).

## Tokens

Existing: `--input-border` (rest), `--input-border-invalid`, `--input-border-valid` (unused — no valid
state in production), `--input-label`, `--input-placeholder`, `--input-surface`, `--input-value`,
`--input-border-hover` (**blue selection-control hover — used by checkbox, not by text fields**).

New (2026-12-16):

| Token | Value | Production |
|---|---|---|
| `--input-field-border-hover` | `var(--color-border-strong)` | `$color-grey-50` / dark `$color-grey-90` |
| `--input-border-focus` | `var(--color-border-focus)` | `$color-blue-65` #00b2e5 |
| `--input-border-radius` | `var(--border-radius-md)` 8 px | `$border-radius-forms` 8 px |
| `--input-padding-x` | `var(--linear-sp-linear-2)` 8 px | `padding 0 8px` |
| `--input-width` | `220px` | `width 220px` |
| `--input-height` | `var(--pixel-px-40)`, `var(--pixel-px-32)` from 1008 px | 40 / desktop 32 |
| `--input-font-size` | `var(--typography-size-md)`, `var(--typography-size-sm)` from 1008 px | 16 / desktop 14. Used by the value (`md`) **and the label** (both sizes) |
| `--input-lg-height` | `var(--pixel-px-40)` | `.input--big` (font size: `--typography-size-md`) |
| `--input-disabled-opacity` | `0.6` | `opacity 0.6` |
| `--input-color-scheme` | `light`; dark `dark` | `color-scheme` via `light-dark()` |
| `--input-gap` | `var(--linear-sp-linear-1)` 4 px | `.inline-error-message` margin 4px 0 |
| `--input-label-gap` | `var(--pixel-px-6)` | styleguide "distance 6" |
| `--input-description-text` | `var(--color-text-secondary)` | `<small>` (no class) |
| `--input-error-message-surface` | `var(--color-feedback-error-light)`; dark `var(--color-red-10)` | `$color-red-95` / `#260600` |
| `--input-error-message-text` | `var(--color-text-primary)` | `#260600` / `$color-red-95` |
| `--input-error-message-padding-y` / `-padding-x` | 4 px / 8 px | `padding 4px 8px` |
| `--input-counter-gap` | `var(--linear-sp-linear-2)` 8 px | — (description ↔ counter) |
| `--input-counter-text` | `var(--color-text-secondary)` | `.max-length-indicator` yellow-95 chip (see textarea.md) |

Used directly, without an `--input-*` alias (the same ones Figma binds):

| Part | Token |
|---|---|
| Focus glow, error glow (`0 0 4px`) | `--color-border-focus-glow`, `--color-border-invalid-glow` (the border colour at 60 %) |
| Label | `--input-font-size`, `--typography-line-height-150`, `--typography-weight-bold` |
| Description, counter | `--typography-size-xs`; counter over the limit `--color-text-accent-danger` |
| Error message | `--typography-size-sm`, `--typography-line-height-130`, corners `--input-border-radius` |
| Loader | `--input-border-focus`, gap `--pixel-px-3` |

Figma: the matching variables are `Input/*` in `.Components`, the responsive `input/height` and
`input/font-size` in **Layout** (40 / 16 below `lg`, 32 / 14 from `lg`) and `Color/Border/focus-glow` /
`invalid-glow` in **Foundation**.

**Not in Figma as variables, on purpose:**

- `--input-disabled-opacity` (0.6): typed as 60 % in Figma. Figma stores opacity as 0–100 and the exporter
  writes the raw number, so a variable would reach CSS as `60`. Same for the other opacities on form controls.
- `--input-color-scheme`: CSS only, it switches native date and time widgets.

A new form control reuses these. Give it its own token only when no `--input-*` or general token fits.

## Differences from production

Production values are light / dark. Every difference comes from binding to the nearest Mini*S token;
the redesign changes tokens, not the component.

| What | Production | Mini*S | Note |
|---|---|---|---|
| Error border | #bc0000 / #f8b5a3 (red-40 / red-85) | `--color-border-invalid` red-55 #e8472a / red-75 #f37b5f | Accepted in plan 036 decision 1. Glow follows the border colour. |
| Hover border | #6b6b70 / #e3e4e6 (grey-50 / 90) | `--color-border-strong` grey-40 #616266 / grey-80 #cbccce | Nearest semantic token. |
| Rest border, dark | #51585d (grey-35) | `--color-border` grey-60 #8f8f8f | Light identical (grey-80). |
| Surface, dark | #51585d | `--color-surface-primary` grey-25 #363b3e | Light identical (white). |
| Placeholder, dark | #e3e4e6 | `--color-text-secondary` grey-60 #8f8f8f | Light identical (grey-50). |
| Error message, light | bg #ffefec, text #260600 | bg red-95 #ffefec, text black | Text: nearest token. |
| Error message, dark | bg #260600, text #ffefec | bg red-10 #4f0a0a, text grey-95 | No token for #260600. |
| Focus while hovered | hover rule wins (grey border, no glow) — a specificity accident | focus wins (blue + glow) | Deliberate fix. |
| Loader | 56×56 SVG background at 96 % | three 6 px CSS dots, right 8 px, `--input-border-focus` | Same look, no data-URI; respects reduced motion. |
| Label weight | none on a bare `label`; bold in the contact form and checkout | always 150 % / 700 | Size follows production: 16 / desktop 14 (owner, 2026-12-29). |
| Description | `<small>` with no class | 12 px secondary | Production has no style for it. |

No inset shadow: production removed it from the customer site on 2026-11-11 and keeps it only in the admin
and partner portal; Mini*S follows (owner, 2026-12-29).

Kept as production on purpose: italic 0.92 em placeholder (flagged for the redesign), 220 px default
width, no valid/success state, no required marker, number fields without spin buttons.

## Copy-paste prompt

> Build a form with Mini*S `<minis-input>`: label on every field, help text in `description`, errors
> in `error` (inline box under the field). Use `size="lg"` only for prominent single fields (OTP,
> checkout). Set `width:100%` on the inputs inside the form column. Page background
> `var(--color-background)`.
