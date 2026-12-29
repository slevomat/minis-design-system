/** Every text `<minis-autocomplete>` shows or announces */
export interface AutocompleteLabels {
  /** Clear button */
  clear: string;
  /** Name of the list */
  list: string;
  loading: string;
  /** No suggestion fits. Shown with `require-choice`; free-text fields just close the panel. */
  empty: string;
  /** `load` failed */
  failed: string;
  retry: string;
  /** Validation message with `require-choice` when the text isn't one of the choices */
  notChosen: string;
  /** Announced to screen readers when suggestions change */
  count: (count: number) => string;
}

const plural = (one: string, few: string, many: string) => (count: number) =>
  `${count} ${count === 1 ? one : count >= 2 && count <= 4 ? few : many}`;

const cs: AutocompleteLabels = {
  clear: 'Smazat',
  list: 'Návrhy',
  loading: 'Načítáme návrhy',
  empty: 'Nic jsme nenašli.',
  failed: 'Návrhy se nepodařilo načíst.',
  retry: 'Zkusit znovu',
  notChosen: 'Vyberte možnost ze seznamu.',
  count: plural('návrh', 'návrhy', 'návrhů'),
};

const sk: AutocompleteLabels = {
  clear: 'Vymazať',
  list: 'Návrhy',
  loading: 'Načítavame návrhy',
  empty: 'Nič sme nenašli.',
  failed: 'Návrhy sa nepodarilo načítať.',
  retry: 'Skúsiť znova',
  notChosen: 'Vyberte možnosť zo zoznamu.',
  count: plural('návrh', 'návrhy', 'návrhov'),
};

/** Czech unless `locale` is Slovak; `overrides` win over both. */
export function autocompleteLabels(locale: string, overrides: Partial<AutocompleteLabels> = {}): AutocompleteLabels {
  return { ...(locale.toLowerCase().startsWith('sk') ? sk : cs), ...overrides };
}
