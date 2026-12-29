import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import { ifDefined } from 'lit/directives/if-defined.js';
import './textarea.js';
import '../button/button.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-1053';

const meta: Meta = {
  title: 'Components/Inputs/Textarea',
  component: 'minis-textarea',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>
<p>Multi-line text field as production renders it today (slevomat <code>_base.styl</code> <code>textarea</code>), on Mini*S tokens. Same skin, states, field anatomy and form behaviour as <code>&lt;minis-input&gt;</code>.</p>
<p>Min-height 40&nbsp;px (32&nbsp;px from 1008&nbsp;px), padding 8&nbsp;px, line-height 22&nbsp;px from 1008&nbsp;px, <code>resize: vertical</code>. Two production behaviours are built in: <code>autoresize</code> (grows with its content up to <code>--textarea-max-height</code>) and the <strong>character counter</strong>, shown right-aligned in the description row whenever <code>maxlength</code> is set.</p>`,
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'lg'] },
    label: { control: 'text' },
    description: { control: 'text' },
    error: { control: 'text' },
    placeholder: { control: 'text' },
    value: { control: 'text' },
    rows: { control: { type: 'number', min: 1, max: 12 } },
    maxlength: { control: { type: 'number', min: 0 } },
    autoresize: { control: 'boolean' },
    noCounter: { control: 'boolean', name: 'no-counter' },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
    readonly: { control: 'boolean' },
    loading: { control: 'boolean' },
  },
  args: {
    size: 'md',
    label: 'Vaše zkušenost',
    description: '',
    error: '',
    placeholder: 'Byli jste spokojeni? Podělte se o svou zkušenost.',
    value: '',
    rows: 4,
    maxlength: 500,
    autoresize: true,
    noCounter: false,
    required: false,
    disabled: false,
    readonly: false,
    loading: false,
  },
  render: (args) => html`
    <minis-textarea
      size=${args.size}
      label=${args.label}
      description=${args.description}
      error=${ifDefined(args.error || undefined)}
      placeholder=${args.placeholder}
      .value=${args.value}
      rows=${args.rows}
      maxlength=${ifDefined(args.maxlength ?? undefined)}
      ?autoresize=${args.autoresize}
      ?no-counter=${args.noCounter}
      ?required=${args.required}
      ?disabled=${args.disabled}
      ?readonly=${args.readonly}
      ?loading=${args.loading}
    ></minis-textarea>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {};

const grid = 'display:grid; grid-template-columns: repeat(auto-fill, minmax(240px, 1fr)); gap: 24px 32px; align-items:start;';
const note = 'margin:0 0 16px; font: 14px/1.5 var(--typography-font-family-sans); color: var(--color-text-secondary);';
const longText = 'Skvělý pobyt, personál byl milý a jídlo výborné. Wellness bylo trochu menší, než jsme čekali, ale i tak jsme si to užili.';

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      Hover and focus are live. <code>Invalid</code> shows after the user edits a field that fails validation
      (like <code>:user-invalid</code>), or right away while <code>error</code> is set.
    </p>
    <div style=${grid}>
      <minis-textarea label="Default" placeholder="Placeholder"></minis-textarea>
      <minis-textarea label="Filled" .value=${longText}></minis-textarea>
      <minis-textarea label="Error" value="Ok." error="Napište alespoň 20 znaků."></minis-textarea>
      <minis-textarea label="Disabled" .value=${longText} disabled></minis-textarea>
      <minis-textarea label="Readonly" .value=${longText} readonly></minis-textarea>
      <minis-textarea label="Loading" .value=${longText} loading></minis-textarea>
    </div>
  `,
};

export const Sizes: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style=${grid}>
      <minis-textarea label="md (default)" rows="1" description="Min 40 px, 32 px from 1008 px; 22 px lines on desktop" placeholder="Placeholder"></minis-textarea>
      <minis-textarea label="lg" size="lg" rows="1" description="Always 40 px / 16 px (production .input--big)" placeholder="Placeholder"></minis-textarea>
    </div>
  `,
};

export const Autoresize: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      Type a few lines. <code>autoresize</code> grows the field from its <code>rows</code> height to fit the text
      and shrinks it back. With <code>--textarea-max-height</code> set, it stops growing and scrolls.
    </p>
    <div style=${grid}>
      <minis-textarea label="autoresize, rows=2" autoresize placeholder="Napište víc řádků…"></minis-textarea>
      <minis-textarea label="autoresize, max 120 px" autoresize style="--textarea-max-height: 120px" .value=${`${longText}\n\n${longText}`}></minis-textarea>
      <minis-textarea label="Fixed (resize handle)" rows="3" .value=${longText}></minis-textarea>
    </div>
  `,
};

export const Counter: Story = {
  name: 'Character counter',
  parameters: { controls: { disable: true } },
  render: () => html`
    <p style=${note}>
      Any <code>maxlength</code> shows the <code>n/max</code> counter in the description row, right-aligned.
      The limit is hard (native); a longer value set from code turns the counter red.
    </p>
    <div style=${grid}>
      <minis-textarea label="maxlength=200" maxlength="200" rows="3" placeholder="Napište vzkaz"></minis-textarea>
      <minis-textarea label="With description" maxlength="200" rows="3" description="Zobrazí se u hodnocení." .value=${longText}></minis-textarea>
      <minis-textarea label="Over the limit (from code)" maxlength="60" rows="3" .value=${longText}></minis-textarea>
      <minis-textarea label="no-counter" maxlength="200" no-counter rows="3" placeholder="Limit without a counter"></minis-textarea>
    </div>
  `,
};

export const InAForm: Story = {
  name: 'In a form',
  parameters: { controls: { disable: true } },
  render: () => html`
    <form
      style="display:flex; flex-direction:column; gap:16px; align-items:flex-start; max-width: 480px;"
      @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.target as HTMLFormElement;
        const out = form.querySelector('output');
        if (out) out.textContent = JSON.stringify(Object.fromEntries(new FormData(form)));
      }}
    >
      <minis-textarea style="width:100%" label="Co se vám líbilo" name="positive" rows="4" autoresize maxlength="500" required></minis-textarea>
      <minis-textarea style="width:100%" label="Co zlepšit" name="negative" rows="4" autoresize minlength="20"
        description="Nepovinné, alespoň 20 znaků."></minis-textarea>
      <div style="display:flex; gap:8px;">
        <!-- <minis-button> doesn't submit forms yet, so the story calls requestSubmit() / reset(). -->
        <minis-button @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.requestSubmit()}>Odeslat</minis-button>
        <minis-button variant="secondary" @click=${(e: Event) => (e.target as HTMLElement).closest('form')?.reset()}>Reset</minis-button>
      </div>
      <output style="font: 12px var(--typography-font-family-mono); color: var(--color-text-secondary);"></output>
    </form>
  `,
};
