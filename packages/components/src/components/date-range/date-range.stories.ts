import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './date-range.js';
import '../button/button.js';
import { addDays, today } from '../datepicker/date.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7061-2291';

const meta: Meta = {
  title: 'Components/Inputs/Date Range',
  component: 'minis-date-range',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>From–to: two date fields with their own labels and one shared calendar, as in the production travel filter. Picking the first day moves on to the second. Either end can stay empty.</p>
<p>Submits two ISO dates under <code>start-name</code> and <code>end-name</code>. Typing, limits, keyboard and the full-screen view work as in <strong>Datepicker</strong>.</p>`,
      },
      story: { height: '480px' },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text', description: 'Label of the whole range' },
    startLabel: { control: 'text' },
    endLabel: { control: 'text' },
    placeholder: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    start: { control: 'text', description: 'ISO date' },
    end: { control: 'text', description: 'ISO date' },
    min: { control: 'text' },
    max: { control: 'text' },
    minDays: { control: 'number' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    size: 'md',
    label: '',
    startLabel: 'Nejdříve od',
    endLabel: 'Nejpozději do',
    placeholder: 'Kdykoliv',
    description: '',
    error: '',
    start: '',
    end: '',
    min: 'today',
    max: '',
    minDays: 1,
    required: false,
    disabled: false,
    readonly: false,
    loading: false,
  },
  render: (args) => html`
    <minis-date-range
      size=${args.size}
      label=${args.label}
      start-label=${args.startLabel}
      end-label=${args.endLabel}
      placeholder=${ifDefined(args.placeholder || undefined)}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      min=${ifDefined(args.min || undefined)}
      max=${ifDefined(args.max || undefined)}
      min-days=${args.minDays}
      .start=${args.start}
      .end=${args.end}
      ?required=${args.required}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?loading=${args.loading}
    ></minis-date-range>
  `,
};

export default meta;
type Story = StoryObj;

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 340px), 1fr)); gap: 24px 32px; align-items:start;';
const note = 'margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);';
const output = 'display:block; font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);';

/** Days relative to now, so the stories never go stale */
const inDays = (days: number) => addDays(today(), days);

export const Playground: Story = {};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>Hover and focus are live. While the calendar is open, the field it is setting stays blue.</p>
    <div style=${grid}>
      <minis-date-range label="Empty"></minis-date-range>
      <minis-date-range label="Placeholder" placeholder="Kdykoliv"></minis-date-range>
      <minis-date-range label="Value" start="2027-02-10" end="2027-02-23"></minis-date-range>
      <minis-date-range label="Only from" start="2027-02-10" placeholder="Kdykoliv"></minis-date-range>
      <minis-date-range label="Error" start="2027-02-10" end="2027-02-23" error="V tomto termínu není nic volné."></minis-date-range>
      <minis-date-range label="Disabled" start="2027-02-10" end="2027-02-23" disabled></minis-date-range>
      <minis-date-range label="Readonly" start="2027-02-10" end="2027-02-23" readonly></minis-date-range>
      <minis-date-range label="Loading" start="2027-02-10" end="2027-02-23" loading></minis-date-range>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-date-range label="md (default)" start="2027-02-10" end="2027-02-23"></minis-date-range>
      <minis-date-range label="lg" size="lg" start="2027-02-10" end="2027-02-23"></minis-date-range>
    </div>
  `,
};

export const Limits: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-date-range label="At least 3 days" min="today" min-days="3"></minis-date-range>
      <minis-date-range label="Next 30 days" min="today" max=${inDays(30)}></minis-date-range>
    </div>
  `,
};

export const NarrowColumn: Story = {
  name: 'Narrow column',
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style="width:280px;"><minis-date-range style="width:100%" placeholder="Kdykoliv" min="today"></minis-date-range></div>
  `,
};

export const InAForm: Story = {
  name: 'In a form',
  parameters: { controls: { disable: true } },
  render: () => html`
    <form
      style="display:flex; flex-direction:column; gap:16px; max-width:480px;"
      @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const out = form.querySelector('output');
        if (out) out.textContent = JSON.stringify(Object.fromEntries(new FormData(form)));
      }}
    >
      <minis-date-range style="width:100%" start-name="since" end-name="until" min="today" required></minis-date-range>
      <minis-date-range style="width:100%" label="Prefilled" start-name="from" end-name="to" start="2027-02-10" end="2027-02-23"></minis-date-range>
      <div style="display:flex; gap:8px;">
        <!-- <minis-button> doesn't submit forms yet, so the story calls requestSubmit() / reset(). -->
        <minis-button variant="primary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.requestSubmit()}>Odeslat</minis-button>
        <minis-button variant="secondary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.reset()}>Reset</minis-button>
      </div>
      <output style=${output}></output>
    </form>
  `,
};
