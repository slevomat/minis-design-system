# Changelog

All notable changes to this project will be documented in this file.

## 2026-12-29

### Datepicker and Date Range — new components

- **`<minis-datepicker>`**: a date typed as `1. 2. 2027` or picked from a calendar. Popover from 768 px, full-screen view below. Plan 036, session 9.
- **`<minis-date-range>`**: from–to with one calendar; picking the start moves on to the end, and the range is previewed. Submits two dates under `start-name` and `end-name`.
- **`<minis-calendar>`**: the calendar both share, also usable alone. Written in Lit, no dependency.
- Limits: `min` / `max` (also `today`), `disabled-dates`, `only-dates`, `isDateDisabled`. `birthday` and `year-select` add month and year selects. Czech by default, Slovak with `locale="sk"`.
- The form value is ISO (`2027-02-01`). Production's backend has to accept it before adopting the component.
- Keyboard: arrows, Home / End, Page Up / Page Down, Escape; focus returns to the field.
- Not included yet: holiday and birthday marks.
- First unit tests in `packages/components` (`date.test.ts`: time zones, daylight saving, year ends).
- Figma: `date field` (`7061:1724`), `date range` (`7061:2291`), `date picker` (`7061:2828`), `calendar` (`7060:1898`) and `calendar day` (`7060:1157`) with a docs card (`7061:2829`) on 📁 Inputs. No new tokens.

### Form fields — one set of tokens in code and Figma

Plan 036 cleanup, before the date picker and autocomplete reuse the shared field style. Covers input, textarea, select, search, password, phone, stepper, radio, checkbox and file upload.

- **No inset shadow** on text fields in light mode, as on production's customer site since 2026-11-11. Dark mode never had one.
- **Field and radio group labels are 16 px, 14 px from 1008 px** (were 14 px everywhere), as production's plain `label`. A labelled field or group is 3 px taller on mobile. All use `--input-font-size`.
- Search keeps its 8 px side padding.
- Nothing else changes visually: computed styles of every story were compared before and after, light and dark, at 375 and 1280 px, with hover and focus.
- Figma 📁 Inputs: every size, gap, padding, radius, font and glow colour is bound to the variable the code uses. The error glow is now right in dark mode. `search` gained Hover, Readonly and Loading. Black outlines removed from the file-upload icons. The stepper label has the code's 150 % line height. Docs cards updated.
- Figma: the label sits 6 px above the field in input, select, textarea, search, password and phone, as in code (was 10 px). Field and messages moved into a `body` stack.
- Still typed in Figma on purpose: opacities (the exporter would write `60` instead of `0.6`), the italic placeholder and the file-upload remove button's shadow.

#### Tokens

- **Added:** `--color-border-focus-glow` and `--color-border-invalid-glow`, the border colour at 60 % (`color-mix(in srgb, var(--color-border-focus) 60%, transparent)`, same for `-invalid`), light and dark. Figma: `Color/Border/focus-glow`, `Color/Border/invalid-glow`.
- **In Figma now too:** `Input/width` (220 px) for the existing `--input-width`.
- `tokens.json` and `tokens.rgb.json` re-exported (exporter 1.3.2): these three tokens are added, and several descriptions are shorter. No other token changed.
- **Breaking, removed.** Each only renamed a general token; use the general one:
  - `--input-shadow` (no replacement)
  - `--input-focus-shadow` → `0 0 4px var(--color-border-focus-glow)`, `--input-invalid-shadow` → `0 0 4px var(--color-border-invalid-glow)`
  - `--input-label-font-size` → `--input-font-size` (now responsive), `--input-label-line-height` → `--typography-line-height-150`, `--input-label-font-weight` → `--typography-weight-bold`
  - `--input-lg-font-size` → `--typography-size-md`, `--input-description-font-size` → `--typography-size-xs`
  - `--input-error-message-font-size` → `--typography-size-sm`, `--input-error-message-line-height` → `--typography-line-height-130`, `--input-error-message-border-radius` → `--input-border-radius`
  - `--input-loader-color` → `--input-border-focus`, `--input-counter-over-text` → `--color-text-accent-danger`
  - `--textarea-lg-min-height` → `--input-lg-height`, `--textarea-lg-line-height` → `--typography-line-height-125`
  - `--select-option-disabled-text` → `--color-border`
  - `--stepper-button-font-size` → `--typography-size-xl`, `--stepper-button-font-weight` → `--typography-weight-bold`, `--stepper-disabled-opacity` → `0.5`

### Autocomplete — new component

- **`<minis-autocomplete>`**: a text field that suggests as people type, with the look of `<minis-input>` or, with `variant="search"`, of `<minis-search>`. Single choice only. Plan 036, session 10b.
- Suggestions come from a list (`items`, matched regardless of diacritics) or a function (`load`). The component handles the delay, loading, late answers and failure with a *Zkusit znovu* button.
- Free text by default. With `require-choice` the form gets the chosen item's ID, and text that matches nothing stays with an error.
- Rows show a label with the match in bold, an optional second line, and an icon or image. Full keyboard control and screen reader announcements.
- Search looks the same as before; it now shares the magnifier and clear button styles with the autocomplete. Its `results` slot stays, unused.
- Figma 📁 Inputs: component sets `autocomplete`, `autocomplete panel` and `autocomplete option`, with a docs card.
- No new tokens.

### Phone Input — new component

- **`<minis-phone-input>`**: country prefix (`<minis-select>`) and a number field under one label, as in the production checkout. Plan 036, session 8.
- Submits two form fields like production, `name[prefix]` (`420`) and `name[number]`. `internationalNumber` returns `+420777123456`.
- Prefixes are `<option>` children; the default list is +420 and +421.
- A pasted, autofilled or preset `+421 905…` / `00421 905…` is split into prefix and number (production answers with an error).
- Production look: 6 px gap, prefix as wide as its content, sizes `md` / `lg`, error skin on the number only. No tokens of its own.
- Figma: `phone input` component set (`7053:1963`) and docs card on 📁 Inputs.

### Select

- New `autocomplete` attribute, passed to the native `<select>`.

### Password — new component `<minis-password>`

- Password field from the production login on the shared field skin, sizes `md` and `lg`, with label, description, error, form behaviour and native validity from `MinisFormField`. Its own element, not a type of `<minis-input>`.
- Show / hide toggle: a real button with `aria-pressed`. Focus and caret stay in the field; submitting or resetting the form hides the password again.
- Caps Lock hint under the field, announced to screen readers. Production listens on the toggle, so its hint never shows while typing.
- `autocomplete` is `current-password` by default; use `new-password` for registration. Enter submits the form. No event carries the value, and it isn't kept in the browser's session history.
- Figma: `password` component set (`7053:679`) and docs card (`7053:1308`) on 📁 Inputs.
- No new tokens: `--input-*` and general tokens, the same ones in Figma. Docs: `docs/ai-prompts/components/password.md`.

### Search — no tokens of its own, 1:1 with Figma

- `<minis-search>` uses only `--input-*` and general tokens, the same ones the Figma `search` set binds. The mapping is in `docs/ai-prompts/components/search.md`.
- Side padding follows the other fields: the magnifier sits 8 px in (was 12 px, 10 px from 1008 px) and text with a submit button starts 8 px in (was 12 px). Text after the magnifier stays at 32 px.
- Clear and submit buttons are exactly as wide as the field is high (were 2 px narrower than in Figma). The loading dots no longer touch the submit button.
- Figma `search` (`6933:534`): side padding, magnifier gap, submit corners and inset-shadow colour bound to variables; typed 1 px paddings removed.

#### Tokens

- **Removed** (added 2026-12-16, each only renamed another token): `--search-width` (now `100%`), `--search-icon` → `--color-text-accent-link`, `--search-icon-inset` and `--search-padding-start-plain` → `--input-padding-x`, `--search-padding-start` → `--input-padding-x` + 16 px + `--linear-sp-linear-2`, `--search-clear-icon` → `--color-text-secondary`, `--search-clear-icon-hover` → `--color-text-primary`, `--search-submit-active-surface` → `--color-interaction-primary-surface`, `--search-submit-active-icon` → `--color-interaction-primary-accent`.

## 2026-12-22

### Tokens — brand headings step at tablet, 1% letter spacing, new `md`

Follows feedback from Slevomat's production developers on the token import.

- **Sizes** now reach their maximum from 768px, as production's `clamp()` does (about 800px), instead of 1480px:
  - `--typography-brand-xl-size`: 32px → **40px from 600px → 56px from 768px** (was 32px, 56px from 1480px)
  - `--typography-brand-lg-size`: 24px → **32px from 600px → 40px from 768px** (was 24px, 32px from 1480px)
- **Added** for special cases that keep one size: `--typography-brand-md-size: var(--typography-size-2xl)` (24px at every breakpoint) and `--typography-brand-md-line-height: var(--typography-line-height-110)`.
- **Breaking — letter spacing:** `--typography-spacing-3` (`0.03em`) is removed and replaced by `--typography-spacing-1: 0.01em`. Brand headings are the only text that used it.
- Figma: `Typography/spacing/3%` is renamed to `1%`, `typography/brand/md/{size,line-height}` are added, and the letter-spacing variables have short descriptions (they end up as comments in production's `_variables.styl`).
- Figma text styles: `Brand/Heading/xl` and `lg` use 1% letter spacing, `Brand/Heading/md` is new.
- `pnpm tokens:check` expects the new letter-spacing set and the `md` tokens.
- `tokens.json` and `tokens.rgb.json` re-exported (exporter 1.3.2). They also carry a rename already made in Figma for the textarea work: `--textarea-counter-{gap,text}` → `--input-counter-{gap,text}`. The code for it lands with that work; `tokens.css` is unchanged here.

### Page Header, Promo Card — brand heading changes

- **Page Header heading**: 40px from a 600px viewport and 56px from 768px (was 32px up to 1480px); letter spacing 3% → 1%. The badge seal is `sm` next to the 32px and 40px heading, `md` next to 56px.
- **Promo Card headline**: letter spacing 3% → 1%. Its size is unchanged.

### Breadcrumbs — dark text follows production's `$color-text-primary`

- Production replaced its hardcoded `light-dark(#000, $color-grey-90)` with `$color-text-primary` ([issue 46](https://github.com/slevomat/minis-design-system/issues/46), live since 2026-12-21), so the breadcrumbs text no longer needs its own dark value. Light mode is unchanged. The chevron keeps its grey-70 dark override.
- Docs: `breadcrumbs.md` describes the new values; `input.md` drops "Value text, dark" from the differences, because production's input text now matches Mini*S.

#### Tokens

- `--breadcrumbs-text` in dark: `var(--color-grey-90)` (#e3e4e6) → `var(--color-text-primary)` (#f1f3f5). The dark override is removed.

### Tag — Figma toggle icon follows its tokens

- Figma `tag/toggle` (`3805:1161`), all 16 variants: the icon fill was a raw `#000000`, so the heart stayed black in dark mode and `In Color=true` never showed the red one. It is now bound to `Color/Interaction/secondary/default/accent` (`In Color=false`, same as the label) or `Color/Interaction/danger/default/accent` (`In Color=true`), as `<minis-tag variant="toggle">` already does. The hidden `Icon/close` layers are bound too. No code or token change. Tag docs card has a 22 Dec 2026 changelog row.
- Figma `tag/toggle`, icon only + disabled + in colour (`4661:1284`): the icon is now the outline `Icon/heart` (was `Icon/heart-fill`). Only `State=Toggled` uses the filled heart; every other state uses the outline.

### Topbar — Figma sun and moon icons follow the theme

- Figma `TopBar`, `vibe-apps` (`5156:9285`): the icons in the light/dark toggle (`6761:1373`, `6761:1379`) had a raw `#000000` fill and stayed black in dark mode. Both are now bound to `Color/Interaction/secondary/default/accent`. No code or token change. Topbar docs card has a 22 Dec 2026 changelog row.

## 2026-12-16

### Navigation — Figma idle underline is transparent, as production

- Figma `Navigation-item` (`3470:607`), `State=default` (both variants): the underline stroke is now `Color/core/transparent` (was `Color/white-a/white-a5`, a faint line in dark mode). Production's `.horizontal-nav__link` and `.navigation__link` have `border-bottom 3px solid transparent`; `<minis-navigation-item>` was already transparent, so code is unchanged. Navigation docs card has a 16 Dec 2026 changelog row.
- Idle text stays `Color/Text/primary` / `--color-text-primary` (#f1f3f5 in dark), which is production's own semantic `$color-dark-text-primary`. Production's nav links and body text hardcode `light-dark(#000, $color-grey-90)` (#e3e4e6) instead; that is noted for production, not copied.

### Search — new `<minis-search>` (plan 036, session 10a)

One search field for production's three (header `.header-search__form`, error page `.search__form`, filters `.autocomplete--filters`). Owner's choices (2026-12-16): the base input skin, and with submit the magnifier moves right into the button.

- Subclass of `MinisFormField` on the `<minis-input>` skin: `size` = `md` | `lg`, hover, focus, error, disabled, readonly, `loading`; native `<input type="search">` without its own decorations.
- Leading magnifier in link colour (filters); a clear button once there is a value, Escape clears too (`clear` + `input` events).
- `submit-label` adds a submit button with the magnifier, blue with a white icon while the field has focus (error page `--active`). Enter and the button fire a cancelable `search` event (`detail.value`) and submit the surrounding form.
- The label is visually hidden by default and still names the field for screen readers; `label-visible` shows it. Width 100 % of its column.
- A `results` slot / part is reserved for `<minis-autocomplete>` (session 10b). Differences from production in `docs/ai-prompts/components/search.md`.
- Stories *Components → Inputs → Search*; `search.figma.ts` passes `pnpm figma:parse`. Figma: `search` component set on 📁 Inputs with a docs card and a Storybook dev resource.

#### Tokens

- **New** `--search-width`: `100%`.
- **New** `--search-icon`: `var(--color-text-accent-link)`; `--search-icon-inset`: `var(--linear-sp-linear-3)`, `var(--pixel-px-10)` from 1008 px.
- **New** `--search-padding-start`: `var(--pixel-px-32)`; `--search-padding-start-plain`: `var(--linear-sp-linear-3)`.
- **New** `--search-clear-icon`: `var(--color-text-secondary)`; `--search-clear-icon-hover`: `var(--color-text-primary)`.
- **New** `--search-submit-active-surface`: `var(--color-interaction-primary-surface)`; `--search-submit-active-icon`: `var(--color-interaction-primary-accent)`.

### Input — new `<minis-input>` and the shared field anatomy (plan 036, session 1)

Production's text field (`_base.styl:259-507`) as a Mini*S component, production look on Mini*S tokens.

- `<minis-input>`: `type` = `text | email | tel | url | number | search | date | time`; `size` = `md` (40 px / 16 px, 32 px / 14 px from 1008 px) | `lg` (always 40 px / 16 px, production `.input--big`); states hover, focus (blue border + glow), invalid (red border + glow), disabled, readonly (60 % opacity) and `loading` (three-dot loader, production `.s-loading`). Placeholder italic 0.92 em as production.
- Field anatomy: `label`, `description` and `error` attributes, each with a slot. The error box is production's `.inline-error-message`. The invalid skin follows `:user-invalid` (after editing or a submit attempt); `error` keeps it red even when focused.
- Form-associated via `ElementInternals`: submits `value` under `name`, resets, follows `<fieldset disabled>`, mirrors native validity (`required`, `pattern`, `type`…) and reports `error` as a custom validity error. Host `aria-label` is forwarded to the native input.
- The anatomy and form plumbing live in the base class `MinisFormField` (`components/field/`, exported) and the shared skin `fieldStyles`, so textarea, select, password, stepper and phone reuse them. Why not a `<minis-field>` wrapper: `docs/ai-prompts/components/input.md`.
- Stories *Components → Inputs → Input*; `input.figma.ts` and the missing `checkbox.figma.ts` pass `pnpm figma:parse`. Differences from production are listed in the AI doc.
- Figma: `input` component set (`6923:622`, `Size` × `State`, text properties Label / Value / Description / Error) on 📁 Inputs with a docs card and a Storybook dev resource; new `Input/*` variables in `.Components` and responsive `input/height`, `input/font-size` in Layout.

#### Tokens

- **New** `--input-field-border-hover`: `var(--color-border-strong)` (text-field hover; `--input-border-hover` stays the blue checkbox hover).
- **New** `--input-border-focus`: `var(--color-border-focus)`.
- **New** `--input-shadow`: `inset 1px 2px 4px 0px var(--color-black-a-black-a10)`, dark `none`.
- **New** `--input-focus-shadow` / `--input-invalid-shadow`: `0px 0px 4px 0px color-mix(in srgb, var(--input-border-focus | --input-border-invalid) 60%, transparent)`.
- **New** `--input-border-radius`: `var(--border-radius-md)`; `--input-padding-x`: `var(--linear-sp-linear-2)`; `--input-width`: `220px`; `--input-disabled-opacity`: `0.6`; `--input-loader-color`: `var(--color-border-focus)`; `--input-gap`: `var(--linear-sp-linear-1)`; `--input-label-gap`: `var(--pixel-px-6)`; `--input-color-scheme`: `light`, dark `dark`.
- **New** `--input-height`: `var(--pixel-px-40)`, `var(--pixel-px-32)` from 1008 px; `--input-font-size`: `var(--typography-size-md)`, `var(--typography-size-sm)` from 1008 px (new `@media (min-width: 1008px)` block after the component `:root`).
- **New** `--input-lg-height`: `var(--pixel-px-40)`; `--input-lg-font-size`: `var(--typography-size-md)`.
- **New** `--input-label-font-size`: `var(--typography-size-sm)`; `--input-label-line-height`: `var(--typography-line-height-150)`; `--input-label-font-weight`: `var(--typography-weight-bold)`.
- **New** `--input-description-text`: `var(--color-text-secondary)`; `--input-description-font-size`: `var(--typography-size-xs)`.
- **New** `--input-error-message-surface`: `var(--color-feedback-error-light)`, dark `var(--color-red-10)`; `--input-error-message-text`: `var(--color-text-primary)`; `--input-error-message-font-size`: `var(--typography-size-sm)`; `--input-error-message-line-height`: `var(--typography-line-height-130)`; `--input-error-message-padding-y`: `var(--linear-sp-linear-1)`; `--input-error-message-padding-x`: `var(--linear-sp-linear-2)`; `--input-error-message-border-radius`: `var(--border-radius-md)`.

### File Upload — new `<minis-file-upload>`

Production's new multiupload dropzone (`components/_multiupload-new.styl`, KSS `Selection.multiupload`) as a component — plan 036, session 3.

- Dashed SVG frame (4px stroke, dash 6/14, radius 8), hover tint, 3px dashed focus outline, drag-over frame and text, padding 16 / 40 (24 / 40 and min-height 240 from 600px of its own width), thumbnail grid (3 / 4 / 6 per row) with a progress overlay and a remove button per file.
- Client behaviour only: click or drop, `accept`, `multiple`, `max-files`, `max-size`, duplicates; events `files-added`, `file-rejected`, `file-removed`, `change`. **It never uploads** — the app calls `setProgress()`, `setDone()`, `setError()`.
- Form-associated (ElementInternals): submits every file under `name`, resets with the form, `required` → `valueMissing`, follows `<fieldset disabled>`.
- Production look on Mini*S semantic tokens; no new tokens. Accepted differences are listed in `docs/ai-prompts/components/file-upload.md`.
- Stories *Components → File Upload*; `file-upload.figma.ts` passes `pnpm figma:parse`. Figma: `file upload` component set on `📁 Inputs` with a docs card and a Storybook dev resource.

### Textarea — new `<minis-textarea>` (plan 036, session 4)

Production's `textarea` (`_base.styl:375-404`) on the shared field anatomy, production look on Mini*S tokens.

- `<minis-textarea>` subclasses `MinisFormField`: label, description, inline error, form association, validity, `size` (`md` | `lg`), `loading` work like `<minis-input>`.
- Production skin: min-height 40 px (32 px from 1008 px), padding 8 px, 22 px lines from 1008 px, `resize: vertical`; `rows` (default 2).
- `autoresize`: grows with the text and shrinks back, from the `rows` height up to `--textarea-max-height`, then scrolls (production `.js-autoresize-textarea`).
- Character counter: any `maxlength` shows `n/max` right-aligned on the description row (production `max-length-indicator.ts`), linked via `aria-describedby`; `no-counter` hides it; a longer value set from code turns it red.
- The counter lives in the shared base `MinisFormField` (new `maxlength`, `counter`, `no-counter`; description row wrapped in a `meta` part), so **`<minis-input>` gets it too**, opt-in with `counter` (codes and phone numbers don't want one). `<minis-search>` inherits it the same way. Subclasses choose the default through `counterByDefault`.
- Stories *Components → Inputs → Textarea*; `textarea.figma.ts` passes `pnpm figma:parse`. Differences from production (mobile line height, counter look, hard limit, autoresize also shrinks) are in `docs/ai-prompts/components/textarea.md`.
- Figma: `textarea` component set (`6929:1053`, `Size` × `State` × `Counter`) on 📁 Inputs with a docs card and a Storybook dev resource; new `.Components` `Textarea/padding/y`, `Input/counter/gap`, `Input/counter/text`, Layout `textarea/min-height`, and the Figma-only `figma-only/textarea/line-height`, `figma-only/textarea/lg-line-height`.

#### Tokens

- **New** `--textarea-min-height`: `var(--pixel-px-40)`, `var(--pixel-px-32)` from 1008 px; `--textarea-lg-min-height`: `var(--pixel-px-40)`.
- **New** `--textarea-padding-y`: `var(--linear-sp-linear-2)`.
- **New** `--textarea-line-height`: `var(--typography-line-height-125)`, `var(--pixel-px-22)` from 1008 px; `--textarea-lg-line-height`: `var(--typography-line-height-125)`.
- **New** `--textarea-max-height`: `none` (autoresize ceiling).
- **New** `--input-counter-gap`: `var(--linear-sp-linear-2)`; `--input-counter-text`: `var(--color-text-secondary)`; `--input-counter-over-text`: `var(--color-text-accent-danger)` (shared by every field with a counter).

### Radio — new `<minis-radio>` + `<minis-radio-group>`

Production's form radio (plan 036, session 2), production look on Mini*S tokens.

- `<minis-radio-group>` owns the field: `name`, `value`, `label`, `required` (valueMissing validity), form reset, `<fieldset disabled>` and state restore (ElementInternals, like `<minis-checkbox>`). One Tab stop (the selected option, else the first enabled one); arrow keys move and select, skip disabled options and wrap; Space selects. Fires `change` with `{ value }`. `orientation` = `vertical | horizontal`.
- `<minis-radio value>` is one option (`role="radio"`), `disabled` per option.
- Looks like production's native radio (`_base.styl`): 16px circle, thin accent ring and 10px dot, white face in both modes (production forces `color-scheme: light`), label 6px right, 16px text and 14px from 1008px. Checked side by side with a native radio in Storybook.
- `variant="list"` = production's `.settings-form__radios` (saved addresses in the voucher forms): bordered box, 12px rows divided by a separator, selected label bold. Kept as a variant (owner, 2026-12-16).
- Differences from production are listed in `docs/ai-prompts/components/radio.md`.
- Stories *Components → Inputs → Radio*; `radio.figma.ts` passes `pnpm figma:parse`.
- Figma: `radio` (`6923:185`, `Selected` = `Unselected | Selected` × `State` = `Default | Hover | Disabled`, `Label`, `Show label`) and `radio-group` (`6923:219`, `Variant` = `Default | List`) on the Inputs page, with a docs card and Storybook dev resources; new `Radio/*` variables in `.Components` (logged on its changelog card).

#### Tokens

- **New** `--radio-accent`: `var(--color-interaction-primary-surface)`; `--radio-accent-hover`: `var(--color-interaction-primary-hover-surface)`.
- **New** `--radio-border`: `var(--color-grey-50)`; `--radio-border-hover`: `var(--color-grey-40)` (the native ring, same in both modes).
- **New** `--radio-surface`: `var(--color-core-white)` (white in dark mode too, as production).
- **New** `--radio-label`: `var(--color-text-primary)`.
- **New** `--radio-list-border`: `var(--color-border-subtle)`; `--radio-list-separator`: `var(--color-separator)`; `--radio-list-surface`: `var(--color-surface-primary)`.

### Select — new `<minis-select>` (plan 036, session 5)

Production's native select (`_base.styl:310-319, 390-410, 454-461`) on the shared field anatomy, production look on Mini*S tokens.

- `<minis-select>` subclasses `MinisFormField`: label, description, error, `size` = `md` | `lg` (production `.select--big`), `loading`, `required`, `disabled`, `readonly` (blocked by the component, since a native select ignores it), form association and validity like `<minis-input>`.
- Options are light-DOM `<option>` / `<optgroup>` children, mirrored into the shadow `<select>` and kept in sync (MutationObserver). `placeholder` adds production's empty first option (`Vyberte` when the attribute is empty); with `required` it blocks submit. Without `value`, the option marked `selected`, else the first one, is chosen — like a native select. Getters `options`, `selectedIndex`, `selectedText`.
- Native OS arrow, as on every production select except `.time-wrapper` (owner, 2026-12-16). No default width (production has none): a select fits its longest option. Disabled options grey-80 / dark grey-60.
- Stories *Components → Inputs → Select* (incl. the country-prefix use the phone input will build on); `select.figma.ts` passes `pnpm figma:parse`. Figma: `select` component set (`6929:349`, `Size` × `State` × `Placeholder`, cloned from `input`, same variable bindings) on 📁 Inputs with a docs card (`6929:1054`) and a Storybook dev resource.

#### Tokens

- **New** `--select-option-disabled-text`: `var(--color-grey-80)`, dark `var(--color-grey-60)` (production `option[disabled]`). CSS only — no Figma variable (the option list is native).

### Tokens — Figma re-export with the input variables

- Figma re-export (exporter 1.3.2, 2026-12-16): `tokens.json` / `tokens.rgb.json` now carry the plan 036 input variables — 3 Layout (`--input-height`, `--input-font-size`, `--textarea-min-height`) and 35 Components (`--input-*`, `--radio-*`, `--textarea-*`, `--stepper-*`), all resolving to the values in `tokens.css`. Nothing removed, renamed or re-valued; `tokens:check` passes; the Storybook Tier toolbar shows the 3 new Layout tokens after a restart.
- The `--textarea-*` tokens reach `tokens.css` with the textarea branch (PR #49); until then `tokens:check --css` warns about `--textarea-min-height` only.
- Figma binds two of them differently from `tokens.css`, same values: `--input-border-radius` → `--radius-radius-8` (CSS `--border-radius-md`), `--stepper-button-disabled-accent` → `--color-interaction-secondary-border` (CSS grey-80 / dark grey-70 primitives).

### Plugin — `minis` 0.3.9: the docs card template carries the TODO pill

- **`/minis:figma-docs`**: the `Docs card — template` header is now a `pills` row — Storybook, then `TODO #NNN` (both with `REPLACE-ME` URLs). Set the TODO pill when a todo plan covers the component, delete it otherwise; the clone recipe in `kit.md` picks both pills by position.
- Figma (docs kit, Figma-only): TODO pills added to the cards of every open plan that covers one — #001 (Primitives, Heritage palette), #002 (Deal Card, Promo Card), #030 (Breakpoints, Containers, Production layouts report), #031 (Homepage findings), #034 (Illustrations), #036 (Input, Radio, File upload).
- Plugin README version table: row for 0.3.9.
- Version `0.3.8` → `0.3.9`.

### Plugin — `minis` 0.3.8: docs cards link their todo plan

- **`/minis:figma-docs`**: a card whose component is covered by a todo plan gets a `pills` row in its header — the Storybook pill, then a `TODO #<NNN>` pill (GitHub mark) linking `todo-plans/<NNN-…>.md` on GitHub. The docs-kit `.link` is now a component set, `Type` = `Storybook | TODO` (Figma-only kit). First use: the File upload card → `TODO #036`.
- **`/minis:figma-docs`**: component sets and docs cards sit directly on the page, never inside a Figma section — a section changes how Figma organises the components. The File upload set and card were moved out of theirs.
- Plugin README version table: row for 0.3.8.
- Version `0.3.7` → `0.3.8`.


### Stepper — new `<minis-stepper>` (plan 036, session 7)

Production's dynamic counter (`_dynamic-counter.styl`, `Product/_dynamicCounter.latte`, `js/input/dynamic-counter.ts`) as a `MinisFormField` subclass, production look on Mini*S tokens.

- − number + : buttons 44 × 40 px, only the outer corners rounded (8 px), bold 20 px link-coloured glyphs; field 80 px, radius 0, no shadow or glow. `input-width` = `narrow` (44) | `default` (80) | `wide` (142); `layout` = `stacked` | `one-line` (label beside, 48 px field, max 360 px).
- `min` / `max` / `step`: typing is clamped on commit, non-numbers revert, Escape reverts. At a limit the button turns grey (`aria-disabled`) but stays clickable; + at `max` shows `max-hint` for 2 s in the description area (production tooltip). Arrow Up / Down, Home / End; wheel blurs the field.
- `unit` / `formatValue` show a count text ("2 ks", "3 noci") over the field while it isn't focused, also as `aria-valuetext`. `disabled` dims the whole counter to 50 %. `stepUp()` / `stepDown()`, `valueAsNumber`, host `at-min` / `at-max`.
- Form-associated, label / description / error like Input. Stories *Components → Inputs → Stepper*; `stepper.figma.ts` passes `pnpm figma:parse`; differences from production in `docs/ai-prompts/components/stepper.md`. Figma: `stepper` component set on 📁 Inputs with a docs card and a Storybook dev resource.

#### Tokens

- **New** `--stepper-height`: `var(--pixel-px-40)`; `--stepper-button-width`: `var(--pixel-px-44)`.
- **New** `--stepper-button-border`: `var(--color-border)`, dark `var(--color-border-subtle)`.
- **New** `--stepper-button-surface`: `var(--color-interaction-secondary-surface)`; `--stepper-button-hover-surface`: `var(--color-interaction-secondary-hover-surface)`; `--stepper-button-accent`: `var(--color-text-accent-link)`.
- **New** `--stepper-button-font-size`: `var(--typography-size-xl)`; `--stepper-button-font-weight`: `var(--typography-weight-bold)`.
- **New** `--stepper-button-disabled-surface`: `var(--color-grey-95)`, dark `var(--color-background)`; `--stepper-button-disabled-accent`: `var(--color-grey-80)`, dark `var(--color-grey-70)`.
- **New** `--stepper-input-width`: `80px`; `--stepper-input-wide-width`: `142px`; `--stepper-input-one-line-width`: `var(--pixel-px-48)`; `--stepper-one-line-max-width`: `360px`; `--stepper-disabled-opacity`: `0.5`.

## 2026-12-15

### Breadcrumbs — new `<minis-breadcrumbs>` + `<minis-breadcrumbs-item>`

Built from production's breadcrumbs (`_breadcrumb.latte`, `components/_breadcrumb.styl`) for the deal detail row, which was a hand-rolled `<nav>` with `›` characters in secondary grey.

- `<minis-breadcrumbs>`: `<nav>` landmark (`label`, default "Drobečková navigace") with a list of items and an `action` slot for one trailing control (the save toggle). Below 944px of its own width (a 1008px viewport) the trail stays on one line, scrolls sideways into the container padding, starts at the end and fades the edges with more to scroll; from there up it wraps — as production.
- `<minis-breadcrumbs-item href>`: a link, or the current page (last item, `aria-current="page"`). The 10px `arrow-right` chevron is drawn by the item; the parent marks first and last.
- Matches production in light and dark (measured in Storybook): items #000 / #e3e4e6, chevrons #6b6b70 / #a8a9a8, 14px on a 24px line, 12px above and below (48px row), 8px around the chevron. Deliberate differences are listed in `docs/ai-prompts/components/breadcrumbs.md`.
- Stories *Components → Navigations → Breadcrumbs*; *Page Templates → Deal detail*, `layouts/deal-detail.md` and the `create-minis` template use it (the save toggle there is now `in-color`, red heart as production). `breadcrumbs.figma.ts` passes `pnpm figma:parse`.
- Figma: new `breadcrumbs` (`6898:1032`, `Action` boolean) and `breadcrumbs-item` (`6898:1031`, `State` = `default | hover | current`, `Separator`, `Label`) on the Navigations page, with a docs card and Storybook dev resources; the deal detail page template's Breadcrumbs slot holds a `breadcrumbs` instance (changelog row on the Page templates card). Figma binds `Color/Text/primary` / `secondary`, so its dark mode is a shade off production's.
- page-to-figma mapping: `.breadcrumb` maps to `breadcrumbs` and is no longer a gap.

#### Tokens

- **New** `--breadcrumbs-text`: `var(--color-text-primary)`, dark `var(--color-grey-90)`.
- **New** `--breadcrumbs-separator`: `var(--color-text-secondary)`, dark `var(--color-grey-70)`.
- **New** `--breadcrumbs-fade`: `var(--color-background)`.
- **New** `--breadcrumbs-gap`: `var(--linear-sp-linear-2)`; `--breadcrumbs-separator-size`: `var(--pixel-px-10)`; `--breadcrumbs-item-padding-y`: `var(--linear-sp-linear-3)`; `--breadcrumbs-line-height`: `var(--pixel-px-24)`; `--breadcrumbs-bleed`: `var(--container-padding)`.
- The two dark values sit in a new `[data-mode="dark"]` block after the component `:root` block: production's breadcrumbs use utilities whose dark colours are not `text-primary` / `text-secondary`.

### Plugin — `minis` 0.3.7: `/minis:app` doesn't force the website layout

- **`/minis:app`**: the side of a `<minis-sidebar-layout>` sidebar is the vibe app's own choice. Vibe apps don't have to copy the Slevomat website, so 0.3.5's "a listing with filters puts them on the left" now applies only when the page is a Slevomat web page (`variant="web"`). The rule itself stays where Figma-to-production work and "build me this design" prompts read it: `docs/ai-prompts/layouts/index.md` and `components/sidebar-layout.md`.
- Plugin README version table: rows for 0.3.6 and 0.3.7.
- Version `0.3.6` → `0.3.7`.

### Plugin — `minis` 0.3.6: page-to-figma knows the breadcrumbs

- **`/minis:page-to-figma`**: the mapping maps production's `.breadcrumb` (with the save toggle) to the new Figma `breadcrumbs` (`6898:1032`, `Action` = save toggle) and no longer lists breadcrumbs among the gaps.
- Version `0.3.5` → `0.3.6`. It reaches people once it is tagged (`minis--v0.3.6`) and the catalog entry moves to that tag.

### Tokens — `--color-surface-header`

Compared with production, our header was `--color-surface-primary` (#363b3e) in dark mode, while production's header and tabs band (`.horizontal-nav-wrapper`, `.navigation`: `light-dark(#fff, $color-dark-background)`) are the page background. No token said "white in light, page background in dark", so one was added.

- **New** `--color-surface-header`: `var(--color-surface-primary)` (#ffffff), dark `var(--color-background)` (#1b1c20). Figma: new Foundation variable `Color/Surface/header` (light → `Color/Surface/primary`, dark → `Color/background`, scopes frame and shape fill), a swatch in both Foundation Surface overviews.
- Figma bindings moved from `Color/Surface/primary` to `Color/Surface/header`: TopBar (web, vibe-apps), Navigation main nav and Tabs, the header bands of all six page templates and the deal detail Tabs band. Changelog rows on the Foundation colours, TopBar, Navigation and Page templates docs cards give the production comparison as the reason.
- Header and tabs bands use it in the layout docs (`layouts/index.md`, `deal-detail.md`, `checkout.md`), the `create-minis` app template and the Page Templates stories.
- Figma re-export (exporter 1.3.2, 2026-12-15): `tokens.json` / `tokens.rgb.json` now carry `--color-surface-header` with the same values as `tokens.css`, plus the six card spacing tokens already in `tokens.css` (`--deal-card-texts-gap`, `--deal-card-carousel-texts-gap`, `--deal-card-inset`, `--deal-card-features-padding-y`, `--promo-card-inset`, `--promo-card-texts-gap`) — added to the export, values unchanged. Nothing removed or re-valued; Storybook Tier unchanged.

### Tokens — dark-mode colours match Figma and production

`tokens.css` had drifted from the export since the first token import; Figma and production agreed with each other. Re-valued (Figma and the exports unchanged):

- `[data-mode="dark"]` `--schemas-classic-interaction-primary-surface` and `-border`: `var(--color-blue-45)` (#006eb9) → `var(--color-blue-65)` (#00b2e5). Primary buttons, the logo and everything on `--color-interaction-primary-*` in dark mode.
- `[data-mode="dark"]` `--schemas-classic-interaction-primary-hover-surface` and `-hover-border`: `var(--color-blue-35)` (#005685) → `var(--color-blue-75)` (#4dcdff).
- `--color-interaction-primary-hover-surface` and `-hover-border`: `var(--color-blue-35)` → `var(--theme-interaction-primary-hover-surface)` / `-border`, so hover follows the schema. Classic light is unchanged (blue-35); the **gift** schema now hovers to its own `--color-yellow-35` instead of blue.
- `[data-mode="dark"]` `--color-interaction-secondary-border`: `var(--color-grey-80)` (#cbccce) → `var(--color-grey-70)` (#a8a9a8).
- `--color-interaction-danger-surface`: light `var(--color-core-white)` → `var(--color-surface-primary)` (same white); dark `var(--color-core-transparent)` → `var(--color-surface-primary)` (#363b3e).
- New dark override `--color-interaction-transparent-hover-border: var(--color-interaction-transparent-border)`.
- `--navigation-border-color`: `var(--color-border)` (#cbccce / #8f8f8f) → `var(--color-border-subtle)` (#e3e4e6 / #51585d), production's nav line. Figma `Navigation` main nav and Tabs strokes rebound to `Color/Border/subtle`; Navigation docs card has a changelog row.
- **`pnpm tokens:check --css` now compares colours** (`css-colours`): every foundation colour that is one `var()` reference in both the references export and `tokens.css`, light against `:root`, dark against `[data-mode="dark"]`. Before, it only compared Layout values, so this drift passed. Three tests added.

### Topbar — logo colour from the token

- **Fix:** every code copy of the Slevomat logo hardcoded `#00B2E5` — the **dark-mode** colour — so on light pages it was the wrong blue. Production paints its header logo with `$color-interaction-primary-surface` (`#006eb9` light, `#00b2e5` dark) and Figma's `.logo-slevomat` is bound to `Color/Interaction/primary/default/surface`, so both were right.
- `<minis-topbar>` now sets `color: var(--topbar-logo-color, var(--color-interaction-primary-surface))` on the logo area; a slotted `<svg>` with `fill="currentColor"` takes it in every mode and colour schema. New override hook `--topbar-logo-color`.
- The logo artwork in the Topbar stories and the `create-minis` app template now uses `fill="currentColor"`; the Page Templates stories draw it as a mask painted with the token, as production does.
- Docs (`topbar.md`, `principles.md`, the component's JSDoc and Code Connect example) no longer suggest `<img slot="logo" src="/logo.svg">`; `topbar.md` has a **Logo colour** rule: never hardcode it.

### Card Grid — slotted photos fill their cells

- **Fix:** a slotted `<img>` now fills its grid cell and crops (`width/height: 100%; object-fit: cover`). Before, it kept its own aspect ratio, spilled over the cell and covered the gaps — in `variant="photogallery"` the wide photo ran under the two thumbnails, so the right half showed no gaps. Found in *Page Templates → Deal detail*; the Card Grid stories slot plain boxes, so they never showed it. A `<picture>`'s inner `<img>` can't be reached from the shadow DOM: style it yourself.
- Figma Card grid docs card: changelog row.

### Page Templates — Deal detail in Storybook

- Both page stories now show the real Slevomat logo in the topbar (`apps/storybook/public/slevomat-logo.svg`, the same artwork as the Topbar stories) instead of a text stand-in.
- **New story *Page Templates → Deal detail*** (`apps/storybook/stories/PageTemplates.stories.ts`): the Figma `page template/deal detail` built from Mini*S web components — header band, breadcrumbs + `Uložit` toggle, `<minis-card-grid variant="photogallery">`, title, tabs band, `<minis-sidebar-layout>` (description and inclusions left, price box and location right), and more deals as a swipeable row of `usage="carousel"` Deal Cards. Below 1008px the sidebar stacks under the main column.
- The header band is now one helper shared by both page stories. `layouts/index.md` and `layouts/deal-detail.md` point to the story; the Figma Page templates card's dev notes too.

### Page Templates — Listing in Storybook

- **New story *Page Templates → Listing*** (`apps/storybook/stories/PageTemplates.stories.ts`): the Figma `page template/listing` built from Mini*S web components — topbar + main nav, `<minis-page-header layout="content-left">`, quick-filter tags, then `<minis-sidebar-layout sidebar-position="left">` with checkbox filters on the left and Deal Card results (two a row on desktop) on the right. Below 1008px the filters stack above the results.
- `docs/ai-prompts/layouts/index.md` points to it; Figma Page templates docs card dev notes link it.

### Plugin — `minis` 0.3.5: listings get their filters on the left

- **`/minis:app`**: the layout guidance now says a listing with filters uses `sidebar-position="left"` (filters stack above the results), as production's category pages, and points to the Listing story. Before, it only described a sidebar on the right.
- Version `0.3.4` → `0.3.5`. It reaches people once it is tagged (`minis--v0.3.5`) and the catalog entry moves to that tag.

### Plugin — `minis` 0.3.4: the coach reminds you to update Figma docs cards

- **New coach rule set `figma-docs`** (`plugins/minis/skills/coach/rules/figma-docs.ts`): after any `use_figma` write to the MiniS DS file, Claude gets a note — update the docs card of every page the change touches (overview, usage, dev notes, a changelog row dated that day) with `/minis:figma-docs`, in the same session. Once per session; reads and other files stay quiet. Two new tests.
- **`/minis:figma-docs`** states the rule ("Every change to Mini*S in Figma updates its docs card"); it is also in `CLAUDE.md` → Figma. Why: the 2026-12-11 sidebar-layout change touched Figma without updating the docs cards.
- The Figma-write pattern is shared by the rule sets (`rules/patterns.ts`) and now also counts `description`, layout-sizing, `itemSpacing`, `setBoundVariable` and `setValueForMode` as writes.
- Version `0.3.3` → `0.3.4`. It reaches people once it is tagged (`minis--v0.3.4`) and the catalog entry moves to that tag.

### Figma docs — sidebar-layout and page templates

- Breakpoints & Containers changelog card (`1536:2620`): 11 Dec 2026 row for the `Sidebar position` property and the hugging variants.
- Page templates docs card (`6485:7617`): listing filters on the left in the overview, usage and dev notes; 11 Dec 2026 changelog row.

## 2026-12-11

### Sidebar Layout — sidebar on the left for listings

- **`<minis-sidebar-layout sidebar-position="left">`**: new attribute `sidebar-position` = `right` (default, unchanged) | `left`. `left` puts the 320px sidebar left of the main column, and renders it first, so reading order, tab order and the stacked order (sidebar above main below 1008px) follow what is seen. New export: type `SidebarPosition`.
- Why: production's category listings (all 20 listing templates, e.g. `/melnik/krasa-zdravi-a-relaxace/masaze`) put the 300px filters `<aside>` **left** of the results through `flex-wrapper--reverse`. `docs/ai-prompts/layouts/production-reference.md` recorded the sidebar as "right" for the category page; corrected from the production code (not re-measured live).
- **Figma `sidebar-layout`** (`6444:155`): new variant property **`Sidebar position`** = `right | left` (new variants `6763:327` columns, `6763:334` stacked; slots linked to the same `Main` / `Sidebar` properties). All four variants now hug their height — the stacked variant was a fixed 300px and its sidebar spilled over the row below.
- **Figma `page template/listing`** (`6483:147`): the Sidebar (filters) slot is now first — on the left from `lg`, above the results below it. Description updated.
- Storybook: new story *Sidebar Layout → Sidebar on the left (listing)*. Code Connect maps `Sidebar position`. `sidebar-layout.md`, `layouts/index.md` and `production-reference.md` updated.
- No token changes.

### Plugin — `minis` 0.3.3: backup assignee for proposal issues

- **`/minis:illustration`** (section 14) and **`/minis:animate`** (step 8): when GitHub refuses `--assignee JirkaKlima`, the skill tries `--assignee michalstrnadel` (Michal Strnadel, the backup illustrator) before creating the issue unassigned, and tells the user who it went to. Without a shell, the hand-over text names both.
- Version `0.3.2` → `0.3.3`. It reaches people once it is tagged (`minis--v0.3.3`) and the catalog entry moves to that tag.

### Topbar — `vibe-apps` gets an actions slot for a toggle group

- **`<minis-topbar variant="vibe-apps">`** now renders the `actions` slot on the right (it used to drop anything passed to it). Meant for app-level controls — typically a toggle group of icon-only `<minis-tag variant="toggle">` (light/dark, view mode). No search, still.
- Actions gap on `vibe-apps`: `--topbar-actions-gap` falls back to `--linear-sp-linear-2` (8px), matching Figma; `web` keeps 10px.
- **Figma `TopBar` `vibe-apps`** (`5156:9285`): new **Actions** slot (component property `Actions`) on the right, defaulting to a sun/moon `tag/toggle` icon-only pair, Light toggled.
- Storybook: new story *Topbar → Vibe apps — with a toggle group* (pressing one releases the other). Code Connect, `docs/ai-prompts/components/topbar.md` and the Figma docs card updated.

### Topbar, Navigation — Figma components are layout-neutral, like the web components

- **Figma `TopBar`** (`5156:9287`, both variants): removed the 100px side padding and the inner 1240px / 32px container. The component now spans whatever it is placed in, exactly like `<minis-topbar>` in code, which has never had its own padding or max-width. In the page templates (`6483:147` …) the topbar sat inside `container · wide` and added its own 132px a side on top, so it was much narrower than the Navigation below it; now both start and end on the same container edge.
- Production rebuilds (Homepage 1280 / 768 / 375): TopBar + Navigation wrapped in a container bound to `container/width` + `container/padding`, as in the templates.
- **Figma `TopBar` search** (`web` variant): the search field was absolutely positioned at a fixed 300px and slid under the actions on narrower bars (overlapping "Neoblíbené" at 736px). It is now in the auto-layout row — logo, search slot (fills, search max 300px, 48px either side), actions — so it shrinks like `<minis-topbar>`'s `flex: 0 1 300px` search (134px at 736px). Below ~600px the logo and actions alone are wider than the bar; there is still no mobile topbar.
- **Figma `Navigation`** (`5226:5557`, `main nav` and `Tabs`): same fix — removed the inner 1240px container and its 32px side padding, and the `main nav` item slot now fills instead of a fixed 1202px. `<minis-navigation>` never had either. In the templates the TopBar logo and the first navigation item now start on the same edge.
- Web components unchanged: keep wrapping `<minis-topbar>` and a `main-nav` `<minis-navigation>` in `<minis-container>`.
- Figma docs cards for TopBar and Navigation updated (new Layout column, changelog entry).

### Plugin — `minis` 0.3.2: proposal issues are assigned to the illustration designer

- **`/minis:illustration`** (section 14) and **`/minis:animate`** (step 8): `gh issue create` now passes `--assignee JirkaKlima`, so an illustration or animation proposal lands in the designer's queue without a manual step. If GitHub refuses the assignee, the skill creates the issue without it and tells the user to assign the designer by hand; without a shell it says so in the text it hands over. The login lives in the illustration skill's section 14 and is the one place to change when the designer changes.
- Version `0.3.1` → `0.3.2`. It reaches people once it is tagged (`minis--v0.3.2`) and the catalog entry in `slevomat/claude-marketplace` moves to that tag.

## 2026-12-10

### CI — a plugin release moves the catalog pin by itself

- New workflow `.github/workflows/marketplace-bump.yml`: a push of a `minis--v*` tag runs `scripts/marketplace-bump.sh`, which sets the `minis` entry in `slevomat/claude-marketplace` to `ref` = the tag and `sha` = its commit and pushes that to the catalog's default branch. That commit makes claude.ai re-sync, so the manual catalog PR is no longer needed. (A stamp commit alone, as in the plugin template, would not help here: the entry is pinned, so a re-sync would keep loading the old version.)
- The script pushes without a PR, so it runs the checks a reviewer did and stops with an error on any doubt: the tag is `minis--v<version>` and matches `plugin.json` in the tagged commit; that commit is on `master`; the catalog has exactly one `minis` entry, a `git-subdir` on this repo; the new version is not older than the pinned one; the diff is exactly the `ref` and `sha` lines; the catalog README does not show the ref; `claude plugin validate .` passes on the edited catalog. A re-run on a tag already in the catalog does nothing.
- Needs the repo secret `MARKETPLACE_SSH_KEY` (write deploy key `marketplace nudge (plugin CI)` on the catalog repo, on the `main protection` bypass list). Without it the job fails, so a release never goes missing silently. A red job means the catalog did not change: do the catalog step by hand (`plugins/minis/README.md` → "Catalog step").

## 2026-12-09

### Navigation, Menu — "Další" is selected instead of the row reordering

- **`<minis-navigation variant="main-nav">`:** the row keeps source order whatever is active. Until now an active item that didn't fit was pulled into the row and the last fitting item pushed into the menu, so categories moved from page to page. Now the active item stays in the "Další" menu: **"Další" is shown selected** (blue, bold, underline; green when the item is `color="positive"`) and the item is highlighted in the panel.
- New `current-label` attribute (default `aktuální stránka`): screen readers hear "Další, aktuální stránka: Dárky" while the menu holds the active item.
- **`<minis-menu>`:** new `active` (reflected), `color` (`default | positive`) and `active-label` props for the selected trigger. The trigger reserves its bold width, so selecting it never changes its width.
- **`<minis-navigation-item>`:** the active item now carries `aria-current="page"` (links) / `aria-current="true"` (buttons).
- Storybook: new stories *Navigation → Overflow — selected item in the menu* and *Menu → Selected trigger*. Figma Navigation component and docs card updated the same day.

#### Tokens

- No new tokens. The selected trigger reads the existing `--navigation-item-active-accent`, `--navigation-item-active-border-color` and `--color-text-accent-positive`.

## 2026-12-08

### Deal Card, Price Label — 8 px blocks, wide inset, larger list price (beta)

- **`<minis-deal-card>` list, wide (≥ 400px):** the texts and the feature chips now have the 8px inset too; the photo still spans the card. Wide and narrow differ only in title size and photo corners. A long title can wrap one line earlier.
- **Gap between the title, labels and info blocks:** 8px in list (was 6) and carousel (was 4). Cards are 6px (list) / 8px (carousel) taller.
- **`<minis-price-label size="md">`:** the price is 18px / 133% (Figma Heading/md, was 16px Heading/sm); the label is 40px tall (was 38). `size="sm"` unchanged.
- Source: Marian's approved target in the *Paní Výhodnost* file; the Figma components (`5495:768`, `_Price Label` `6567:492`) and the Deal Card docs card were updated the same day. Plan 002 → "Spacing vol. 3".
- **`<minis-promo-card>` follows (same day):** 8px between title and description (was 6) and the 8px text inset at both widths (was below 400px only); the photo still spans the card. Cards are 2px taller (306 / 292px standalone); in a listing row the photo and title stay level with the Deal Card. Figma Promo Card (`5495:409`) and its docs card updated.

#### Tokens

- `--deal-card-texts-gap`: `var(--pixel-px-6)` (6px) → `var(--linear-sp-linear-2)` (8px)
- `--deal-card-carousel-texts-gap`: `var(--linear-sp-linear-1)` (4px) → `var(--linear-sp-linear-2)` (8px)
- `--deal-card-inset`: value unchanged (8px); now applies to the list card at both widths
- `--promo-card-texts-gap`: `var(--pixel-px-6)` (6px) → `var(--linear-sp-linear-2)` (8px)
- `--promo-card-inset`: value unchanged (8px); now applies at both widths
- Figma `.Components`: new variables `Deal-card/texts-gap`, `Deal-card/carousel-texts-gap`, `Deal-card/inset` (→ `linear/sp-linear-2`) and `Deal-card/features-padding-y` (→ `linear/sp-linear-1`), plus `Promo-card/texts-gap` and `Promo-card/inset` (→ `linear/sp-linear-2`), exported as the existing `--deal-card-*` / `--promo-card-*` names. Fixed on purpose: the responsive `--spacing-layout-*` scale would grow the card with the viewport.

### Illustration — two versions; main components moved to MiniS DS

- **The centred-cog version is dropped** (illustration designer's decision, 2026-12-08). Every piece now has two versions: **no background** (400 × 400) and **cog on top** (400 × 457). Already done in Figma (MiniS DS) and on the "Ilustrace Slevomat" page.
- **`<minis-illustration>` — breaking: `cog="centred"` removed.** `cog` is now `none | top` (`IllustrationCog = 'none' | 'top'`), and the registry's `centred` offsets are gone. Nobody used the value; markup that still says `cog="centred"` renders without a cog — use `cog="top"`.
- **Main components moved** from the designer's WIP file (`9xKbc2sMwDZS1Tq9Thg5zu`, frame `2414:1295`) to **MiniS DS**, page `↳ Illustrations` (`6486:3063`): each is the first illustration in its `<Name> – animace` section, next to its Figma Motion animations. Only the illustration designer (Jiří Klíma) changes them. The WIP file stays the designer's working file; `email` is still only there (`3129:3056`).
- Code Connect (`illustration.figma.ts`): 15 pieces now map to the MiniS DS components (`6667:110239` …); `email` stays on the WIP file.
- Storybook: the Playground defaults to `cog: 'top'`, the cog select offers `none` / `top`, "Cog versions" shows none and top, "Sizes" uses `top`, and the story "All on the centred cog" is removed.
- Docs: `docs/ai-prompts/components/illustration.md`, `docs/ai-prompts/illustrations.md` and `docs/ai-prompts/index.md` — every `cog="centred"` example (full screen, bottom sheets 120 / 96) is now `cog="top"`.

### Plugin — `minis` 0.3.1: illustration skills follow the two decisions

- **`/minis:illustration`**: two versions only (no `kolo stred`); `references/library.md` points to the MiniS DS components with their new node IDs and component keys (email stays in the WIP file), and drops the centred-cog offsets. `scripts/proposal-section.js` also uses the local main component when the proposal section is on the MiniS DS Illustrations page. The rule "never write to the illustration file" stays, plus: the main components are in MiniS DS and only the illustration designer changes them.
- **`/minis:animate`**: "The two versions" (`bez pozadi` 400 × 400, `kolo nahore` 400 × 457), the checklist and the video export (always 400 wide) updated; `references/choreographies.md` lists the approved animations in MiniS DS (sections and frames `6667:…`).
- **Design coach** (`skills/coach/rules/illustrations.ts`, read 2026-12-08): advice says `cog="top"`; new rule `illustrations/cog-versions` flags any `cog` value other than `none` / `top`; the "cog never moves" check matches `cog="top"`. Tests updated (`claude plugin test plugins/minis`: 11 pass).
- Version `0.3.0` → `0.3.1`. It reaches people once it is tagged (`minis--v0.3.1`) and the catalog entry in `slevomat/claude-marketplace` moves to that tag.

## 2026-12-06

### Plugin — `minis` 0.3.0: the design coach (`/minis:coach`)

- **Design coach** (beta, plan 035): Mini*S design advice while you work. A hooks module in the plugin (`hooks/coach.ts`, Claude Code function hooks) checks every `Edit` / `Write` and every `use_figma` call against the rule sets. When a rule applies, Claude gets a short note after the tool result (the rule quoted from its source, what was seen, the fix, the command that does the work) and the person gets one toast. Advice, never a block; each rule once per file per session; silent on files no rule set covers.
- **`/minis:coach`** (beta): the same rules on request — reviews a screen, file, diff, Figma frame or pasted snippet and answers what to change, what's fine and which command to use. A skill, so it also works in claude.ai chat and Claude Design (no live coach there).
- **First rule set: illustrations**, quoted from the Figma card "Illustrations docs" (MiniS DS `6490:1026`, read 2026-12-06) and `docs/ai-prompts/illustrations.md`: one per screen, sizes 224 / 120 / 96 / 64, cog rules, no illustrations in list rows or cards, no recolouring or stretching, motion (once, 1.8 s, no loop, a static cog, Reduce Motion), proposals only. It points to `/minis:illustration` and `/minis:animate` instead of repeating them.
- Rule sets are data (`skills/coach/rules/<set>.ts`, shape in `schema.ts`), read by both the hook and the skill, so later sets plug in the same way: tokens (absorbs plan 026), layout (030), patterns (033). A side panel is a later phase.
- Needs a current Claude Code (tested on 2.1.335): older CLIs don't know the hooks module format, and `claude plugin validate` must run on a current one. Tests: `claude plugin test plugins/minis` (11). Live-tested in a Claude Code session on 2026-12-06; two false positives found there (the cog rule across HTML and CSS, Figma rules on read-only scripts) were fixed before release. The root `tsconfig.json` excludes the plugin's `hooks/`, `tests/` and `types/`.
- Plugin README (commands, "Where each command works", "The design coach"), `README.md`, `docs/ai-prompts/index.md`, `docs/ai-prompts/illustrations.md`, Storybook Vibe Coding Guide → Skills and the Figma READ-ME card (`6136:146`) updated. Symlink `.claude/skills/minis-coach` (transition name `/minis-coach`).
- Version `0.2.0` → `0.3.0`. It reaches people once the catalog entry in `slevomat/claude-marketplace` moves to tag `minis--v0.3.0`.

### Plugin — `minis` 0.2.0: `/minis:illustration` and `/minis:animate`

- **`/minis:illustration`** (beta): draws a new piece for the Slevomat illustration set from the illustration designer's rules (400 × 400 canvas, 6 px tonal contour, gloss, rim light, Mini*S tokens only, optical size B ≈ 284), measured against 2–3 library neighbours with `scripts/measure.js`. Every new or changed piece is a **proposal**: anyone draws in their own Figma file (no branches on the Organization plan, and only design-system owners can edit MiniS DS); design-system owners draw in MiniS DS → `↳ Illustrations` → section `Illustration proposals`. It ends with a review request — a note on the canvas, a ready Figma comment for the illustration designer (currently Jiří Klíma), and a GitHub issue after the user agrees. Only the designer moves a piece into the library.
- **`/minis:animate`** (beta): animates an illustration in Figma Motion in the fixed style (1.8 s, last frame = the static illustration, rigid objects, a static cog, three curves), always on a copy and only after the user says what it should do; checked on video with `scripts/contact-sheet.sh` (needs ffmpeg).
- Tested end to end on 2026-12-06 in MiniS DS (owner mode): a ticket proposal and its animation in the `Illustration proposals` section. The test found that the illustration file is **not a published library**, so `scripts/proposal-section.js` now clones neighbour instances already in the file and asks the user to paste missing ones; and that a rotated gloss loses its radial gradient on SVG import (fix now in the skill).
- Plugin README, `README.md`, `docs/ai-prompts/index.md`, Storybook Vibe Coding Guide → Skills and the Figma READ-ME card list both commands. Symlinks `.claude/skills/minis-illustration` and `minis-animate` (transition names `/minis-illustration`, `/minis-animate`).
- Version `0.1.2` → `0.2.0`, tag `minis--v0.2.0`. It reaches people once the catalog entry in `slevomat/claude-marketplace` moves to that tag.

### Illustration — new component (beta)

- **`<minis-illustration>`**: the 16 pieces of the Slevomat illustration library as a static web component — `lightbulb`, `map`, `compass`, `heart`, `heart-blue`, `coins`, `suitcase`, `bell`, `calendar`, `gift`, `lock`, `no-internet`, `feedback`, `cart`, `email`, `rate-app`. Attributes `name`, `size` (`sm` 64 · `md` 96 default · `lg` 120 · `xl` 224 px, the in-app sizes from the illustration rules), `cog` (`none` default · `centred` · `top`), `label` (empty = decorative).
- The drawings are the library components' SVG exports (then in the illustration file; the main components are in MiniS DS, page `6486:3063`, since 2026-12-08), cleaned by `packages/components/scripts/illustration-svg.py`; the cog is the brand cog vector from MiniS DS. Centred-cog offsets and cog-on-top positions are the ones measured in Figma.
- The cog takes the `-95` tint of the piece's main colour: `--color-yellow-95`, `--color-blue-95`, `--color-red-95` or `--color-green-95`. CSS custom properties `--illustration-size` and `--illustration-cog-color` (component-level overrides, no new tokens).
- Static only — the approved animations come to code later. New pieces only through `/minis:illustration` and the illustration designer's approval.
- Code Connect: `illustration.figma.ts` maps each of the 16 library components (kept valid for a possible plan upgrade).
- Docs: `docs/ai-prompts/components/illustration.md`, new foundation page `docs/ai-prompts/illustrations.md`; Storybook Components → Brand → Illustration.

## 2026-12-04

### Deal Card, Promo Card — equal heights in a row

- Both cards now fill their host's height, so in a grid or flex row that stretches its items (the default `align-items`) every card in the row is as tall as the tallest one. Before, the host stretched but the card inside kept its own height.
- **`<minis-deal-card>`**: list — the spare height goes under the info rows and the `features` chips sit on the bottom edge, level across the row; carousel — the bordered text box grows to the bottom, so the borders end on one line.
- **`<minis-promo-card>`**: next to Deal Cards the spare height goes under the description; the photo stays 2:1 and level with theirs.
- Outside a stretching parent nothing changes. No token changed.
- **Figma** (Deal Card `5495:768`, Promo Card `5495:409`): the inner frames (`article.product`, `a.product__link`, Deal Card `div.product__texts`) are set to fill the height, so a stretched instance behaves like the code; the variants still hug and their heights are unchanged. Both docs cards updated (Promo Card: web component, Storybook link, dev notes).
- Stories: Deal Card "List — a row keeps one height" (new) and Carousel with a longer title; Promo Card "In a listing row" now stretches.

### Promo Card — new component (beta)

- **`<minis-promo-card>`**: a campaign banner that takes a Deal Card's place in a listing row. Listings only, never carousels. Attributes `theme` (`pink` default · `brand` · `yellow` · `summer` · `green` · `blue`), `href`, `heading-level`; slots `image`, `headline`, `title`, `description`.
- Same spacing as `<minis-deal-card usage="list">` and the same 400px container query (Figma `Width` = `wide | narrow`): measured 304 / 290px tall at 414 / 304px, as in Figma.
- The headline is live brand text on production's cog-shaped badge (`--color-branding-*`); white (`--color-text-on-branding`) on pink / green / blue, `--color-blue-25` on brand / yellow / summer.
- Docs: `docs/ai-prompts/components/promo-card.md`; Storybook Components → Promo Card, including a story in a row of Deal Cards.

#### Tokens

- `--promo-card-image-radius: var(--border-radius-lg)`
- `--promo-card-texts-gap: var(--pixel-px-6)`
- `--promo-card-title-padding-top: var(--linear-sp-linear-1)`
- `--promo-card-inset: var(--linear-sp-linear-2)`
- `--promo-card-headline-padding-x: var(--linear-sp-linear-4)`
- `--promo-card-headline-padding-y: var(--linear-sp-linear-3)`
- `--promo-card-title-text: var(--color-text-primary)`
- `--promo-card-description-text: var(--color-text-secondary)`

### Plugin — `minis` 0.1.2: `/minis:app` also runs in claude.ai chat with code execution

- Tested 2026-12-04: in claude.ai chat with code execution, `/minis:app` cloned the repo, scaffolded and built a prototype in the cloud sandbox, and returned a zip plus desktop, mobile (390 px) and dark-mode screenshots. The 0.1.1 docs said chat was ✘; that was too strict.
- `app` skill, Step 0 now has three cases: Claude Code (as before), a shell in a cloud sandbox (go on: tell the user they get files and screenshots, not a live preview; check with a headless browser instead of the Browser pane; a blocked esm.sh, which the scaffolded page loads Lit from, is expected, so check against a local copy of Lit and leave the project files unchanged), and no shell (stop and explain). Its description says so.
- `page-to-figma` Step 0 notes that chat with code execution has a shell but no Claude in Chrome, so it still stops there.
- "Where each command works" table (plugin README, Storybook Vibe Coding Guide) now has three columns: Claude Code, claude.ai chat with code execution, no shell. Same line in `docs/ai-prompts/index.md`.
- Version `0.1.1` → `0.1.2`, tag `minis--v0.1.2`. It reaches people once the catalog entry in `slevomat/claude-marketplace` moves to that tag.

### Tokens — `--color-text-on-branding` (new)

- **`--color-text-on-branding`**: `var(--color-core-white)` in light and dark mode. Text and icons on a `--color-branding-*` surface, which keeps its colour in both modes, so the text must not flip like `--color-text-primary` does. Figma: `Color/Text/on-branding` in the Foundation collection (both modes → `Color/core/white`, scopes text + shape fill, WEB syntax set). In `tokens.json` / `tokens.rgb.json` from the 2026-12-04 export (exporter 1.3.2; no other token changed).
- **Figma Promo Card**: the headline text is bound to it instead of a raw `#FFFFFF`.
- **Page Header**: `--page-header-text` for the `pink`, `green` and `blue` themes `var(--color-core-white)` → `var(--color-text-on-branding)` (same colour). Figma PageHeader: its 45 white text layers rebound from `Color/core/white` to `Color/Text/on-branding`.

### Promo Card — Figma: Width property and the Deal Card spacing

- **Figma Promo Card** (`5495:409`): `Breakpoint` (`Desktop | Mobile`) renamed `Width` = `wide | narrow`, matching the Deal Card. Listings only, never in carousels.
- Spacing matched to the Deal Card list (vol. 2) and bound to variables: text block padding 0 (narrow 0 / 8 / 0 / 8), title ↔ description 6px, photo → title 4px. Narrow photo full-bleed with square corners, narrow title `Heading/sm` (16px). Desktop 316 → 304px, Mobile 306 → 290px. No web component yet; no token changed.
- The pink shape on the photo is bound to `Color/Branding/pink` (`--color-branding-pink`) instead of the raw `pink-45`.

### Deal Card, Sale Label, Price Label — Figma cleanup

- **Figma Deal Card** (`5495:768`): 28 variants → 3. `Card usage` renamed `Usage` (matches `usage`); `Content` replaced by `Width` = `wide | narrow` (the code's 400px container query; the two carousels merged); `Type` replaced by a `Sale label` boolean plus the exposed `Sale Label` / `Price Label` instances, where the label content is picked. The "Firts" / "Urgen" typos went with `Type`. Instances of the removed variants in other files need a manual swap after publishing.
- **Figma labels moved into MiniS DS**: `_Sale Label` (`6567:429`) and `_Price Label` (`6567:492`) were remote team-library components; they are now local hidden components (still `_`-prefixed, Deal Card only), bound to MiniS variables and the `Heading/sm` style, with `Size` = `sm | md` (was `Small | Medium`). The Deal Card and its instances in the file use them.
- Code Connect: `deal-card.figma.ts` maps `Usage` and `Sale label`; `sale-label.figma.ts` / `price-label.figma.ts` point at the new sets. Storybook dev-resource links added to both label sets. No component API or token changed.

## 2026-12-03

### Deal Card, Sale Label, Price Label — new components (beta)

- **`<minis-deal-card>`** — one deal in a listing (`usage="list"`, default) or a carousel (`usage="carousel"`). Attributes `usage`, `href`, `heading-level`; slots `image`, `action`, `title`, `variants`, `rating`, `labels`, `provider`, `location`, `distance`, `features`. `list` density follows the card's own width (container query at 400px): 18px title and a rounded photo from 400px; below it a 16px title, a full-bleed square photo and an 8px text inset. `carousel` adds the bordered text box, hides `variants` / `distance` / `features` and sets the slotted labels to `size="sm"`. No `type` attribute — the Figma `Type` variants are which labels you slot. API from plan 002, approved 2026-12-03.
- **Spacing = "Updated spacing vol. 2"** (a colleague's proposal, adopted 2026-12-03): about 9–10 % shorter than the current Figma component — photo → title 4px, blocks 6px (carousel 4px), title / variants / rating 2px, labels 4px, info rows 2px, carousel text box bottom 4px. Measured against Figma: 304px list 415.6px (Figma 415), carousel 288px 280.2px (280), 244px 258.2px (258).
- **`<minis-sale-label>`** — orange discount / urgency label; default slot + optional `detail` segment; `size="sm | md"`.
- **`<minis-price-label>`** — blue price label; default slot, `original` (sale look, with a hidden "Původní cena" for screen readers, `original-label` to change it), `stay`, and `stay-short` (shown at `size="sm"`, falls back to `stay`); `size="sm | md"`.
- All three are **beta**. Docs: `docs/ai-prompts/components/deal-card.md`, `sale-label.md`, `price-label.md`. Stories under Components → Deal Card. Code Connect files added (the label URLs are placeholders until the team-library source is known).

#### Tokens (new)

  - `--sale-label-surface`: `var(--color-feedback-warning)`
  - `--sale-label-text`: `var(--color-text-primary)`
  - `--sale-label-detail-surface`: `var(--color-surface-primary)`
  - `--sale-label-detail-border`: `var(--color-feedback-warning)`
  - `--sale-label-border-radius`: `var(--border-radius-md)`
  - `--sale-label-padding-x`: `var(--linear-sp-linear-2)`
  - `--sale-label-padding-y`: `var(--pixel-px-6)`
  - `--sale-label-sm-padding-y`: `var(--linear-sp-linear-1)`
  - `--sale-label-gap`: `var(--pixel-px-2)`
  - `--sale-label-icon-size`: `var(--pixel-px-16)`
  - `--price-label-surface`: `var(--color-feedback-info)`
  - `--price-label-text`: `var(--color-interaction-primary-accent)`
  - `--price-label-stay-surface`: `var(--color-surface-primary)`
  - `--price-label-stay-border`: `var(--color-feedback-info)`
  - `--price-label-stay-text`: `var(--color-feedback-info)`
  - `--price-label-border-radius`: `var(--border-radius-md)`
  - `--price-label-padding-x`: `var(--linear-sp-linear-2)`
  - `--price-label-padding-y`: `var(--linear-sp-linear-2)`
  - `--price-label-sm-padding-y`: `var(--linear-sp-linear-1)`
  - `--price-label-gap`: `var(--linear-sp-linear-1)`
  - `--price-label-stay-gap`: `var(--pixel-px-2)`
  - `--price-label-icon-size`: `var(--pixel-px-16)`
  - `--deal-card-image-radius`: `var(--border-radius-lg)`
  - `--deal-card-texts-gap`: `var(--pixel-px-6)`
  - `--deal-card-carousel-texts-gap`: `var(--linear-sp-linear-1)`
  - `--deal-card-title-padding-top`: `var(--linear-sp-linear-1)`
  - `--deal-card-title-gap`: `var(--pixel-px-2)`
  - `--deal-card-rating-padding-top`: `var(--pixel-px-2)`
  - `--deal-card-labels-gap`: `var(--linear-sp-linear-1)`
  - `--deal-card-info-gap`: `var(--pixel-px-2)`
  - `--deal-card-info-row-gap`: `var(--linear-sp-linear-4)`
  - `--deal-card-inset`: `var(--linear-sp-linear-2)`
  - `--deal-card-carousel-padding-bottom`: `var(--linear-sp-linear-1)`
  - `--deal-card-carousel-radius`: `var(--border-radius-md)`
  - `--deal-card-carousel-border`: `var(--color-border-subtle)`
  - `--deal-card-surface`: `var(--color-surface-primary)`
  - `--deal-card-features-padding-y`: `var(--linear-sp-linear-1)`
  - `--deal-card-features-gap`: `var(--linear-sp-linear-2)`
  - `--deal-card-action-inset`: `var(--linear-sp-linear-2)`
  - `--deal-card-title-text`: `var(--color-text-primary)`
  - `--deal-card-meta-text`: `var(--color-text-secondary)`
  - `--deal-card-meta-icon-size`: `var(--pixel-px-14)`

### Docs — `.deal-card` class renamed to `.deal-section`

- The deal-detail layout recipe (`docs/ai-prompts/layouts/deal-detail.md`) and the `create-minis` template used a `.deal-card` CSS class for section panels on the deal detail page. Renamed to `.deal-section` so agents don't confuse it with `<minis-deal-card>`.

## 2026-11-30

### Plugin — `minis` 0.1.1: each command checks for its tools first

- The Slevomat catalog lists the plugin in claude.ai chat and Claude Design too, but the commands are built for Claude Code. Each skill now checks for its tools before doing anything and, where they're missing, says what's needed and stops instead of half-running:
  - `app`: a shell (to run `git`, `pnpm` and a dev server). In chat it explains how to get set up in Claude Code and which components fit, and builds nothing.
  - `page-to-figma`: Claude in Chrome, the Figma tools and a shell; names whichever is missing before pass 1.
  - `figma-docs`: the Figma tools (Figma MCP in Claude Code, the Figma connector in claude.ai).
- The skills' `description`s say "Claude Code only" (or what they need), so Claude in chat is less likely to pick them up unasked.
- Docs: a "Where each command works" table in `plugins/minis/README.md` and the Storybook Vibe Coding Guide; a line in `docs/ai-prompts/index.md`; the tool-check rule in `CLAUDE.md`.
- Version `0.1.0` → `0.1.1`, tag `minis--v0.1.1`. It reaches people once the catalog entry in `slevomat/claude-marketplace` moves to that tag.

### Plugin — `minis` now comes from the Slevomat catalog

- The plugin is listed in the Slevomat plugin catalog (`slevomat/claude-marketplace`, marketplace `slevomat-ai`), which claude.ai syncs for the whole organisation, so it now works in **claude.ai chat and Claude Design** as well as Claude Code. The entry is a `git-subdir` pointing at `plugins/minis`, pinned to the tag `minis--v0.1.0` and its sha (slevomat/claude-marketplace#31).
- **This repo is no longer a marketplace:** `.claude-plugin/marketplace.json` is removed, so nobody gets the commands twice. The org-wide Claude Code managed setting that enabled `minis@minis-design-system` was cleared the same day. New install in Claude Code: `claude plugin marketplace add --claudeai claudeai-slevomat-claude-marketplace`, then `claude plugin install minis@claudeai-slevomat-claude-marketplace`. If you installed `minis@minis-design-system` yourself, uninstall it.
- Install docs updated in `README.md`, `plugins/minis/README.md`, the `app` skill, `docs/vibe-coding-guide.md`, `docs/ai-prompts/index.md`, the Storybook Vibe Coding Guide and `CLAUDE.md`.
- **Release** now ends with a PR in the catalog that moves `ref` and `sha` to the new tag; a merge to `master` alone releases nothing. Plugin version unchanged (0.1.0). Plan 010.

### Tokens — Figma exports re-exported with exporter 1.3.2 (no token changed)

- `tokens.json` (references, OKLCH) and `tokens.rgb.json` (resolved, HEX) re-exported from Figma with exporter 1.3.2, through the `minis-token-update` skill (plan 009 phase 3, the dry run). `pnpm tokens:diff`: no token added, removed, renamed or re-valued in either file; only `$metadata.exportDate` and `exporterVersion` (1.3.1 → 1.3.2) changed. `pnpm tokens:check` and `--css` pass; `tokens.css`, `palette-data.json` and the Storybook Tier values are unchanged.

### Tooling — `tokens:check` names the exporter setting that went wrong

- A file exported with the plugin's Format set to **CSS** (a `.json` name with CSS inside) now fails with `format: the file is CSS, not JSON` and says which settings to use, instead of a raw JSON parse error.
- A resolved value in `tokens.json` (the export mode was not References) now says so, instead of "never pixels".
- `minis-token-update` step 4: a table of Format / Mode / Colour per file, and how to read an export that only reached the clipboard. Both mistakes happened in the dry run and both were caught.
- 32 tests (`pnpm --filter @minis/tokens test`).

## 2026-11-27

### Tooling — `tokens:check` rejects the `figma-only/` group

- New check `no-figma-only`: an export that contains a `figma-only/` token (path segment `figma-only` or a `--figma-only-*` name) fails, like `line-height-px`. `tokens:check --css` also fails on a `--figma-only-*` token in `tokens.css`. 3 new tests (30 in all).
- Why: the Figma Layout collection now has `figma-only/sidebar/width`, a helper that lets the new Figma page templates stack their sidebar by Layout mode alone (the container content width per mode below `lg`, 320px from `lg`). It has no CSS meaning; the token exporter skips the group from 1.3.2. No token in `tokens.css` changed.
- Figma: six page template components (listing, deal detail, cart, homepage, magazine, vibe app) on the new `↳ Page templates` page, documented in `docs/ai-prompts/layouts/index.md` → "Figma Page Templates".

## 2026-11-26

### Plugin — `minis` 0.1.0, the Mini*S plugin for Claude Code

- **New Claude Code plugin `minis`** (`plugins/minis/`) with the repo as its own public marketplace (`.claude-plugin/marketplace.json`, name `minis-design-system`). Install: `/plugin marketplace add slevomat/minis-design-system`, then `/plugin install minis@minis-design-system`. Plan 010, phases 2–3; plan 019, phase 4.
- **Commands:** `/minis:app` (scaffold and verify a prototype on the web components), `/minis:figma-docs` (documentation cards in the MiniS DS Figma file) and `/minis:page-to-figma` (rebuild a live slevomat.cz page in Figma from Mini*S instances and bound variables, with findings cards; `skip-audit` = rebuild only; plan 031, needs Claude in Chrome and the Figma MCP).
- **Skills moved, not copied:** `.claude/skills/minis-app/` → `plugins/minis/skills/app/`, `.claude/skills/minis-figma-docs/` → `plugins/minis/skills/figma-docs/`. `.claude/skills/minis-app` and `minis-figma-docs` are now symlinks to them, so `/minis-app` and `/minis-figma-docs` keep working inside this repo (transition names).
- **New skill `page-to-figma`** (plan 031, from branch `page-to-figma-031`): source `plugins/minis/skills/page-to-figma/`, symlinked as `.claude/skills/minis-page-to-figma`. A new page type's build body is saved in the repo's plugin folder (or the run folder outside the repo), never into an installed plugin's cache. The homepage pilot's mapping and findings are in `audits/page-to-figma/2026-11-26-homepage/`. The `name:` frontmatter is gone: the folder name decides the command.
- `minis-app`: "Using this skill outside the monorepo" (`cp -r` into `~/.claude/skills/`) is replaced by the plugin install. Step 1 now offers to clone the public repo when there is no checkout.
- `minis-figma-docs`: the palette scripts are referenced as `${CLAUDE_SKILL_DIR}/scripts/`; a note says what it needs to run outside the repo.
- **Beta:** every command, and `minis-token-update`, is marked beta in the plugin README, the skills' own text, README, `docs/ai-prompts/index.md`, the Storybook Skills table and the Figma READ-ME card.
- **Versioning:** plugin semver in `plugins/minis/.claude-plugin/plugin.json` only; releases are tagged `minis--v<version>` (`claude plugin tag`). Rules in `CLAUDE.md` → "Claude Code plugin".
- Docs: `plugins/minis/README.md` (install, commands, update, project setup, requirements); README, `docs/vibe-coding-guide.md`, `docs/ai-prompts/index.md` and the Storybook Vibe Coding Guide → Skills ("Install the Mini*S plugin") point to the plugin instead of `cp -r`.

### Tokens — layout spacing follows Figma, one CSS tier per Figma mode (G12)

- **Why:** Figma's Layout collection and `tokens.css` disagreed on `--spacing-layout-*` below 1008px (gap G12). Production's `app/stylus/settings/_variables.styl` carries the same Figma Layout collection, mode for mode, so Figma is right and `tokens.css` follows it (owner decision; plan 030 → "Decided", `docs/ai-prompts/layouts/production-reference.md` 1.4). From 1008px up nothing changes.
- **Tiers:** `tokens.css` now has one media query per Figma Layout mode, named like the breakpoint it starts at: `default` < 360px (`:root`), `2xs` 360px (**new step**), `xs` 408px, `sm` 600px (**new step**), `md` 768px, `lg` 1008px, `xl` 1256px, `2xl` 1480px, `3xl` 1920px, `4xl` 2560px. Before, the 408px tier was called "sm" and there were no 360px and 600px steps.
- `--spacing-layout-xs`: 408–599px `var(--linear-sp-linear-2)` (8px) → `var(--linear-sp-linear-1)` (4px).
- `--spacing-layout-sm`: < 360px 12px → `var(--linear-sp-linear-2)` (8px); 408–599px 16px → `var(--linear-sp-linear-3)` (12px).
- `--spacing-layout-md`: < 360px 16px → 12px; 408–767px 24px → 16px; 768–1007px 24px → `var(--linear-sp-linear-5)` (20px).
- `--spacing-layout-lg`: < 600px 20px / 32px → `var(--linear-sp-linear-4)` (16px); 600–767px 32px → 20px; 768–1007px 32px → `var(--linear-sp-linear-6)` (24px).
- `--spacing-layout-xl`: < 408px 32px → `var(--linear-sp-linear-5)` (20px); 408–599px 48px → 24px; 600–1007px 48px → `var(--linear-sp-linear-8)` (32px).
- `--container-width`: the 1240px cap starts at 1008px (was 1256px). It renders like production's unconditional `max-width: 1240px`. Figma: `lg` and `xl` modes `100000px` → `1240`.
- `--container-padding`, `--container-narrow-padding`: Figma only — `default` mode 32 → 8px (a leftover) and `xs` mode 8 → 16px (16px from 408px, as production and `tokens.css` already had). `tokens.css` values unchanged.
- `--page-width`: 408–599px `var(--breakpoint-sm)` → `var(--breakpoint-xs)`, 600px+ `var(--breakpoint-sm)` (matches the Figma modes).
- **New** `--container-medium-width`: `100%` below 1008px, `1008px` from 1008px (Figma `container/medium/width`). For `<minis-container variant="medium">`.
- **New** `--layout-sidebar-width`: `320px` at every width (Figma `layout/sidebar/width`). For the main + sidebar layout.
- **Effect on components between 360 and 1007px** (they get tighter, as in Figma): `<minis-alert>` padding and gap and `<minis-card-grid>` gap (`xs`) 8 → 4px at 408–599px; `<minis-tag>` padding (`xs` / `sm`) 8 → 4px and 16 → 12px at 408–599px; `<minis-page-header>` (`sm`, `lg`) `lg` 32px → 16 / 20 / 24px below 1008px.
- **Storybook:** the Tier toolbar has one entry per Figma mode (`default`, `2xs`, `xs`, `sm`, `md`, `lg`, `xl`, `2xl – 4xl`) instead of five grouped tiers; `.storybook/tier-tokens.ts` exports the tier list and `tierFromWidth()`. The hand-injected brand sizes for the widest tier are gone: the Figma `2xl` mode carries them.
- **Export:** `tokens.json` and `tokens.rgb.json` re-exported with exporter 1.3.1 (`pnpm tokens:check` passes). Also in this export, not part of G12: the Gift theme `--theme-background`, `--theme-surface-faded`, `--theme-surface-primary` now reference `--color-schemas-gift-*` in the `gift` mode (was the classic values; fixed in Figma on 2026-11-20, `tokens.css` already had it). The `.Components` copy of `--accordion-padding-y`, which referenced itself, is no longer exported; the Layout token of the same name is unchanged.

### Container — `variant="medium"` (1008px), and a Figma component

- **New** `variant="medium"`: max width `--container-medium-width` (1008px from 1008px, full width below), padding `--container-padding`. For task pages (cart, login, checkout), matching production's 1008px `grid-wrap`. Non-breaking: `default` (1240px) and `narrow` (752px) are unchanged; `narrow` is now documented as the reading / form column. Owner decision, plan 030 question 2.
- **Figma:** new `container` component set (Breakpoints & Containers page, node `6444:148`), `Variant` = `default | medium | narrow`, a `Content` slot, max width and padding bound to the Layout variables. New `container.figma.ts`; Storybook dev-resource link added. The Containers diagram on the same page gets a **Medium container** row, and all three rows describe when to use them.
- Story: `Default vs Narrow` is replaced by `Width levels` (all three); the stories are now `layout: 'fullscreen'`, and the padding table follows the real tiers (8 / 16 from 408 / 32px from 1008).
- `docs/ai-prompts/components/container.md`: the three width levels, which page type uses which.

### Sidebar Layout — new `<minis-sidebar-layout>`

- **New component** for main + sidebar pages (deal detail, listing with filters, magazine): default slot = main column (fluid), `slot="sidebar"` = right sidebar, fixed `--layout-sidebar-width` (320px), gap `--spacing-layout-lg`. Side by side from a 1008px viewport, and only when its own width is at least 944px (what it gets inside a container there); otherwise one column, main first. The viewport condition is a media query because container padding jumps 16 → 32px at 1008px, so the content box is wider at 1007px (975px) than at 1008px (944px) and a container query alone would switch at about 976px. CSS parts `main`, `sidebar`. Owner decisions, plan 030 questions 1 and 3.
- **Figma:** `sidebar-layout` component set (node `6444:155`), `Layout` = `columns | stacked`, slots `Main` and `Sidebar`, bound to `layout/sidebar/width` and `spacing/layout/lg`. `sidebar-layout.figma.ts`, story, `docs/ai-prompts/components/sidebar-layout.md`, Storybook dev-resource link.

### Tooling — token-update skill and export checks

- **New skill `minis-token-update`** (`.claude/skills/minis-token-update/`, with a `typography.md` reference file), for the design-system team: the one procedure for turning a Figma token export into repo changes (validate, diff, `tokens.css` merge, build, both changelogs, production hand-over note). **Every typography change goes through it** (a size, a line-height ratio, letter spacing, a new text role), because Figma's responsive text depends on generated `-px` line heights, typed percentages and exporter rules that are easy to get silently wrong by hand.
- **`pnpm tokens:check`** validates `tokens.json` and `tokens.rgb.json`: exporter version >= 1.3.1 and the same in both files, the four plugin settings on, no `line-height-px` token, no self-referencing value, sentinel names (`--color-border`, `--color-separator`, `--color-interaction-primary-surface` present, `--color-border-default` absent), the letter-spacing set `--typography-spacing-{n2,n1,n0_3,0,3}` with values matching their names, Layout line heights as percentages and sizes as px. `--css` also compares `tokens.css` with the export in every Layout mode (mode widths come from the export's `breakpoints` group); `--group-file <file>` checks a single-group file made for production and compares it with `tokens.rgb.json`. Exit code 1 on a failure, so CI can use it.
- **`pnpm tokens:diff`** lists added, removed, renamed and re-valued tokens against `HEAD` (typography first, the Storybook Tier effect flagged) and fails when a token disappears that was not announced with `--expect-removed`.
- **`pnpm --filter @minis/tokens test`**: 27 tests for both scripts, using in-memory fixtures.
- No token or component changed. The current `tokens.json` (exporter 1.3.0) fails `tokens:check` until it is re-exported with exporter 1.3.1: it still holds the `--accordion-padding-y` self-reference and is one version behind `tokens.rgb.json`.
- Docs: `CLAUDE.md` → Token exports and `docs/ai-prompts/typography.md` §6 point to the skill. Plans: 015 and 016 `done`, 009 `in-progress`.
- **Vibe Coding Guide → Skills** (Storybook): a `minis-token-update` row (For: design-system team) and a "Where they live" note. Same listing in `README.md` (AI Skills table) and `docs/ai-prompts/index.md`.

## 2026-11-20

### Tokens — container padding reaches 32px at 1008px

- `--container-padding` and `--container-narrow-padding`: the 1008–1255px tier (Figma Layout mode `lg`) changed from `var(--linear-sp-linear-4)` (16px) to `var(--linear-sp-linear-8)` (32px). The 32px value now starts at 1008px instead of 1256px, the same as the production `grid-wrap`. Other tiers are unchanged: 8px base, 16px from 408px, 32px from 1008px.
- Changed in Figma (Layout collection, `lg` mode), `tokens.json`, `tokens.rgb.json` and `packages/tokens/src/tokens.css`.
- Effect: `<minis-container>` (both variants) and `<minis-page-header>` get 32px side padding between 1008 and 1255px. The narrow container keeps its 752px width, so its content area there is 688px (was 720px), which matches production's cart reading column.
- Storybook: the Tier toolbar's `md / lg` tier is split into `md` (768–1007px, Figma mode `md`) and `lg` (1008–1255px, Figma mode `lg`), because the two tiers now differ.
- Background: `docs/ai-prompts/layouts/production-reference.md`, open question 2.

### Tokens — Figma exports re-exported with exporter 1.3

- `tokens.json` (references, OKLCH, exporter 1.3.0) and `tokens.rgb.json` (resolved, HEX, exporter 1.3.1) re-exported from Figma, all collections, Light + Dark, naming settings on. The previous exports dated from 2026-05-22 and 2026-03-13 and predated exporter 1.2.1. Both files now record `$metadata.exporterVersion` and `$metadata.settings`.
- `packages/tokens/src/tokens.css` is **not** changed. Where Figma now differs from it (listed under "Figma ≠ tokens.css"), the CSS stays as it is until merged by hand.
- `apps/storybook/stories/palette-data.json` regenerated by the token build from the new exports.
- Checks: no `line-height-px` value anywhere; `--color-border`, `--color-separator`, `--color-interaction-primary-surface` present, `--color-border-default` absent; Layout line-height ratios match `tokens.css` in every mode.

#### Renamed in the export (now match `tokens.css`)

- `--typography-heading-large-*` → `--typography-heading-lg-*`, `--typography-heading-medium-*` → `--typography-heading-md-*`, `--typography-heading-small-*` → `--typography-heading-sm-*` (`-size`, `-line-height`), `--typography-mega-poster-size` → `--typography-heading-2xl-size`, `--typography-poster-size` → `--typography-heading-xl-size`. The aliases in `apps/storybook/.storybook/tier-tokens.ts` no longer match anything.
- Heritage names that contained spaces: `--color-dark mode-*` → `--color-darkmode-*`, `--color-premium club-*` → `--color-premiumclub-*`.

#### Added to the export (already in `tokens.css`)

- Typography collection: `--typography-font-family-{sans,mono,brand,emoji}`, `--typography-size-{3xs…5xl,xs-plus}`, `--typography-weight-*`, `--typography-line-height-{90,100,110,125,130,133,138,140,143,150,157}`, letter spacing `--typography-spacing-{n2,n1,n0_3,0,3}` (`-0.02em`, `-0.01em`, `-0.003em`, `0`, `0.03em`).
- Layout: `--typography-brand-{lg,xl}-{size,line-height}`, `--container-bleeding-edge-padding`, `--accordion-padding-y`.
- Foundation: `--color-separator` (black-a5 light / white-a35 dark), `--color-branding-*`, `--color-schemas-{classic,gift}-*`, `--font-text-bold`. Primitive `--color-white-a-white-a60`.
- Components: accordion, actionrow, tile, menuitem, `--separator-color`, `--separator-height`, `--tag-_togglestate` (Figma-only boolean).
- Text styles now carry letter spacing (headings `-0.02em`, heading lg `-0.01em`, body `-0.003em`); `--typography-heading-md` / `-sm` weight 500 → 600; body and heading lg/md/sm line heights reference the Layout role tokens; `--typography-brand-heading-{lg,xl}` added.

#### Export caught up with values `tokens.css` already had

- `--button-border-radius`: `var(--border-radius-sm)` → `var(--border-radius-md)` (4px → 8px). `--button-large-padding-x`: `var(--linear-sp-linear-4)` → `var(--linear-sp-linear-12)` (16px → 48px).
- `--theme-*` now reference `--color-schemas-*` (was `--schemas-*`). `tokens.rgb.json` only: dark `--color-background` `#000000` → `#1b1c20`, dark surfaces `#1b1c20` / `#333333` → `#363b3e`; body line heights unitless (`1.38`) → `138%`.

#### Figma ≠ `tokens.css` (not merged)

- Layout `--spacing-layout-*`: Figma `xs` (CSS base tier) `lg` 16px, `xl` 24px (CSS 20px, 32px); Figma `sm` (CSS 408px tier) `md` 16px, `lg` 20px, `xl` 32px (CSS 24px, 32px, 48px); Figma `md` `md` 20px, `lg` 24px, `xl` 32px (CSS 24px, 32px, 48px). The Storybook **Tier** toolbar follows the export, so its `2xs – xs` and `sm` tiers now show the Figma spacing.
- `--tag-padding-x`: Figma `var(--spacing-layout-sm)`, CSS `var(--spacing-layout-xs)`.
- Dark mode: `--color-interaction-primary-{surface,border}` Figma blue-65 / CSS blue-45, `-hover-{surface,border}` Figma blue-75 / CSS blue-35; `--color-interaction-secondary-border` Figma grey-70 / CSS grey-80; `--color-interaction-danger-surface` Figma `var(--color-surface-primary)` / CSS transparent; `--color-interaction-transparent-hover-border` Figma white / CSS blue-95.
- Gift theme: `--theme-background` Figma `var(--color-schemas-classic-background)` / CSS `var(--schemas-gift-background)`.
- `--color-blue-10`: Figma `oklch(0.21 0.04 238)`, CSS hue 239.
- Never copy into CSS: `--accordion-padding-y` in the `.Components` collection is `var(--accordion-padding-y)` (exporter self-reference); `--typography-weight-*` / `--font-text-bold` are names (`Bold`), not numbers; `--button-icon-opacity*` are `100` / `75`, not `1` / `0.75`; `--color-premiumclub-premium-gradient` is an SCSS string; brand text styles say weight 700 (CSS uses 400).

## 2026-11-13

### Tokens — transparent surface

- **Added** `--color-surface-transparent: var(--color-core-transparent)` (Foundation, same in light and dark mode). Figma: `Foundation` → `Color/Surface/transparent`, aliasing `Color/core/transparent` in both modes, scopes all fills + stroke like the other Surface tokens. In `tokens.json` / `tokens.rgb.json` under `color.foundation.{light,dark}.surface`.

### Accordion

#### Tokens

- `--accordion-surface`: `var(--color-core-transparent)` → `var(--color-surface-transparent)`. It skipped the Foundation layer and pointed at a primitive; the rendered value is unchanged (fully transparent). Figma: `.Components` → `Accordion/default/surface` now aliases `Color/Surface/transparent`.

### ActionRow

#### Tokens

- `--action-row-surface`: `var(--button-tertiary-surface)` → `var(--color-surface-transparent)`. It borrowed the Button's token instead of a Foundation one; the rendered value is unchanged (fully transparent). Figma: `.Components` → `ActionRow/default/surface` now aliases `Color/Surface/transparent` (was `Button/tertiary/default/surface`).
- `--action-row-hover-surface`: `var(--button-tertiary-hover-surface)` → `var(--color-interaction-tertiary-hover-surface)`, the Foundation token the Button resolves to anyway. Same value (blue-95 light, grey-20 dark). Figma: `ActionRow/hover/surface` now aliases `Color/Interaction/tertiary/hover/surface` (was `Button/tertiary/hover/surface`).

### Alert

#### Tokens

- **Renamed** (typo fix): `--alert-sucess-color-border` → `--alert-success-color-border` (`var(--color-feedback-success)`), `--alert-sucess-color-surface` → `--alert-success-color-surface` (`var(--color-feedback-success-light)`). Values unchanged.
- Figma: `.Components` → `Alert/sucess/color/*` renamed to `Alert/success/color/*`; same variable IDs, so every binding follows. `tokens.json` / `tokens.rgb.json` updated to match.
- **Breaking** for anyone who referenced the old names directly. `<minis-alert variant="success">` now reads the new names; production (`../slevomat`) never used them.

## 2026-11-12

### Wheel of Fortune — new placeholder component `<minis-wheel-of-fortune>`

- **New component**, standing in until the animated Rive wheel (built by a separate team) is ready. Draws a simplified SVG wheel and spins it with a CSS transition. The API is the contract the Rive version keeps; only the internals will change.
- `variant`: `default | broken | black-friday` (Figma `Variant`, "black friday" → `black-friday`). `language`: `cz | sk` (Figma `Language`), switching segment labels and the spin button (ZATOČIT / ZATOČIŤ).
- `spin(index?)` → `Promise<{ index, label }>`; events `minis-spin-start` (cancelable) and `minis-spin-end` (`{ index, label }`). Result announced in a live region; reduced motion shortens the spin.
- Component-scoped custom properties (no `tokens.css` change): `--wheel-of-fortune-size` (`320px`), `--wheel-of-fortune-spin-duration` (`4.5s`), segment fills `--wheel-of-fortune-blue` → `var(--color-blue-65)`, `-orange` → `var(--color-orange-75)`, `-red` → `var(--color-pink-55)`, `-dark` → `var(--color-grey-20)`, `-rim` → `var(--color-blue-65)`, `-label` / `-hub` → `var(--color-core-white)`, `-button` → `var(--color-blue-45)`, `-button-hover` → `var(--color-orange-75)`.
- Storybook: **Components → Brand → Wheel of Fortune**. Docs: `docs/ai-prompts/components/wheel-of-fortune.md`. Code Connect: `wheel-of-fortune.figma.ts`.
- Figma: the Kolotoč artwork became one `WheelOfFortune` component set (`Variant` × `Language` × `State`, 2048 × 2048) with a `_Spin button` sub-component (`Language` × `State` default/hover), plus a docs card. The nested button is not exposed: the wheel's `Language` sets the wheel copy and the button together, and the wheel's `State` shows the button hover. `State` is Figma-only; in code the hover is plain CSS `:hover` / `:focus-visible`. The original artwork is kept in an archive section on the page.

### Docs — `minis-figma-docs` skill listed

- **New skill `minis-figma-docs`** (`.claude/skills/minis-figma-docs/`), for the design-system team: writes and updates the documentation cards in the Mini*S Figma file from the file's internal docs kit (`docs/*` variables, `.docs/*` text styles, helper components, template stack). Figma only; it never writes the code docs.
- **Storybook → Vibe Coding Guide → Skills**: the table gained a **For** column (anyone prototyping / anyone designing a feature / design-system team) and a `minis-figma-docs` row; "Where they live" notes it needs the Figma MCP.
- **Storybook → Contribution guide**: new checklist row, *Figma docs card*.
- Same listing in `README.md` (AI Skills table, with the For column) and `docs/ai-prompts/index.md`.
- The Figma READ-ME page (`1:2`) lists the skills too, in the *AI prototyping toolkit* card.
- No component or token change.

## 2026-11-06

### Tokens — letter spacing named by percentage (todo-plans/016)

The old `--typography-spacing-*` block was a February 2026 leftover: px values and names that no longer matched Figma or production (`wide` was 0.4px here but 0.8 in Figma). Letter spacing is now em, so it scales with the font size, and each name carries its percentage: `n` = minus, `_` = decimal point.

- **Removed**: `--typography-spacing-normal` (`0px`), `--typography-spacing-tight` (`-0.16px`), `--typography-spacing-tighter` (`-0.32px`), `--typography-spacing-wide` (`0.4px`), `--typography-spacing-wider` (`0.8px`). Nothing in `packages/components` used them.
- **Added**: `--typography-spacing-0: 0`, `--typography-spacing-3: 0.03em` (Brand heading lg/xl), `--typography-spacing-n0_3: -0.003em` (Body md/sm), `--typography-spacing-n1: -0.01em` (Heading lg), `--typography-spacing-n2: -0.02em` (Heading 2xl/xl/md/sm). Production's Stylus build already used em with the old names; it gets the new names on its next export.
- Figma: the variables are `Typography/spacing/-2%`, `-1%`, `-0,3%` (Figma forbids `.` in names), `0%` and `3%`. Text styles type the percentage instead of binding them, because Figma applies a bound number as pixels. Brand heading lg/xl are now 3 % (were bound to a 1px variable). Needs exporter ≥ 1.2.1.

### Page header

- **Heading letter spacing**: `var(--typography-spacing-extra-wide, 1px)` → `var(--typography-spacing-3, 0.03em)`. The old token never existed, so the heading always used the 1px fallback. **Visible change**: about 1px at 32px is unchanged (0.96px), but at the 56px desktop size it grows from 1px to 1.68px.
- Location switcher `-0.02em` → `--typography-spacing-n2`; description, "more" content and its toggle `-0.003em` → `--typography-spacing-n0_3`. Same values, no visual change.

### Topbar

- `vibe-apps` app name: `-0.01em` → `--typography-spacing-n1`. Same value, no visual change.

### Figma — line height follows the Layout modes (todo-plans/015)

- Heading lg/md/sm and Body md/sm bind new Figma-only variables `typography/<role>/line-height-px` (rounded size × ratio per Layout mode), so their line height now changes with the mode, as font size already did. The exporter (≥ 1.1.0) skips them; `tokens.css` is unchanged.
- The `-px` and the new `Typography/spacing/*` variables carry Web Code Syntax (`var(--typography-heading-lg-line-height)`, `var(--typography-spacing-n2)` …), so Dev Mode shows the CSS token instead of a pixel value.
- Ratio variables (`Typography/line-height/N%`, Layout `typography/*/*/line-height`) have no scopes any more, so they can't be bound by accident; binding them gave e.g. 1.3px.
- Line-height primitive values corrected to match their names (CSS unaffected, the exporter reads the name): `Typography/line-height/140%` 1.96 → 1.40, `90%` −0.10 → 0.90, `130%` and `110%` restored to 1.30 and 1.10 after an experiment.
- Requires the token exporter **1.2.1** (`slevomat/figma-plugins`).

### Docs

- New `docs/ai-prompts/typography.md`: a self-contained guide covering the type roles with sizes, line heights and letter spacing per breakpoint, the CSS tokens, the Figma rules (`-px` variables, typed percentages), the exporter, the production (Nette/Stylus) mapping, and how to change typography. It is linked from `index.md`, `getting-started.md` (which also gained a short sizes / line height / letter spacing section) and `CLAUDE.md`.
- `CLAUDE.md` → Token exports: a typography subsection (Figma-only `-px` variables, values from names, exporter ≥ 1.2.1).
- Storybook Design Tokens: a **Letter Spacing** table on the Typography page, and each Text Styles row shows its letter-spacing token.
- Topbar docs and comment: Heading/lg steps 20 → 24px at ≥768px (was wrongly ≥1480px).

## 2026-10-29

### Tokens package — exports only what the build writes

`@minis/tokens` advertised files its build stopped writing on 2026-02-27, when the build switched to copying the Figma-exported `tokens.css`. Their content ships in `tokens.css` now.

- **Removed package exports** (all 404'd): `./foundation`, `./foundation/light`, `./foundation/dark`, `./layout`, `./breakpoints`, `./themes/default`, `./themes/gift`. Use `tokens.css` instead: dark mode is `<html data-mode="dark">`, the gift schema is `[data-theme="gift"]`, breakpoints and layout tokens are in the same file. Remaining exports: `.` (`dist/index.css`), `./tokens.rgb`, `./fonts/*`.
- **`create-prototype` fix**: the template no longer links `/vendor/layout.css`, so a freshly scaffolded prototype loads without a 404. The same dead link was removed from the page skeleton in `docs/ai-prompts/layouts/deal-detail.md`.
- The build no longer creates empty `dist/foundation/` and `dist/themes/` directories.
- `packages/tokens/README.md` rewritten for the single-file package; the legacy `src/foundation`, `src/layout`, `src/breakpoints` and `src/themes` files are marked as not built (their values have drifted from `tokens.css`).
- No token added, renamed or re-valued; `tokens.css` unchanged.

### Packages — `@minis/icons` and `@minis/components` ship their type declarations

Both `package.json` files point `types` at `dist/index.d.ts`, but no build ever wrote one.

- **Cause**: both packages extend the root `tsconfig.json`, whose `noEmit: true` silenced the `declaration: true` in their own config. Their `tsc` step only type-checked. TypeScript consumers got `any` for everything (TS7016), and `IconName` gave no autocomplete.
- **Fix**: each package's `tsconfig.json` sets `noEmit: false` + `emitDeclarationOnly: true`, and the build runs `vite build && tsc`, because Vite empties `dist` first. `dist` now has a `.d.ts` (+ map) next to every module: 291 in icons, 39 in components.
- **`dist` mirrors `src` file names**: Vite's `fileName: 'index'` was applied to every preserved module, so `dist` held `index.js` … `index294.js`. Files are now named after their source (`dist/icons/plus.js`, `dist/components/button/button.js`). This also makes the `@minis/components/button` subpath export and the documented `@minis/icons/dist/icon.js` import resolve; both pointed at files that did not exist. `dist/index.js` is unchanged, so `create-minis` prototypes are unaffected.
- **Lit is no longer bundled**: `external: ['lit']` matched only bare `lit`, so `lit/decorators.js` and `lit/directives/*` (with their `lit-html` / `@lit/reactive-element` internals) were copied into `dist`, a second Lit next to the `lit` dependency. `external` now covers every `lit/…` entry point. The `create-minis` import map already maps `lit/`.
- **Root `pnpm typecheck`** resolves `@minis/icons` / `@minis/components` to their `src`, like Storybook's Vite alias, and skips `dist`. With declarations present it would otherwise see every custom element declared twice. The package `tsconfig`s reset `paths`, so their declaration build stays inside their own `src`.
- The Storybook icon story imports `iconSets` / `iconAliases` from `@minis/icons` again, replacing the source-path workaround from the Icons 2.0 sync.
- No component, icon or token change.

### Icons — synced with the Slevomat Icons 2.0 Figma library

Source: [Slevomat Icons → Icons](https://www.figma.com/design/lZsWlkVSBRTlpI2vKpnAXT/Slevomat-Icons?node-id=2-4). The library was rebuilt as "Icons 2.0": every glyph sits on a 24×24 frame with a 20px live area, centred on its ink, and duplicate drawings were merged.

- **All 194 existing icons redrawn** from the new Figma artwork. Same names, but glyphs are now consistently sized and centred, so most render a little larger or shifted compared to before. Some names now carry a different drawing because Figma kept the clearer twin of a duplicate pair: `calendar`, `document`, `home`, `mail`, `plane` and `position` changed style (outline ↔ filled).
- **93 new icons**, 287 in total. New: 12 Core icons (e.g. `explore`, `like-outline`, `moon`, `sun`, `practical`), 39 UI icons drawn in Figma only (e.g. `plus`, `minus`, `eye-outline`, `login`, `sign-out`, `settings-outline`, `home-outline`) and the S-icons, Premise, USP, HR, Admins and Allergens sets.
- **25 deprecated aliases**: names Figma merged into another icon still render, as their merge target: `bus1`, `calendar1`, `calendar2`, `car1`, `car2`, `chest` → `chest-outline`, `children1`, `circle-dollar-fill` → `circle-dolar-fill`, `document1`, `document2`, `error` → `error-fill`, `eye1`, `like`, `like1` → `like-fill`, `mail1`, `meal1`, `no-signal` → `no-wifi`, `photo-gallery` → `photo-library-gallery-images`, `plane1`, `plane2`, `position1`, `term` → `calendar`, `train1`, `train2`, `wifi1`. The full table is in `docs/ai-prompts/components/icon.md`. Use the target name in new code.
- **New exports** from `@minis/icons`: `iconSets` (names grouped by Figma section) and `iconAliases` (deprecated name → target). The `error` path export is now a deprecated alias of the new `errorFill`.
- **Not shipped**: colour sets (flags, colour allergens, socials, brand logos, menu, benefits) because `<minis-icon>` is mono; `usp/fortune-wheel` (multicolour); `hr/bulb` (name clash with `usp/bulb`); the provisional Legacy and Uncategorised sections.
- `plus`, `minus` and `chat-outline` are stroke-based in Figma; they render with `stroke="currentColor"`, so colour inheritance works as for every other icon.
- Storybook **Components → Icons** now groups the grid by Figma section and lists the deprecated aliases.
- No `tokens.css` change.

## 2026-10-22

### Page header — `content-left` mobile text keeps clear of the photo

Matches Figma (`Layout=Content left`, `Breakpoint=xs`, node `5678:2832`).

- **Mobile (container below 768px)**: the content column gets `padding-right: var(--linear-sp-linear-16)` (64px), so the heading, description and "more" text wrap before the top-right photo instead of running under it.
- Desktop is unchanged (the existing `--_text-limit` already keeps text off the 280px photo). `inspirations` is unchanged.
- No `tokens.css` change.

## 2026-10-09

### Page header — badge seal uses the badge's own sizes

Matches Figma: the seal is never an in-between size.

- **Seal size follows the heading**: the 32px heading gets `<minis-badge size="sm">` (32px) with a 4px gap; the 56px heading (1480px viewport and up) gets `size="md"` (43px) with an 8px gap (`--linear-sp-linear-1` / `--linear-sp-linear-2`). Applies to every layout, `default` included.
- **Was**: a size computed from the heading font-size — `0.8em` / `0.27em` gap in `default` (≈26px / ≈45px seals), and a 32→43px / 4→16px interpolation in the newer layouts, so mid-size viewports got seals no badge size defines.
- The component reads the heading's computed font-size and sets the badge's `size` attribute; a `ResizeObserver` on the heading re-checks it, so it follows viewport changes even inside a fixed-width column.
- Internal `--_badge-size` removed. No `tokens.css` change.

### Page header — badge seal size is fixed (breaking)

The seal's size and gap are set by the design system, not per page.

- **Removed** the public `--page-header-badge-size` and `--page-header-badge-gap` properties. The seal now always uses the internal `--_badge-size` / `--_badge-gap` (`0.8em` / `0.27em`; the `inspirations`, `content-left` and `centric` layouts interpolate them to Figma's 32px→43px seal and 4px→16px gap). Any page setting the old properties gets the standard seal.
- **Storybook**: the pink banner in **Default — Badge Anchoring** no longer overrides the seal (it was the only one, so its seal never matched the others); it is now a normal two-line example with a description. Docs say the seal is not adjustable.
- `--page-header-badge-check` (checkmark colour) is unchanged.
- No `tokens.css` change — these were component-level properties.

### Alert, Card grid — Figma links fixed

- **Alert**: the "Open in Figma" link (Storybook docs page and `alert.md`) pointed at `2513:8007`, a colour-swatch frame. It now opens the `alert` component set (`1751:351`).
- **Card grid**: `3583:12247` no longer exists. The Storybook docs page now links the *Card Grids* page (`2513:7484`), and `card-grid.md` also lists its three component sets: `card grid/navigation` `3729:5817`, `card grid/photogallery` `3729:5830`, `card grid/carousel` `3729:5897`.

### Page header — new `content-left` and `centric` layouts (Figma “Content left”, “Centric”)

- **New `layout="content-left"`**: Figma `Layout=Content left`: Inspirations **without controls** — the controls wrapper isn't rendered, so `slot="controls"` children are ignored.
- **Desktop photo rules (≥768px container)**: 280×280, right-aligned to the container padding and **vertically centred**; the banner height comes from the content only, so a taller photo is cropped top and bottom; opening “Více informací” grows the banner but the photo **stays where it was**. That last rule is measured: a `ResizeObserver` sets `--_visual-center` (collapsed height ÷ 2), with `50%` as the CSS fallback.
- **Search and filters belong in `inspirations` only**: `content-left` has no controls area by design. The docs and the `minis-app` skill now say so explicitly (never put inputs into its other slots; switch to `inspirations` when a page needs search), and the component logs a console warning when `content-left` receives `slot="controls"` children.
- **Mobile**: same as Inspirations — 144px photo in the top-right corner.
- **Storybook**: new stories **Content left / — All Themes / — Collapsible / — Mobile**; the Playground `layout` control gains `content-left`.
- **Code Connect**: `page-header.figma.ts` is split into one `figma.connect` per `Layout` (`variant` filter); the snippets now carry a literal `layout="inspirations"` / `layout="content-left"`, and Content left leaves out `Controls`. Also documented that the Figma `Slot [brandCheckmark]` slot properties (the badge seal's Figma-only workaround) are intentionally unmapped.
- **Text no longer runs under the photo (`inspirations` and `content-left`, desktop)**: heading row, description, opened `more` text and `message` stop one column gap (`--spacing-layout-xxl`) short of the 280px photo — `max-width: min(<Figma width>, calc(100% - 280px - var(--spacing-layout-xxl)))` with Figma widths 507px (description), 660px (`more`, Figma `_Collapsible`, previously unlimited) and 746px (`message`). The heading now wraps instead of staying `nowrap`.
- **New `layout="centric"`**: Figma `Layout=Centric`: **no photo** (the image area isn't rendered) and every part centred. The heading wraps with `text-wrap: balance`, so the badge stays after the last character of the centred last line and never ends up alone on a line.
- **Centric controls**: a row of category tags (Figma `_Centered controls`), 12px gap. Desktop: centred and wrapping. Mobile: one row that scrolls sideways edge to edge, centred when it fits (`justify-content: safe center`), with a 32px fade in `--page-header-surface` on each edge that still has tags to scroll to (`data-fade-start` / `data-fade-end`, set from the scroll position).
- **Search-and-filters rule updated**: the `controls` slot of `inspirations` (search box) and `centric` (category tags) is the only place for them; `content-left` still has none. The console warning now points to both layouts.
- **Storybook (Centric)**: new stories **Centric / — All Themes / — All Parts / — Mobile**; Playground `layout` gains `centric` (with demo category tags).
- **Code Connect (Centric)**: a third `figma.connect` for `Layout=Centric` — no `Visuals`; `Controls` maps to four `<minis-tag variant="clickable">`, matching the Figma `Clickable` tags in `_Centered controls`.
- **Tag — `clickable` restyled to the updated Figma `Clickable`** (`2523:339`): resting background is now tinted `--color-interaction-secondary-hover-surface` (was transparent); hover and press turn it white `--color-interaction-secondary-surface` (was the tint); the border stays the grey `--color-interaction-secondary-border` in every state (hover border was the tint). New override `--tag-clickable-surface`; `--tag-clickable-hover-surface` / `--tag-clickable-hover-border` fallbacks changed accordingly. No `tokens.css` change — these are component-level fallbacks.
- **Centric padding fix**: the banner inherited the legacy layout's desktop `min-height: 328px`, so short content got extra space at the bottom (53px instead of 32px). Centric now resets it like Inspirations / Content left, so the padding is 32px top and bottom on desktop and 12px on mobile.
- **Centric controls type**: the controls area sets 14px Inter regular (`--typography-size-sm`, `--typography-weight-regular`, `--typography-line-height-138`), so slotted tags match Figma (they inherited 16px before).
- No token changes.

## 2026-10-02

### Page header — new `inspirations` layout (Figma "With Controls"), new theme palette

Synced with the reworked Figma `PageHeader` set (`4642:396`). Figma will have three layouts — *Simple*, *With Controls* and *Centered simple*; only *With Controls* is finished, as variant `Layout=Inspirations`.

- **New `layout` attribute**: `default` (no attribute — the original hero, unchanged, no longer in Figma; kept until Simple / Centered simple land) and `inspirations`. `inspirations`: left-aligned at every width; the container has the same box as `<minis-container>` (`max-width: var(--container-width)`, `--container-padding` inside); vertical padding `--spacing-layout-lg` on desktop, `--linear-sp-linear-3` on mobile; photo 280×280 (desktop) / 144×144 (mobile) absolutely positioned in the top-right corner, cropped by the banner and never affecting its height, with **no mask** — the blob shape comes baked into a transparent PNG. Badge seal 32px / 4px gap at the 32px heading → 43px / 16px gap at the 56px heading.
- **New parts** (all optional, Figma booleans in brackets): `message` slot [Message] for the draft "Message on product" banner; `location` attribute [Location] — bold underlined button with an `expand` chevron, fires `location-click`; `more` slot [Collapsible] behind a "Více informací" toggle (`more-label`, reflected `expanded`, fires `more-toggle`; the toggle only appears when the slot has content); `controls` slot [Controls] — stacked full-width on mobile, a row up to 600px on desktop where `<minis-button>`s hug and other children grow.
- **Theme palette changed (both layouts)**: text on `pink` / `green` / `blue` is now `--color-core-white` (was `--color-pink-95` / `--color-green-95` / `--color-blue-95`); text on `summer` is now `--color-blue-25` (was `--color-green-95`). Seals: `yellow` → pink (was summer), `pink` → brand (was blue), `green` → summer (was yellow); `brand`, `summer`, `blue` unchanged. The green theme's blue checkmark is gone — every check is white.
- **Fix**: the tag pill referenced the non-existent `--color-interaction-secondary-default-accent` and always fell back to black; it now uses `--color-interaction-secondary-accent` (same in light mode, white in dark mode).
- **Storybook**: new stories **Inspirations — With Controls / All Themes / All Parts / Mobile** with the Figma demo photo (`apps/storybook/public/page-header-rimini.png`); Playground gains `layout` (default `inspirations`), `location` and `more-label`; the old stories are relabelled **Default — …**.
- **Code Connect**: `page-header.figma.ts` remapped to the new set — `Layout`, `Theme` (`Summer` capitalised), `Badge`, `Description`, `Tag`, `Location`, `Message`, `Collapsible`, `Button`, `Visuals`, `Controls`. `Breakpoint` is unmapped (container query).
- No token changes.

### Message standalone — close button works, `no-visual`, `no-close`

Bug fixes found while reviewing the new stories.

- **Close icon centred**: the button held a hand-inlined 24px SVG in a 20px icon slot, so it overflowed down-right (visible on hover). Now `<minis-icon name="circle-close-fill">` at the button's 20px icon size, matching Figma. The invalid `size="medium"` is now `size="md"`.
- **Breaking — `visual` / `closable` replaced by `no-visual` / `no-close`**: both were Boolean properties that defaulted to `true`, so `visual="false"`, `closable="false"` or `?visual=${false}` could never switch them off. The thumbnail box and close button always rendered, reserving empty space. Follows the `no-*` convention of `<minis-alert no-icon>`. With either attribute set, the element is not rendered and takes no space.
- **Close button now closes the message**: it used to only fire a `close` event, so without a listener nothing happened. The message now hides itself (sets `hidden`). The `close` event is now cancelable — `event.preventDefault()` keeps the message visible so the page can animate, persist or confirm the dismissal itself. New story **Standalone — Dismiss**.
- **Message on product**: the inline link is now underlined on hover.
- No token changes.

### Message — split into "standalone" and "on product" (draft)

Documented the quick Figma change on the Message page (overview node `2513:8181`). Both variants are **draft concepts** — no design decision on communication components yet.

- **Message standalone** — the former Figma `Message` set was renamed `Message/Message standalone` (`2517:9568`). It is still `<minis-message>`; API unchanged. Storybook stories renamed `Standalone — …`.
- **Message on product** (`5651:2996`) — new Figma variant for page headers: warning-tinted banner, bold 14px text, inline orange link. **No Lit component**; a markup-only **On product (draft)** story and a recipe in `docs/ai-prompts/components/message.md` document it.
- Storybook Message page now opens with a draft notice and Figma links.
- No component code or token changes — the recipe uses existing tokens (`--alert-warning-color-surface`, `--color-gold-85`, `--color-orange-65`, `--border-radius-lg`, `--linear-sp-linear-4`, `--spacing-layout-xxl`).

### Badge — colour order matches Figma

Reordered the `color` variants to match the updated Figma `Brand/Badge` set (node `4605:441`) and the other components / styleguides.

- **New order**: `brand`, `yellow`, `summer`, `pink`, `green`, `blue` (was `pink`, `yellow`, `blue`, `brand`, `green`, `summer`).
- Applied to the `BadgeColor` type, Storybook controls and the **All colors** story, `badge.figma.ts`, the variant CSS and `docs/ai-prompts/components/badge.md`.
- No behaviour or token changes — `pink` is still the default.

### Tokens — new `--spacing-layout-xxl`

Synced with the new `Spacing/layout/xxl` variable in Figma.

- **Tokens (new)**: `--spacing-layout-xxl` → `var(--linear-sp-linear-6)` (24px), defined once in the base `:root` block of `tokens.css`.
- **Fixed across breakpoints** — unlike `xs`–`xl`, it does not change at 408px / 768px / 1256px.
- **Note**: 24px is smaller than `--spacing-layout-xl` (32px base, 48px from 408px up), so `xxl` is not the largest step in the scale.
- Added to `tokens.json` / `tokens.rgb.json`, the Spacing & Layout page, `docs/ai-prompts/layouts/index.md` and the `create-minis` template `CLAUDE.md`.

## 2026-10-01

### Action row — Code Connect mapping fixed

`pnpm figma:publish` failed validation on `action-row.figma.ts`: `The property "Label" does not exist on the Figma component`. The label is plain text inside the Figma component, not a text property, so `figma.string('Label')` pointed at nothing — and because the CLI validates all mapping files as one batch, that one error blocked every component.

- **`Label` prop removed**; the snippet now hard-codes the label text.
- **`Show Counter` → `counter="3"`** added (the component already had a `counter` attribute). `Show visuals` stays unmapped — no code equivalent.
- All eight mapping files now validate against Figma. No component or token changes.

### Navigation item — optional counter pill

Synced with the updated Figma `navigation-item` component set (node `3470:607`), which gained a `Pill_counter` boolean.

- **New prop `counter`** on `<minis-navigation-item>` (string, default `''`): renders a `<minis-pill-counter size="lg">` after the label, 4px gap. Empty = no pill.
- Pill colour follows the item state — black at rest/hover, blue when `active`, green when `active` + `color="positive"`.
- New Storybook story **With counter**; docs in `docs/ai-prompts/components/navigation.md` updated.
- **Code Connect** — `navigation.figma.ts` now also maps the `Navigation-item` set (`3470-607`): `State` → `active` (`default` and `hover` fall through, hover is a CSS pseudo-state), `Variant` → `color`, `Icon` → the `icon` slot, `Pill counter` → `counter`. Parses clean via `pnpm figma:parse`.
- **Tokens (new)**:
  - `--navigation-item-counter-surface`: `var(--button-secondary-text)` — pill surface at rest / hover.
  - `--navigation-item-counter-text`: `var(--button-secondary-surface)` — pill number.
  - `--navigation-item-counter-active-surface`: `var(--button-primary-surface)` — pill on the active item.
  - `--navigation-item-counter-positive-active-surface`: `var(--button-cta-buy-surface)` — pill on the active `positive` item.

### Pill counter — `lg` text size 14px

Synced `size="lg"` with the updated Figma variant (`Pill_counter` → `Size=lg`, node `3382:2805`).

- **Font size**: `--typography-size-xs` (12px) → `--typography-size-sm` (14px).
- **Horizontal padding**: `--pixel-px-3` (3px) → `--pixel-px-4` (4px). Height and min-width stay 18px (`--pixel-px-18`).
- Docs (`docs/ai-prompts/components/pill-counter.md`) now list `lg`, which was missing from the size table.
- No token changes — only existing tokens are referenced.

## 2026-09-10

### Tokens — separator colour follows the exporter naming rule

The Figma token exporter drops every `default` path segment, so `Foundation → Color/Separator/default` exports as `--color-separator`. The shipped name `--color-separator-default` was hand-added and would have disappeared on the next export.

- **`--color-separator-default` → `--color-separator`** (renamed, **no alias**). Values unchanged: light `var(--color-black-a-black-a5)` (black 5%), dark `var(--color-white-a-white-a35)` (white 35%).
- **`--separator-color`**: `var(--color-separator-default)` → `var(--color-separator)`.
- **Breaking** only for code that references `--color-separator-default` directly — switch to `--color-separator`, or to `--separator-color` for dividers. Components consume `--separator-color` (the accordion divider included) and are unaffected.

## 2026-08-14

### Menu / navigation — dropdown rows had no hover in Safari

Menu rows styled and hovered correctly in Chrome but not in Safari. Two WebKit-sensitive mechanisms, both replaced with engine-independent ones:

- **`:host([in-menu])` styling → a class inside the shadow tree.** WebKit does not reliably re-evaluate `:host()` attribute selectors when the attribute is added after first render, which is exactly what the menu does when it stamps `in-menu` at runtime. `<minis-navigation-item>` now exposes `in-menu` as a reactive property and mirrors it to a class on its internal `.item`; the styles key off `.item.in-menu`. Attribute → property → re-render runs through `attributeChangedCallback`, which every engine handles correctly.
- **`assignedElements({ flatten: true })` → an explicit nested-slot walk.** `<minis-navigation>` forwards overflow items through its own `<slot name="overflow">`, so what is directly assigned to the menu is that slot element, not the items. The menu now resolves nested slots by hand instead of trusting WebKit's flattening.
- The item's host `display` is now set by the shadow root that slots it (`slot[name="overflow"]::slotted(*)` in navigation, `.panel ::slotted(*)` in the menu), rather than by a `:host([in-menu])` rule.
- `<minis-navigation>` also stamps `in-menu`, `role` and `tabindex` on items as it moves them, so panel styling never waits on slot resolution or a slotchange that some engines skip for forwarded slots.

### New component `<minis-menu>`

A labelled trigger that opens a panel of items below it. Built for the navigation overflow and usable on its own.

- **Props**: `label`, `open` (reflected), `placement` (`start | end`).
- **Slots**: default (menu items), `icon` (leading icon in the trigger).
- **Fires** `toggle` with `{ open: boolean }`. **CSS parts**: `trigger`, `panel`.
- **Item handling** — slotted children get `role="menuitem"`, `tabindex="-1"` and an `in-menu` attribute. `in-menu` is the styling hook a component reads to render itself as a full-width panel row; `syncItems()` is public so `<minis-navigation>` can re-stamp items after it moves them.
- **Keyboard**: arrow keys move between items (wrapping), `Home`/`End` jump to the ends, `Escape` closes and returns focus to the trigger, `Tab` lets focus leave and closes behind it, a click outside closes. `Escape` is bound on `document` while open, so it works even when focus never entered the panel.
- **No Figma component exists yet**, so this is the one component without a `.figma.ts`. Documented as a known gap in `docs/ai-prompts/components/menu.md`; the chevron uses `arrow-down` because the icon set has no chevron.

### Navigation — overflow behaviour

A bar with eleven categories does not fit every screen. `main-nav` now has two behaviours, split by the new `breakpoint` prop and measured against the component's **own width** (a `ResizeObserver`, since deciding how many items fit is measurement CSS cannot do). **`tabs` is unaffected** — a tab bar scrolls at every width, matching Figma, where the `Tabs` variant has no "Další" item.

- **New `breakpoint` prop** (`2xs | xs | sm | md | lg | xl | 2xl | 3xl | 4xl`, default `md`). At or below it the bar scrolls horizontally as before; above it, items that don't fit collapse into a trailing `<minis-menu>`. `main-nav` only — ignored by `tabs`.
- **New `overflow-label` prop** (default `Další`) — the label of that menu. `main-nav` only.
- **The active item is never hidden in the menu.** If it would overflow, it stays in the row and the last item that fits is pushed into the menu instead, so the current page is always visible.
- **Above the breakpoint the bar is no longer a scroll container** (`overflow: visible`). It has to be: `overflow-x: auto` makes the vertical axis a scrollport too, which would clip the open panel.
- `<minis-navigation-item>` renders as a full-width panel row when the menu stamps `in-menu` on it — no underline, hover is a surface.

### Navigation — realigned with the updated Figma component

The Figma component set ([5226:5557](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5226-5557)) now carries two variants, `main nav` and `Tabs`. The component follows.

- **`variant="horizontal"` → `variant="main-nav"`**, matching the Figma variant name. The old value still works: it is silently normalised to `main-nav`, so existing prototypes keep rendering. Docs, stories and the `create-minis` template have moved to the new name.
- **`main-nav` now distributes its items across the full container width** (`justify-content: space-between`), as in Figma. `tabs` keeps items left-aligned with the 24px gap. Both variants keep the bottom border.
- **Items no longer shrink** — the bar scrolls instead (`flex-shrink: 0` on slotted items), which is what makes the distributed `main-nav` layout hold.
- **An empty `actions` slot is dropped from the layout.** The slot is a flex item with `margin-inline-start: auto`; while empty, that auto margin absorbed all the free space and `main-nav` had nothing left to distribute, so items stayed packed left. It is now `hidden` (`display: none`) until something is slotted into it. With content, it still pushes to the right edge as before.
- **Item box matches Figma**: fixed 38px height with a 2px gap above the underline, replacing the previous `8px 0` vertical padding.
- **Item icons are 24px**, up from 20px. Story and doc examples now use `<minis-icon slot="icon" size="24">`.
- **Icon ↔ label gap is 4px**, down from 8px, and now reads the existing `--menu-item-gap` token.
- **Placement rule documented**: `main-nav` appears exactly once per page, directly under `<minis-topbar>`, and the two together are mandatory on every Slevomat web page; `tabs` is for in-page switching, may repeat, and never sits at the top. Written into `docs/ai-prompts/components/navigation.md`, `docs/ai-prompts/principles.md`, `CLAUDE.md` and the `minis-app` skill.
- **Code Connect added** — `packages/components/src/components/navigation/navigation.figma.ts` maps the Figma `Variant` property to the `variant` attribute. The component had no `.figma.ts` before.
- Figma links in the docs and the story now point at `5226-5557` instead of the retired `4135-3385`.

#### Tokens

- **`--navigation-item-gap`** — `var(--linear-sp-linear-2)` (8px) → `var(--menu-item-gap)` (4px)
- **`--navigation-item-icon-size`** — `var(--pixel-px-20)` (20px) → `var(--pixel-px-24)` (24px)
- **New `--navigation-item-height`** → `38px` (literal — 38 is not on the pixel scale)
- **New `--navigation-item-padding-bottom`** → `var(--fibonachi-sp-fib-2)` (2px)
- **Removed `--navigation-item-padding-y`** — replaced by the height + bottom-padding pair above

#### Tokens — menu

The `--menu-item-gap` token existed already (commented "upcoming component"); the rest are new and back `<minis-menu>`.

- **`--menu-surface`** → `var(--color-surface-primary)`
- **`--menu-border-color`** → `var(--color-border)`
- **`--menu-border-radius`** → `var(--border-radius-md)` (8px)
- **`--menu-shadow`** → `var(--effect-elevation)`
- **`--menu-padding`** → `var(--linear-sp-linear-2)` (8px)
- **`--menu-offset`** → `var(--linear-sp-linear-1)` (4px)
- **`--menu-min-width`** → `200px` (literal — off the pixel scale)
- **`--menu-max-height`** → `70vh`
- **`--menu-z-index`** → `100`
- **`--menu-trigger-height`** → `var(--navigation-item-height)` (38px)
- **`--menu-trigger-padding-bottom`** → `var(--navigation-item-padding-bottom)` (2px)
- **`--menu-trigger-gap`** → `var(--menu-item-gap)` (4px)
- **`--menu-trigger-icon-size`** → `var(--navigation-item-icon-size)` (24px)
- **`--menu-trigger-text`** → `var(--color-text-primary)`
- **`--menu-trigger-accent`** → `var(--color-text-accent-link)`
- **`--menu-item-padding-y`** → `var(--linear-sp-linear-2)` (8px)
- **`--menu-item-padding-x`** → `var(--linear-sp-linear-3)` (12px)
- **`--menu-item-border-radius`** → `var(--border-radius-sm)` (4px)
- **`--menu-item-hover-surface`** → `var(--color-surface-faded)`

## 2026-08-11

### New `todo-plans/` folder

Long-lived plans for work we intend to do but are not doing yet now live in `todo-plans/`, numbered
`NNN-kebab-title.md` with a status in frontmatter. Conventions are in `todo-plans/README.md` and
summarised in `CLAUDE.md`. Numbers are permanent and plans are never deleted — a dead plan is marked
`abandoned` with the reason, because the dead end is the useful part.

- **[001 — Move the colour ramps onto a curve](todo-plans/001-colour-ramps-to-curve.md)** (`draft`).
  The ramps are not generated: 40 of 94 primitives are heritage anchors — the original Slevomat
  colour scheme, slotted into whichever step number they landed nearest — so a step number is a
  position in the ramp rather than a lightness, and there is no rule to extend when adding steps.
  The plan splits the two jobs those tokens are doing: heritage colours get a frozen namespace,
  ramps become generated output fitted to stay within a small ΔE of the 24 values that are both
  heritage-anchored and actually consumed. **Heritage values must keep working unchanged until
  production has fully adopted MiniS and its tokens** — every phase is built around that.

### Colour primitives — new darkest `-10` step on every ramp

#### Tokens

Eight new primitives extend each colour ramp one step below its current darkest value. `--color-grey-10` already existed and is unchanged.

- **`--color-blue-10`** → `oklch(0.21 0.04 239)` (`#041b29`)
- **`--color-gold-10`** → `oklch(0.49 0.1 111)` (`#636512`)
- **`--color-green-10`** → `oklch(0.26 0.08 142)` (`#062d04`)
- **`--color-orange-10`** → `oklch(0.27 0.08 37)` (`#451405`)
- **`--color-pink-10`** → `oklch(0.27 0.09 15)` (`#490c18`)
- **`--color-purple-10`** → `oklch(0.15 0.07 279)` (`#070427`)
- **`--color-red-10`** → `oklch(0.28 0.1 27)` (`#4f0a0a`)
- **`--color-yellow-10`** → `oklch(0.36 0.07 75)` (`#523709`)

Each value continues the straight-line L and C slope of its ramp's two darkest existing steps, holding hue fixed, with chroma clamped to what sRGB can express at that lightness. All eight are in gamut and clear 4.5:1 against white text (lowest is `gold-10` at 6.18:1).

> **The step number is a position in the ramp, not a lightness.** `blue-25` sits at L 0.34 while `gold-25` sits at L 0.56, so `-10` is not a uniform darkness tier — `purple-10` is L 0.15 while `gold-10` is L 0.49. This matches how the existing palette already behaves.

> **`gold-10` and `yellow-10` do not read as gold and yellow.** sRGB has no dark saturated yellow; below roughly L 0.45 the hue turns olive/brown. They exist to complete the ramps — do not use them as brand gold or brand yellow. The Color Palette story carries the same caveat.

No semantic/Foundation tokens point at these yet — nothing consumes them.

**Figma follow-up:** `tokens.css` is a Figma export. These eight need to be added as Figma variables, or the next export will drop them.

### `minis-topbar`

- **`vibe-apps`: the app name moved to the left.** Figma redesigned the vibe-apps header ([node `5156:9285`](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5156-9285)) so `app-name` sits directly beside the logo instead of on the right-hand side. The name is now rendered outside the `actions` group, 32px from the logo artwork (the logo's existing 16px right padding plus a new 16px gap), matching the Figma frame's 156px text offset.
- **`vibe-apps` carries no actions.** The variant is logo + app name and nothing else, so it no longer renders the `actions` slot (it already did not render `search`). Anything passed to `slot="actions"` on a `vibe-apps` topbar stays unassigned and is not displayed — put those controls in the page body instead. **Breaking** for any prototype that slotted buttons into a `vibe-apps` bar; the `web` variant is unchanged.
- Storybook: the *Vibe apps — with an action* story was removed, since the arrangement it showed no longer exists.

#### Tokens

- **New `--topbar-app-name-gap`** (default `var(--linear-sp-linear-4)` = 16px) — the space between the logo group and the app name. A fixed step rather than `--spacing-layout-*` because the Figma frame specifies 16px at desktop, where the responsive layout tokens are 24px/32px.

## 2026-08-07

### Summer branding colour — new token, badge variant, page header theme

Figma added `Color/Branding/summer` and rebuilt the Badge and PageHeader component sets around it. The design system follows.

#### Tokens

- **New `--color-branding-summer`** → `var(--color-yellow-45)` (`#ffa400`), a campaign orange. Joins `--color-branding-{pink,yellow,blue,brand,green}`. Light and dark resolve to the same value, matching the Figma export — so it lives in the light foundation block only, like the rest of the branding palette.

> Note: `--color-branding-yellow` (`--color-yellow-75`, `#ffd666`) and `--color-branding-summer` (`--color-yellow-45`, `#ffa400`) are two different warm tones. `yellow` is the pale gold; `summer` is the saturated orange.

#### `minis-badge`

- **Two new `color` values: `green` and `summer`** — `<minis-badge color="green">` paints the seal `--color-branding-green` (`#088107`), `color="summer"` paints it `--color-branding-summer` (`#ffa400`). The full set is now `pink` (default) · `yellow` · `blue` · `brand` · `green` · `summer`, matching the Figma `color` variant one-to-one.
- **New `--badge-check-color` custom property** (default `var(--color-core-white)`) — the checkmark was a hardcoded `white` in the SVG and could not be recoloured. It is now a variable, because the page header's `green` theme needs a blue mark on its yellow seal. Existing usage is unchanged: the default resolves to the same white.
- Storybook: *All Variants* shows all six colours; new **Custom Checkmark Color** story demonstrates `--badge-check-color`.
- Code Connect (`badge.figma.ts`): `green` and `summer` added to the `color` enum mapping.

#### `minis-page-header`

- **New `summer` theme** — `--page-header-surface: var(--color-branding-summer)`, text `--color-green-95` (the same pale text tone the `green` theme uses, per Figma). Themes are now `brand` (default) · `yellow` · `blue` · `pink` · `green` · `summer`.
- **Badge seal colour per theme was rebuilt.** It used to be "pink on everything, brand on the pink theme". Figma now specifies a distinct pairing per theme, each chosen so the seal reads against its own surface:

  | theme | badge seal (was) | badge seal (now) |
  |---|---|---|
  | `brand` | `pink` | `pink` |
  | `yellow` | `pink` | `summer` |
  | `blue` | `pink` | `brand` |
  | `pink` | `brand` | `blue` |
  | `green` | `pink` | `yellow` + blue checkmark |
  | `summer` | — | `green` |

- **New `--page-header-badge-check` custom property** — the checkmark colour, forwarded to the badge's `--badge-check-color`. Defaults to white; `theme="green"` sets it to `--color-branding-blue`, because a white mark on the pale gold seal has too little contrast.
- The mapping lives in one `BADGE_COLOR_BY_THEME` record in `page-header.ts` rather than a ternary, so adding a theme is a single line.
- Storybook: *All Themes* covers all six; the theme control gained `summer`.
- Code Connect (`page-header.figma.ts`): `summer` added to the `Theme` enum mapping.

### `minis-app` skill — scaffold and build an app end to end

- **New skill at `.claude/skills/minis-app/SKILL.md`**, committed with the design system so it can't drift from the components it describes. Invoked when someone asks to create, start or vibe-code an app/prototype/page with Mini*S. It: asks what is being built (which decides the topbar variant), runs `pnpm build && pnpm create-prototype`, writes the project's `.claude/launch.json`, starts the dev server in the Browser pane, builds the requested screens from `docs/ai-prompts/`, and verifies the result (console, screenshot, mobile width, dark mode) before reporting done.
- Carries the non-negotiables as a checklist: background token, topbar variant, tokens-only styling, abbreviated sizes, page-header outside the container / topbar inside it, borders vs separators, avoid `disabled`, no per-component dark CSS.
- Tells the agent to say so explicitly when it has to build something the design system lacks (input, modal, table, avatar) — prototype-local, not design system.
- Includes the one-line copy into `~/.claude/skills/` for use outside the monorepo.
- **Human-readable skill listing** — skills were only discoverable by reading source files. Added a **Skills** section to the Storybook *Vibe Coding Guide* (what a skill is, what each one does, what to say to trigger it, where it lives), an **AI Skills** table in the repo `README.md`, and a short pointer in `docs/ai-prompts/index.md`. Both `minis-app` and the externally-provided `slevomat-design-principles` are listed.

#### Scaffold fix (found while testing the skill)

- **`packages/create-minis/template/_index.html` loaded `<minis-icon>` twice.** The template pulled in both `/vendor/components/index.js` and `/vendor/icons/index.js`, but the components bundle already inlines the icon component — so every generated prototype threw `NotSupportedError: … "minis-icon" has already been used with this registry` on load. Dropped the second script tag and documented why in a comment. Icons render unchanged.

### AI docs — the vibe-coding rule: background token + topbar

A single rule now stated in every place an agent (Claude Code, Cursor, or a human) looks, so generated prototypes stop drifting off-system:

> Whatever you vibe-code — prototype, demo, internal tool, full app — the page background is `var(--color-background)` (never a hardcoded colour), and the page opens with `<minis-topbar>`: `variant="web"` when working on the Slevomat website, `variant="vibe-apps"` + `app-name="…"` for any other internal or external app.

Written into:

- **`docs/ai-prompts/principles.md`** — new first principle, "Every prototype starts with the background token and a topbar", with prefer/avoid examples and the reasoning (`--color-background` is the page surface, `--color-surface-primary` is for components on top of it).
- **`docs/ai-prompts/getting-started.md`** — the HTML skeleton now includes the topbar, and the copy-paste AI prompt template carries both requirements.
- **`docs/ai-prompts/index.md`** — listed first in the principles index.
- **`CLAUDE.md`** — new "Vibe-coding rule" section.
- **`packages/create-minis/template/_CLAUDE.md`** — the scaffolded project's own AI context file leads with the two rules; `_index.html` sets `variant="web"` explicitly with a comment pointing at `vibe-apps`.
- **Storybook → Design Principles** — same rule as the first design pattern.
- **`docs/examples/simple-landing.html`** — replaced its hand-rolled `<header class="topbar">` with `<minis-topbar variant="web">`, and fixed six `size="small"` values that violated the abbreviated-size rule.

### Topbar — `web` and `vibe-apps` variants

The Figma component set (`5156:9287`) gained a second variant for vibe-coded apps, and was renamed *Header* → **TopBar** so the two sides finally match. `<minis-topbar>` now covers both variants, and existing markup is unaffected: `web` is the default and renders exactly as before.

- **`variant` property** — `'web' | 'vibe-apps'`, default `'web'`, reflected. Maps 1:1 to the Figma `Property 1` variant. `web` is the Slevomat website header (logo, optional search, action buttons); `vibe-apps` is the header for vibe-coded apps and prototypes (logo left, app name right).
- **`app-name` attribute** — string, `vibe-apps` only. Rendered right-aligned as a `<span>` (not a heading, so it doesn't compete with the page `<h1>`) in Heading/lg: `--typography-heading-lg-size`, `--typography-weight-semibold`, line-height 1.25, letter-spacing `-0.01em` (Figma's −1%).
- **New `search` slot** (`web` only) — the design system has no input component yet, so nothing is rendered for you. The slot is `hidden` while empty (tracked via `slotchange`), so a topbar without search keeps the original logo-left / actions-right layout with no phantom gap.
- **`actions` slot works in both variants** — in `vibe-apps` the buttons render after the app name.
- **Bar height is now `min-height`** instead of a fixed `height`, so tall slotted content grows the bar instead of overflowing it.
- **`topbar.figma.ts` added** — the component had no Code Connect file. Maps `Property 1` to `variant`, the app name and the per-variant trailing content.
- New stories: **Web — logo, search, actions**, **Vibe apps — logo + app name**, **Vibe apps — with an action**; the Playground gained `variant` and `app-name` controls.
- **Figma component set renamed *Header* → *TopBar*** (`5156:9287`), matching the code tag. The variant property is unchanged (`Property 1` = `web` \| `vibe-apps`), so the Code Connect mapping still resolves.
- Documented the Figma roadmap gaps: the `web` variant is not yet fully aligned with production, and there are no breakpoint variants — both variants are desktop-only layouts.
- Docs: `docs/ai-prompts/components/topbar.md` rewritten — variant table, Figma↔code naming note, placement (topbar → navigation → page-header, wrapped in `<minis-container>`), and a warning that the search field and avatar in the Figma frame are pasted screenshots of the live site, not design-system components.

#### Tokens

- **`--topbar-logo-gap`** (new) → `16px` — space after the logo, previously hardcoded as `--linear-sp-linear-4`.
- **`--topbar-search-width`** (new) → `300px` — search slot width (Figma: 300px).
- **`--topbar-search-gap`** (new) → `48px` — space between search and the actions group.
- **`--topbar-app-name-size`** (new) → `var(--typography-heading-lg-size)` — `vibe-apps` app name size.
- **`--topbar-app-name-color`** (new) → `var(--color-text-primary)` — `vibe-apps` app name colour.
- **`--topbar-height`** — unchanged at `64px`, now applied as `min-height` rather than `height`.

### Page Header — definition and placement clarified

- Documented that page headers are also known as **heroes**, come in the brand colour themes, and are the **first content element** of a page — placed directly under the Slevomat header (`<minis-topbar>`) and the main navigation (`<minis-navigation>`).
- Added a **Placement** section: **one page header per page**, at the very top of the content area, never mid-page and never two stacked; it sits **outside** `<minis-container>` — its root is already a full-bleed colour strip that applies `--container-padding` and centres a 1240px inner container, so nesting it would inset the background from the viewport edges and double the padding.
- Wording synced across the component JSDoc, the Storybook docs page, `docs/ai-prompts/components/page-header.md`, `docs/ai-prompts/index.md` and `docs/ai-prompts/components/README.md`. No API, token or visual change.

### Action Row — `breakpoint="xs"` mobile layout, and the full state matrix in Figma

The Figma set already had an `xs` (mobile) breakpoint but only in its `Default` state, and the web component knew nothing about it at all. Both sides now cover the same 24 combinations.

- **`breakpoint` property** — `'desktop' | 'xs'`, default `'desktop'`, reflected. Maps 1:1 to the Figma `Breakpoint` variant. It is an explicit attribute, not a container query: the row is used inside dropdowns and narrow sidebars where a width-driven switch would fire at the wrong moment, and Storybook / Code Connect need to address both layouts directly.
- **`xs` layout** — 56px row (up from 32px), plain 8px padding on both sides (the desktop leading inset is dropped), and a **trailing action pinned to the right edge**: an `arrow-right` chevron, or the checkbox when `variant="checkbox"`. The label group (icon, label, counter) stays left.
- **The leading icon is no longer mutually exclusive with the checkbox.** Figma's `w/ Checkbox` variant has always shown a checkbox *and* a leading icon; the component rendered one or the other. The `icon` slot now renders in every variant whenever something is slotted into it, detected via `slotchange`. Existing markup is unaffected — a row with no slotted icon renders exactly as before, and the icon box collapses so the flex gap leaves no hole.
- **Leading inset now follows the icon, not the variant** — `padding-left` drops to 3px whenever an icon is present (previously only for `variant="icon"`), with `variant="checkbox"` still overriding to 5px. Matches Figma's per-variant padding (8 / 3 / 5).
- **`role`/ARIA corrected for the checkbox variant** — `variant="checkbox"` now exposes `role="checkbox"` + `aria-checked` instead of `role="button"` + `aria-pressed`. Other variants keep `role="button"` + `aria-pressed`.
- New stories: **All variants — xs** (the full 3×4 grid), **xs — mobile list**, **xs — filter list**, plus a `breakpoint` control on the Playground and a `Disabled` row added to the desktop grid, which previously stopped at `Active`.
- **`action-row.figma.ts` added** — the component had no Code Connect file. Maps `Variant`, `Breakpoint` and `State` (`Hover` falls through to the default rendering, as it is a CSS `:hover`).
- Storybook filter-list labels translated to English.

#### Tokens

- **`--action-row-height`** (new) → `var(--pixel-px-32)` (32px) — desktop row height, previously hardcoded in the stylesheet.
- **`--action-row-xs-height`** (new) → `var(--linear-sp-linear-14)` (56px) — xs row height.
- **`--action-row-xs-action-size`** (new) → `var(--pixel-px-24)` (24px) — xs trailing action box.
- **`--action-row-xs-action`** (new) → `var(--action-row-icon)` — xs trailing chevron colour, the same tertiary blue (`#006eb9`) Figma binds to the arrow.

#### Figma

- **9 variants added to the `ActionRow` component set** (`4202:3867`), taking it from 15 to the full 24: `State` = `Hover` / `Active` / `Disabled` for each of `Label`, `w/ Icon`, `w/ Checkbox` at `Breakpoint=xs`. The `State` property already declared all four values — only the `xs` rows were missing.
- No new Figma variables: the xs states reuse exactly what desktop uses — the hover surface (`--action-row-hover-surface`, `#e6f7fc`), the active surface (`--action-row-active-surface`, `#f1f3f5`), and the same absolutely-positioned white `disabler` overlay at 60% opacity for `Disabled`.

## 2026-08-06

### Accordion — `size="compact"` variant (no horizontal inset)

A compact row for accordions nested inside an already-padded container (card, narrow column, drawer), where the default 16px inset would stack on the parent's padding and knock the headings out of alignment with everything around them.

- **`size` property on both `<minis-accordion>` and `<minis-accordion-item>`** — `'default' | 'compact'`, default `'default'`, reflected. Set it on the container and it is pushed down to every item (same mechanism as `heading-level`: applied on `slotchange` and whenever `size` changes); set it per item only for a deliberately mixed list.
- **`compact` zeroes the horizontal padding only** — trigger and panel left/right go to 0. Vertical padding, type scale, chevron and dividers are untouched, so despite the name it trims the *inset*, not the density — rows stay exactly as tall as they are at `default`.
- New **Size — compact** story showing both sizes in the same padded card, plus a `size` control on the Playground.
- **Naming**: the accordion is the one component **not** on the abbreviated `xs/sm/md/lg/xl` scale — the values are `default` and `compact` in Figma *and* in code, identical strings on both sides. Recorded as an explicit exception in `CLAUDE.md` → Size naming convention.

#### Tokens

- **`--accordion-compact-padding-x`** (new) → `var(--linear-sp-linear-0)` (0) · Figma `.Components → Accordion/compact/padding/x` → `linear/sp-linear-0`.

#### Figma

- **New `Size` variant property on the `accordion-item` component set** (`4984:9556`), values `default` / `compact` — 6 variants became 12. The originals were renamed to carry `Size=default`, so every instance already on a canvas keeps its look. The `compact` variants bind `trigger` and `panel` `paddingLeft` / `paddingRight` to the new variable.
- **The `accordion` list container is now a component set too** (`5136:9716`), variants `Size=default` / `Size=compact`; the original component (`4984:9557`) *is* the `Size=default` variant, so existing instances follow it unbroken. Its slot items are pre-set to the matching size.
  - ⚠️ **The container's `Size` does not reach items a designer drops into the Slot** — Figma has no property forwarding into slot content. It sets the size of the default content only; swapped-in items keep their own `Size`. The component description says so. Code has no such limit: `<minis-accordion size="compact">` always wins over its children.
  - The empty `Frame 42` wrapper that held the old container was removed by Figma when the component moved out of it.
- ⚠️ **Known gap in the three `Size=compact, Open=True` item variants**: their `panel` is a plain frame, not a slot. Cloning a variant through the Plugin API drops slot-ness (and the `Label` / `Show divider` property wiring — those two I rebound, verified rendering). Practical effect: panel content in a compact *open* row can be edited directly but not replaced through the `panel` slot property. There is no `createSlot` in the Plugin API, so fixing it means duplicating those three variants by hand in the Figma UI. Everything else — labels, dividers, states, padding — is correct.
- `accordion.figma.ts` maps `figma.enum('Size', { compact: 'compact' })` on the item, and the container mapping moved from `4984-9557` to the new set `5136-9716` (mapping the `Size=default` variant would only have covered half the set) with the same `Size` enum.

### Code Connect — `figma connect publish` was failing for every component

`page-header.figma.ts` used ternaries inside its `html` template (`${description ? 'description="…"' : ''}`). The HTML parser only accepts prop placeholders there, so it threw `Expected a call expression as a placeholder in the template, got ConditionalExpression` — and because the CLI parses all files as one batch, that single file took down the whole publish, including components whose own mappings were fine.

- **Conditional markup now lives in the boolean's value mapping**, the pattern `button.figma.ts` already used for its counter: `figma.boolean('Description', { true: 'description="…"', false: undefined })`, and likewise for `Tag`, `Button` and the inverted `Badge` → `no-badge`.
- The `Button` mapping is kept on one line and marked `prettier-ignore` — the mapped value is emitted into the Dev Mode snippet verbatim, newlines and indentation included.
- `pnpm figma:parse` now reports all five mapping files clean. **Rule for new `.figma.ts` files**: no ternaries, no logic of any kind inside the `html` template — only `${prop}` placeholders.

### Separator — opacity-based colour, and the accordion now follows it

The separator rule was a solid grey (`--color-border-subtle` → `#e3e4e6`), which only reads correctly on white. It is now an alpha colour, so the same token works on faded surfaces, tinted banners and photography without a per-surface override. In Figma the `accordion-item` divider dropped its colour/height override, so the accordion consumes the same rule.

#### Tokens

- **`--color-white-a-white-a35`** (new primitive) → `oklch(1 0 0 / 0.35)` (`rgba(255,255,255,0.35)`) · Figma `.Primitives → Color/white-a/white-a35`.
- **`--color-separator-default`** (new foundation token) → light `var(--color-black-a-black-a5)` (black 5%, `#0000000d`), dark `var(--color-white-a-white-a35)` (white 35%) · Figma `Foundation → Color/Separator/default`.
- **`--separator-color`**: `var(--color-border-subtle)` → `var(--color-separator-default)`.
- `--separator-height` unchanged (`var(--border-width-thin)`, 1px).
- Both new tokens added to the Storybook **Design Tokens** page (Border table and White Alpha palette).

#### Accordion

- **Dividers are now the shared separator rule**, black 5% instead of solid grey-90 — visibly lighter, and correct on non-white surfaces. Matches Figma, where the divider is now an **unmodified** `separator` instance: `accordion-item` no longer binds `Accordion/default/border` / `Accordion/border/width` at all (verified on the component set `4984:9556` — it resolves `--separator-color` `#0000000d` and `--separator-height` `1`).
- `--accordion-border-color` → `var(--separator-color)`, `--accordion-border-width` → `var(--separator-height)`. The names are kept as hooks so a single accordion can still be restyled without touching every rule in the system; the component CSS is unchanged apart from its hard-coded fallback (`#e6e6e6` → `rgba(0, 0, 0, 0.05)`).
- The unused `Accordion/default/border` and `Accordion/border/width` variables still exist in the Figma `.Components` collection — worth deleting there if nothing else binds them.

#### Docs — Borders vs. Separators

The distinction is now written down, so neither family gets reached for by mistake:

- **`docs/ai-prompts/getting-started.md`** → new "Borders vs. Separators" section under Colors: comparison table (purpose / colour / component tokens) plus the reasoning and a two-line CSS example.
- **Storybook → Design Tokens → Colors**: the Border table gained a lead-in ("borders wrap content, solid colour"), and the separator token moved out of it into its own **Separator** section explaining why dividers use alpha.
- **`CLAUDE.md`** → new bullet under Common pitfalls.

> Borders wrap content — cards, inputs, buttons — and are solid, because a border defines an object's edge. Separators (dividers) split content inside a block — accordion rows, list items, section breaks — and use an alpha colour, because a divider only has to read as a break and must do so on every surface it lands on. One alpha token covers a faded panel, a tinted banner and a photo; a solid grey tuned for white goes muddy on a mid-tone and vanishes on a dark one.

#### Not changed

- No Lit `<minis-separator>` yet; these tokens remain registered ahead of the component.
- `tokens.json` / `tokens.rgb.json` were **not** replaced from the new export. That export renames every variable (`--color-black-a-black-a10` → `--color-primitives-black-a-black-a10`, `--button-*` → `--components-button-*`, `--linear-sp-linear-*` → `--scales-linear-sp-linear-*`), which no longer matches `tokens.css`; adopting it is a separate migration, and `tokens.rgb.json` would go stale in the meantime.

## 2026-07-30

### Brand font — Kensington removed from the repository, Bebas Neue fallback

Kensington Compressed Bold is Slevomat-proprietary. It is no longer committed or redistributed, so this repo can be shared without shipping a licensed typeface. Kensington remains the *definition* — it is still first in the brand stack and still what Figma uses — but it is now resolved from the machine rather than from the repo.

- **`packages/tokens/src/fonts/kensington-compressed-bold.woff2` deleted** and the path git-ignored (`*.woff2|woff|ttf|otf` under that folder). The blob was also purged from git history. A new `packages/tokens/src/fonts/README.md` documents how to enable the real font locally.
- **Two zero-config ways to get the real font**: install it on your machine (resolved via `local()`, no files, no network request), or drop the woff2 back into `packages/tokens/src/fonts/` and run `pnpm --filter tokens build` (self-hosted). Storybook and `create-minis` prototypes pick either up automatically.
- **Public fallback is [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue)** (Google Fonts, OFL) — a condensed all-caps display face with near-identical proportions. Verified: renders Czech diacritics (`latin` + `latin-ext` subsets both served).
- **`@font-face` no longer lives in `tokens.css`.** `packages/tokens/scripts/build.js` now generates `dist/fonts/kensington.css` on every build — always with `local('Kensington Compressed Bold'), local('Kensington')`, and with `url('./kensington-compressed-bold.woff2')` appended **only when the file is present**. The file is written either way, so consumers link it unconditionally and never hit a 404. The build logs which branch it took.
- **`Bebas+Neue` added to the existing Google Fonts request** (one combined `<link>`, not a second one) and the overlay linked in all three consumers: `apps/storybook/.storybook/preview-head.html`, `packages/create-minis/template/_index.html`, `docs/examples/simple-landing.html`.
- **`@minis/tokens` `exports`**: added `"./fonts/*": "./dist/fonts/*"` — `dist/fonts` shipped via `files` but was unreachable through the `exports` map.
- **Licensing**: added a root `LICENSE` — **verbatim, unmodified MIT** (`README.md` claimed MIT with no file present). Scope notes live in a new `NOTICE` file, not in `LICENSE`: appending text to the MIT body drops it below GitHub's template-similarity threshold, so the repo reported `spdx_id: NOASSERTION` instead of `MIT`. `NOTICE` records that the grant covers code/tokens/docs and conveys no rights to Slevomat brand assets (Kensington, the Slevomat name, logos) — a clarification rather than a restriction, since a copyright licence never conveys trademark rights — plus credits for Inter and Bebas Neue (both OFL, referenced not redistributed).
- **`README.md` → "Project scope"**: Mini*S is built for Slevomat's own products and internal prototyping — no support, no external contributions, APIs change without notice. Deliberately a **statement of intent, not a licence condition**: an "internal use only" clause inside MIT would contradict its "without restriction … any person obtaining a copy" grant and make the licence self-contradictory and non-standard.

#### Tokens

- **`--typography-font-family-brand`**: `'Kensington'` → `'Kensington', 'Bebas Neue', 'Arial Narrow', sans-serif`.
- **`--typography-brand-weight`** (new) → `400`. Both brand faces are single-weight — Kensington ships Bold only and Bebas Neue ships 400 only — so requesting 700 synthesised a fake bold on the fallback. Requesting 400 renders Bebas Neue correctly *and* still resolves to Kensington, because the generated `@font-face` declares `font-weight: 400 700`.
- **Removed**: the `@font-face` block at the top of `tokens.css` (moved to the generated `dist/fonts/kensington.css`). The `FONTS` section is now a comment explaining how fonts are loaded, marked `HAND-MAINTAINED — preserve on Figma re-export` along with `--typography-font-family-*` and `--typography-brand-*`, none of which exist in `tokens.json`.

#### Page Header

- `.heading` now uses `--typography-brand-weight` (400) instead of `--typography-weight-bold` (700), and its `font-family` fallback chain is `'Kensington', 'Bebas Neue', sans-serif` instead of `'Kensington', serif`.
- No change needed to the Brand Badge anchoring: `firstUpdated()` already re-measures the word-space advance on `document.fonts.ready`, so it adapts to whichever face lands (measured 0.120 em for Kensington vs 0.178 em for Bebas Neue).
- ⚠️ **Code and Figma will diverge for anyone without Kensington.** Bebas Neue is taller and narrower, so brand headlines re-flow slightly.
- **Warning callout added to the Storybook Page Header docs page** (`page-header.stories.ts` → `parameters.docs.description.component`): the licensed Kensington font is required for a 1:1 match with Figma, Bebas Neue is substituted otherwise, how to tell which face you are currently looking at, and the two ways to enable the real font. Mirrored in `docs/ai-prompts/components/page-header.md` under "Heading typography".

## 2026-07-25

### Accordion

- **Row heights matched to production**: content box is now **62px** below 768px and **72px** from 768px up (was ~65px at both). Row pitch including the 1px divider is 63 / 73.
  - **Root cause of the old behaviour**: `.trigger` is a centred flex row, so its height is `max(heading line box, chevron)`. The 24px chevron was taller than the heading at *both* breakpoints (22.08px at XS, 23.94px at LG), so it pinned every row to 65px and the height never responded to padding or the type ramp.
  - **`--accordion-icon-size`** (new token) → `var(--pixel-px-20)`. Dropping the chevron to 20px puts it under the line box at both breakpoints, so the type now drives row height. `<minis-icon>` writes width/height inline on its `<svg>`, so the template passes `size="20"` as well as setting `--minis-icon-size` from the token.
  - **`--accordion-padding-y` is now responsive**: 20px (`--linear-sp-linear-5`) below 768px → 24px (`--linear-sp-linear-6`) from 768px up. No typography token was touched.
  - **New `COMPONENT RESPONSIVE OVERRIDES` section at the end of `tokens.css`.** `:root` inside a media query has the same specificity as a bare `:root`, so a component override placed with the existing layout-tier media queries (which sit *before* the component block) would lose the cascade to the component default. Component-level responsive overrides must go after the component block.
  - **Figma**: new `accordion/padding/y` in the **Layout** collection carrying the per-tier values (20 for `default/2xs/xs/sm`, 24 for `md`+), with `.Components → Accordion/padding/y` re-pointed to alias it — mirroring how `typography/heading/sm/size` already works, since `.Components` has only one mode. Added `Accordion/icon/size` → `pixel/px-20`. Chevron instances resized to 20×20 and bound to the new token.
  - **Known 1px gap at LG**: Figma measures the row content box at 73, not 72. The `Heading/sm` text style binds `fontSize`, `fontStyle` and `fontFamily` to variables but **not `lineHeight`**, which is hardcoded at 138% — so Figma computes 18 × 138% = 24.84 → 25 where CSS uses the 133% tier value → 23.94. The fix is to bind that style's `lineHeight` to the existing `typography/heading/sm/line-height` Layout variable (already holding 138% for `2xs–sm`, 133% for `md`+). Not changed here: it is a shared text style affecting every component that uses it. XS matches exactly (62 / 63 in both).

## 2026-07-24

### Separator (new Figma component)

- **New `separator` Figma component** (node `4987:147`) on the previously empty ↳ Separator page (`4977:346`) — a horizontal 1px rule, width-filling, colour and height variable-bound. Its first consumer is the `accordion-item` divider.
- No Lit component yet — `<minis-separator>` is not implemented. The CSS tokens below are registered ahead of it, matching the existing "upcoming component" precedent for card-grid and menu-item.

#### Tokens

Added a `/* Separator (upcoming component) */` block in `packages/tokens/src/tokens.css`, mirrored as `Separator/*` Figma variables in `.Components`:

- `--separator-color` → `var(--color-border-subtle)` · Figma `Separator/default/color` → `Color/Border/subtle`
- `--separator-height` → `var(--border-width-thin)` (1px) · Figma `Separator/height` → `border/width/thin`

### Accordion (new component)

- **New `<minis-accordion>` + `<minis-accordion-item>`** — vertical expand/collapse list for FAQ sections, built from the Figma "Accordeon" page (`node-id=4977-145`). Each row is a bold heading on the left with a blue `arrow-down` chevron on the right, separated by 1px dividers; opening a row reveals its panel below.
  - `<minis-accordion>` props: `single` (exclusive mode — opening one item closes the others), `bordered` (rule above the first and below the last item too), `heading-level` (ARIA level applied to every child item, default `3`, `0` omits the heading role). Read-only `items` getter returns the child items in DOM order.
  - `<minis-accordion-item>` props: `heading` (string), `open` (reflected), `disabled`, `heading-level`. Slots: default (panel content), `heading` (custom heading markup). Fires `toggle` with `{ open: boolean }` — bubbles and composed, which is how `single` mode closes siblings. CSS parts: `trigger`, `panel`.
  - **Responsive typography, no container query.** The heading uses `--typography-heading-sm-size` / `-line-height`: 16px/138% below 768px, 18px/133% from 768px up. The component only rescales, it never rearranges its internals, so the viewport-driven tokens are the correct mechanism. Row height ends up 65px desktop / ~57px mobile for a single-line heading; long headings wrap and the chevron stays vertically centred.
  - **Panel animation** uses `grid-template-rows: 0fr → 1fr` (no measured height). Chevron rotates 180° when open. Both are suppressed under `prefers-reduced-motion: reduce`.
  - **Accessibility**: trigger is a real `<button type="button">` with `aria-expanded` / `aria-controls`; the panel is a `role="region"` labelled by the trigger and `inert` while closed, so closed content stays out of the tab order.
  - Exported from `@minis/components`; AI docs added at `docs/ai-prompts/components/accordion.md` and linked from the index.

#### Figma

The component was **built in Figma** on the previously empty ↳ Accordeon page (`4977:145`):

- **`accordion-item` component set** (node `4984:9556`) — 6 variants, `State` (Default / Hover / Disabled) × `Open` (True / False), plus `Label` and `Body` TEXT properties. Every fill, stroke, stroke-weight, padding and gap is bound to an `Accordion/*` variable — a binding audit reports **0 unbound properties**.
- **`accordion` component** (node `4984:9557`) — the list container, four `accordion-item` instances stacked vertically, with `Show divider` turned off on the last row.
- **`Show divider` boolean property** on `accordion-item` (default `true`). The bottom rule is no longer a frame stroke — it is a nested **`separator`** instance as the item's last child, so a boolean property can toggle its visibility (Figma booleans can only drive layer visibility, not stroke weight). Its colour/height are overridden to `Accordion/default/border` / `Accordion/border/width`, keeping the accordion's own tokens authoritative. No code change: the CSS already hides the last rule via `:last-of-type`.
  - Chosen over an `Item + Separator + Item` sibling structure, which would put a node on the canvas with no DOM counterpart (nothing for Code Connect to map) and force designers to hand-maintain the alternation on every add/remove/reorder.
- **XS / LG demo frames** using explicit Layout-collection mode overrides (`xs` / `lg`) to show the 16px → 18px heading shift without resizing anything.
- The chevron is a real instance of `Icon/arrow-down` from the **Slevomat Icons** library (rotated 180° when open), not a redrawn vector.
- The heading uses the `Heading/sm` text style, whose `fontSize` is already bound to `typography/heading/sm/size` — so the Figma component inherits the responsive type ramp automatically.
- **Code Connect is now wired** in `accordion.figma.ts` for both nodes, mapping `Label` → `heading`, `Body` → slot content, `Open` → `open`, `State=Disabled` → `disabled`. Parses clean via `pnpm figma:parse`.
- ⚠️ **Known divergence**: the Figma `Heading/sm` text style is Inter **Semi Bold (600)**; the CSS `--accordion-heading-weight` is **Bold (700)**. Figma follows the text style. Pick one before this ships.

#### Tokens

Added a new `/* Accordion */` block in `packages/tokens/src/tokens.css`. The same 11 tokens were created as Figma variables in the `.Components` collection (`Accordion/*`), each aliased to the same Foundation/.Scales variable the CSS resolves to, each explicitly scoped (no `ALL_SCOPES`), and each carrying its `var(--accordion-*)` name as WEB code syntax so Dev Mode surfaces the real custom property:

- `--accordion-surface` → `var(--color-core-transparent)`
- `--accordion-border-color` → `var(--color-border-subtle)` · `--accordion-border-width` → `1px`
- `--accordion-padding-x` → `var(--linear-sp-linear-4)` (16px) · `--accordion-padding-y` → `var(--linear-sp-linear-5)` (20px)
- `--accordion-panel-padding-bottom` → `var(--linear-sp-linear-5)` (20px)
- `--accordion-gap` → `var(--linear-sp-linear-4)` (16px — heading ↔ chevron)
- `--accordion-heading-text` → `var(--color-text-primary)` · `--accordion-heading-hover-text` → `var(--color-text-accent-link)`
- `--accordion-heading-weight` → `var(--typography-weight-bold)` (700)
- `--accordion-icon-color` → `var(--button-tertiary-text)` (tertiary blue)
- `--accordion-panel-text` → `var(--color-text-primary)`
- `--accordion-transition-duration` → `200ms`

## 2026-07-17

### Page Header

- **Badge is now typography-relative and anchored to the heading's last line.** The seal sizes off the heading font-size (`0.8em` — ≈26px at the 32px heading, ≈45px at the 56px heading), sits exactly centred on the **last line's line-height**, and keeps a **0.27em gap** after the end of that line — for any number of heading lines, at every breakpoint. Previously two fixed-px badges were rendered: a `md` (43px) one bottom-aligned beside the whole heading block on desktop, and an `sm` (32px) one absolutely positioned at the heading's top-right on mobile.
  - **Implementation**: the badge is an inline box inside the `<h1>`, after the slot. Its anchor is `height: 1lh` with `vertical-align: top`, so its box coincides with the last line's line-height band regardless of the font's ascent/descent metrics; the seal is centred inside it. Sizing and centring are pure CSS. The gap needs one JS assist: the slotted markup usually ends in a whitespace text node that renders as a word space before the badge (making the gap ~1.12em for some authors and 1.00em for others, depending only on HTML formatting). The component now emits exactly one space in its template — any slotted trailing space collapses into it — and measures that space's advance in the heading font (`_measureSpace()`, on `slotchange` and after `document.fonts.ready`), publishing it as the `--_space-advance` ratio that the anchor's margin subtracts.
  - **Fallback**: `height: 1.1em` is declared before `height: 1lh` for browsers without the `lh` unit (pre-Chrome 109 / Safari 16.4 / Firefox 120).
  - **Consequences**: the heading slot must stay inline-level (a block child pushes the badge onto its own line), and the badge may wrap to its own line on narrow viewports like any inline content. The `.badge-desktop` / `.badge-mobile` internal classes are gone.
  - **Tokens**: added `--page-header-badge-size` (`0.8em`) and `--page-header-badge-gap` (`0.27em`), both overridable per instance. Added the `badge-anchor` and `badge` CSS shadow parts.
- **Storybook grouping changed**: moved out of the "Brand" folder — story path is now `Components/Page Header` (was `Components/Brand/Page Header`). PageHeader has been adopted across all page types, not just brand/campaign pages, so it no longer belongs under the Brand grouping. No API, prop, or token changes — `theme="brand"` remains a valid theme value.
- **XS/mobile vertical padding reduced to 24px** (was 40px), realigned to Figma. The root padding on the sub-768px breakpoint now uses the `--linear-sp-linear-6` spacing token instead of a hardcoded `40px`.
- **AI docs refreshed** (`docs/ai-prompts/components/page-header.md`): removed stale references to `--page-header-image-radius`, the −3deg image rotation, and the circular mobile image — the image is clipped with the blob `mask-image` on both breakpoints. Documented that the layout switch is a container query on the component's own width, not a viewport media query.

### Badge

- **New `--badge-size` custom property** drives the seal's width/height, enabling fluid sizing off any unit — e.g. `--badge-size: 0.8em` to track the surrounding font-size (used by Page Header). The `size` attribute (`sm` 32px · `md` 43px · `xl` 82px) is now a shorthand that sets this property; setting `--badge-size` directly overrides it. No visual change to existing usage.

### Storybook

- **Tier toolbar tokens are now generated from `tokens.json`** (`apps/storybook/.storybook/tier-tokens.ts`) instead of a hand-copied table in `preview.ts` — the Tier simulation can no longer drift from the Figma export. The generator maps each Storybook tier to a representative Figma Layout mode (`2xs_xs`→xs, `sm`→sm, `md_lg`→lg, `xl`→2xl), translates `100000px`→`100%`, and aliases the Figma export names to the tokens.css names (`heading-large`→`heading-lg`, `poster`→`heading-xl`, `mega-poster`→`heading-2xl`, …). Behaviour refinements vs the old table: tiers now also simulate `--container-width` / `--container-narrow-width` / `--page-width` (xl tier gets the 1240px cap and 752px narrow cap); the xl tier adds `--typography-brand-lg-size` 32px; and `--typography-brand-xl-line-height` is no longer forced to 100% (tokens.css keeps 110% at every tier).
- **Fullscreen stories no longer get the 24px decorator padding.** The global preview decorator padded every story, which shrank full-width components below the iframe width and broke container-query breakpoints — Page Header showed its mobile layout at the 768px "tablet" viewport (container was only 720px). Stories with `layout: 'fullscreen'` now render edge-to-edge, so the layout switch happens exactly at 768px.

### Docs

- **Dark mode documented correctly**: `docs/ai-prompts/index.md` and `getting-started.md` now document `<html data-mode="dark">` as the only dark-mode mechanism. The old instruction to link `dist/foundation/dark.css` was removed (that legacy file force-applies hardcoded dark hex values with no toggle) and `packages/tokens/src/index.css` carries a deprecation notice.
- **`--spacing-layout-*` guidance fixed**: CLAUDE.md and `getting-started.md` claimed no `--spacing-*` tokens exist; the responsive `--spacing-layout-{xs–xl}` set is real and now documented. The unimplementable "use `--breakpoint-*` tokens in media queries" advice was replaced with the viewport-scaling layout tokens.
- Removed dead links to nonexistent pattern/template docs and deleted two empty brace-expansion artifact directories (`packages/tokens/src/foundation/{light,dark}`, `docs/ai-prompts/{components,patterns,templates}`).
- **Five new design principles** in `docs/ai-prompts/principles.md` (previously only "Prefer active states over disabled"): *Style with tokens, never hardcoded values* · *Dark mode comes free — if you follow the token rule* · *Use abbreviated size values only* · *Respect the two responsive mechanisms* · *Brand font is for banner headlines only*. Each follows the Rule/Why/Prefer-Over format; mirrored in the Storybook "Design Principles" page and linked from `docs/ai-prompts/index.md`.
- **Components README rebuilt** (`docs/ai-prompts/components/README.md`): now lists all 16 component docs (previously only Button + "coming soon") and the naming examples use real components — the old ones showed `<minis-input>` and `<minis-card>`, which don't exist. `getting-started.md` gained a "Token Export Files" section covering the `100000px` = full-width sentinel and the Figma-export naming drift, so external AI tools reading `tokens.json` don't need CLAUDE.md.
- **"How to Use with AI" rewritten as a real context-loading guide** (`docs/ai-prompts/index.md`): the folder is now documented as a self-contained context pack with a load order (index + getting-started + principles, then per-component docs), concrete setup for Claude Code (this repo and consuming projects), Cursor (`.cursor/rules` pointer or `@`-mentions), and chat tools, plus example prompts referencing files that actually exist — the old section referenced an "Auth Page template" and "Hero Section pattern" that were never written.
- **Responsive architecture documented** — new "Two Responsive Mechanisms" section in `docs/ai-prompts/layouts/index.md`: viewport-driven tokens (media queries) for page-level spacing/typography vs container queries for component-internal layout (page-header, card-grid), the convention for new layout-switching components, and the narrow-embed caveat with a local token-override example. CLAUDE.md gained the matching pitfall entry plus a table of the Figma-export naming drift (`heading-large`/`poster`/`mega-poster` → `heading-lg`/`heading-xl`/`heading-2xl`; brand composites and `--container-bleeding-edge-padding` are tokens.css-only). The container-token table in layouts/index.md now shows the real `100%`/`1240px`/`752px` values instead of the raw `100000px` sentinel.

## 2026-06-18

### Tile

- **Labels now wrap to up to 3 lines** (then ellipsis), realigned to Figma ([node `4208:4297`](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=4208-4297)). Previously labels were single-line with truncation.
- **Content is top-aligned** — the icon and first label line start at the same level for every tile in a row, regardless of how many lines a neighbouring label takes (the tile fills the grid cell with `height: 100%` and `justify-content: flex-start`).
- **Counter pill recoloured to tertiary blue** with white text (was an inverted black pill).
- **Tokens**: `--tile-counter-surface` retargeted `var(--button-secondary-text)` → `var(--button-tertiary-text)` (blue `#006eb9`); `--tile-counter-text` retargeted `var(--button-secondary-surface)` → `var(--color-core-white)`. Added `--tile-label-line-height` (`var(--pixel-px-18)` = 18px) and `--tile-label-max-lines` (`3`). Removed `--tile-label-row-height` (the label row is no longer fixed-height).

### Button

- **Large & XL horizontal padding widened to 48px** to match Figma ([node `284:5283`](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=284-5283)). The `lg` and `xl` sizes now use a more spacious `--button-large-padding-x` (48px, was 16px); vertical padding (12px) is unchanged.
- **New `full-width` boolean attribute** (Figma "Fill container" sizing). `<minis-button full-width>` stretches the button to its container's width and centres the content — no consumer CSS needed. Use for stacked, full-width layouts such as the `xs` breakpoint or a mobile sheet. By default the button still hugs its content (`display: inline-block`).

### Tokens

- **`--button-large-padding-x` retargeted** to `var(--linear-sp-linear-12)` (48px), was `var(--linear-sp-linear-4)` (16px). Affects both the `lg` and `xl` button sizes. Fallbacks in `button.styles.ts` updated `16px` → `48px` to match.

## 2026-06-12

### Tag

- **New `in-color` boolean attribute** on the `toggle` variant (mirrors the Figma "In Color" property). When set, the icon renders in the brand/danger accent (`--color-interaction-danger-accent`, red) and the hover tint uses the danger palette; the label and borders stay neutral. Typical use: a red "like"/favourite heart. Works with `icon-only` too.
- **Toggle state model aligned to Figma** — the toggled/pressed state no longer paints a background surface. Default and toggled share the resting surface; the outline ↔ filled icon (swapped by the consumer) is the only state indicator, and **hover** is the only state that tints the background. Previously the pressed state filled with `--color-interaction-secondary-hover-surface`.
- **Icon-only toggle is now borderless** over a primary (white) surface (`--color-surface-primary`) — these sit over photos, so a solid surface reads better than an outline.
- Added `tag.figma.ts` Code Connect mapping for the `tag/toggle` Figma component (maps `Icon only`, `State`, and `In Color`).
- **Tokens** (component override hooks, CSS-only): added `--tag-toggle-surface` (`transparent`), `--tag-toggle-icon-only-surface` (`var(--color-surface-primary)`), `--tag-toggle-color-accent` (`var(--color-interaction-danger-accent)`), `--tag-toggle-color-hover-surface` (`var(--color-interaction-danger-hover-surface)`), `--tag-toggle-color-hover-border` (`var(--color-interaction-secondary-border)`). `--tag-toggle-hover-border` now defaults to `var(--color-interaction-secondary-border)` (was the hover-surface colour). Removed `--tag-toggle-pressed-surface` / `--tag-toggle-pressed-border` (toggled no longer changes surface).

### Page Header

- **Badge color realigned to Figma** ([node `4642:396`](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=4642-396)). The checkmark seal is now red (`color="pink"`) on every theme, with the single exception of the `pink` theme, which uses a brand-cyan seal (`color="brand"`) for contrast. Desktop (`md`) and mobile (`sm`) badges now share the same color. Previously the color varied per theme and differed between desktop and mobile (a pink/yellow mix).
- Internals: the two getters `_badgeColorDesktop` / `_badgeColorMobile` were replaced by a single `_badgeColor` getter.

### Tokens

- **`--color-branding-green` retargeted to primitive green 45** — now `var(--color-green-45)` (`#088107`), was `var(--color-green-35)` (`#136110`). Brightens the `green` page-header theme surface; matches the updated Figma `Color/Branding/green` variable.
- **New `--button-primary-hover-shadow`** — the primary button's layered blue-toned hover `box-shadow` (five `rgba(0, 71, 120, …)` layers), previously hardcoded in `button.styles.ts`, is now a component token next to the other `--button-primary-hover-*` tokens.
- `button.styles.ts` and `message.styles.ts` now reference `var(--button-primary-hover-shadow)` / `var(--message-shadow)` without hardcoded fallbacks — multi-value `var()` fallbacks in Lit `css` templates are a documented pitfall, and `--message-shadow` already existed in `tokens.css`. Rendered values unchanged.

### Badge

- **New `brand` color variant** — `<minis-badge color="brand">` paints the seal in Slevomat brand cyan via `--color-branding-brand` (`var(--color-blue-65)` → `#00b2e5`). Joins `pink` (default), `yellow`, and `blue`. Mapped in `badge.figma.ts`, stories, and the AI-prompt doc.
- **Code Connect mapping fixed**: `badge.figma.ts` referenced a non-existent `Color` property (the Figma variant property is lowercase `color` with lowercase values) and didn't map `Size` at all. Both now mapped; `figma connect publish` validation passes.

### Checkbox

- **Form association via ElementInternals** (`static formAssociated = true`) — `<minis-checkbox name="…" value="…">` now actually submits with a surrounding `<form>`. Previously the hidden native `<input>` lived inside Shadow DOM where forms cannot see it, so `name`/`value` were silently ignored.
- Participates in `form.reset()` (restores initial checked state) and `<fieldset disabled>` via `formResetCallback` / `formDisabledCallback`.
- The redundant hidden `<input type="checkbox">` and the inline wrapper styles were removed; behaviour (keyboard, ARIA, click) is unchanged.

### Alert

- **BREAKING**: `icon` attribute replaced by `no-icon`. `icon="false"` never worked — HTML boolean attributes are true whenever present, so the icon could not be disabled from markup. Use `<minis-alert no-icon>` to hide the icon; it is shown by default.

### Page Header

- **BREAKING**: `badge` attribute replaced by `no-badge` for the same reason as Alert's `icon`. The seal is shown by default; use `<minis-page-header no-badge>` to hide it.

### Build & tooling

- **Fixed broken package build**: the three `*.figma.ts` Code Connect files imported `html` from `@figma/code-connect` (React-only root export), failing `tsc` with TS2614. They now import from `@figma/code-connect/html`; `*.figma.ts` is also excluded from the build tsconfig (the Figma CLI parses these files independently).
- **New CI workflow** (`.github/workflows/ci.yml`) — runs `pnpm build` + `pnpm lint` on every push and pull request, so type errors can no longer land silently on master.
- Added `.eslintignore` (`dist/`, `storybook-static/`, `node_modules/`) — lint previously crashed on a symlink loop inside `storybook-static`.
- Removed dead code flagged by lint: unused `html` import (navigation stories), unused `placeholderImg` helper (page-header stories), unused `concatenateCSS` (tokens build script).

### Docs

- **Size naming convention corrected in CLAUDE.md**: the documented `small | medium | large` full-word convention never matched the shipped components. Components use abbreviated sizes matching the Figma `Size` variant names (`xs | sm | md | lg | xl`, each component exposing its own subset).
- `.figma.ts` template in CLAUDE.md fixed to import from `@figma/code-connect/html`.

## 2026-06-11

### Page Header

- **New component `<minis-page-header>`** — full-width branded banner for category and campaign pages.
- **5 themes**: `brand` (cyan, default), `blue`, `yellow`, `pink`, `green` — background uses `--color-branding-*` tokens.
- **Responsive layout**: horizontal on desktop (≥768 px) — content left, image right; stacked on mobile — image top, content below.
- **Slots**: default (heading HTML), `image` (decorative photo), `button` (CTA).
- **Attributes**: `description` (string body copy), `tag` (string countdown pill), `badge` (boolean, default `true` — shows Brand/Badge seal).
- Desktop layout corrected to match Figma: all content left-aligned; heading row is natural-width (`width: auto`, `flex: none`) so the Brand/Badge seal sits right after the last line of the heading — not pushed to the far right.
- Mobile badge uses yellow on most themes, pink on the yellow theme.
- **Responsive layout now uses CSS container queries** (`@container page-header (min-width: 768px)`) with `container-type: inline-size` on `:host`. The component responds to its own rendered width rather than the browser viewport, so the Storybook viewport toolbar correctly switches between mobile and desktop layouts.
- Storybook: added **Mobile Layout** story; use the Storybook viewport toolbar (device icon) to resize the canvas below 768 px to see the mobile layout.

### Storybook / preview.ts

- **xl viewport tier** now injects `--typography-brand-xl-size: var(--typography-size-5xl)` and `--typography-brand-xl-line-height: var(--typography-line-height-100)` so the brand heading displays at 56 px when the xl tier is selected in the toolbar, matching the Figma 1480 px+ breakpoint.
- **Tier toolbar renamed** from `viewport` to `tier` in `globalTypes`, freeing up `globals.viewport` for the standard Storybook viewport addon (included in `@storybook/addon-essentials`). The viewport addon's device selector now actually resizes the iframe so container queries respond.
- **One-click viewport + tier sync**: selecting a device preset (e.g. "Small mobile") now automatically applies the matching tier tokens AND updates the Tier toolbar label. A `window resize` listener in the preview iframe reads `window.innerWidth` when the viewport addon resizes the iframe and derives the correct tier — no second manual click needed. The Tier dropdown remains available for forcing a specific tier at full (responsive) width.

### Tokens

- **New `--color-branding-*` tokens** — semantic aliases over primitives, added to the Foundation light section:
  - `--color-branding-pink` → `var(--color-pink-45)`
  - `--color-branding-yellow` → `var(--color-yellow-75)`
  - `--color-branding-blue` → `var(--color-blue-45)`
  - `--color-branding-brand` → `var(--color-blue-65)`
  - `--color-branding-green` → `var(--color-green-35)`
- **New `--font-text-bold`** — `var(--typography-weight-bold)` in light mode; overridden to `var(--typography-weight-semibold)` in dark mode.
- Export date bumped to `2026-06-11T13:39:48.548Z`.

### Badge

- **Colors now use branding semantic tokens** instead of primitives directly:
  - `pink` → `var(--color-branding-pink)` (was `--color-pink-45`, same resolved value)
  - `yellow` → `var(--color-branding-yellow)` (was `--color-yellow-45`; now resolves to `--color-yellow-75` — warm golden amber)
  - `blue` → `var(--color-branding-blue)` (was `--color-blue-45`, same resolved value)
- **New `size` attribute** — `sm` (32 px), `md` (43 px), `xl` (82 px, default).
- `sm` targets XS/SM breakpoint headlines; `md` is the former recommended minimum for headline companions; `xl` is unchanged default.
- Existing usage without `size` is unaffected — defaults to `xl` (82 px).

## 2026-06-05

### Badge

- **New component `<minis-badge>`** — decorative scalloped seal badge with a white checkmark; three color variants: `pink` (default), `yellow`, `blue`.
- Colors use existing primitive tokens: `--color-pink-45`, `--color-yellow-45`, `--color-blue-45`.
- Natural size 82×82 px; scalable via CSS `width`/`height`.
- Inline SVG — no external assets, no slots, no events.
- Storybook path: `Components/Brand/Badge`.

## 2026-06-04

### Card Grid

**`navigation` variant — `vertical-slots` subvariants (desktop only)**

- New attribute `vertical-slots` (`"0" | "1" | "2"`, default `"0"`) on `<minis-card-grid variant="navigation">`.
- `vertical-slots="0"` — unchanged standard layout: featured wide card top-left, wide card bottom-right.
- `vertical-slots="1"` — item 2 spans both rows in col 3 (one tall vertical photo). Other five items unchanged.
- `vertical-slots="2"` — items 2 and 4 each span both rows (two tall vertical photos in cols 1–2); items 1, 3, 5, 6 fill the right two columns.
- All three subvariants collapse to the same 4×2 horizontal scroll strip on mobile (`<768px`).

**Bug fix — mobile height for navigation variants**

- Previous mobile height was `172px` (one row), which clipped the second row and made the breakpoint switch appear to have no effect.
- Fixed to `calc(2 × --card-grid-xs-item-size + --card-grid-gap)` = **352px** (2 rows × 172px + 8px gap), matching the Figma xs spec.
- Applies to `navigation`, `navigation-small` (rows=2), and `navigation-small` (rows=3) variants.

**Bug fix — navigation mobile grid: 3 columns for equal row distribution**

- With 4 columns and 6 items: row 1 = 4, row 2 = 2 (unequal). Fixed to **3 columns**: 3 items per row in both rows. Grid is 3 × 172px = 516px wide — the third column peeks at ~390px to invite scrolling.

**Improvement — container queries for responsive behaviour**

- All `@media (max-width: 767px)` replaced with `@container (max-width: 767px)`. `:host` is now `container-type: inline-size`. An inner `.host-wrapper` div carries height and overflow so it can respond to container queries.
- The Storybook breakpoint switcher now correctly triggers the mobile layout (narrows the CSS container, not the viewport).

## 2026-05-29

### Tokens

**Kensington — brand typeface and new typography scale tokens (Figma sync)**

- `@font-face` font-family name corrected from `'Kensington Compressed Bold'` → `'Kensington'` to match Figma's family name.
- Token `--typography-font-family-brand` updated accordingly: `'Kensington Compressed Bold'` → `'Kensington'`.
- New token `--typography-line-height-110: 110%` — between `--typography-line-height-100` and `--typography-line-height-125`. Used by brand headings.
- New token `--typography-size-3xs: var(--linear-sp-linear-2)` — 8px, smallest size in the scale (below `--typography-size-2xs`).
- New token `--typography-size-5xl: var(--linear-sp-linear-14)` — 56px, largest size in the scale (above `--typography-size-4xl`).
- New brand heading composite responsive tokens:
  - `--typography-brand-lg-size` — 24px base, scales to 32px at 1480px+
  - `--typography-brand-lg-line-height: var(--typography-line-height-110)` — fixed 110%
  - `--typography-brand-xl-size` — 32px base, scales to 56px at 1480px+
  - `--typography-brand-xl-line-height: var(--typography-line-height-110)` — fixed 110%

**Kensington Compressed Bold — brand typeface added** *(previous entry, kept for reference)*

- New `@font-face` declaration in `packages/tokens/src/tokens.css` for the `'Kensington'` typeface served from `./fonts/kensington-compressed-bold.woff2`.
- Font file added to `packages/tokens/src/fonts/` and distributed via `@minis/tokens` dist.
- Build script updated to copy `src/fonts/` → `dist/fonts/` on every `pnpm build`.

### Docs

- **Typography section** updated in `docs/ai-prompts/getting-started.md` — documents all three font-family tokens and explains when to use Kensington vs. Inter.
- **Storybook Design Tokens → Typography → Font Families** updated with corrected `'Kensington'` name and preview.
- **Storybook Design Tokens → Typography → Font Sizes** — added `--typography-size-3xs` (8px) and `--typography-size-5xl` (56px) rows.
- **Storybook Design Tokens → Typography → Line Heights** — added `--typography-line-height-110` (110%) row.
- **Storybook Design Tokens → Text Styles** — new "Brand Headings" section documenting `Brand / LG` and `Brand / XL` with live responsive previews and usage examples.

## 2026-05-28

### Docs

**New: Design Principles section** — establishes the first system-wide design principle: Prefer active states over disabled.

- New `docs/ai-prompts/principles.md` — canonical reference with rationale, before/after code examples, and the 3-condition rule for when `disabled` is actually appropriate.
- New **Design Principles** Storybook story under Introduction.
- `docs/ai-prompts/index.md` — Principles navigation section added.
- `CLAUDE.md` — rule added to Common pitfalls so Claude Code follows it automatically.
- `docs/ai-prompts/components/{button,checkbox,action-row,tile,tag}.md` — callout added near each component's `disabled` documentation, linking to the principles page.

### Checkbox

- **Indeterminate state added** — new `indeterminate` boolean attribute (reflected) displays a dash inside the checkbox box using the same filled blue background as the checked state.
- Hover and disabled variants work for the indeterminate state.
- Clicking an indeterminate checkbox resolves to `checked=true, indeterminate=false`.
- `aria-checked` now outputs `"mixed"` when indeterminate (ARIA 1.2 tri-state checkbox).
- `change` event detail extended: `{ checked: boolean, indeterminate: boolean }`.
- `States` Storybook story updated to a 3-column grid covering all three selection states × disabled.
- New `Indeterminate` story added.

## 2026-05-22

### Tokens

**Dark mode background and surface tokens updated** to match production dark mode colours.

- `--color-background` (dark): `var(--color-core-black)` → `var(--color-grey-10)` (`oklch(0.23 0.01 275)`)
- `--color-surface-primary` (dark): `var(--color-grey-20)` → `var(--color-grey-25)` (`oklch(0.35 0.01 234)`)
- `--color-surface-faded` (dark): `var(--color-grey-10)` → `var(--color-grey-25)` (`oklch(0.35 0.01 234)`)

Both classic and gift schema dark-mode overrides (`--schemas-classic-*` and `--schemas-gift-*`) updated.

## 2026-05-21

### Tokens

**Typography line-height export fixed** — the Figma token exporter plugin now emits the `typography/line-height` scale correctly. Previously Figma stored meaningless internal floats and produced CSS-invalid variable names containing `%`.

- Renamed scale tokens `--typography-line-height-percentage-{100,125,130,133,138,140,143,150,157}%` → `--typography-line-height-{n}`. The trailing `%` — invalid in a CSS custom property name — is gone.
- Values changed from unitless ratios to percentages: e.g. `--typography-line-height-138` is now `138%` (was `1.38`).
- New token `--typography-line-height-90` (`90%`).
- The responsive line-height tokens (`--typography-heading-{lg,md,sm}-line-height`, `--typography-body-md-line-height`, `--typography-body-sm-line-height`) now reference the renamed scale.
- Body responsive line-height tokens renamed `--typography-body-line-height` → `--typography-body-md-line-height` and `--typography-body-s-line-height` → `--typography-body-sm-line-height`, aligning the Layout collection variables with the `body/md` · `body/sm` text-style tiers. The Figma body text styles now resolve their `line-height` to these `var()` references instead of a frozen value (headings already did).
- Caption text style `--typography-caption-s` renamed to `--typography-caption-sm`, consistent with the `xs` / `xxs` siblings and the `sm` tier naming used elsewhere.
- Heading MD and SM weights corrected to **semibold (600)** to match the Figma text styles — Storybook previously rendered them as medium (500).
- Components updated to the new names: `<minis-alert>`, `<minis-button>`, `<minis-checkbox>`, `<minis-navigation-item>`, `<minis-pill-counter>`.

### Storybook

- **Design Tokens → Typography** — new "Line Heights" table documenting the full `--typography-line-height-{n}` scale with rendered previews.
- **Design Tokens → Text Styles** — new "Responsive line-heights" table. Heading and Body previews and Spec columns now read live values and re-flow when the Viewport toolbar tier changes.
- **Design Tokens → Text Styles** — each row's Token column now leads with the Figma composite text-style token (`--typography-heading-sm`, `--typography-body-md`…) and lists the `size` + `line-height` tokens it resolves to underneath. Headings, Body and Caption tables share one consistent layout.
- The Viewport switcher (`preview.ts`) now also overrides the responsive line-height tokens per tier, so line-heights visibly tighten/loosen across 2xs/xs · sm · md/lg · xl.

### Tile

- **Storybook docs updated** — `Grid Example` story replaced by `Navigation Grid`: a realistic 4-column shortcut grid (Moje nákupy, Košík, Oblíbené, Profil, Dárky, Extra slevy, Cashback, Benefity) demonstrating the primary grid usage pattern with `gap:8px` (`--linear-sp-linear-2`) on both axes and optional counter pills.

## 2026-05-15

### Tile

**New component** `<minis-tile>` ([Figma ↗](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=4208-4230))

A vertical, icon-based navigation tile for primary shortcuts, typically arranged in a 4-column homepage grid.

#### API

| Prop | Type | Default | Description |
|---|---|---|---|
| `href` | `string` | `''` | Destination URL — renders `<a>` when set, `<button>` otherwise |
| `counter` | `string` | — | Inline counter pill after the label; omit or pass `""` to hide |
| `disabled` | `boolean` | `false` | Prevents interaction; reduces opacity to 0.6 |

| Slot | Required | Description |
|---|---|---|
| `icon` | **Yes** | Navigation icon 24×24 px — use `<minis-icon slot="icon" name="…">` |
| _(default)_ | **Yes** | Label text — short, ideally one word |

#### States

- `default` — white surface, grey border
- `hover` — blue-tinted surface (`--tile-hover-surface`)
- `disabled` — opacity 0.6, `pointer-events: none`, `cursor: not-allowed`

#### Visual spec

- Fixed height **70 px**: 1 px border + 12 px top padding + 24 px icon + 4 px gap + 16 px label row + 12 px bottom padding + 1 px border
- Icon colour: **blue** `#006eb9` (`--tile-icon-color`) — separate from the label colour (black)
- Counter pill: inverted colours — background = `--tile-counter-surface` (black), text = `--tile-counter-text` (white)
- Label row height fixed at 16 px; the 18 px pill overflows this row but is clipped by the tile's `overflow: hidden`
- `:host` enforces `min-width: calc(2 × --tile-padding-x)` = 64 px — x-padding is always visible; labels truncate with `…` rather than padding collapsing

#### New tokens

| Token | Value | Resolved | Purpose |
|---|---|---|---|
| `--tile-surface` | `var(--button-secondary-surface)` | `#fff` | Default background |
| `--tile-border` | `var(--button-secondary-border)` | `#cbccce` | Border colour |
| `--tile-text` | `var(--button-secondary-text)` | `#000` | Label text colour |
| `--tile-icon-color` | `var(--button-tertiary-text)` | `#006eb9` | Icon colour (blue) |
| `--tile-hover-surface` | `var(--button-secondary-hover-surface)` | `#e6f7fc` | Hover background |
| `--tile-counter-surface` | `var(--button-secondary-text)` | `#000` | Counter pill background (inverted) |
| `--tile-counter-text` | `var(--button-secondary-surface)` | `#fff` | Counter pill text (inverted) |
| `--tile-padding-top` | `var(--linear-sp-linear-3)` | `12 px` | Top padding |
| `--tile-padding-bottom` | `var(--linear-sp-linear-3)` | `12 px` | Bottom padding |
| `--tile-padding-x` | `var(--linear-sp-linear-8)` | `32 px` | Horizontal padding (each side) |
| `--tile-gap-elements-y` | `var(--linear-sp-linear-1)` | `4 px` | Gap: icon → label row |
| `--tile-gap-elements-x` | `var(--linear-sp-linear-2)` | `8 px` | Gap: label → counter pill |
| `--tile-label-row-height` | `var(--pixel-px-16)` | `16 px` | Fixed label row height |

#### Grid layout

- Use `repeat(N, 1fr)` for equal-width columns. **Do not use `minmax(0, 1fr)`** — it removes the tile's enforced minimum width and can collapse the padding.
- Size the container so the widest label fits. Reference: "Moje nákupy" (no counter) needs ~155 px tile width → ~644 px for a 4-column grid with 8 px gaps.
- **In tighter spaces, reduce the column count** (`repeat(3, 1fr)`, `repeat(2, 1fr)`) rather than shrinking tiles below a readable label width.

#### Storybook stories

Added under **Components / Navigations / Tile**: Playground, States, With Counter, As Link, Grid Example.

#### Docs

AI prompt reference added at `docs/ai-prompts/components/tile.md`.

### Action Row

#### Tokens

- `--action-row-text` updated: now references `--color-text-primary` (was `--color-interaction-secondary-accent`). Same value in light mode; slightly different in dark mode (near-white `--color-grey-95` instead of pure white).
- `--action-row-icon` added: references `--button-tertiary-text` (`--color-interaction-tertiary-accent`, blue `#006eb9`). Leading icons in the `variant="icon"` row are now styled with the tertiary-action blue, separate from the text colour.

### Storybook

- Navigation and Action Row components grouped under a new **Navigations** folder, reflecting their shared role in building all kinds of navigation and menus.

## 2026-05-14

### Action Row

- **New component** `<minis-action-row>` — interactive list row for vertical menus, dropdowns and filter lists
  - Leading `variant` (mutually exclusive): `none` (label only) · `icon` (leading icon slot, 24×24) · `checkbox` (leading `<minis-checkbox>`)
  - States: `default`, `hover` (auto on pointer hover, or forced via `state="hover"`), `active` (persistent highlight). Hover wins over active — an active row turns blue-tinted on hover.
  - Optional trailing counter via `counter` prop — always rendered directly after the label, using `<minis-pill-counter size="lg">` with white background and primary text colour (per Figma).
  - Props: `variant`, `state`, `active`, `checked` (checkbox variant only), `disabled`, `counter`
  - Slots: default (label), `icon` (only for `variant="icon"`)
  - Event: `change` → `{ checked: boolean }` (checkbox variant)
  - Keyboard: `Enter` / `Space` activate
- **New tokens** in `@minis/tokens` for the component:
  `--action-row-border-radius`, `--action-row-surface`, `--action-row-text`,
  `--action-row-hover-surface`, `--action-row-active-surface`,
  `--action-row-padding-x`, `--action-row-padding-y`,
  `--action-row-padding-x-icon-only`, `--action-row-padding-x-checkbox`,
  `--action-row-gap-icon`, `--action-row-gap-checkbox`
- AI prompt doc added at `docs/ai-prompts/components/action-row.md`

### Checkbox

- **New component** `<minis-checkbox>` — binary selection input
  - Initial states: `unchecked` / `checked`, each with hover styling
  - Props: `checked`, `disabled`, `name`, `value`
  - Slot: default (label)
  - Event: `change` → `{ checked: boolean }`
  - Keyboard: `Space` / `Enter` to toggle; `role="checkbox"`, `aria-checked`, `aria-disabled` reflected
  - Storybook reorganized — checkbox stories live under `Components/Inputs/Checkbox`
- AI prompt doc added at `docs/ai-prompts/components/checkbox.md`

### Tokens (Figma export sync)

- **New button tokens** for upcoming variants/spacing:
  - `--button-padding-x-icon-only` (8px), `--button-small-padding-x-icon-only` (3px), `--button-large-padding-x-icon-only` (12px)
  - `--button-gap-addon` (8px), `--button-gap-spacer` (2px) — plus matching `small-*` and `large-*` variants
  - `--button-icon-opacity` (1) and `--button-icon-opacity-icon-only-counter-pill` (0.75)
- **New `--cardgrid-gap`** token (= `--spacing-layout-xs`)
- **New `--menu-item-gap`** token (4px) for upcoming menu component
- **New typography line-height composite tokens**, responsive:
  - `--typography-body-line-height` (138% base → 150% md+)
  - `--typography-body-s-line-height` (143% base → 157% md+)
  - `--typography-heading-{lg,md,sm}-line-height` step down at md+
- **New layout tokens**:
  - `--container-bleeding-edge-padding` (0 base → 16px lg → 32px xl+)
  - `--page-width` (tracks current breakpoint tier)
- **New effect tokens**: `--effect-background-blur-10`, `--effect-elevation` (drop-shadow recipe for cards)
- *Note:* `--actionrow-*` tokens from the raw Figma export were superseded by the `--action-row-*` family above (used by the shipped `<minis-action-row>` component) and are not added to `tokens.css`.

## 2026-04-24

### Button

- **Updated** `--button-border-radius` from `--border-radius-sm` (4px) to `--border-radius-md` (8px)

## 2026-04-02

### Card Grid

- **Merged** `navigation-small-3` variant into `navigation-small` — removed standalone variant in favour of a `rows` attribute
- **New property** `rows` (number, reflected) on `<minis-card-grid>` — controls row count for `navigation-small` variant: `rows="2"` (default, 8 slots) or `rows="3"` (12 slots)
- Playground story now dynamically renders the correct number of slots based on selected variant and rows
- AI prompt doc (`docs/ai-prompts/components/card-grid.md`) updated with new API, travel-themed Unsplash placeholder images

### Button

- **Updated** icon sizing tokens — each button size now has its own dedicated icon size instead of a shared value for md/lg/xl
  - `sm` button: 16px (unchanged, now uses `--button-icon-sizing-xs`)
  - `md` button: 20px (was 24px, now uses `--button-icon-sizing-sm`)
  - `lg` button: 22px (was 24px, now uses `--button-icon-sizing-md`)
  - `xl` button: 24px (unchanged, now uses `--button-icon-sizing-lg`)
- **New token** `--button-icon-sizing-lg` (24px) added to the icon sizing scale
- **Changed** `--button-icon-sizing-sm` from 18px → 20px, `--button-icon-sizing-md` from 20px → 22px
- Icon sizing tokens (`--button-icon-sizing-*`) now exported to `tokens.css`

## 2026-03-20

### Topbar (renamed from Header)

- **Renamed** `<minis-header>` → `<minis-topbar>` for semantic clarity — the component is a brand identity bar (logo, shortcuts, cart), not a generic page header
- Custom element tag: `minis-topbar`, class: `MinisTopbar`
- CSS tokens renamed: `--header-height` → `--topbar-height`, `--header-actions-gap` → `--topbar-actions-gap`
- AI prompt doc moved: `docs/ai-prompts/components/header.md` → `topbar.md`
- All layout docs and navigation examples updated with full 11-item Slevomat category nav list

## 2026-03-19

### Layouts (AI Prompt Docs)

- **New `docs/ai-prompts/layouts/` directory** — layout instruction files for AI agents to vibe-code responsive pages
- **Layout system overview** (`layouts/index.md`) — breakpoint tiers, spacing tokens, 12-column grid, container, section cards, page structure pattern
- **Deal detail layout** (`layouts/deal-detail.md`) — hotel/experience page: header band, photo gallery, tabbed navigation, 4-col aside + 8-col main content grid, responsive mobile stacking, complete page skeleton with copy-paste AI prompt
- **Checkout layout** (`layouts/checkout.md`) — single-column checkout flow with `<minis-container variant="narrow">`, step tabs, stacked cards, CTA button

### Header

- **New component** `<minis-header>` — main brand bar (64px height) with logo slot (left) and actions slot (right)
- Slot-based: `logo` for brand mark, `actions` for `<minis-button>` elements
- Figma buttons mapped to: `variant="tertiary" size="sm"` for secondary actions, `variant="cta-buy"` for cart
- **Fix:** stories import corrected from broken relative path to `@minis/icons`
- **Fix:** logo replaced with real Slevomat wordmark SVG (`fill="#00B2E5"`) — previous version used reconstructed icon paths with `currentColor`
- **Fix:** Košík (`cta-buy`) button given `size="sm"` to match the tertiary action buttons
- **Fix:** `::slotted([slot="actions"])` gets `display: flex !important` — overrides `inline-block` from button's own `:host` shadow styles so all action buttons align on the same vertical axis (`!important` required because `::slotted()` in parent shadow tree has lower precedence than `:host` in the slotted element's own shadow tree)

### Container

- **New component** `<minis-container>` — responsive layout wrapper that applies `--container-*` tokens for max-width, horizontal padding (8→16→32px), and auto centering
- **`narrow` variant** — uses `--container-narrow-width` and `--container-narrow-padding` for narrower content areas (e.g. articles)
- No internal media queries — responsive behaviour comes from the token layer in `tokens.css`
- **Fix:** container widths corrected — `100000px` Figma placeholder replaced with `100%` on mobile, `752px` narrow from 768px+, `1240px` default from 1256px+
- **Fix:** `tokens` dist rebuilt to apply width changes (was serving stale `100000px` values)
- **Fix:** Default vs Narrow story updated to show page background so width difference is visible

### Card Grid

- **New component** `<minis-card-grid>` — responsive CSS-grid layout wrapper for cards and images
- **`navigation` variant** — 4-col grid, item 1 spans 2 cols (featured), item 6 spans 2 cols (wide mirror); mobile: horizontal scroll strip with equal-size cells
- **`navigation-small` variant** — uniform 4-col grid, row count determined by number of slotted items (8 = 2 rows, 12 = 3 rows); same mobile behaviour
- **`photogallery` variant** — asymmetric 5-col layout: large main photo (3-col × 3-row), wide image top-right (2-col × 2-row), two small thumbnails bottom-right; mobile: only main photo shown
- Pure layout wrapper — slots any content (cards, images, links)

### Tag

- **New: `icon-only` attribute on `toggle` variant** — hides the label and renders the tag as a square icon button (same height as width). Requires an icon in the `icon` slot. Useful for compact favourite/like buttons in tight layouts.

### Button

- **Font size by size** — `sm` uses `--typography-size-sm` (14px); `md`, `lg`, `xl` use `--typography-size-md` (16px)
- **Breaking: size values renamed** — `small` → `sm`, `medium` → `md`, `large` → `lg` to align with the rest of the design system's naming convention
- **New size `xl`** (48px height, `--pixel-px-48`) — the largest button for prominent hero CTAs
- **Heights adjusted**: `sm` 24px (`--pixel-px-24`), `md` 32px (`--pixel-px-32`), `lg` 40px (`--pixel-px-40`), `xl` 48px (`--pixel-px-48`)
- Icon-only variant uses the same height token for width (square) for all four sizes
- Default size updated from `medium` to `md`

## 2026-03-13

### Navigation & Navigation Item

- **New components** `<minis-navigation>` and `<minis-navigation-item>` — horizontal scrollable navigation bar based on slevomat.cz production patterns (`horizontal-nav__section` and `navigation__links`)
- `<minis-navigation>` variants: `horizontal` (category nav bar) · `tabs` (product detail tab switcher)
- `<minis-navigation-item>` props:
  - `href` — renders `<a>` when set, `<button>` otherwise
  - `active` — blue underline (2px) + bold text for the current page/tab
  - `color="positive"` — green accent (`--color-text-accent-positive`): icon is green at rest; text + underline turn green on hover and active
- Icon slot (20×20px) for leading icons
- `actions` slot on `<minis-navigation>` for right-aligned content (e.g. `<minis-tag variant="toggle">` favourite button)
- Horizontal overflow scroll with hidden scrollbar
- **No layout shift on active**: label reserves bold width via CSS `::after` ghost (`data-label` attribute + `height:0; visibility:hidden; font-weight:bold`) — sibling items never shift position when active changes
- Typography: Inter, 16px (`--typography-size-md`), 1.5 line-height; no horizontal padding on items
- Navigation tokens added to `packages/tokens/src/tokens.css`: `--navigation-gap`, `--navigation-border-color`, `--navigation-item-padding-y`, `--navigation-item-gap`, `--navigation-item-icon-size`, `--navigation-item-accent`, `--navigation-item-active-accent`, `--navigation-item-active-border-color`, `--navigation-item-active-border-width`, `--navigation-item-hover-border-color`
- AI prompt doc: `docs/ai-prompts/components/navigation.md`

### Tag

- **New component** `<minis-tag>` — compact pill-shaped label with four variants:
  - `static` — read-only label (default), rendered as a `<div>`
  - `clickable` — lightweight action (open modal/tooltip), rendered as a `<button>`; returns to default state after click, no persistent state
  - `toggle` — toggle/checkbox-style button, rendered as `<button aria-pressed>`; persists pressed state, fires `toggle` event with `{ pressed: boolean }` detail; icon typically switches outline ↔ filled (e.g. `heart` ↔ `heart-fill`)
  - `dismissible` — applied filter with built-in ✕ button; fires `dismiss` event
- Fixed height `32px`; typography fully inherited from context
- Icon slot sizes: `20×20px` for static/clickable/dismissible, `24×24px` for toggle
- Padding: `4px` vertical, `6px` horizontal; gap `4px`
- `pressed` boolean attribute for pre-selected toggle state (`toggle` variant only)
- `disabled` boolean attribute (`clickable` and `toggle` variants)
- All colours via `--color-interaction-secondary-*` tokens — light/dark mode automatic
- AI prompt doc: `docs/ai-prompts/components/tag.md`
- **Padding tokens aligned with Figma**: `--tag-padding-x` (8px, with icon), `--tag-padding-x-noicon` (16px, label only), `--tag-padding-y` (0px)
- **Dismiss button** replaced plain `<button>` with `<minis-button variant="tertiary" size="small" icon-only>` — inherits full tertiary button styling and focus/hover states
- **Padding applies contextually**: `--tag-padding-x-noicon` (16px) when no icon; `--tag-padding-x` (8px) when icon is present via `.tag--has-icon` class

### Tokens

- **Tag component tokens** added to `packages/tokens/src/tokens.css`: `--tag-height`, `--tag-padding-x`, `--tag-padding-y`, `--tag-gap-elements`, `--tag-icon-size`, `--tag-toggle-icon-size`
- **Tag tokens updated** from Figma export: `--tag-padding-x` → `var(--spacing-layout-xs)` (8px); added `--tag-padding-x-noicon` → `var(--spacing-layout-sm)` (16px); `--tag-padding-y` → `var(--spacing-layout-none)` (0px); `--tag-gap-elements` → `var(--linear-sp-linear-1)` (4px); added `--tag-gap-icon-correction` → `var(--pixel-px-2)`

### Storybook

- **Story source panel**: added `docs.source.excludeDecorators: true` globally in `preview.ts` — decorator wrapper div no longer appears in the "Show code" examples, so users see only the component markup when copying code snippets.

## [Unreleased]

### Changed

- **Alert**: updated typography to use design tokens — `--typography-font-family-sans` (Inter), `--typography-weight-regular`, `--typography-line-height-percentage-133%` (1.33)
- **Alert**: icon and text use `align-items: flex-start`; when icon is visible, content gets `margin-top/bottom: var(--pixel-px-3)` (3px) for optical alignment with the icon
- **Alert (Storybook)**: added Figma link (`node-id=2513-8007`) to the component docs page, consistent with Button and Pill Counter

## 2026-03-12

### Button

- **`size` fallback**: `size` property now normalises invalid or missing values to `'medium'` via a setter. Attribute is reflected so CSS selectors always match a valid value.

### Message

- **Vertical layout redesign**: replaced column-flex + absolute-positioned close button with a proper flex-row structure: visual left, body column right (`.body` = column: `.header` row with title + close button, then description below).
- **Close button alignment**: `.header` uses `align-items: flex-start` so the close button aligns with the top of the title text.
- **Bug fix**: close button was using invalid `size="md"` — corrected to `size="medium"`.
- **AI prompt doc**: added `docs/ai-prompts/components/message.md`.

## 2026-03-07

### Button

- **Accessibility fix**: ARIA attributes (`aria-label`, `aria-labelledby`, `aria-describedby`) set on `<minis-button>` are now forwarded to the inner `<button>` element. Screen readers will correctly announce icon-only buttons with `aria-label`.
- **Accessibility fix**: In `icon-only` mode the label `<slot>` is now visually hidden (`.visually-hidden` pattern) instead of removed from the DOM, so any slotted text is preserved in the accessibility tree and contributes to the button's accessible name.
- Host element gets `role="none"` to avoid a redundant button role announcement from the custom element wrapper.
