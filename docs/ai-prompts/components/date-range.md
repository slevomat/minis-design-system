# Date Range

From–to: two date fields with their own labels and one shared calendar, as in production's travel filter.
Everything about typing, limits, the popover and the full-screen view is the same as in
[`<minis-datepicker>`](./datepicker.md); this page has only what is different.

- Custom element: `<minis-date-range>`
- Source: `packages/components/src/components/date-range/`
- Figma: [`date range` component set, node 7061:2291](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7061-2291)
  on the 📁 Inputs page (`Size` = `md | lg` × `State` = `Default | Filled | Active | Error | Disabled`), docs card `7061:2829`
- Storybook: *Components → Inputs → Date Range*
- Plan: `todo-plans/036-inputs-from-production.md` (session 9)

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `start`, `end` | string | `""` | The two ISO dates. Either can be empty ("any time"). |
| `value` | string | `""` | Both in one, `2027-01-12/2027-01-21`. |
| `start-name`, `end-name` | string | — | Form names. Submits **two fields**, both ISO. |
| `start-label`, `end-label` | string | `Nejdříve od`, `Nejpozději do` | Visible labels of the two fields. |
| `min-days` | number | `1` | Shortest range, both ends counted. |
| `label` | string | — | Optional label of the whole range. |
| `required` | boolean | `false` | Both dates must be filled. |

Also `min`, `max`, `disabled-dates`, `only-dates`, `isDateDisabled`, `year-select`, `initial-month`, `locale`, `labels`,
`dialog-title`, `size`, `description`, `error`, `placeholder`, `disabled`, `readonly` and `loading` from
`<minis-datepicker>`; not `birthday`. Extra CSS parts `start-label`, `end-label`.

## Usage

```html
<minis-date-range start-name="since" end-name="until" min="today" placeholder="Kdykoliv"></minis-date-range>

<!-- At least two nights -->
<minis-date-range start-label="Příjezd" end-label="Odjezd" min-days="3" min="today"></minis-date-range>
```

- Picking the start moves on to the end, and the field being set looks focused. Days before the start are then unavailable.
- Picking a start later than the end clears the end; typing one shows an error.
- The range that the pointer or the keyboard would pick is previewed.
- An unavailable day inside the range doesn't block it; only the two ends are checked.
- **Width:** two 220 px fields. Set a width on the element to make them fill it, e.g. `width:100%` in a filter column.

## Differences from production

Everything in [datepicker.md](./datepicker.md#differences-from-production), and:

| What | Production | Mini*S | Note |
|---|---|---|---|
| Range in the calendar | shown on mobile only | shown and previewed everywhere | |
| Two fields | two separate calendars linked in JavaScript | one element, one calendar | |

## Copy-paste prompt

> Use Mini*S `<minis-date-range>` for from–to dates: `start-name` and `end-name`, `min="today"` for travel,
> `placeholder="Kdykoliv"` when either date may stay empty, `min-days` for the shortest stay. Values are ISO dates.
> Never put two `<minis-datepicker>` elements side by side for a range.
