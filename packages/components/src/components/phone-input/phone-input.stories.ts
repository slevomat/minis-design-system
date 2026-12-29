import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './phone-input.js';
import '../input/input.js';
import '../button/button.js';
import type { MinisPhoneInput } from './phone-input.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7053-1963';

const meta: Meta = {
  title: 'Components/Inputs/Phone Input',
  component: 'minis-phone-input',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>Country prefix (<code>&lt;minis-select&gt;</code>) and a number field under one label, as in the production checkout. Submitted as two form fields, <code>name[prefix]</code> and <code>name[number]</code>.</p>
<p>Prefixes are <code>&lt;option&gt;</code> children; without them the list is +420 and +421. Pasting a full number (<code>+421 905 123 456</code>) picks the prefix and keeps the rest.</p>`,
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    prefix: { control: 'inline-radio', options: ['420', '421'] },
    value: { control: 'text', description: 'The number without the prefix. A full +420… number is split.' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    size: 'md',
    label: 'Telefon',
    description: '',
    error: '',
    prefix: '420',
    value: '',
    required: false,
    disabled: false,
    readonly: false,
    loading: false,
  },
  render: (args) => html`
    <minis-phone-input
      size=${args.size}
      label=${args.label}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      .phonePrefix=${args.prefix}
      .value=${args.value}
      ?required=${args.required}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?loading=${args.loading}
    ></minis-phone-input>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {};

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(min(100%, 300px), 1fr)); gap: 24px 32px; align-items:start;';
const note = 'margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);';

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      Hover and focus are live, separately for the prefix and the number. The invalid skin and the message belong
      to the number, as in production.
    </p>
    <div style=${grid}>
      <minis-phone-input label="Empty"></minis-phone-input>
      <minis-phone-input label="Value" value="777 123 456"></minis-phone-input>
      <minis-phone-input label="Description" description="Pošleme vám SMS s voucherem."></minis-phone-input>
      <minis-phone-input label="Error" value="777 12" error="Zadejte platné telefonní číslo."></minis-phone-input>
      <minis-phone-input label="Disabled" value="777 123 456" disabled></minis-phone-input>
      <minis-phone-input label="Readonly" value="777 123 456" readonly></minis-phone-input>
      <minis-phone-input label="Loading" value="777 123 456" loading></minis-phone-input>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-phone-input label="md (default)" description="40 px, 32 px from 1008 px"></minis-phone-input>
      <minis-phone-input label="lg" size="lg" description="Always 40 px (phone verification)"></minis-phone-input>
    </div>
  `,
};

export const Prefixes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-phone-input label="Default list" description="+420 and +421, the first one selected"></minis-phone-input>
      <minis-phone-input label="Telefón" prefix-label="Predvoľba" description="Slovak site: own order">
        <option value="421">+421</option>
        <option value="420">+420</option>
      </minis-phone-input>
      <minis-phone-input label="More countries" prefix="48">
        <option value="420">+420</option>
        <option value="421">+421</option>
        <option value="48">+48</option>
        <option value="49">+49</option>
        <option value="36">+36</option>
      </minis-phone-input>
    </div>
  `,
};

export const InternationalNumber: Story = {
  name: 'Full international number',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      Paste <code>+421 905 123 456</code> or <code>00421905123456</code>: the prefix changes and the number keeps
      the rest. A prefix that is not in the list (<code>+49…</code>) stays in the field and is invalid.
    </p>
    <minis-phone-input
      label="Telefon"
      value="+421 905 123 456"
      @input=${(e: Event) => {
        const field = e.currentTarget as MinisPhoneInput;
        const out = field.parentElement?.querySelector('output');
        if (out) out.textContent = field.internationalNumber || '—';
      }}
    ></minis-phone-input>
    <output style="display:block; margin-top:12px; font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);">+421905123456</output>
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
      <minis-input style="width:100%" label="Jméno a příjmení" name="name" autocomplete="name"></minis-input>
      <minis-phone-input style="width:100%" label="Telefon" name="phone" required></minis-phone-input>
      <div style="display:flex; gap:8px;">
        <!-- <minis-button> doesn't submit forms yet, so the story calls requestSubmit() / reset(). -->
        <minis-button @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.requestSubmit()}>Odeslat</minis-button>
        <minis-button variant="secondary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.reset()}>Reset</minis-button>
      </div>
      <output style="font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);"></output>
    </form>
  `,
};
