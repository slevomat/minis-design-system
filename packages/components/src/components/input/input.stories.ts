import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './input.js';
import '../button/button.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-622';

const meta: Meta = {
  title: 'Components/Inputs/Input',
  component: 'minis-input',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>Single-line text field as production renders it today (slevomat <code>_base.styl</code>), on Mini*S tokens. Carries the shared <strong>field anatomy</strong> — label, description, inline error message — that every later form control (textarea, select, stepper, password…) reuses.</p>
<p>Size <code>md</code> is responsive like production: 40&nbsp;px / 16&nbsp;px, 32&nbsp;px / 14&nbsp;px from 1008&nbsp;px. Size <code>lg</code> (production <code>.input--big</code>) stays 40&nbsp;px / 16&nbsp;px. Default width 220&nbsp;px (<code>--input-width</code>); set <code>width</code> on the element to change it.</p>`,
      },
    },
  },
  argTypes: {
    type: { control: 'select', options: ['text', 'email', 'tel', 'url', 'number', 'search', 'date', 'time'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    type: 'text',
    size: 'md',
    label: 'Jméno a příjmení',
    description: '',
    error: '',
    placeholder: 'Jan Novák',
    value: '',
    required: false,
    disabled: false,
    readonly: false,
    loading: false,
  },
  render: (args) => html`
    <minis-input
      type=${args.type}
      size=${args.size}
      label=${args.label}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      placeholder=${args.placeholder}
      .value=${args.value}
      ?required=${args.required}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?loading=${args.loading}
    ></minis-input>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {};

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 24px 32px; align-items:start;';

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style="margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);">
      Hover and focus are live — point at or click a field. <code>Invalid</code> shows after the user edits a field
      that fails validation (like <code>:user-invalid</code>), or right away while <code>error</code> is set.
    </p>
    <div style=${grid}>
      <minis-input label="Default" placeholder="Placeholder"></minis-input>
      <minis-input label="Filled" value="Input value"></minis-input>
      <minis-input label="Error" value="jan.novak@" error="Zadejte platný e-mail."></minis-input>
      <minis-input label="Disabled" value="Input value" disabled></minis-input>
      <minis-input label="Readonly" value="Input value" readonly></minis-input>
      <minis-input label="Loading" type="email" value="jan.novak@example.cz" loading></minis-input>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-input label="md (default)" description="40 px, 32 px from 1008 px" placeholder="Placeholder"></minis-input>
      <minis-input label="lg" size="lg" description="Always 40 px (production .input--big)" placeholder="Placeholder"></minis-input>
    </div>
  `,
};

export const Types: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-input label="Text" type="text" placeholder="Jan Novák"></minis-input>
      <minis-input label="E-mail" type="email" placeholder="jan@example.cz" autocomplete="email"></minis-input>
      <minis-input label="Telefon" type="tel" inputmode="numeric" placeholder="777 123 456"></minis-input>
      <minis-input label="Web" type="url" placeholder="https://"></minis-input>
      <minis-input label="Počet" type="number" min="1" max="10" value="2"></minis-input>
      <minis-input label="Hledat" type="search" placeholder="Hledat zážitky"></minis-input>
      <minis-input label="Datum" type="date"></minis-input>
      <minis-input label="Čas" type="time"></minis-input>
    </div>
  `,
};

export const FieldAnatomy: Story = {
  name: 'Field anatomy',
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-input label="Label only"></minis-input>
      <minis-input label="With description" description="Pošleme vám na něj voucher."></minis-input>
      <minis-input label="With error" value="12" error="Kód musí mít 6 číslic."></minis-input>
      <minis-input>
        <span slot="label">Slotted label <a href="#" style="color: var(--color-text-accent-link)">?</a></span>
        <span slot="description">Rich help text with <strong>markup</strong>.</span>
      </minis-input>
      <minis-input aria-label="No visible label" placeholder="No label (aria-label)"></minis-input>
      <minis-input label="With counter" maxlength="55" counter description="Titulek dárku"></minis-input>
      <minis-input label="Counter, no description" maxlength="30" counter value="Narozeniny"></minis-input>
    </div>
  `,
};

export const InAForm: Story = {
  name: 'In a form',
  parameters: { controls: { disable: true } },
  render: () => html`
    <form
      style="display:flex; flex-direction:column; gap:16px; align-items:flex-start;"
      @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const out = form.querySelector('output');
        if (out) out.textContent = JSON.stringify(Object.fromEntries(new FormData(form)));
      }}
    >
      <fieldset style="display:flex; flex-wrap:wrap; gap:16px; border:0; padding:0; margin:0;">
        <minis-input label="Jméno" name="name" required></minis-input>
        <minis-input label="E-mail" name="email" type="email" required></minis-input>
        <minis-input label="Kód" name="code" pattern="[0-9]{6}" description="6 číslic" size="lg"></minis-input>
      </fieldset>
      <div style="display:flex; gap:8px;">
        <!-- <minis-button> doesn't submit forms yet, so the story calls requestSubmit() / reset(). -->
        <minis-button @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.requestSubmit()}>Odeslat</minis-button>
        <minis-button variant="secondary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.reset()}>Reset</minis-button>
      </div>
      <output style="font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);"></output>
    </form>
  `,
};

export const FullWidth: Story = {
  name: 'Full width',
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-input style="width:100%" label="Adresa" placeholder="Ulice, číslo, město"></minis-input>
  `,
};
