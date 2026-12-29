# Radio

Single choice from a short list. Radios always come inside a `<minis-radio-group>`, which owns the
value and the form field; each `<minis-radio>` is one option.

- Custom elements: `<minis-radio-group>`, `<minis-radio>`
- Source: `packages/components/src/components/radio/`
- Storybook: *Components → Inputs → Radio*
- Figma: `radio` [node 6923:185](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-185)
  (`Selected` = `Unselected | Selected` × `State` = `Default | Hover | Disabled`, `Label`, `Show label`),
  `radio-group` [node 6923:219](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-219)
  (`Variant` = `Default | List`, `Show group label`) — page `📁 Inputs`
- Production source: `app/stylus/_base.styl` (`input[type='radio']`, `label`), `app/stylus/user.styl`
  (`.settings-form__radios`)

## When to use

- Two to about six mutually exclusive options that should all stay visible (delivery method, room type).
- Long lists → a select. On/off or several at once → `<minis-checkbox>`.
- Keep options active; prefer a message over `disabled` when an option is blocked by a missing step
  (see [principles](../principles.md#prefer-active-states-over-disabled)). Use `disabled` on an option
  only when it truly cannot be chosen (sold out).

## API — `<minis-radio-group>`

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `name` | string | — | Form field name. Reflected. |
| `value` | string | `''` | Value of the selected radio. `''` = nothing selected. Setting it selects the matching radio. |
| `label` | string | — | Visible group label (bold, 16px, 14px from 1008px: `--input-font-size`, like every field label), also the accessible name. |
| `required` | boolean | `false` | Form won't submit until an option is selected (`valueMissing`). |
| `disabled` | boolean | `false` | Disables every option. A disabled ancestor `<fieldset>` does the same. |
| `orientation` | `vertical \| horizontal` | `vertical` | Stack (8px gap) or a wrapping row (12px between options, production's label margin). |
| `variant` | `default \| list` | `default` | `list` = production's settings list: bordered box, one row per option, separator between rows, selected label bold. |

Methods and getters: `radios`, `form`, `validity`, `checkValidity()`, `reportValidity()`.

| Event | Detail | When |
|---|---|---|
| `change` | `{ value: string }` | The user selected a different option (click, label click, arrow keys, Space). Not fired when `value` is set from code. |

## API — `<minis-radio>`

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `value` | string | `''` | Submitted by the group while selected. |
| `checked` | boolean | `false` | Set by the group — change the group's `value` instead. Reflected. |
| `disabled` | boolean | `false` | Disables this option only. |

Default slot: the label text. Parts: `circle`, `label`.

## Keyboard and accessibility

- `role="radiogroup"` on the group (named by `label`), `role="radio"` + `aria-checked` on options.
- One Tab stop: the selected option, else the first enabled one (roving tabindex).
- Arrow Down/Right and Up/Left move **and select**, skip disabled options and wrap at the ends.
  Space selects the focused option. Focus ring: 2px `--color-border-focus`, 2px offset.

## Tokens

| Token | Value | Used for |
|---|---|---|
| `--radio-accent` | `var(--color-interaction-primary-surface)` (blue-45 / blue-65) | Ring and dot when selected |
| `--radio-accent-hover` | `var(--color-interaction-primary-hover-surface)` | Selected, hover |
| `--radio-border` | `var(--color-grey-50)` | Unselected ring (both modes) |
| `--radio-border-hover` | `var(--color-grey-40)` | Unselected, hover |
| `--radio-surface` | `var(--color-core-white)` | Face (white in dark mode too) |
| `--radio-label` | `var(--color-text-primary)` | Option and group label |
| `--radio-list-border` | `var(--color-border-subtle)` | `list` box border |
| `--radio-list-separator` | `var(--color-separator)` | `list` row divider |
| `--radio-list-surface` | `var(--color-surface-primary)` | `list` box fill |

Geometry: circle 16px, 1px ring, 10px dot (2px white gap), 6px to the label; label 16px, 14px from
1008px, line-height 150%. Disabled = 60% opacity. `list` rows: 12px padding, 16px radio-to-label,
radius `--border-radius-md`.

## Differences from production (accepted)

- **Drawn, not native.** Production styles a native `<input type="radio">`; the browser draws it, so it
  differs per browser. Mini*S draws the Chrome look (thin accent ring, white gap, dot) the same
  everywhere. Native unselected ring ≈ #767676 → `grey-50` (#6b6b70).
- **Hover** darkens the ring (`grey-40`, accent hover). Native radios do this too, browser-specific.
- **Disabled** = 60% opacity on radio and label, like production's disabled inputs (`_base.styl`);
  production's native disabled radio is browser-drawn and its label is not dimmed.
- **Focus ring** 2px solid focus blue, like `<minis-checkbox>`; production shows the browser's default.
- **`list` variant:** production's box is `#fff` in both modes and has no dark style; Mini*S uses
  `--color-surface-primary`. Production's row divider is a grey-90 border; Mini*S uses the alpha
  separator (separators divide, borders wrap). Production's 16px label stays 16px at every width, so
  the list does too.
- **Group label** is new: production writes a separate heading/label by hand. The field anatomy
  (description, inline error) is the text-input session's work (plan 036, session 1); until then use
  the group's `label` and the surrounding page for help text.

## Not built (plan 036, open question 3)

- Filter-panel radio `.filter-item__radio` (`_filters.styl`: 18px icon font `\e940` / `\e941`,
  row-reversed so the icon sits right, grey-50 / blue-45 colour, used in listing sort and distance
  filters) — belongs with `<minis-action-row>`-style filter rows, not this component.
- Chip radios `.tags--filter-form` / `.tags--radio` (`_tags.styl`: pill tags with a hidden or bare
  radio, checked = blue-45 fill) — a candidate variant of `<minis-tag>`.

## Examples

```html
<minis-radio-group name="delivery" label="Delivery" value="post">
  <minis-radio value="post">Czech Post</minis-radio>
  <minis-radio value="pickup">Pickup point</minis-radio>
  <minis-radio value="courier">Courier to the door</minis-radio>
</minis-radio-group>

<!-- inline -->
<minis-radio-group name="adults" orientation="horizontal" value="2">
  <minis-radio value="1">1</minis-radio>
  <minis-radio value="2">2</minis-radio>
  <minis-radio value="3">3</minis-radio>
</minis-radio-group>

<!-- required, in a form -->
<form>
  <minis-radio-group name="room" label="Room" required>
    <minis-radio value="single">Single</minis-radio>
    <minis-radio value="double">Double</minis-radio>
    <minis-radio value="suite" disabled>Suite (sold out)</minis-radio>
  </minis-radio-group>
</form>

<!-- production settings list (saved addresses) -->
<minis-radio-group name="locality" label="Address" variant="list" value="a">
  <minis-radio value="a">Vinohradská 12, Praha, CZ</minis-radio>
  <minis-radio value="new">Enter a new one</minis-radio>
</minis-radio-group>
```

```js
document.querySelector('minis-radio-group').addEventListener('change', (e) => {
  console.log(e.detail.value);
});
```
