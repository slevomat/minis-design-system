# Select

Native `<select>` as production renders it today (slevomat `app/stylus/_base.styl`), on Mini*S
tokens, with the shared **field anatomy** of `<minis-input>` (label, description, inline error
message). Options are ordinary `<option>` / `<optgroup>` children.

- Custom element: `<minis-select>`
- Source: `packages/components/src/components/select/` (anatomy + form plumbing from
  `packages/components/src/components/field/`, see [input.md](./input.md))
- Figma: [`select` component set, node 6929:349](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-349)
  on the 📁 Inputs page (`Size` = `md | lg` × `State` = `Default | Hover | Focus | Error | Disabled | Readonly | Loading`
  × `Placeholder` = `true | false`), docs card `6929:1054`
- Storybook: *Components → Inputs → Select*
- Plan: `todo-plans/036-inputs-from-production.md` (session 5)

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `value` | string | first option | Value of the selected option (submitted under `name`). Without it, the option marked `selected` in the markup is chosen, else the first one — like a native select. |
| `placeholder` | string | — | Adds production's empty first option (`value=""`). Present but empty (`placeholder` with no value) = **"Vyberte"**. Omit for no empty option. |
| `size` | `md \| lg` | `md` | `md`: 40 px / 16 px, **32 px / 14 px from 1008 px**. `lg`: always 40 px / 16 px (production `.select--big`). |
| `label`, `description`, `error` | string | — | Field anatomy, same as `<minis-input>` (each also a slot). |
| `name` | string | — | Form field name. |
| `required` | boolean | `false` | With `placeholder`, submit is blocked until a real option is chosen. |
| `disabled` | boolean | `false` | Native disabled, 60 % opacity. |
| `readonly` | boolean | `false` | A native select ignores `readonly`; Mini*S blocks changes itself (pointer + revert) and sets `aria-readonly`. 60 % opacity like production. |
| `loading` | boolean | `false` | Three-dot loader, placed left of the arrow. Sets `aria-busy`. |
| `aria-label` | string | — | Forwarded to the native select — for a select without a visible label (the phone prefix). |

Getters: `options` (the mirrored `HTMLOptionsCollection`, placeholder included), `selectedIndex`,
`selectedText` (label of the chosen option), plus the form API from the base class: `form`,
`validity`, `validationMessage`, `willValidate`, `checkValidity()`, `reportValidity()`, `focus()`.

Events: `input` (native, composed) and `change` (re-dispatched from the host) when the selection changes.

Slots `label`, `description`, `error`; CSS parts `label`, `control` (the native `<select>`),
`control-wrap`, `description`, `error-message`.

### Options

Write `<option>` / `<optgroup>` as children. They are **not rendered in place**: the component
clones them into its shadow `<select>` and re-clones whenever they change (a MutationObserver watches
children, attributes and text), so adding, removing or editing options at any time just works.
`disabled` options keep working; `selected` on an option sets the initial choice.

If the chosen option disappears, the select falls back like a native one (the `selected` option,
else the first) and updates `value`.

## Usage

```html
<minis-select label="Země" name="country" placeholder required>
  <option value="cz">Česko</option>
  <option value="sk">Slovensko</option>
</minis-select>

<minis-select label="Počet osob" name="persons" value="2" size="lg">
  <option value="1">1 osoba</option>
  <option value="2">2 osoby</option>
</minis-select>

<minis-select label="Odjezd" placeholder>
  <optgroup label="Česko">
    <option value="praha">Praha</option>
    <option value="brno">Brno</option>
  </optgroup>
</minis-select>
```

- Use a select for one value from a short, known list. Two or three options that should all be
  visible → `<minis-radio-group>`. A long, searchable list → autocomplete (plan 036, session 10).
- Start with `placeholder` + `required` when nothing should be preselected — don't preselect a guess.
- **Width:** no default (production has no width rule) — a select is as wide as its longest
  option (or its label). In a form column set `width:100%` on the element.

### Building on it (phone input, plan 036 session 8)

The phone input reuses `<minis-select>` for the country prefix: label-less, `aria-label="Předvolba"`,
sized to its content, options as children. Keep to the public API above (attributes, children,
`value`, `change`); don't reach into the shadow root.

```html
<minis-select aria-label="Předvolba" name="prefix" value="+420">
  <option value="+420">+420</option>
  <option value="+421">+421</option>
</minis-select>
```

## Tokens

Reuses the whole `--input-*` set (see [input.md](./input.md) → Tokens). One new token:

| Token | Value | Production |
|---|---|---|
| `--select-option-disabled-text` | `var(--color-grey-80)`; dark `var(--color-grey-60)` | `option[disabled]` grey-80 / grey-60 |

CSS only, no Figma variable: the option list is the native OS menu, never drawn in Figma.
Browsers that draw the list natively (macOS) may ignore option colours.

## Differences from production

Everything in [input.md → Differences from production](./input.md#differences-from-production)
applies (error red, hover border, dark-mode values, focus-over-hover, label). Select-specific:

| What | Production | Mini*S | Note |
|---|---|---|---|
| Arrow | native OS arrow; icon-font chevron only in `.time-wrapper` (2 uses) | native OS arrow everywhere | Owner, 2026-12-16. Figma draws a generic arrow as an approximation. |
| Readonly | `select[readonly]` only dims it — the user can still change it | dims it **and** blocks changes | A readonly field that changes is a bug. |
| Loader | background SVG at 96 %, over the arrow | dots left of the arrow | |
| Empty option | written by hand in each template (`<option value="">Vyberte</option>`) | `placeholder` attribute | Same markup in the shadow select. |
| Multiple | `select[multiple]` styled only for focus | not supported | Use checkboxes. |

Out of scope: Tom Select (admin), the custom `.select-list` destination hints, `.time-wrapper`'s chevron.

## Copy-paste prompt

> Use Mini*S `<minis-select>` for a single choice from a short list: `<option>` children, a visible
> `label`, `placeholder` + `required` when nothing should be preselected, errors in `error`. Set
> `width:100%` inside a form column. Page background `var(--color-background)`.
