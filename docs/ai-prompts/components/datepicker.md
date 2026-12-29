# Datepicker

One date: a text field to type into (`1. 2. 2027`) with a calendar behind it, in the look of production's
date picker, on Mini*S tokens. A popover from 768 px, a full-screen view below. For from–to use
[`<minis-date-range>`](./date-range.md); both share the calendar described here.

- Custom elements: `<minis-datepicker>`, and `<minis-calendar>` (the calendar alone)
- Source: `packages/components/src/components/datepicker/` (subclass of `MinisFormField`, see [input.md](./input.md)); no dependency
- Figma, 📁 Inputs page, docs card `7061:2829`:
  - [`date field`, node 7061:1724](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7061-1724): `Size` × `State`
  - `date picker` `7061:2828`: `View` = `popover | full-screen` × `Type` = `date | range`
  - `calendar` `7060:1898`: `Header` = `title | selects` × `Selection` = `none | day | range | preview`; `calendar day` `7060:1157`
- Storybook: *Components → Inputs → Datepicker*
- Plan: `todo-plans/036-inputs-from-production.md` (session 9)

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `label` | string | — | Visible label. |
| `name` | string | — | Form name. Submits an **ISO** date, `2027-02-01`. |
| `value` | string | `""` | ISO date. `1. 2. 2027` is accepted and turned into ISO. Empty while the text is not a date. |
| `min`, `max` | string | — | First and last day that can be picked: an ISO date or `today`. |
| `disabled-dates` | string | — | Days that can't be picked, days and ranges: `2027-02-01 2027-02-05/2027-02-09`. |
| `only-dates` | string | — | When set, only these days can be picked. Same format. |
| `isDateDisabled` | function (JS) | — | Extra rule: `(iso) => boolean`, `true` = can't be picked. |
| `birthday` | boolean | `false` | Month and year selects, no future dates, opens 30 years back. `min`, `max` and `initial-month` still win. |
| `year-select` | boolean | `false` | Month and year selects without the birthday limits (passport dates). |
| `initial-month` | string | current month | Month an empty calendar opens at, `2027-02`. |
| `locale` | `cs \| sk` | `cs` | Months, days and every text. |
| `labels` | object (JS) | — | Overrides single texts, see `DatepickerLabels`. |
| `dialog-title` | string | `Zvolte datum` | Heading of the full-screen view and name of the calendar. |
| `size` | `md \| lg` | `md` | As `<minis-input>`: `md` 40 px / 16 px, **32 px / 14 px from 1008 px**; `lg` always 40 px / 16 px. |
| `description`, `error`, `placeholder`, `required`, `disabled`, `readonly`, `loading`, `aria-label` | | | As `<minis-input>`. |

Getter `valueAsDate` (midnight UTC, or `null`), `isOpen`. Methods `showPicker()`, `hidePicker()`, plus the
form API of `MinisFormField`.

Events: `input` (typing and every pick) and `change` (leaving the field, a pick, or confirming the full-screen view).

Slots `label`, `description`, `error`; CSS parts `label`, `control`, `open`, `dialog`, `description`, `error-message`.

### `<minis-calendar>`

The calendar alone, for a page that always shows it. Attributes `value`, `start`, `end`, `picking`
(`start | end`, turns on the range preview), `min`, `max`, `disabled-dates`, `only-dates`, `year-select`,
`initial-month`, `locale`; it fires `day-select` with `detail.value`. It keeps no value: set `value` (or
`start` / `end`) from the event. It is not a form field.

## Usage

```html
<minis-datepicker label="Datum odjezdu" name="departure" min="today"></minis-datepicker>

<!-- Birthday -->
<minis-datepicker label="Datum narození" name="birthDate" birthday required></minis-datepicker>

<!-- Passport: far away, own limits -->
<minis-datepicker label="Platnost pasu" name="validUntil" year-select min="today"></minis-datepicker>

<!-- Slovak -->
<minis-datepicker label="Dátum odchodu" locale="sk" name="departure"></minis-datepicker>
```

- Send and store the **ISO** value. Never parse the visible text.
- Say in the label or description what the date is for; the format is explained by the error message.
- Limits belong in `min` / `max` / `disabled-dates`, not only on the server: people see them in the calendar.

## Behaviour

- **Typing:** day first, dots, slashes or dashes, with a four-digit year; also ISO. The calendar follows. A finished
  date is formatted when the field is left. Text that isn't a date, or a day that can't be picked, makes the field
  invalid with a message that says why.
- **Opening:** click in the field, the calendar button, or arrow down.
- **Popover** (from 768 px): closes after a pick, on Escape, on a click outside or when focus leaves. It flips up or to
  the right edge when there is no room.
- **Full-screen view** (below 768 px): the date is kept with *Potvrdit*; the cross and Escape go back to the date from
  before. No on-screen keyboard there, as in production.
- Dates have no time and no time zone. "Today" is the visitor's local day.

## Accessibility

- The calendar is a dialog with a grid, one tab stop for all days. Each day is announced with its full date, and whether
  it is selected. The month is announced when it changes.
- Keys: arrows (day, week), Home / End (start and end of the week), Page Up / Page Down (month), with Shift (year),
  Enter or Space (pick), Escape (close). Focus goes back to the field.
- Days that can't be picked stay reachable by keyboard and are announced as unavailable.
- Enter in the field submits the form.

## Tokens

**None of its own.** `--input-*` for the field, general tokens for the rest: day 40 px `--pixel-px-40`, selected
`--color-interaction-primary-surface` / `-accent`, hover and preview `--color-interaction-tertiary-hover-surface`,
today's ring and unavailable days `--color-border`, month buttons `--color-surface-faded`, popover
`--color-surface-primary` + `--effect-elevation` + `--border-radius-md`. Figma binds the same ones.

## Differences from production

Compared from the code and a local copy of the open-source library production uses, not on the live site.
Everything in [input.md](./input.md#differences-from-production) applies too.

| What | Production | Mini*S | Note |
|---|---|---|---|
| Calendar | TheDatepicker library with a wrapper | own Lit calendar | Owner's decision, no dependency. |
| Form value | `1. 2. 2027` | `2027-02-01` | **The backend has to accept ISO before production adopts this.** |
| Typed day outside the limits | moved to the nearest allowed day | kept, with an error | Nothing changes behind the user's back. |
| Birthdays | stays open after a pick | closes | Same as every other date. |
| Focus by Tab | opens the calendar | doesn't; arrow down or the button does | |
| Today | bold | bold with a ring | |
| Size | days 38 px, popover 300 / 336 px | days 40 px, popover 312 px | On the pixel scale. |
| Holidays, birthday marks, tooltips | yes | not yet | Later version. |
| Browser Back on mobile | closes the view | leaves the page | The component doesn't touch the history. |
| Accessibility | no roles, every day a tab stop | dialog + grid, one tab stop | |

## Copy-paste prompt

> Use Mini*S `<minis-datepicker>` for one date: a visible `label`, `name`, `min` / `max` as ISO dates or `today`, and
> `birthday` for dates of birth. The value is ISO (`2027-02-01`); people see `1. 2. 2027`. For from–to use
> `<minis-date-range>`. Never build a calendar by hand. Page background `var(--color-background)`.
