import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './password.js';
import '../button/button.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7053-679';

const meta: Meta = {
  title: 'Components/Inputs/Password',
  component: 'minis-password',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>Password field from the production login, on the <strong>Input</strong> skin: sizes <code>md</code> (40&nbsp;px, 32&nbsp;px from 1008&nbsp;px) and <code>lg</code>. The eye button shows and hides the password; focus and caret stay in the field. Submitting or resetting the form hides it again.</p>
<p>While Caps Lock is on, a hint appears under the field and is announced to screen readers. Enter submits the surrounding form. Use <code>autocomplete="new-password"</code> for registration and password change; the default is <code>current-password</code>. No event carries the value.</p>`,
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    placeholder: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    autocomplete: { control: 'inline-radio', options: ['current-password', 'new-password'] },
    visible: { control: 'boolean' },
    toggleLabel: { name: 'toggle-label', control: 'text' },
    capsLockLabel: { name: 'caps-lock-label', control: 'text' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    size: 'md',
    label: 'Heslo',
    placeholder: '',
    description: '',
    error: '',
    autocomplete: 'current-password',
    visible: false,
    toggleLabel: 'Zobrazit heslo',
    capsLockLabel: 'Máte zapnutý Caps Lock.',
    disabled: false,
    readonly: false,
    loading: false,
  },
  render: (args) => html`
    <minis-password
      style="width:320px"
      size=${args.size}
      label=${args.label}
      placeholder=${ifDefined(args.placeholder || undefined)}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      autocomplete=${args.autocomplete}
      toggle-label=${args.toggleLabel}
      caps-lock-label=${args.capsLockLabel}
      ?visible=${args.visible}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?loading=${args.loading}
    ></minis-password>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {};

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(260px, 1fr)); gap: 24px 32px; align-items:start;';
const note = 'margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);';

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>Turn Caps Lock on and type into any field to see the hint.</p>
    <div style=${grid}>
      <minis-password style="width:100%" label="Default" placeholder="Zadejte heslo"></minis-password>
      <minis-password style="width:100%" label="Filled" .value=${'ukazkove-heslo'}></minis-password>
      <minis-password style="width:100%" label="Visible" .value=${'ukazkove-heslo'} visible></minis-password>
      <minis-password style="width:100%" label="Error" .value=${'abc'} error="Heslo musí mít alespoň 8 znaků."></minis-password>
      <minis-password style="width:100%" label="Disabled" .value=${'ukazkove-heslo'} disabled></minis-password>
      <minis-password style="width:100%" label="Readonly" .value=${'ukazkove-heslo'} readonly></minis-password>
      <minis-password style="width:100%" label="Loading" .value=${'ukazkove-heslo'} loading></minis-password>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}><code>md</code> is 40&nbsp;px and 32&nbsp;px from 1008&nbsp;px; <code>lg</code> is always 40&nbsp;px (production login).</p>
    <div style=${grid}>
      <minis-password style="width:100%" label="md" placeholder="Zadejte heslo"></minis-password>
      <minis-password style="width:100%" label="lg" size="lg" placeholder="Zadejte heslo"></minis-password>
    </div>
  `,
};

export const InAForm: Story = {
  name: 'In a form',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>Enter submits the form and hides the password. The output shows only its length.</p>
    <form
      style="display:flex; flex-direction:column; gap:16px; max-width:320px;"
      @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const out = form.querySelector('output');
        const length = String(new FormData(form).get('password') ?? '').length;
        if (out) out.textContent = `submit: password (${length} characters)`;
      }}
    >
      <minis-password
        style="width:100%"
        size="lg"
        label="Zvolte si heslo"
        name="password"
        autocomplete="new-password"
        minlength="8"
        required
        description="Minimálně 8 znaků"
      ></minis-password>
      <div style="display:flex; gap:8px;">
        <!-- <minis-button> doesn't submit forms yet, so the story calls requestSubmit() / reset(). -->
        <minis-button @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.requestSubmit()}>Odeslat</minis-button>
        <minis-button variant="secondary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.reset()}>Reset</minis-button>
      </div>
      <output style="font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);"></output>
    </form>
  `,
};
