import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './radio.js';

const FIGMA_LINK = `<p><a href="https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-185" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a></p>`;

const meta: Meta = {
  title: 'Components/Inputs/Radio',
  component: 'minis-radio-group',
  subcomponents: { 'minis-radio': 'minis-radio' },
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `${FIGMA_LINK}
<p>Single choice from a short list. <code>&lt;minis-radio-group&gt;</code> owns the value, the form field (<code>name</code>, <code>required</code>, reset, <code>&lt;fieldset disabled&gt;</code>) and the keyboard (one Tab stop, arrow keys move and select). Each <code>&lt;minis-radio&gt;</code> is one option.</p>
<p>Production look: the native 16&nbsp;px radio of <code>_base.styl</code> — white face in both modes, accent ring and dot, label 6&nbsp;px to the right, 16&nbsp;px text (14&nbsp;px from 1008&nbsp;px). <code>variant="list"</code> is production's settings list (<code>.settings-form__radios</code>).</p>`,
      },
    },
  },
  argTypes: {
    value: { control: 'select', options: ['', 'post', 'pickup', 'courier'] },
    label: { control: 'text' },
    orientation: { control: 'inline-radio', options: ['vertical', 'horizontal'] },
    variant: { control: 'inline-radio', options: ['default', 'list'] },
    required: { control: 'boolean' },
    disabled: { control: 'boolean' },
  },
  args: {
    value: 'post',
    label: 'Delivery',
    orientation: 'vertical',
    variant: 'default',
    required: false,
    disabled: false,
  },
  render: (args) => html`
    <minis-radio-group
      name="delivery"
      .value=${args.value}
      label=${args.label}
      orientation=${args.orientation}
      variant=${args.variant}
      ?required=${args.required}
      ?disabled=${args.disabled}
    >
      <minis-radio value="post">Czech Post</minis-radio>
      <minis-radio value="pickup">Pickup point</minis-radio>
      <minis-radio value="courier">Courier to the door</minis-radio>
    </minis-radio-group>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {};

export const NothingSelected: Story = {
  args: { value: '' },
};

export const Horizontal: Story = {
  args: { orientation: 'horizontal' },
};

export const List: Story = {
  args: { variant: 'list', label: 'Address' },
  render: (args) => html`
    <div style="max-width: 420px;">
      <minis-radio-group name="locality" value="a" label=${args.label} variant="list">
        <minis-radio value="a">Vinohradská 12, Praha, CZ</minis-radio>
        <minis-radio value="b">Masarykova 5, Brno, CZ</minis-radio>
        <minis-radio value="new">Enter a new one</minis-radio>
      </minis-radio-group>
    </div>
  `,
};

export const States: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style="display:grid; grid-template-columns: repeat(2, max-content); gap: 16px 48px; align-items:start;">
      <minis-radio-group label="Enabled">
        <minis-radio value="a">Unselected</minis-radio>
      </minis-radio-group>
      <minis-radio-group label="Enabled" value="a">
        <minis-radio value="a">Selected</minis-radio>
      </minis-radio-group>
      <minis-radio-group label="Disabled option">
        <minis-radio value="a" disabled>Unselected · disabled</minis-radio>
      </minis-radio-group>
      <minis-radio-group label="Disabled option" value="a">
        <minis-radio value="a" disabled>Selected · disabled</minis-radio>
      </minis-radio-group>
      <minis-radio-group label="Long label wraps under itself" value="a" style="max-width: 220px;">
        <minis-radio value="a">A long option label that wraps onto a second line</minis-radio>
      </minis-radio-group>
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
        const out = (e.target as HTMLFormElement).querySelector('output');
        if (out) out.textContent = JSON.stringify(Object.fromEntries(new FormData(e.target as HTMLFormElement)));
      }}
    >
      <fieldset style="border:0; padding:0; margin:0;">
        <minis-radio-group name="room" label="Room" required>
          <minis-radio value="single">Single</minis-radio>
          <minis-radio value="double">Double</minis-radio>
          <minis-radio value="suite" disabled>Suite (sold out)</minis-radio>
          <minis-radio value="family">Family</minis-radio>
        </minis-radio-group>
      </fieldset>
      <div style="display:flex; gap:8px;">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
        <button type="button" @click=${(e: Event) => {
          const fs = (e.target as HTMLElement).closest('form')?.querySelector('fieldset');
          if (fs) fs.disabled = !fs.disabled;
        }}>Toggle fieldset disabled</button>
      </div>
      <output style="font-family: var(--typography-font-family-mono); font-size: 13px;"></output>
    </form>
  `,
};

/** The production native radio next to `<minis-radio>`, for checking the match. */
export const VersusProduction: Story = {
  name: 'Versus production',
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style="display:grid; grid-template-columns: max-content max-content; gap: 12px 48px; align-items:center; font-family: var(--typography-font-family-sans);">
      <strong>Production (native)</strong><strong>&lt;minis-radio&gt;</strong>
      <span style="accent-color: var(--color-interaction-primary-surface); color-scheme: light; color: var(--color-text-primary);">
        <input type="radio" name="native" id="n1" style="width:16px;height:16px;margin:0 6px 0 0;vertical-align:baseline;">
        <label for="n1">Unselected</label>
        <input type="radio" name="native" id="n2" checked style="width:16px;height:16px;margin:0 6px 0 12px;vertical-align:baseline;">
        <label for="n2">Selected</label>
      </span>
      <minis-radio-group value="b" orientation="horizontal">
        <minis-radio value="a">Unselected</minis-radio>
        <minis-radio value="b">Selected</minis-radio>
      </minis-radio-group>
    </div>
  `,
};
