import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './datepicker.js';
import '../button/button.js';
import { addDays, monthOf, today, weekday } from './date.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7061-1724';

const meta: Meta = {
  title: 'Components/Inputs/Datepicker',
  component: 'minis-datepicker',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>One date: type it (<code>1. 2. 2027</code>) or pick it in the calendar, as on the production customer pages. Popover from 768px, full-screen view below. For from–to use <strong>Date Range</strong>.</p>
<p>The form value is ISO (<code>2027-02-01</code>). Keyboard: arrow down opens the calendar, arrows move by day and week, Page Up / Down by month (with Shift by year), Enter picks, Escape closes.</p>`,
      },
      story: { height: '480px' },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    value: { control: 'text', description: 'ISO date' },
    placeholder: { control: 'text' },
    min: { control: 'text', description: 'ISO date or `today`' },
    max: { control: 'text', description: 'ISO date or `today`' },
    birthday: { control: 'boolean' },
    yearSelect: { control: 'boolean' },
    locale: { control: 'inline-radio', options: ['cs', 'sk'] },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    size: 'md',
    label: 'Datum odjezdu',
    description: '',
    error: '',
    value: '',
    placeholder: '',
    min: 'today',
    max: '',
    birthday: false,
    yearSelect: false,
    locale: 'cs',
    required: false,
    disabled: false,
    readonly: false,
    loading: false,
  },
  render: (args) => html`
    <minis-datepicker
      size=${args.size}
      label=${args.label}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      placeholder=${ifDefined(args.placeholder || undefined)}
      min=${ifDefined(args.min || undefined)}
      max=${ifDefined(args.max || undefined)}
      locale=${args.locale}
      .value=${args.value}
      ?birthday=${args.birthday}
      ?year-select=${args.yearSelect}
      ?required=${args.required}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?loading=${args.loading}
    ></minis-datepicker>
  `,
};

export default meta;
type Story = StoryObj;

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 260px), 1fr)); gap: 24px 32px; align-items:start;';
const note = 'margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);';
const output = 'display:block; font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);';

/** Days relative to now, so the stories never go stale */
const inDays = (days: number) => addDays(today(), days);

export const Playground: Story = {};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>Hover and focus are live.</p>
    <div style=${grid}>
      <minis-datepicker label="Empty"></minis-datepicker>
      <minis-datepicker label="Placeholder" placeholder="Kdykoliv"></minis-datepicker>
      <minis-datepicker label="Value" value="2027-02-01"></minis-datepicker>
      <minis-datepicker label="Description" description="Pojištění začíná v den odjezdu."></minis-datepicker>
      <minis-datepicker label="Error" value="2027-02-01" error="Zadejte datum odjezdu."></minis-datepicker>
      <minis-datepicker label="Disabled" value="2027-02-01" disabled></minis-datepicker>
      <minis-datepicker label="Readonly" value="2027-02-01" readonly></minis-datepicker>
      <minis-datepicker label="Loading" value="2027-02-01" loading></minis-datepicker>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-datepicker label="md (default)" value="2027-02-01" description="40 px, 32 px from 1008 px"></minis-datepicker>
      <minis-datepicker label="lg" size="lg" value="2027-02-01" description="Always 40 px"></minis-datepicker>
    </div>
  `,
};

export const Birthday: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      <code>birthday</code>: month and year selects, nothing in the future, opens 30 years back. Passport dates use
      <code>year-select</code> with their own limits.
    </p>
    <div style=${grid}>
      <minis-datepicker label="Datum narození" birthday></minis-datepicker>
      <minis-datepicker label="Platnost pasu" year-select min="today"></minis-datepicker>
      <minis-datepicker label="Datum vydání pasu" year-select max="today"></minis-datepicker>
    </div>
  `,
};

export const UnavailableDays: Story = {
  name: 'Unavailable days',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      Unavailable days are struck through. The keyboard reaches them, but they can't be picked; typing one makes the
      field invalid and says why.
    </p>
    <div style=${grid}>
      <minis-datepicker
        label="Kdy se vám máme ozvat?"
        min=${inDays(1)}
        max=${inDays(30)}
        .isDateDisabled=${(day: string) => weekday(day) > 4}
        description="Next 30 days, no weekends"
      ></minis-datepicker>
      <minis-datepicker
        label="disabled-dates"
        min="today"
        disabled-dates=${`${inDays(2)} ${inDays(5)}/${inDays(9)}`}
      ></minis-datepicker>
      <minis-datepicker label="only-dates" only-dates=${`${inDays(1)} ${inDays(4)}/${inDays(6)}`}></minis-datepicker>
    </div>
  `,
};

export const Slovak: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`<minis-datepicker label="Dátum odchodu" locale="sk" min="today"></minis-datepicker>`,
};

export const Calendar: Story = {
  name: 'Calendar alone',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}><code>&lt;minis-calendar&gt;</code> is the part both fields share. It has no form value.</p>
    <div style=${grid}>
      <minis-calendar value=${today()}></minis-calendar>
      <minis-calendar start="2027-02-10" end="2027-02-23"></minis-calendar>
      <minis-calendar value="2027-02-17" min="2027-02-08" max="2027-03-12" disabled-dates="2027-02-15 2027-02-24/2027-02-26"></minis-calendar>
      <minis-calendar year-select initial-month=${monthOf('1997-01-01')}></minis-calendar>
    </div>
  `,
};

export const InAForm: Story = {
  name: 'In a form',
  parameters: { controls: { disable: true } },
  render: () => html`
    <form
      style="display:flex; flex-direction:column; gap:16px; max-width:360px;"
      @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const out = form.querySelector('output');
        if (out) out.textContent = JSON.stringify(Object.fromEntries(new FormData(form)));
      }}
    >
      <minis-datepicker style="width:100%" label="Datum odjezdu" name="departure" min="today" required></minis-datepicker>
      <minis-datepicker style="width:100%" label="Datum narození" name="birthDate" birthday value="1990-05-17"></minis-datepicker>
      <div style="display:flex; gap:8px;">
        <!-- <minis-button> doesn't submit forms yet, so the story calls requestSubmit() / reset(). -->
        <minis-button variant="primary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.requestSubmit()}>Odeslat</minis-button>
        <minis-button variant="secondary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.reset()}>Reset</minis-button>
      </div>
      <output style=${output}></output>
    </form>
  `,
};
