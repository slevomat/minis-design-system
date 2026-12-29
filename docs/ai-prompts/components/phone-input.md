# Phone Input

Country prefix and phone number under one label, as the production checkout and account forms render
them today, on Mini*S tokens. The prefix is a `<minis-select>`, the number has `<minis-input>`'s skin,
and both share one label, description and inline error message.

- Custom element: `<minis-phone-input>`
- Source: `packages/components/src/components/phone-input/` (subclass of `MinisFormField`, see [input.md](./input.md); the prefix is [`<minis-select>`](./select.md))
- Figma: [`phone input` component set, node 7053:1963](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7053-1963)
  on the 📁 Inputs page (`Size` = `md | lg` × `State` = `Default | Filled | Hover | Focus | Error | Disabled | Readonly | Loading`), docs card `7053:1964`
- Storybook: *Components → Inputs → Phone Input*
- Plan: `todo-plans/036-inputs-from-production.md` (session 8)

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `label` | string | — | Visible label. Names the group and points at the number. |
| `name` | string | — | Base form name. Submits **two fields**: `name[prefix]` and `name[number]`. |
| `prefix` (JS: `phonePrefix`) | string | first option | Selected prefix, `420` or `+420`. Unknown or missing → the option marked `selected`, else the first. The JS property has its own name because `Element.prefix` belongs to the DOM. |
| `value` | string | `""` | The number without the prefix, exactly as typed. A full `+420…` / `00420…` value is split (see below). |
| `prefix-label` | string | `Předvolba` | Accessible name of the prefix select. Translate it (`Predvoľba`). |
| `size` | `md \| lg` | `md` | As `<minis-input>`: `md` 40 px / 16 px, **32 px / 14 px from 1008 px**; `lg` always 40 px / 16 px (production phone verification). |
| `description`, `error` | string | — | Field anatomy, as `<minis-input>`. The red skin is on the number only. |
| `required` | boolean | `false` | The number must be filled. |
| `disabled`, `readonly` | boolean | `false` | Both parts. |
| `loading` | boolean | `false` | Three-dot loader in the number. |
| `maxlength` | number | `30` | Of the number (production). |
| `placeholder`, `aria-label` | string | — | Of the number. Production uses no placeholder. |

Getters: `internationalNumber` (`+420777123456`, empty while the number is empty), plus the form API of
`MinisFormField` (`form`, `validity`, `checkValidity()`, `reportValidity()`…). `focus()` focuses the number.

Events: `input` (typing, or a new prefix) and `change` (commit of the number, or a new prefix).

Slots `label`, `description`, `error`; CSS parts `label`, `prefix` (the `<minis-select>`), `control`
(the number `<input>`), `control-wrap`, `description`, `error-message`.

### Prefixes

`<option>` children, kept in sync when they change. Without any, the list is production's for
slevomat.cz: `420` (+420) and `421` (+421). The value is the code without "+", as production submits it.

```html
<!-- zlavomat.sk: own order, own default -->
<minis-phone-input label="Telefón" prefix-label="Predvoľba" name="phone">
  <option value="421">+421</option>
  <option value="420">+420</option>
</minis-phone-input>
```

### Full international numbers

`+421 905 123 456` or `00421 905 123 456` becomes prefix `421` and number `905 123 456` when the prefix
is in the list:

- pasted or autofilled → at once
- typed → when the user leaves the field, so the text doesn't jump mid-word
- set as `value` (attribute or property) → on the next update

Dashes, dots and brackets in such a number become spaces. A prefix that is not in the list stays in the
field and makes it invalid. A number **without** `+` or `00` (`420777123456`) is never split: it can't be
told apart from a national number.

The component never formats the number while typing or on blur, like production. It accepts digits and
spaces only (production `[\d ]*`) and does **not** check whether the number exists: do that on the server
(production uses libphonenumber) and show the result in `error`.

## Usage

```html
<!-- Checkout, account, contact form -->
<minis-phone-input label="Telefon" name="phone" required></minis-phone-input>

<!-- Prefilled from the user's profile -->
<minis-phone-input label="Telefon" name="phone" value="+420 777 123 456"></minis-phone-input>

<!-- Server-side error -->
<minis-phone-input label="Telefon" name="phone" value="777 12"
                   error="Zadejte platné telefonní číslo."></minis-phone-input>
```

- Never build a phone field from a loose `<minis-select>` and `<minis-input>`; the label, error and
  autofill wouldn't belong together.
- **Width:** prefix + 6 px + 220 px. In a form column set `width:100%`; the number takes the rest and the
  prefix keeps its size.

## Accessibility

- The two controls sit in a `role="group"` named by the label. The prefix select is named by
  `prefix-label`, the number by the label.
- Tab goes prefix → number. Clicking the label focuses the number, and so does the browser after a failed submit.
- `autocomplete="tel-country-code"` on the prefix and `tel-national` on the number are built in.
- Description and error are linked to the number through `aria-describedby`.

## Tokens

**None of its own.** `--input-*` for the number, everything `<minis-select>` uses for the prefix, and
`--pixel-px-6` for the gap between them (Figma `pixel/px-6`).

## Differences from production

> Built from the production code, **not compared with the live checkout** it follows. The shared control was
> measured once on the live contact form (2026-12-29): height, font, prefix width, radius, padding and label gap
> match; since the same day the mobile label (16px) and the missing inset shadow do too. The gap to the number
> is 8px there (6px here, from the checkout code).

Source: `PhoneNumberInput.php:170-225`, `cart.styl:1844-1855` (`.cart__phone-flex`), `cart-phone.ts`,
`_phoneVerification.latte`. Everything in [input.md](./input.md#differences-from-production) and
[select.md](./select.md#differences-from-production) applies too.

| What | Production | Mini*S | Note |
|---|---|---|---|
| Pasted `+421 905…` | fails: the server prepends the prefix again and answers "Zadejte platné telefonní číslo."; phone verification strips the "+" and fails the same way | split into prefix and number | The only behaviour change. |
| Letters in the number | phone verification drops them as you type, the other forms reject them on submit | invalid after leaving the field | One behaviour everywhere. |
| Narrow space | the row wraps, the number drops under the prefix | the number shrinks | |
| Gap | 6 px in the cart, 4 px in the call-me-back and promo forms, whitespace elsewhere | 6 px | The checkout is the main use. |
| Prefix name | none (`<label>` belongs to the number) | `Předvolba` | Accessibility fix. |
| Autofill | `tel-country-code` in 3 templates; two cart templates set `tel-national` on the **prefix** | always `tel-country-code` + `tel-national` | Production bug, not copied. |
| Error skin | number only (`.input--error`, `.s-error`) | number only | Same. |

## Copy-paste prompt

> Use Mini*S `<minis-phone-input>` for every phone number: a visible `label`, `name="phone"` (it submits
> `phone[prefix]` and `phone[number]`), `required` when needed, server errors in `error`. Add `<option>`
> children only when the prefixes differ from +420 / +421. Set `width:100%` inside a form column. Page
> background `var(--color-background)`.
