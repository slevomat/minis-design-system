---
id: 036
title: Inputs — bring production form controls into Mini*S as they are
status: in-progress
created: 2026-12-16
updated: 2026-12-29
owner: Lexislav
---

# 036 — Inputs from production

> Asked for by the owner on 2026-12-16. Goal: the form controls production renders today, as Mini*S
> components (code + Figma + docs). **No redesign yet.** The future redesign has its own discovery in
> Figma, "Input anatomy" (node `1136:414`), and becomes a later plan once this one is done.

## Is it "that easy"?

Partly. The **base skin is easy**: every text-like input, `select` and `textarea` hangs off bare element
selectors in `app/stylus/_base.styl:283-507` (one spec, two sizes). What makes it harder:

- **Production is not one system.** It has four error styles, three base input definitions
  (frontend `_base`, admin, partner), three search fields with different heights, and two
  multiupload generations. We have to choose one of each.
- **The interesting controls are bespoke**: datepicker (TheDatepicker library + 1,600 lines of TS),
  autocomplete (in-house, about 20 places), stepper (Knockout), password toggle, phone prefix.
- **There is no shared field markup.** Templates write `{label}` + `{input}` + `<small>` /
  `.inline-error-message` by hand, about 3,500 times. Mini*S has to define the field anatomy that
  production never had.

## Decisions (owner, 2026-12-16)

1. **Production look, Mini*S tokens.** Same sizes, spacing, states and behaviour as production, but
   every value bound to a Mini*S token (nearest match). Each session lists the differences it accepts
   (e.g. production error red `#bc0000` vs `--color-border-invalid` = red-55). The redesign later
   changes tokens, not components.
2. **Each session delivers code + Figma + docs**: Lit component, stories, `.figma.ts`,
   `docs/ai-prompts/components/<name>.md`, both changelogs, the Figma component set on the
   `📁 Inputs` page (`4192:4877`) with its docs card (`/minis-figma-docs`) and the Storybook dev-resource link.
3. **One child session per control, each in its own worktree.** The owner merges them one by one.
4. **Radio keeps the settings list** (`.settings-form__radios`) as `<minis-radio-group variant="list">`
   (asked in session 2).

## Scope rules (proposed by the planning session — owner may override)

- **Frontend only.** Admin/partner-only controls (Tom Select, `.form-switch`, admin 32 px inputs,
  `.table-form-new`, the old multiupload) are out. They can follow once the frontend set exists.
- **One error style**: `:user-invalid` / `.input--error` (red border + red glow) plus the
  `.inline-error-message` box under the field. The other three (`.with-inline-error`, `.s-error`,
  cart `.input-error`) map onto it. Client-side Nette validation uses a modal; Mini*S documents the
  inline message only.
- **Sizes**: production has the default (40 px / 16 px on mobile, 32 px / 14 px from 1008 px) and
  `.input--big` (always 40 px / 16 px). Proposed `size="md"` (responsive, default) and `size="lg"`
  (big). The Figma `Size` variant uses the same strings. The foundation session confirms this.
- **No valid/success state** exists in production, so none ships now (the tokens
  `--input-border-valid` exist; the redesign can use them).
- **Placeholder stays italic 0.92em**, the global production rule (flag it for the redesign).
- Checkbox is done (`<minis-checkbox>`). Its missing `checkbox.figma.ts` is fixed by the foundation session.

## Sessions and order

The foundation lands first: every other control reuses its skin, field anatomy (label, description,
error message) and tokens. Wave 1 sessions that don't depend on it run beside it.

| # | Session | Component(s) | Wave | Depends on |
|---|---|---|---|---|
| 1 | **Text input + field anatomy** | `<minis-input>` (text, email, tel, url, number, search, date/time native), shared field skin, label, description, inline error, loading; `--input-*` component tokens; `checkbox.figma.ts` | 1 | — |
| 2 | **Radio** | `<minis-radio>`, `<minis-radio-group>` (native radio, 16 px, accent colour) | 1 | — (mirrors checkbox) |
| 3 | **File upload** | `<minis-file-upload>` from the new multiupload dropzone | 1 | — |
| 4 | **Textarea** | `<minis-textarea>` (auto-resize, character counter) | 2 | 1 |
| 5 | **Select** | `<minis-select>` (native select, base skin, `lg`) | 2 | 1 |
| 6 | **Password** | `<minis-password>` show/hide toggle + caps-lock hint | 2 | 1 |
| 7 | **Number stepper** | `<minis-stepper>` (dynamic-counter: − input +, min/max, disabled) | 2 | 1 |
| 8 | **Phone** | `<minis-phone-input>` (country-prefix select + tel) | 2 | 1, 5 |
| 9 | **Date picker + range** | `<minis-datepicker>` / range; decide: wrap TheDatepicker or own calendar | 3 | 1 |
| 10a | **Search field** | one `<minis-search>` replacing the three search fields | 3 | 1 |
| 10b | **Autocomplete** | `<minis-autocomplete>`, input or search look, single choice (panel, keyboard, loading) | 3 | 1, 10a |
| — | Range slider | `<minis-slider>` (one use: municipality radius) | later | 1 |

Rules for every session:

- Read this plan and the inventory below first; re-check the production file references yourself
  (`../slevomat`, read-only, never write there).
- Commit on the session's own branch; touch `CHANGELOG.md`, the Storybook Changelog and
  `packages/components/src/index.ts` only with additive entries (merges will conflict there; keep
  hunks small).
- Figma: build in your own frame on `📁 Inputs`, never move another session's frames.
- When done: tick your row's box below on your branch, bump `updated`.

## Phases

- [x] 1 Text input + field anatomy — 2026-12-16: `<minis-input>`, `MinisFormField` + `fieldStyles` (`components/field/`), `--input-*` tokens, Figma `input` set `6923:622` + docs card, `checkbox.figma.ts`
- [x] 2 Radio — `<minis-radio>` + `<minis-radio-group>` (2026-12-16); `variant="list"` (`.settings-form__radios`) kept as a variant (owner, 2026-12-16)
- [x] 3 File upload — `<minis-file-upload>`, Figma `file upload` (`6923:500`) + docs card (`6923:623`), 2026-12-16
- [x] 4 Textarea — `<minis-textarea>` (2026-12-16): `autoresize`, counter from `maxlength` (`no-counter`; the counter moved into `MinisFormField`, so `<minis-input counter>` has it too), `--textarea-*` tokens, Figma `textarea` (`6929:1053`) + docs card (`6929:1391`)
- [x] 5 Select — `<minis-select>` (2026-12-16): native OS arrow (owner), light-DOM options, `placeholder`; Figma `select` set `6929:349` + docs card `6929:1054`
- [x] 6 Password — `<minis-password>` (2026-12-29): own element (owner, open question 7), toggle with `aria-pressed`, Caps Lock hint, no tokens of its own; Figma `password` set `7053:679` + docs card `7053:1308`
- [x] 7 Number stepper — `<minis-stepper>` (2026-12-16), `--stepper-*` tokens, Figma `stepper` set `6929:1666` + docs card `6929:1686`; adds `unit` / `formatValue` count text and keyboard steps
- [x] 8 Phone — `<minis-phone-input>` (2026-12-29): prefix `<minis-select>` + number, submits `name[prefix]` / `name[number]`, splits a pasted `+421…`; no tokens of its own; Figma `phone input` set `7053:1963` + docs card `7053:1964`
- [x] 9 Date picker + range — `<minis-datepicker>` + `<minis-date-range>` on a shared `<minis-calendar>` (2026-12-29): own Lit calendar, ISO form value, core only (no holiday or birthday marks yet), no tokens of its own; Figma `date field` `7061:1724`, `date range` `7061:2291`, `date picker` `7061:2828`, `calendar` `7060:1898`, `calendar day` `7060:1157` + docs card `7061:2829`
- [x] 10a Search field — `<minis-search>` (2026-12-16): base input skin, leading magnifier, clear (Escape), optional submit (`submit-label`) firing `search`; no tokens of its own (owner, 2026-12-29: `--input-*` + general tokens, 1:1 with Figma); `results` slot reserved for 10b; Figma `search` set `6933:534` + docs card `6933:1030`
- [x] 10b Autocomplete — `<minis-autocomplete>` (2026-12-29): single choice, input or search look, `items` or `load`, free text or `require-choice`; no tokens of its own; the `results` slot of `<minis-search>` stays unused; Figma `autocomplete` `7065:3472`, `autocomplete panel` `7065:3307`, `autocomplete option` `7065:3257` + docs card `7065:3473`
- [ ] Autocomplete with several choices (chips, full screen on phones), its own session (question 9)
- [ ] Header suggestions, a separate component, later (question 9)
- [ ] Range slider (later)

## To come back to (new year 2027)

> Noted 2026-12-29 at the owner's request, done the same day. Goal (owner): Figma and code use **the same
> tokens, as few as possible**; a component gets its own token only when no `--input-*` or general token fits.

### Owner's answers (2026-12-29)

1. **Inset shadow: dropped.** Production removed it from every form field on the customer site on 2026-11-11
   and keeps it only in the admin and partner portal. The local production clone was older than that, so the
   code still showed it.
2. **Mobile label: 16 px, 14 px from 1008 px**, as production's plain `label`. Only about 50 of 808 labels in
   production's customer templates carry a type class, so "mostly 14 / 150 % / 700" in the appendix was wrong.
   It reuses `input/font-size`.
3. **Search padding: stays 8 px**, in line with the other fields.

### Audit of all eleven component sets

Password and phone had the same gaps as input (glow, inset shadow, opacity, loader); phone itself is built from
nested instances and had none of its own.

- [x] **Focus and error glow**: new `Color/Border/focus-glow` / `invalid-glow` in Figma and code, replacing two
      code-only shadow tokens. The typed error glow was also wrong in dark mode.
- [x] **Inset shadow**: removed in Figma and code.
- [x] **Field gap, loader gap**: bound to `Input/padding/x` and `pixel/px-3`. Fonts and weights bound too.
- [x] **Code-only aliases**: 19 tokens removed (list in `CHANGELOG.md`, 2026-12-29).
- [x] **`--input-width`**: `Input/width` added in Figma.
- [x] **Stepper**: gap, height and fonts bound, three code-only tokens removed, label line height as in code.
- [x] **Radio, radio group**: gaps, list padding and the group label's font bound.
- [x] **File upload**: paddings, gaps, radius and overlay bound; the black icon strokes were a drawing mistake.
- [x] **Select**: `--select-option-disabled-text` removed, `--color-border` has the same values.
- [x] **Search**: Hover, Readonly and Loading added in Figma.
- [x] **Textarea, counter**: `--textarea-*` and `--input-counter-*` reach `tokens.css` with
      [slevomat/minis-design-system#49](https://github.com/slevomat/minis-design-system/pull/49).

**Left on purpose**

- **Opacities** (disabled 60 %, stepper 50 %, the checkbox veil, loader dots): typed in Figma. The exporter
  writes a number variable as it is, so 60 would reach CSS as `60`, not `0.6`. Possible once the exporter divides
  opacity by 100. The loader dots are one frame of the animation.
- **`--input-color-scheme`**: CSS only, for native date and time widgets.
- **Remove button's shadow** in file upload (black 40 %): one component, no general token.
- **Italic placeholder**: there is no italic variable, and the redesign may drop it.

**Still open**

- [x] **Fresh token export** (2026-12-29): the only token changes are the three new variables.
- [x] **Label gap in Figma** is 6 px, as in code and production (was 10: the label's 6 px padding added to the stack's
      4 px gap). Owner's decision, 2026-12-29. Field and messages now sit in a `body` stack, so `Input/label/gap` alone
      sets the distance. Input, select, textarea, search, password and phone; the stepper keeps production's 4 px.
- [x] **Radio group label** is 16 px, 14 px from 1008 px, on the same `input/font-size` as the field labels (owner,
      2026-12-29; was always 14).
- [ ] **Search, clear icon hover**: `--color-text-primary` in code, not drawn in Figma (icon hovers aren't drawn on
      other controls either).

Plan 037 (Figma binding audit) would keep finding this kind of gap; it is still a draft.

### What changed visually in search (2026-12-29)

In [slevomat/minis-design-system#54](https://github.com/slevomat/minis-design-system/pull/54). Figma already has it;
code and Storybook get it when that PR is merged.

| What | Before | Now | Production |
|---|---|---|---|
| Magnifier from the edge | 12 px, 10 px from 1008 px | 8 px, like every other field | filters 12 px, 10 px on desktop |
| Text after the magnifier | 32 px | 32 px | 32 px |
| Text with a submit button | 12 px | 8 px | 12 px (header, error page) |
| Clear and submit button width | field height − 2 px | field height | 35 px header, 40 px error page |
| Loading dots with a submit button | touched the button | 8 px away from it | — |

- [x] 8 px padding compared with production: it stays (owner, 2026-12-29).

### Where Mini*S looks different from production

Each control has its own list, "Differences from production", in `docs/ai-prompts/components/`: `input.md`,
`select.md`, `radio.md`, `stepper.md`, `file-upload.md`, `search.md`.

## Open questions

1. Size names `md` / `lg` for default / big — confirm in session 1. **Answer (session 1, 2026-12-16):**
   kept `md` (responsive default) and `lg` (production `.input--big`), Figma `Size` = `md | lg` on the
   `input` set. Nobody asked for a third size; the owner can still rename before the wave-2 controls copy it.
   In Figma, `md` binds the new **Layout** variables `input/height` / `input/font-size` (40 / 16, 32 / 14
   from `lg`), so it follows the Layout mode like the CSS.
1a. **Field anatomy: base class, not a wrapper (session 1, 2026-12-16).** Label, description and error are
   attributes + slots on each control, rendered by `MinisFormField` (`packages/components/src/components/field/form-field.ts`)
   with the shared skin `fieldStyles`. A `<minis-field>` wrapper can't work cleanly: `<label for>` and
   `aria-describedby` don't cross shadow roots, so the label and messages must live next to the native control.
   Wave-2 sessions subclass `MinisFormField`, render their native control with `class="control"` through
   `this.renderField()`, and get form association, validity mirroring, `:user-invalid`-like `invalid`,
   `size`, `loading` and `error` for free. Details: `docs/ai-prompts/components/input.md`.
2. Datepicker: wrap TheDatepicker (behaviour identical to production) or build a Lit calendar
   (no dependency)? **Answer (owner, 2026-12-29):** own Lit calendar, see question 9.
3. Should the filter-panel controls (`.filter-item__checkbox` icon-font checkbox, chip radios in
   `.tags--filter-form`) become variants of checkbox/radio/tag, or stay production-only?
   *Findings (session 2, radio):* `.filter-item__radio` is an 18px icon-font glyph (`\e940` / `\e941`,
   grey-50 / blue-45) inside a row-reversed filter row — used in listing sort (mobile) and the
   distance filters. It belongs with a filter-row component (like `<minis-action-row>`), not with
   `<minis-radio>`. Chip radios (`.tags--filter-form`, `.tags--radio`) are pill tags with checked =
   blue-45 fill — a candidate `<minis-tag>` variant. Neither built.
4. Admin/partner controls (Tom Select, form switch): ever in Mini*S?
5. **Select arrow: OS arrow or chevron?** **Answer (owner, 2026-12-16, session 5):** the native OS arrow,
   literally as production (every select except `.time-wrapper`, 2 uses). A consistent chevron is left for the
   redesign. The Figma `select` set draws a generic arrow as an approximation. `<minis-select>` has no default
   width (production has no width rule); the phone input (session 8) uses it label-less with `aria-label`.

6. **Search: which of the three fields? (session 10a, 2026-12-16)** Split from the autocomplete first: the field
   only needs `<minis-input>`'s skin and the `MinisFormField` base, while the autocomplete (results panel, keyboard
   navigation, `--fixed` full-screen mobile mode, multiselect chips, ~200 template uses) is the hard part and gets its
   own session (10b), which wraps `<minis-search>` through its reserved `results` slot.
   Compared: header `.header-search__form` (34 px, grey border / transparent in dark, blue hover, magnifier submit
   35 × 32 on the right), error page `.search__form` (40 px, 280 / 360 px wide, submit blue with a white icon while
   focused — `--active`), filters `.autocomplete--filters` (no border, magnifier `\e013` left 12 px, text from 32 px,
   clear button). **Answer (owner, 2026-12-16):** the **base input skin** (`md` / `lg` like every other field, not the
   34 px header), a leading magnifier as in the filters, and with `submit-label` the magnifier **moves right into the
   submit button** and turns blue on focus (header + error page). The label is visually hidden but required.
   Differences in `docs/ai-prompts/components/search.md`.

7. **Password: `<minis-input type="password">` or its own element? (session 6)** **Answer (owner, 2026-12-29):** its
   own element, `<minis-password>`, a subclass of `MinisFormField` like `<minis-search>`. The toggle, the Caps Lock hint,
   Enter submitting the form and keeping the value out of session history would be code and attributes the other
   `<minis-input>` types never use. Found on the way: production's `password.ts` listens for Caps Lock on the toggle link,
   so its hint can't show while typing; Mini*S listens on the field. Still to test: password managers and browser
   autofill, because the native input sits in a shadow root.
8. **Phone: API and behaviour (session 8, 2026-12-29).** Production settled most of it, so nothing was asked;
   the owner can still overrule any point:
   - **Form value:** two fields, `name[prefix]` (`420`, no "+") and `name[number]`, as `PhoneNumberInput` submits
     them. In JS `phonePrefix`, `value` (number) and `internationalNumber` (`+420777123456`).
   - **Prefixes:** `<option>` children; default +420, +421 (`phone.allowedCountries.local`), first one selected.
     zlavomat.sk uses the opposite order.
   - **Formatting:** none, neither while typing nor on blur. Production formats only read-only text
     (`cart-helpers.formatPhone`, "+420 777 123 456").
   - **Paste of a full number (differs from production):** production prepends the prefix again and rejects it;
     Mini*S splits it when the prefix is in the list.
   - **Validity:** digits and spaces only; whether the number exists is the server's job (libphonenumber).
9. **Autocomplete: scope, field, value, suggestions (session 10b).** *Findings first:* the "~200 template uses" of the
   first survey counted the HTML attribute `autocomplete`. The control itself is in about 20 places on the customer site: single
   choice in 15 address fields (street, city, postcode), the listing's locality filter, the trips search and the
   voucher picker in the contact forms; multi-select (chips, checkboxes, sticky button) in three: travel homepage,
   tour departure cities, gift interests. Full-screen on mobile exists only in the multi-select. The header
   suggestions and the municipality field are separate code. **Answers (owner, 2026-12-29):**
   - **Scope: single choice only**, with the filters' magnifier look as an option. The postcode is the same field,
     narrower. Multi-select with its full-screen view is a session of its own, the header suggestions a separate
     component later.
   - **Field: one element, `<minis-autocomplete>`, two looks** (input, or search with a magnifier), on `MinisFormField`.
     It can't fill the `results` slot of `<minis-search>` (question 6): the field names the highlighted suggestion by
     ID, and IDs don't cross shadow roots. The slot stays, unused.
   - **Value: free text by default**, the form sends the text. With `require-choice` it sends the chosen item's ID, and
     text that matches nothing stays with an error (production empties the field).
   - **Suggestions: a list or a load function.** The component filters a list itself, ignoring diacritics; for a
     function it handles the delay, loading, late answers and failure (message with "Zkusit znovu" instead of
     production's alert). Rows: label, optional second line, icon or image. No custom row HTML.

9. **Date picker: findings before the build (session 9, 2026-12-29).**
   - **TheDatepicker is Slevomat's own library** (MIT, public on npm, last release 2026-10-02), 18 KB gzipped without styles.
     Production adds a wrapper of about 1,600 lines on top: the mobile full-screen view, the linking of two fields,
     holidays and badges. Wrapping the library would not bring any of that along.
   - **Spike: the library in a shadow root**, next to a light-DOM copy. Works: opening, picking up a typed date, arrow keys.
     Breaks: once focus has moved inside the calendar, the first click outside does not close it (light DOM: closes);
     the field is reformatted while it still has focus. After Escape, focus is not returned to the field.
   - **Accessibility of the library:** no roles at all (no grid, no dialog), no `aria-live`, every day its own tab stop in an open
     calendar, day buttons without a full date. It would need rebuilding from outside.
   - **Frontend uses:** single date with month and year selects (birthdays, passport dates, benefit form: the largest
     group); single date with min / max (travel insurance); min / max with disabled ranges and holidays (call me back);
     from–to pairs (travel filter, local reservation filter, beauty filter, travel homepage).
   - **Not used on the customer frontend:** badges and week numbers; date with time appears only in a staff tool.
     Prices per day belong to the product-detail calendars, which are a different component.
   - **Form format:** production's `DateInput` accepts only `j. n. Y`. An ISO value would be read as empty, so adopting
     an ISO-submitting field needs a change on the PHP side.
   - **Answers (owner, 2026-12-29):** (a) **own Lit calendar**, no dependency; (b) first version = **core only**: min / max,
     disabled days and ranges, typing, month and year selects, from–to ranges, mobile full-screen view. Holiday and birthday
     marks with tooltips come later, so call me back and the filters can't move over before that; (c) **two components**,
     `<minis-datepicker>` and `<minis-date-range>`, sharing one calendar; the range submits two values under two names;
     (d) the form value is **ISO** (`2027-02-01`), people see and type `1. 2. 2027`. `DateInput` has to accept ISO before
     production adopts it.

## Sources

- **Production code** (authority): `../slevomat/app/stylus/_base.styl`, `components/*`, `_filters.styl`,
  `_login.styl`, `_dynamic-counter.styl`, `app/js/**`, `app/ui/Form/**`.
- **Láďa's styleguide** (`master.devslevomat.cz/styleguide/section-forms.html`, HTTP auth): a KSS build
  of `_base.styl` only — input (+ `.input--big`), readonly/disabled, checkbox/radio, select
  (+ `.select--big`), textarea, label. Accurate for what it shows, but it covers maybe a fifth of the
  controls; its label note ("distance 6, Tooltip style, Medium") disagrees with the CSS (no weight set).
- **Figma**: `📁 Inputs` page `4192:4877` (checkbox only so far); HTML-to-Figma grabs `1121:6347`
  (2020 reservation form: label above, 220 px fields, phone prefix + number); mobile filter screenshot
  `2529:3421` (search field with icon, filter checkboxes); redesign anatomy `1136:414`.

## Appendix — production inventory (survey 2026-12-16)

Values are light / dark. Breakpoint "desktop" = 1008 px.

**Base skin** (`_base.styl:320-373, 454-507`, element selectors, no class): border 1px #cbccce / #51585d,
radius 8px, bg #fff / #51585d, text #000 / #e3e4e6, inset shadow `1px 2px 4px rgba(0,0,0,.1)` (none in
dark). Height 40 / font 16, padding 0 8px; desktop 32 / 14. Width 220px. `.input--big` / `.select--big`
keep 40 / 16 (~89 uses). Hover border #6b6b70 / #e3e4e6. Focus border #00b2e5 + glow
`0 0 4px rgba(0,178,229,.6)`. Error (`:user-invalid`, `.input--error`) border #bc0000 / #f8b5a3 + red glow.
Disabled/readonly opacity .6. Loading `.s-loading` = three-dot SVG at 96% (email checker). Placeholder
#6b6b70 / #e3e4e6, italic, .92em, -0.01em. Dark via `light-dark()` + `color-scheme`.

**Label** (`_base.styl:259-281`): 16 / desktop 14, margin-right 12px, no weight in CSS; frontend forms
mostly a bare `label`; about 50 of 808 carry a type class, e.g. `typo-caption-sm typo-bold` (14 / 150% / 700; corrected 2026-12-29). No required marker on the frontend.
**Help text**: `<small>` (Nette description); no frontend class. **Inline error**
`.inline-error-message` (`_base.styl:488-494`): margin 4px 0, padding 4px 8px, radius 8px,
bg #ffefec / #260600, text #260600 / #ffefec, line-height 18px, id `<inputId>-inline-error-message`.

**Textarea**: same skin, min-height 40 (32), padding 8, desktop line-height 22, `resize: vertical`;
auto-resize `js/form/autoresize-textarea.ts`; counter `js/lib/max-length-indicator.ts`. AI prompt
textarea in filters is a separate special case (`_filters.styl:281-341`).

**Select**: native, OS arrow, base skin; the only custom chevron is `.time-wrapper` (2 uses).
Tom Select admin-only. Custom list `.select-list` for destination hints.

**Password** (`_login.styl:102-146`, `js/login/password.ts`): input radius 8 0 0 8 + 52px toggle,
border without left edge, eye icon `\e920` / active `\e91e`, active bg #e6f7fc; caps-lock hint
`content-message v-info`.

**Stepper** (`_dynamic-counter.styl`, `ui/Product/_dynamicCounter.latte`, `js/input/dynamic-counter.ts`):
buttons 44×40 secondary, border #cbccce, bold 20px link colour, outer corners 8px; input 80px
(`--wide` 142), radius 0; disabled button bg #f1f3f5 colour #cbccce; `--one-line` row variant.

**Phone** (corrected 2026-12-29, session 8; the first survey missed the checkout): shared PHP control
`ui/Form/Control/PhoneNumberInput.php:170-225`, prefix `<select>` (value `420`, text `+420`) + `input[type=tel]
inputmode=numeric maxlength=30 pattern=[\d ]*`, submitted as `[prefix]` and `[number]`. **Checkout is the main use:**
8 templates in `ui/Cart/Cart/` (`_billingInfo`, `_addressDeliveryFormContent`, `_goodsPickupDeliveryForm`,
`_giftWrappingPickupDeliveryForm`, `_reservation`, `_reservationParticipants`, `_eventReservation`, `_shoppingEvent`)
with `.cart__phone-flex` / `.cart-phone-prefix` (`cart.styl:1844-1855`, wrapping row, 6px gap) and
`js/cart/cart-phone.ts` + the `phoneValue` binding (`js/cart/knockout-handlers.ts:54`). Also: phone verification
(`ui/_phoneVerification.latte`, `--big`, strips non-digits), voucher forms and SMS (`ui/Voucher/*`), call-me-back and
contact form (`ui/CustomerSupport/`), partner pages (`ui/Partner/*`, 4px gap, own skins). Admin and partner admin out of scope.

**Datepicker** (`thedatepicker` 3.1.3, `js/lib/datepicker.ts`, `components/_the-datepicker.styl`):
`.the-datepicker-wrapper` calendar icon `\e004` right 10px; mobile full-screen dialog, tablet+ popover
radius 8; day 38px circles, selected #006eb9 / #00b2e5; range pairs via `minControl`/`maxControl`,
`.filter-terms__dates` layout with a dash; badges, holiday icons (`ui/_theDatepicker.latte`).

**Autocomplete** (`components/_autocomplete.styl`, `js/lib/text-input-autocomplete/*`): wrapper border
#cbccce, hover **#000** (differs from base), focus blue + glow; results panel radius 8, high shadow,
max-height 280 / 400, items 9px 16px 14/22, active #e6f7fc; variants `--filters` (search icon, no
border), `--fixed` (full-screen < 768), multiselect chips; clear button.

**Search** — three versions: header `.header-search__form` 34px, error page `.search__form` 40px,
filters `.autocomplete--filters`. Mini*S ships one.

**Upload** (new: `components/_multiupload-new.styl`, KSS `Selection.multiupload`): dashed SVG border
#cbccce, radius 8, hover rgba(#e6f7fc,.5), drag-over 4px dashed #00b2e5, padding 16 40, desktop
min-height 240, thumbnail grid with progress.

**Radio / checkbox** (`_base.styl:436-441`): native 16×16, margin-right 6, accent #006eb9 / #00b2e5,
forced `color-scheme: light`. Filter variants `.filter-item__checkbox` / `__radio` (icon font, 18px) and
chip `.tags--filter-form` exist.

**Slider** (`_filters.styl:906-997`): track 8px #e3e4e6, fill interaction-primary, thumb 24px radius 4
with drag-handle image, value bubble via anchor positioning.

**Not in production**: floating labels, input groups / generic prefix-suffix, segmented OTP (OTP is one
`input--big` number field), valid state, frontend switch.
