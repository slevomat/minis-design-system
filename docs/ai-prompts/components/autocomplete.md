# Autocomplete

A text field that suggests as people type: places, addresses, trips. For a short fixed list use
`<minis-select>`; for searching a whole site use `<minis-search>`.

- Custom element: `<minis-autocomplete>`
- Source: `packages/components/src/components/autocomplete/` (subclass of `MinisFormField`, see [input.md](./input.md))
- Figma, 📁 Inputs page: [`autocomplete` 7065:3472](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7065-3472) (field with the panel open, `Variant` = `input | search` × `Size` = `md | lg`), `autocomplete panel` `7065:3307` (`State` = `Suggestions | Loading | Empty | Failed`), `autocomplete option` `7065:3257` (`Active` × `Media` = `none | icon | image`). Closed fields: use the `input` and `search` sets.
- Storybook: *Components → Inputs → Autocomplete*
- Plan: `todo-plans/036-inputs-from-production.md` (session 10b)

**Single choice only.** Choosing several items (chips, full screen on phones) and the site header's
suggestions are later, separate work.

## API

| Attribute / Prop | Type | Default | Description |
|---|---|---|---|
| `label` | string | — | Always give one. Visible with `variant="input"`, hidden but read with `search`. |
| `variant` | `input \| search` | `input` | `search` adds the magnifier, hides the label and fills the column, like `<minis-search>`. |
| `label-visible` | boolean | `false` | Shows the label with `variant="search"`. |
| `.items` | `AutocompleteItem[]` | `[]` | Suggestions known up front. The component filters them and keeps their order. |
| `.load` | `(query, { signal, limit }) => Promise<AutocompleteItem[]>` | — | Fetches suggestions. Pass `signal` to `fetch()`. Results are shown as they come, not filtered again. |
| `require-choice` | boolean | `false` | Only a suggestion is valid and the form gets its `value`. Off: any text is valid and the form gets the text. |
| `value`, `name` | string | — | What the form submits: the text, or the item's `value` with `require-choice`. |
| `text` | string | — | With `require-choice`: the visible text for a preset `value` that isn't in `items`. |
| `limit` | number | `10` | Most suggestions shown. |
| `min-chars` | number | `1` | Characters needed before `load` runs. |
| `delay` | number | `500` | Pause in typing before `load` runs, in ms. |
| `empty-text` | string | see below | Shown when nothing fits. Default *Nic jsme nenašli.* with `require-choice`; without it the panel just closes. |
| `locale` | `cs \| sk` | `cs` | Language of the built-in texts. |
| `.labels` | `Partial<AutocompleteLabels>` | — | Overrides single built-in texts. |
| `autocomplete` | string | `off` | Native autofill token. |
| `size`, `placeholder`, `description`, `error`, `required`, `disabled`, `readonly`, `loading`, `maxlength`, `inputmode` | — | — | As [`<minis-input>`](./input.md). |

```ts
interface AutocompleteItem {
  value: string;        // ID submitted with require-choice
  label: string;        // shown, matched and put in the field
  description?: string; // second line
  icon?: string;        // <minis-icon> name
  image?: string;       // URL of an 18 px round image; wins over icon
}
```

With both `items` and `load`, matching `items` come first and `load` fills up to `limit`.

Methods: `showSuggestions()`, `clear()`, `select()`, `focus()`, plus the form API of `MinisFormField`.
Getter: `selectedItem`. To empty a `require-choice` field from code call `clear()`: setting
`value = ''` leaves text that was never chosen.

### Events

| Event | When |
|---|---|
| `input` | The text changed: typing, choosing, clearing. |
| `choose` | A suggestion was chosen. `detail.item`. |
| `change` | On commit: a choice, Enter, or leaving the field after an edit. |
| `clear` | The clear button or Escape emptied the field. |

### Slots and parts

Slots: `label`, `description`, `error`.
Parts: `label`, `control`, `icon`, `clear`, `panel`, `option`, `description`, `error-message`.
A panel wider than its field: `minis-autocomplete::part(panel) { width: 360px; right: auto; }`.

## Behaviour

- **Opening.** Click, typing or an arrow key opens the panel; focus alone doesn't. The panel shows
  only when it has something to say, and flips above the field when there is no room below.
- **Matching.** Any part of the label, ignoring case and diacritics: `usti` finds *Ústí nad Labem*.
  The matching part is bold. Texts are rendered as text, **never as HTML**.
- **Late answers.** A slower answer to an older query is dropped and its `signal` aborted.
- **Failure.** The panel says so and offers *Zkusit znovu*. The typed text stays.
- **`require-choice`.** Typing the full label counts as choosing it. Other text stays in the field
  with *Vyberte možnost ze seznamu.* and the form doesn't submit.

## Keyboard and screen readers

| Key | Does |
|---|---|
| ↓ / ↑ | Opens the panel, moves the highlight, wraps around |
| Alt + ↓ | Opens without a highlight |
| Enter | Chooses the highlighted suggestion; with none highlighted submits the form |
| Escape | Closes the panel; pressed again, clears the field |
| Tab | Closes the panel and moves on without choosing. After a failure it goes to the retry button |

It is an ARIA combobox with a listbox: focus stays in the field and the highlight is announced through
`aria-activedescendant`. The number of suggestions, loading and failure are announced in a live region.

## Usage

```html
<!-- Free text: suggestions only help, the form sends what is in the field -->
<minis-autocomplete label="Obec" name="city"></minis-autocomplete>

<!-- A known list; the form sends the ID -->
<minis-autocomplete label="Lokalita" name="locality" variant="search" require-choice
                    placeholder="Kam pojedete?"></minis-autocomplete>

<script type="module">
  const [city, locality] = document.querySelectorAll('minis-autocomplete');

  city.load = async (query, { signal, limit }) => {
    const response = await fetch(`/cities?q=${encodeURIComponent(query)}&limit=${limit}`, { signal });
    if (!response.ok) throw new Error(response.statusText); // shows the retry message
    return response.json(); // [{ value, label, description? }]
  };

  locality.items = [
    { value: '12', label: 'Krkonoše', description: 'Liberecký kraj', icon: 'position' },
    { value: '31', label: 'Ústí nad Labem' },
  ];
</script>
```

- **Prefer free text.** Use `require-choice` only when the form can't work with an unknown value. An
  address missing from the list must still be sendable.
- `load` must reject on an error status. `fetch()` alone doesn't.
- Related address fields (city → postcode): listen to `choose` and set the other field's `value`.

## Tokens

**None of its own.** The field uses `--input-*`; the panel uses general tokens, the same in Figma:

| Part | Code | Figma variable |
|---|---|---|
| Panel | `--color-surface-primary`, `--border-radius-md`, `--effect-elevation` | `Color/Surface/primary`, `border/radius/md`, style `elevation/default` |
| Gap to the field | `--linear-sp-linear-1` (4 px) | `linear/sp-linear-1` |
| Row height, padding, gap | min `--pixel-px-40`, `--linear-sp-linear-2` / `-4`, `--linear-sp-linear-2` | `pixel/px-40`, `linear/sp-linear-2` / `-4` |
| Highlighted row | `--color-interaction-tertiary-hover-surface` | `Color/Interaction/tertiary/hover/surface` |
| Text, match | `--typography-size-sm`, 157 %, `--typography-weight-bold` | `Typography/size/sm`, `Typography/weight/bold` (line height typed) |
| Second line | `--typography-size-xs`, `--color-text-secondary` | `Typography/size/xs`, `Color/Text/secondary` |
| Icon, image border | `--color-text-accent-link`, `--color-border` | `Color/Text/accent/link`, `Color/Border/default` |
| Failure | `--color-text-accent-danger`, `<minis-button variant="tertiary" size="sm">` | `Color/Text/accent/danger`, `button` instance |

The panel's greatest height is 280 px, 400 px from 1008 px, then it scrolls.

## Differences from production

Everything from [input.md → Differences](./input.md#differences-from-production) applies. On top:

| What | Production | Mini*S | Note |
|---|---|---|---|
| Hover border | black (grey-40 in dark) | shared input hover, grey | One hover for every field (owner). |
| Panel padding | 16 px around the list, 0 in the filters and the cart | 0 | |
| Panel position | attached to the field | 4 px below, above when there is no room | |
| Row | 9 + 22 + 9 px | 8 px padding, at least 40 px high | Same height for one line. |
| Dark mode | panel grey-35, highlighted row grey-40 | `--color-surface-primary` (grey-25), grey-20 | General tokens. |
| Image border | black at 30 % | `--color-border` | |
| Opening | on focus | on click, typing or an arrow key | Tabbing through a form doesn't open panels. |
| Arrow keys | stop at the ends | wrap around | |
| Loading failure | browser alert | message and retry button in the panel | |
| Text that matches nothing, choice required | field is emptied | text stays, with an error | People can fix a typo. |
| Clear | link | button, icon `close`; Escape clears too | |
| Synonyms | some lists match alternative names | only `label` is matched | Handle synonyms in `load`. |
| Several items, full screen on phones | three places | not included | Later session. |

## Copy-paste prompt

> Add a Mini*S `<minis-autocomplete>` with a `label` and a `name`. Set `items` for a known list or
> `load(query, { signal, limit })` for a server; pass `signal` to `fetch()` and throw when the response
> isn't ok. Keep free text unless the form needs a known item, then add `require-choice` so the form
> sends the item's `value`. Use `variant="search"` for finding a place or a trip. Never build
> suggestion rows as HTML. Page background `var(--color-background)`.
