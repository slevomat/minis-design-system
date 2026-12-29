import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './search.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6933-534';

const meta: Meta = {
  title: 'Components/Inputs/Search',
  component: 'minis-search',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>One search field for production's three (header, error page, filters), on the <strong>Input</strong> skin: sizes <code>md</code> (40&nbsp;px, 32&nbsp;px from 1008&nbsp;px) and <code>lg</code>, hover, focus, error. A magnifier on the left, a clear button once there is a value (Escape clears too).</p>
<p><code>submit-label</code> adds a submit button: the magnifier moves into it on the right and turns blue while the field has focus (production error page). Enter and the button fire a cancelable <code>search</code> event and submit the surrounding form. The label is visually hidden by default but always read by screen readers; <code>label-visible</code> shows it. Suggestions come with <code>&lt;minis-autocomplete&gt;</code> (plan 036, 10b) through the <code>results</code> slot.</p>`,
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    labelVisible: { name: 'label-visible', control: 'boolean' },
    placeholder: { control: 'text' },
    submitLabel: { name: 'submit-label', control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    value: { control: 'text' },
    disabled: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    size: 'md',
    label: 'Hledat',
    labelVisible: false,
    placeholder: 'Kam pojedete?',
    submitLabel: '',
    description: '',
    error: '',
    value: '',
    disabled: false,
    loading: false,
  },
  render: (args) => html`
    <minis-search
      style="max-width:360px"
      size=${args.size}
      label=${args.label}
      ?label-visible=${args.labelVisible}
      placeholder=${ifDefined(args.placeholder || undefined)}
      submit-label=${ifDefined(args.submitLabel || undefined)}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      .value=${String(args.value)}
      ?disabled=${args.disabled}
      ?loading=${args.loading}
    ></minis-search>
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
    <div style=${grid}>
      <minis-search label="Default" label-visible placeholder="Kam pojedete?"></minis-search>
      <minis-search label="Filled" label-visible value="Krkonoše"></minis-search>
      <minis-search label="Loading" label-visible value="Krkonoše" loading></minis-search>
      <minis-search label="Error" label-visible value="K" error="Zadejte aspoň 2 znaky."></minis-search>
      <minis-search label="Disabled" label-visible placeholder="Kam pojedete?" disabled></minis-search>
      <minis-search label="Readonly" label-visible value="Krkonoše" readonly></minis-search>
    </div>
  `,
};

export const WithSubmit: Story = {
  name: 'With submit',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      <code>submit-label="Vyhledat"</code>: the magnifier becomes the submit button. Click into a field — the button turns
      blue (production error page <code>--active</code>).
    </p>
    <div style=${grid}>
      <minis-search label="Hledat" submit-label="Vyhledat" placeholder="Hledat zážitky, hotely…"></minis-search>
      <minis-search label="Hledat" submit-label="Vyhledat" value="Wellness Praha"></minis-search>
      <minis-search label="Hledat" submit-label="Vyhledat" size="lg" placeholder="Hledat zážitky, hotely…"></minis-search>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}><code>md</code> is 40&nbsp;px and 32&nbsp;px from 1008&nbsp;px; <code>lg</code> is always 40&nbsp;px.</p>
    <div style=${grid}>
      <minis-search label="md" label-visible placeholder="Kam pojedete?"></minis-search>
      <minis-search label="lg" label-visible size="lg" placeholder="Kam pojedete?"></minis-search>
    </div>
  `,
};

export const InAForm: Story = {
  name: 'In a form',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>Enter or the button fires <code>search</code> and submits the form; Escape clears.</p>
    <form
      style="display:flex; flex-direction:column; gap:12px; max-width:360px;"
      @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const out = form.querySelector('output');
        if (out) out.textContent = `submit ${JSON.stringify(Object.fromEntries(new FormData(form)))}`;
      }}
    >
      <minis-search name="q" label="Hledat" submit-label="Vyhledat" placeholder="Hledat zážitky, hotely…"></minis-search>
      <output style="font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);"></output>
    </form>
  `,
};
