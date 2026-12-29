# Password

Password field with a show / hide toggle and a Caps Lock hint, as on the production login, on
Mini*S tokens. `<minis-input>`'s skin and field anatomy plus the toggle joined to the right edge.

- Custom element: `<minis-password>` — its own element, not `<minis-input type="password">` (owner, 2026-12-29)
- Source: `packages/components/src/components/password/` (subclass of `MinisFormField`, see [input.md](./input.md))
- Figma: [`password` component set, node 7053:679](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7053-679) on the 📁 Inputs page (`Size` = `md | lg` × `State` = `Default | Filled | Hover | Focus | Error | Disabled | Readonly | Loading` × `Visible` = `false | true`, boolean `Caps Lock`)
- Storybook: *Components → Inputs → Password*
- Plan: `todo-plans/036-inputs-from-production.md` (session 6)

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `label` | string | — | Visible label. Or the `label` slot. |
| `autocomplete` | string | `current-password` | `current-password` for login, `new-password` for registration and password change. Passed through as is (`current-password webauthn` works). |
| `visible` | boolean | `false` | Shows the password as plain text. The toggle flips it; submit and reset set it back to `false`. |
| `toggle-label` | string | `Zobrazit heslo` | Accessible name of the toggle. It stays the same; `aria-pressed` carries the state. |
| `caps-lock-label` | string | `Máte zapnutý Caps Lock.` | Text of the Caps Lock hint. |
| `size` | `md \| lg` | `md` | `md` 40 px / 16 px, 32 px / 14 px from 1008 px; `lg` always 40 px / 16 px (every production password field with a toggle). |
| `value`, `name` | string | — | Submitted under `name`. Never prefill `value` in HTML. |
| `description`, `error` | string | — | Field anatomy from `MinisFormField`. Put the length rule in `description`. |
| `placeholder`, `minlength`, `maxlength` | — | — | Passed to the native input. |
| `required`, `disabled`, `readonly`, `loading` | boolean | `false` | As `<minis-input>`. `disabled` also disables the toggle; a readonly password can still be shown. |

Methods: `select()`, `focus()`, plus the form API of `MinisFormField` (`checkValidity()`, `reportValidity()`, `form`, `validity`…).

Events: `input` (native, every keystroke) and `change` (on commit). **Neither carries the value**; read
`value` or the form data when you need it, and never log it.

Slots: `label`, `description`, `error`. Parts: `label`, `control`, `control-wrap`, `toggle`,
`caps-lock`, `description`, `error-message`.

## Behaviour

- **Toggle:** a real `<button>` with a fixed name and `aria-pressed`. A mouse or touch press leaves focus
  in the field, and the caret or selection stays where it was. With the keyboard, Tab reaches it and
  Space / Enter flips it.
- **Icon shows the current state**, as production: crossed-out eye = hidden, open eye = visible.
- **Caps Lock hint:** appears under the field while the field has focus and Caps Lock is on, and sits in
  a `role="status"` region, so screen readers announce it. It is known from the first key press or
  click in the field (browsers don't report it earlier) and disappears on blur.
- **Enter** submits the surrounding form (`requestSubmit()`): an input in a shadow root can't do the
  browser's implicit submission itself.
- **Submit and reset hide the password again**, so it isn't left readable on screen.
- **Not kept for state restore:** the value is submitted with the form but not stored in the browser's
  session history (back / forward, reopened tab), as native password inputs behave.

## Usage

```html
<!-- Login -->
<form method="post" action="/prihlaseni">
  <minis-input size="lg" label="E-mail" type="email" name="username" autocomplete="username" required></minis-input>
  <minis-password size="lg" label="Heslo" name="password" required></minis-password>
</form>

<!-- Registration, password change -->
<minis-password size="lg" label="Zvolte si heslo" name="password" autocomplete="new-password"
                minlength="8" description="Minimálně 8 znaků" required></minis-password>

<!-- Server error -->
<minis-password size="lg" label="Heslo" name="password" error="Heslo nesouhlasí."></minis-password>
```

- No "repeat password" field needed; the toggle replaces it, as on the production frontend.
- Width: 220 px by default like every field; set `width: 100%` in a form column.
- **Password managers:** the native input is in a shadow root. Not tested with password managers or
  browser autofill yet — check them before using this for a real login.

## Tokens

**None of its own** (owner, 2026-12-29: as few tokens as possible, 1:1 between code and Figma).

| Part | Code | Figma variable |
|---|---|---|
| Field, label, error message | `--input-*` | `Input/*`, Layout `input/height`, `input/font-size` |
| Toggle width | `--linear-sp-linear-12` (48 px) | `linear/sp-linear-12` |
| Toggle height | the field's height | Layout `input/height`, `Input/lg/height` |
| Toggle border, corners, surface | `--input-border`, `--input-border-radius`, `--input-surface` | `Input/border/default`, `Input/border/radius`, `Input/surface` |
| Eye, hidden | `--color-text-secondary` (hover `--color-text-primary`) | `Color/Text/secondary` (no toggle hover variant) |
| Toggle and eye, visible | `--color-feedback-info-light`, `--color-text-accent-link` | `Color/Feedback/info-light`, `Color/Text/accent/link` |
| Caps Lock hint | `--color-feedback-warning-light`, `--color-text-primary`; padding `--input-error-message-padding-*`, type `--typography-size-sm` / `--typography-line-height-130`, corners `--input-border-radius` | `Color/Feedback/warning-light`, `Color/Text/primary`, `Input/error-message/padding-*`, `Typography/size/sm`, `Input/border/radius` |

Typed in Figma, as on every Mini*S field: the 60 % disabled opacity (see [input.md](./input.md#tokens)).

## Differences from production

Everything from [input.md → Differences](./input.md#differences-from-production) applies. On top
(source: `_login.styl:102-146`, `js/login/password.ts`, `LoginControl.latte:125-151`):

| What | Production | Mini*S | Note |
|---|---|---|---|
| Caps Lock detection | listens on the **toggle link**, so the hint never shows while typing the password | listens on the field | Deliberate fix. |
| Caps Lock hint, look | yellow message, 13 px / 18 px, padding 6 10, an arrow on login only; dark brown in dark mode | error-message box in yellow: 14 px, padding 4 8, no arrow; grey in dark mode | Nearest tokens (`feedback-warning-light` is grey in dark). |
| Caps Lock text | "MÁTE ZAPNUTÝ CAPS LOCK." in capitals | sentence case | Easier to read, and screen readers don't spell it out. |
| Toggle element | `<a href="#">`, name always "Zobrazit heslo", no state; in the cart it is named "Přihlášení" | `<button>` with `aria-pressed` | Accessibility fix. |
| Toggle width | 52 px | 48 px | Nearest spacing token. |
| Eye, visible | blue-65 #00b2e5 | `--color-text-accent-link` blue-45 #006eb9, dark blue-65 | The production blue is too faint on light blue. |
| Toggle surface, visible, dark | dark blue message background | `--color-feedback-info-light`, grey in dark | The blue open eye still marks the state. |
| Toggle hover | none | eye darkens | |
| Cart: toggle only on sign-up | the toggle is missing on the cart login | always there | One behaviour. |
| Cart / settings toggle offset | `height 40px; margin 6px 0 0` (`--cart`, `--settings`) | none | The offset only aligned it with the field's own margin. |
| After submit | stays visible | hidden again | |

## Copy-paste prompt

> Add a Mini*S `<minis-password size="lg" label="Heslo" name="password" required>` to the login form. For
> registration or a password change set `autocomplete="new-password"`, `minlength="8"` and put the
> rule in `description`. Show server errors through `error`. Don't build your own eye button, don't
> add a repeat-password field, and never log or prefill the value.
