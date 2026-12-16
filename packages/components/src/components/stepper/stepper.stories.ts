import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './stepper.js';
import '../button/button.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-1666';

const meta: Meta = {
  title: 'Components/Inputs/Stepper',
  component: 'minis-stepper',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>Production's <strong>dynamic counter</strong> (slevomat <code>_dynamic-counter.styl</code>) on Mini*S tokens: a number field between a − and a + button, for persons, rooms and pieces in the cart. Buttons 44&nbsp;×&nbsp;40&nbsp;px with only the outer corners rounded; the field is 80&nbsp;px (<code>input-width="wide"</code> 142&nbsp;px, <code>narrow</code> 44&nbsp;px).</p>
<p>The value always stays between <code>min</code> and <code>max</code>. At a limit the button turns grey but stays clickable: + at <code>max</code> shows <code>max-hint</code> for 2&nbsp;s (production's tooltip). Keyboard: Arrow Up / Down, Home / End, Escape reverts typing. Label, description, error and form behaviour come from the shared field anatomy (see Input).</p>`,
      },
    },
  },
  argTypes: {
    layout: { control: 'inline-radio', options: ['stacked', 'one-line'] },
    inputWidth: { name: 'input-width', control: 'inline-radio', options: ['narrow', 'default', 'wide'] },
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    maxHint: { name: 'max-hint', control: 'text' },
    value: { control: 'text' },
    min: { control: 'number' },
    max: { control: 'number' },
    step: { control: 'number' },
    disabled: { control: 'boolean' },
  },
  args: {
    layout: 'stacked',
    inputWidth: 'default',
    size: 'md',
    label: 'Počet kusů',
    description: '',
    error: '',
    maxHint: 'Víc kusů objednat nelze.',
    value: '1',
    min: 1,
    max: 5,
    step: 1,
    disabled: false,
  },
  render: (args) => html`
    <minis-stepper
      layout=${args.layout}
      input-width=${args.inputWidth}
      size=${args.size}
      label=${args.label}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      max-hint=${args.maxHint}
      .value=${String(args.value)}
      min=${ifDefined(args.min ?? undefined)}
      max=${ifDefined(args.max ?? undefined)}
      step=${args.step}
      ?disabled=${args.disabled}
    ></minis-stepper>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {};

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(200px, 1fr)); gap: 24px 32px; align-items:start;';
const note = 'margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);';

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      At a limit the button turns grey but stays clickable — press + on <em>At max</em> to see the hint.
    </p>
    <div style=${grid}>
      <minis-stepper label="Default" value="2" min="1" max="5"></minis-stepper>
      <minis-stepper label="At min" value="1" min="1" max="5"></minis-stepper>
      <minis-stepper label="At max" value="5" min="1" max="5" max-hint="Víc kusů objednat nelze."></minis-stepper>
      <minis-stepper label="Disabled" value="2" min="1" max="5" disabled></minis-stepper>
      <minis-stepper label="Error" value="3" min="1" max="5" error="Skladem jsou jen 2 kusy."></minis-stepper>
      <minis-stepper label="No limits" value="0"></minis-stepper>
    </div>
  `,
};

export const Widths: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-stepper label="narrow" input-width="narrow" description="44 px — rooms" value="1" min="1" max="9"></minis-stepper>
      <minis-stepper label="default" description="80 px — cart" value="1" min="1" max="99"></minis-stepper>
      <minis-stepper label="wide" input-width="wide" description="142 px — open voucher" value="7" min="1" max="365"></minis-stepper>
    </div>
  `,
};

export const OneLine: Story = {
  name: 'One line',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>Production <code>--one-line</code> (travel persons): label beside, 48 px field, max 360 px wide.</p>
    <div style="display:flex; flex-direction:column; gap:8px;">
      <minis-stepper layout="one-line" label="Dospělí" value="2" min="1" max="6" max-hint="Maximálně 6 osob."></minis-stepper>
      <minis-stepper layout="one-line" label="Děti" value="0" min="0" max="4"></minis-stepper>
    </div>
  `,
};

export const CountText: Story = {
  name: 'Count text',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      <code>unit</code> or <code>formatValue</code> show a count text while the field isn't focused (production
      <code>countText</code>); click the field to edit the bare number.
    </p>
    <div style=${grid}>
      <minis-stepper label="Počet kusů" unit="ks" value="1" min="1" max="10"></minis-stepper>
      <minis-stepper
        label="Počet nocí"
        input-width="wide"
        value="3"
        min="2"
        max="14"
        .formatValue=${(n: number) => `${n} ${n === 1 ? 'noc' : n < 5 ? 'noci' : 'nocí'}`}
      ></minis-stepper>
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
      <fieldset style="display:flex; flex-wrap:wrap; gap:24px; border:0; padding:0; margin:0;">
        <minis-stepper label="Počet kusů" name="count" value="1" min="1" max="10"></minis-stepper>
        <minis-stepper label="Pokoje" name="rooms" input-width="narrow" value="1" min="1" max="4"></minis-stepper>
      </fieldset>
      <div style="display:flex; gap:8px;">
        <minis-button @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.requestSubmit()}>Odeslat</minis-button>
        <minis-button variant="secondary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.reset()}>Reset</minis-button>
      </div>
      <output style="font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);"></output>
    </form>
  `,
};
