import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './select.js';
import '../button/button.js';
import type { MinisSelect } from './select.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-349';

const countries = html`
  <option value="cz">Česko</option>
  <option value="sk">Slovensko</option>
  <option value="pl">Polsko</option>
  <option value="hu">Maďarsko</option>
  <option value="at">Rakousko</option>
`;

const meta: Meta = {
  title: 'Components/Inputs/Select',
  component: 'minis-select',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>Native <code>&lt;select&gt;</code> as production renders it today (slevomat <code>_base.styl</code>), on Mini*S tokens, with the shared field anatomy of <code>&lt;minis-input&gt;</code>. The arrow is the native OS arrow, as on every production select.</p>
<p>Options are light-DOM <code>&lt;option&gt;</code> / <code>&lt;optgroup&gt;</code> children. <code>placeholder</code> adds production's empty first option (<em>Vyberte</em>); with <code>required</code> it blocks submit until something is chosen. No default width: a select is as wide as its longest option — set <code>width</code> on the element to change it.</p>`,
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    placeholder: { control: 'text', description: 'Empty first option. Empty string = "Vyberte"; remove the attribute for none.' },
    value: { control: 'select', options: ['', 'cz', 'sk', 'pl', 'hu', 'at'] },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    size: 'md',
    label: 'Země',
    description: '',
    error: '',
    placeholder: 'Vyberte',
    value: '',
    required: false,
    disabled: false,
    readonly: false,
    loading: false,
  },
  render: (args) => html`
    <minis-select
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
    >${countries}</minis-select>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {};

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 24px 32px; align-items:start;';

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style="margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);">
      Hover and focus are live — point at or click a field. <code>Invalid</code> shows after the user changes a
      required select back to the placeholder or tries to submit (like <code>:user-invalid</code>), or right away
      while <code>error</code> is set.
    </p>
    <div style=${grid}>
      <minis-select label="Placeholder" placeholder>${countries}</minis-select>
      <minis-select label="Value" value="sk">${countries}</minis-select>
      <minis-select label="Error" placeholder error="Vyberte zemi.">${countries}</minis-select>
      <minis-select label="Disabled" value="cz" disabled>${countries}</minis-select>
      <minis-select label="Readonly" value="cz" readonly>${countries}</minis-select>
      <minis-select label="Loading" value="cz" loading>${countries}</minis-select>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-select label="md (default)" description="40 px, 32 px from 1008 px" placeholder>${countries}</minis-select>
      <minis-select label="lg" size="lg" description="Always 40 px (production .select--big)" placeholder>${countries}</minis-select>
    </div>
  `,
};

export const Options: Story = {
  name: 'Options, groups, disabled options',
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-select label="Optgroups" placeholder>
        <optgroup label="Česko">
          <option value="praha">Praha</option>
          <option value="brno">Brno</option>
        </optgroup>
        <optgroup label="Slovensko">
          <option value="bratislava">Bratislava</option>
          <option value="kosice">Košice</option>
        </optgroup>
      </minis-select>
      <minis-select label="Disabled option" value="2">
        <option value="1" disabled>1 osoba (vyprodáno)</option>
        <option value="2">2 osoby</option>
        <option value="3">3 osoby</option>
      </minis-select>
      <minis-select label="Selected in markup" description="No value attribute — the option marked selected wins">
        <option value="10">10:00</option>
        <option value="12" selected>12:00</option>
        <option value="14">14:00</option>
      </minis-select>
      <minis-select label="No placeholder" description="Like a native select: the first option is chosen">
        ${countries}
      </minis-select>
    </div>
  `,
};

export const DynamicOptions: Story = {
  name: 'Dynamic options',
  parameters: { controls: { disable: true } },
  render: () => {
    let n = 3;
    const add = (e: Event) => {
      const select = (e.target as HTMLElement).closest('div')?.querySelector('minis-select') as MinisSelect | null;
      const option = document.createElement('option');
      n += 1;
      option.value = String(n);
      option.textContent = `${n} noci`;
      select?.append(option);
    };
    const removeLast = (e: Event) => {
      const select = (e.target as HTMLElement).closest('div')?.querySelector('minis-select');
      select?.querySelector('option:last-of-type')?.remove();
    };
    return html`
      <div style="display:flex; gap:16px; align-items:flex-end; flex-wrap:wrap;">
        <minis-select label="Počet nocí" description="Light-DOM options stay in sync" value="2">
          <option value="1">1 noc</option>
          <option value="2">2 noci</option>
          <option value="3">3 noci</option>
        </minis-select>
        <minis-button variant="secondary" size="sm" @click=${add}>Add option</minis-button>
        <minis-button variant="secondary" size="sm" @click=${removeLast}>Remove last</minis-button>
      </div>
    `;
  },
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
        <minis-select label="Země" name="country" placeholder required>${countries}</minis-select>
        <minis-select label="Počet osob" name="persons" value="2" size="lg">
          <option value="1">1 osoba</option>
          <option value="2">2 osoby</option>
          <option value="3">3 osoby</option>
        </minis-select>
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

export const PhonePrefix: Story = {
  name: 'Country prefix (for the phone input)',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style="margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);">
      How <code>&lt;minis-phone-input&gt;</code> (plan 036, session 8) will use it: a label-less select sized to its
      content, with <code>aria-label</code>, next to the number field.
    </p>
    <minis-select aria-label="Předvolba" name="prefix" value="+420">
      <option value="+420">+420</option>
      <option value="+421">+421</option>
      <option value="+48">+48</option>
      <option value="+36">+36</option>
    </minis-select>
  `,
};

export const FullWidth: Story = {
  name: 'Full width',
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-select style="width:100%" label="Země" placeholder>${countries}</minis-select>
  `,
};
