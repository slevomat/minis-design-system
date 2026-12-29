/** Every text the date components show or announce. `{date}` is replaced with a formatted day. */
export interface DatepickerLabels {
  /** Calendar button of an empty field */
  open: string;
  /** Calendar button of a filled field */
  change: string;
  /** Heading of the full-screen view, name of the calendar dialog */
  title: string;
  previousMonth: string;
  nextMonth: string;
  month: string;
  year: string;
  close: string;
  confirm: string;
  clear: string;
  /** Shown in the full-screen view while no day is picked */
  empty: string;
  /** Added to a day's accessible name */
  selected: string;
  rangeStart: string;
  rangeEnd: string;
  /** Validation messages */
  badFormat: string;
  tooEarly: string;
  tooLate: string;
  unavailable: string;
}

const cs: DatepickerLabels = {
  open: 'Otevřít kalendář',
  change: 'Změnit datum, {date}',
  title: 'Zvolte datum',
  previousMonth: 'Předchozí měsíc',
  nextMonth: 'Následující měsíc',
  month: 'Měsíc',
  year: 'Rok',
  close: 'Zavřít',
  confirm: 'Potvrdit',
  clear: 'Smazat datum',
  empty: 'kdykoliv',
  selected: 'vybráno',
  rangeStart: 'začátek',
  rangeEnd: 'konec',
  badFormat: 'Zadejte datum ve tvaru 1. 2. 2027.',
  tooEarly: 'Vyberte {date} nebo pozdější datum.',
  tooLate: 'Vyberte {date} nebo dřívější datum.',
  unavailable: 'Tento den nejde vybrat.',
};

const sk: DatepickerLabels = {
  open: 'Otvoriť kalendár',
  change: 'Zmeniť dátum, {date}',
  title: 'Zvoľte dátum',
  previousMonth: 'Predchádzajúci mesiac',
  nextMonth: 'Nasledujúci mesiac',
  month: 'Mesiac',
  year: 'Rok',
  close: 'Zavrieť',
  confirm: 'Potvrdiť',
  clear: 'Vymazať dátum',
  empty: 'kedykoľvek',
  selected: 'vybrané',
  rangeStart: 'začiatok',
  rangeEnd: 'koniec',
  badFormat: 'Zadajte dátum v tvare 1. 2. 2027.',
  tooEarly: 'Vyberte {date} alebo neskorší dátum.',
  tooLate: 'Vyberte {date} alebo skorší dátum.',
  unavailable: 'Tento deň sa nedá vybrať.',
};

/** Czech unless `locale` is Slovak; `overrides` win over both. */
export function datepickerLabels(locale: string, overrides: Partial<DatepickerLabels> = {}): DatepickerLabels {
  return { ...(locale.toLowerCase().startsWith('sk') ? sk : cs), ...overrides };
}
