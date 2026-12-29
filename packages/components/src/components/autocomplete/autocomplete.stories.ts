import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './autocomplete.js';
import type { AutocompleteItem, AutocompleteLoad, MinisAutocomplete } from './autocomplete.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7065-3472';

// ---- Mock data: nothing here calls a server ---------------------------------

const PLACES: AutocompleteItem[] = [
  ['praha', 'Praha', 'Hlavní město'], ['brno', 'Brno', 'Jihomoravský kraj'], ['ostrava', 'Ostrava', 'Moravskoslezský kraj'],
  ['plzen', 'Plzeň', 'Plzeňský kraj'], ['liberec', 'Liberec', 'Liberecký kraj'], ['olomouc', 'Olomouc', 'Olomoucký kraj'],
  ['usti-nad-labem', 'Ústí nad Labem', 'Ústecký kraj'], ['usti-nad-orlici', 'Ústí nad Orlicí', 'Pardubický kraj'],
  ['kromeriz', 'Kroměříž', 'Zlínský kraj'], ['krkonose', 'Krkonoše', 'Pohoří'], ['cesky-krumlov', 'Český Krumlov', 'Jihočeský kraj'],
  ['ceske-budejovice', 'České Budějovice', 'Jihočeský kraj'], ['frydek-mistek', 'Frýdek-Místek', 'Moravskoslezský kraj'],
  ['spindleruv-mlyn', 'Špindlerův Mlýn', 'Krkonoše'], ['zdar', 'Žďár nad Sázavou', 'Vysočina'], ['lhota', 'Lhota', 'Středočeský kraj'],
].map(([value, label, description]) => ({ value, label, description }));

const names = PLACES.map(({ value, label }) => ({ value, label }));
const ZIP_CODES = ['110 00', '118 00', '120 00', '130 00', '140 00', '150 00', '160 00'].map(code => ({ value: code, label: code }));

/** A round flag drawn as a data URI */
const flag = (top: string, bottom: string) =>
  `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 2 2"><path fill="${top}" d="M0 0h2v1H0z"/><path fill="${bottom}" d="M0 1h2v1H0z"/></svg>`)}`;
const COUNTRIES: AutocompleteItem[] = [
  { value: 'pl', label: 'Polsko', image: flag('#fff', '#dc143c') },
  { value: 'ua', label: 'Ukrajina', image: flag('#0057b7', '#ffd700') },
  { value: 'mc', label: 'Monako', image: flag('#ce1126', '#fff') },
];

const plain = (text: string) => text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase();
const wait = (ms: number) => new Promise(resolve => { setTimeout(resolve, ms); });

/** Pretends to be a server: answers after `ms(query)` */
const server = (ms: (query: string) => number, items = names): AutocompleteLoad => async (query, { limit }) => {
  await wait(ms(query));
  return items.filter(item => plain(item.label).includes(plain(query))).slice(0, limit);
};

const failsOnce = (): AutocompleteLoad => {
  let calls = 0;
  const answer = server(() => 600);
  return async (query, options) => {
    if (calls++ === 0) {
      await wait(600);
      throw new Error('Mock failure');
    }
    return answer(query, options);
  };
};

const meta: Meta = {
  title: 'Components/Inputs/Autocomplete',
  component: 'minis-autocomplete',
  tags: ['autodocs'],
  parameters: {
    docs: {
      story: { height: '360px' },
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer">Open in Figma ↗</a></p>
<p>Text field that suggests as people type, for addresses, places and long lists. Suggestions come from a list (<code>items</code>, filtered inside, diacritics ignored) or from a function (<code>load</code>); the component handles the pause in typing, loading, late answers and failure.</p>
<p>Any text is valid by default and the form gets the text. With <code>require-choice</code> the form gets the ID of the chosen item, and text that matches nothing stays with an error. <code>variant="search"</code> looks like <strong>Search</strong>.</p>`,
      },
    },
  },
  argTypes: {
    variant: { control: 'inline-radio', options: ['input', 'search'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    requireChoice: { name: 'require-choice', control: 'boolean' },
    emptyText: { name: 'empty-text', control: 'text' },
    limit: { control: 'number' },
    locale: { control: 'inline-radio', options: ['cs', 'sk'] },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    variant: 'input', size: 'md', label: 'Obec', placeholder: '', description: '', error: '',
    requireChoice: false, emptyText: '', limit: 10, locale: 'cs', disabled: false, readonly: false, loading: false,
  },
  render: args => html`
    <minis-autocomplete
      style="width:308px"
      variant=${args.variant}
      size=${args.size}
      label=${args.label}
      placeholder=${ifDefined(args.placeholder || undefined)}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      empty-text=${ifDefined(args.emptyText || undefined)}
      limit=${args.limit}
      locale=${args.locale}
      ?require-choice=${args.requireChoice}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?loading=${args.loading}
      .items=${names}
    ></minis-autocomplete>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {};

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px 32px; align-items:start;';
const note = 'margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);';
const off = { controls: { disable: true } };

/** Opens the panel once the story is on screen */
const openIn: Story['play'] = async ({ canvasElement }) => {
  const field = canvasElement.querySelector<MinisAutocomplete>('minis-autocomplete[data-open]');
  await field?.updateComplete;
  field?.focus();
  field?.showSuggestions();
};

export const Open: Story = {
  parameters: off,
  render: () => html`
    <minis-autocomplete data-open style="width:308px" label="Obec" .items=${names} limit="6"></minis-autocomplete>
  `,
  play: openIn,
};

export const States: Story = {
  parameters: { ...off, docs: { story: { height: '260px' } } },
  render: () => html`
    <div style=${grid}>
      <minis-autocomplete label="Default" placeholder="Začněte psát" .items=${names}></minis-autocomplete>
      <minis-autocomplete label="Filled" value="Kroměříž" .items=${names}></minis-autocomplete>
      <minis-autocomplete label="Description" description="Obec, kam máme balíček poslat" .items=${names}></minis-autocomplete>
      <minis-autocomplete label="Error" value="Kroměříž" error="Sem nedoručujeme." .items=${names}></minis-autocomplete>
      <minis-autocomplete label="Loading" value="Kroměříž" loading .items=${names}></minis-autocomplete>
      <minis-autocomplete label="Disabled" value="Kroměříž" disabled .items=${names}></minis-autocomplete>
      <minis-autocomplete label="Readonly" value="Kroměříž" readonly .items=${names}></minis-autocomplete>
      <minis-autocomplete label="Size lg" size="lg" .items=${names}></minis-autocomplete>
    </div>
  `,
};

export const SearchLook: Story = {
  name: 'Search look',
  parameters: off,
  render: () => html`
    <p style=${note}>
      <code>variant="search"</code> for filters: magnifier, full width, label read by screen readers only
      (<code>label-visible</code> shows it).
    </p>
    <minis-autocomplete
      style="max-width:320px"
      variant="search"
      label="Hledat lokalitu"
      placeholder="Hledat lokalitu"
      require-choice
      empty-text="Takové místo zrovna dneska nemáme."
      .items=${names}
    ></minis-autocomplete>
  `,
};

export const Rows: Story = {
  parameters: off,
  render: () => html`
    <p style=${note}>A row has a label and, when it helps, a second line, an icon or a small round picture.</p>
    <div style=${grid}>
      <minis-autocomplete label="Second line" .items=${PLACES}></minis-autocomplete>
      <minis-autocomplete label="Icon" .items=${names.map(item => ({ ...item, icon: 'position' as const }))}></minis-autocomplete>
      <minis-autocomplete label="Picture" .items=${COUNTRIES}></minis-autocomplete>
    </div>
  `,
};

export const FromAServer: Story = {
  name: 'From a server',
  parameters: off,
  render: () => html`
    <p style=${note}>
      <code>load</code> with a mock server. <strong>Uneven</strong>: one letter takes 3 s, more letters 300 ms. Type
      <em>k</em>, wait a second, type <em>r</em>: the late answer for <em>k</em> is thrown away.
      <strong>Failing</strong>: the first answer fails, the next ones work.
    </p>
    <div style=${grid}>
      <minis-autocomplete label="Slow (2 s)" .load=${server(() => 2000)}></minis-autocomplete>
      <minis-autocomplete label="Uneven" .load=${server(query => (query.length < 2 ? 3000 : 300))}></minis-autocomplete>
      <minis-autocomplete label="Failing" .load=${failsOnce()}></minis-autocomplete>
      <minis-autocomplete
        label="List + server"
        description="Tři oblíbená místa hned, zbytek ze serveru"
        .items=${names.slice(0, 3)}
        .load=${server(() => 600)}
      ></minis-autocomplete>
    </div>
  `,
};

/** Prints what the form would send */
const showData = (e: Event) => {
  if (e.type === 'submit') e.preventDefault();
  const form = e.currentTarget as HTMLFormElement;
  const out = form.querySelector('output');
  // `reset` fires before the values go back
  setTimeout(() => { if (out) out.textContent = `${e.type} ${JSON.stringify(Object.fromEntries(new FormData(form)))}`; });
};

const form = 'display:flex; flex-direction:column; gap:12px; width:308px; max-width:100%;';
const output = 'font: 12px/1.5 var(--typography-font-family-mono); color: var(--color-text-secondary); overflow-wrap:anywhere;';

export const Address: Story = {
  parameters: { ...off, docs: { story: { height: '460px' } } },
  render: () => html`
    <p style=${note}>
      As in the checkout: suggestions help, but any text is accepted and the form sends the text. The postcode is the same
      field, narrower.
    </p>
    <form style=${form} @submit=${showData} @reset=${showData} @change=${showData}>
      <minis-autocomplete style="width:100%" label="Obec" name="city" value="Brno" required .load=${server(() => 400)}></minis-autocomplete>
      <minis-autocomplete style="width:100px" label="PSČ" name="zipCode" inputmode="numeric" .items=${ZIP_CODES}></minis-autocomplete>
      <span style="display:flex; gap:8px">
        <minis-button variant="primary" @click=${(e: Event) => (e.currentTarget as HTMLElement).closest('form')?.requestSubmit()}>Uložit</minis-button>
        <minis-button variant="tertiary" @click=${(e: Event) => (e.currentTarget as HTMLElement).closest('form')?.reset()}>Vrátit</minis-button>
      </span>
      <output style=${output}></output>
    </form>
  `,
};

export const RequireChoice: Story = {
  name: 'Require a choice',
  parameters: { ...off, docs: { story: { height: '460px' } } },
  render: () => html`
    <p style=${note}>
      <code>require-choice</code>: the form sends the ID. Type <em>brno</em> in full and leave: it counts as chosen. Type
      <em>brnox</em> and leave: the text stays with an error.
    </p>
    <form style=${form} @submit=${showData} @reset=${showData} @change=${showData}>
      <minis-autocomplete style="width:100%" label="Kam chcete vyrazit?" name="locality" value="praha" require-choice required .items=${names}></minis-autocomplete>
      <minis-autocomplete style="width:100%" label="Odkud (ze serveru)" name="from" require-choice .load=${server(() => 1500)}></minis-autocomplete>
      <span style="display:flex; gap:8px">
        <minis-button variant="primary" @click=${(e: Event) => (e.currentTarget as HTMLElement).closest('form')?.requestSubmit()}>Hledat</minis-button>
        <minis-button variant="tertiary" @click=${(e: Event) => (e.currentTarget as HTMLElement).closest('form')?.reset()}>Vrátit</minis-button>
      </span>
      <output style=${output}></output>
    </form>
  `,
};
