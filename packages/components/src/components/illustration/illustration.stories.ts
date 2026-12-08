import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './illustration.js';
import { illustrationNames } from './illustration-registry.js';

const meta: Meta = {
  title: 'Components/Brand/Illustration',
  component: 'minis-illustration',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `
<p>The Slevomat illustration library as a static web component: 16 pieces, each optionally on the brand cog. Purely visual — decorative unless you give it a <code>label</code>.</p>
<ul>
  <li><code>name</code> — one of the 16 pieces.</li>
  <li><code>size</code> — the width of the whole illustration, cog included: <code>xl</code> 224 px (full screen: empty states, offline, onboarding), <code>lg</code> 120 px (bottom sheet with a key action), <code>md</code> 96 px (light bottom sheet, default), <code>sm</code> 64 px (dashboard card). <code>--illustration-size</code> overrides it.</li>
  <li><code>cog</code> — <code>none</code> (default, 400 × 400) or <code>top</code> (cog above the drawing, 400 × 457). <code>centred</code> is deprecated — the centred-cog version was dropped on 2026-12-08 and now renders as <code>top</code>. Use the cog on full screens and in bottom sheets on white or light grey; never at <code>sm</code>, on colour or photo backgrounds, in rows of illustrations, or next to another brand object (Badge, checkmark).</li>
  <li>The cog takes the <code>-95</code> tint of the object's main colour (<code>--color-yellow-95</code>, <code>-blue-95</code>, <code>-red-95</code>, <code>-green-95</code>); <code>--illustration-cog-color</code> overrides it.</li>
  <li>Static for now — the approved animations come later. New illustrations are drawn with <code>/minis:illustration</code> and become part of the library only after the designer's review.</li>
</ul>
        `,
      },
    },
  },
  argTypes: {
    name: { control: 'select', options: illustrationNames, description: 'Which illustration' },
    size: { control: 'select', options: ['sm', 'md', 'lg', 'xl'], description: 'sm 64 · md 96 · lg 120 · xl 224 px' },
    cog: { control: 'select', options: ['none', 'top'], description: 'Brand cog above the drawing' },
    label: { control: 'text', description: 'Accessible name; empty = decorative' },
  },
  args: { name: 'lightbulb', size: 'xl', cog: 'top', label: '' },
  render: (args) => html`
    <minis-illustration name=${args.name} size=${args.size} cog=${args.cog} label=${args.label}></minis-illustration>
  `,
};

export default meta;
type Story = StoryObj;

export const Playground: Story = { name: 'Playground' };

export const Library: Story = {
  name: 'All 16 illustrations',
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:var(--linear-sp-linear-6)">
      ${illustrationNames.map(
        (n) => html`<figure style="margin:0;display:flex;flex-direction:column;align-items:center;gap:var(--linear-sp-linear-2)">
          <minis-illustration name=${n} size="lg"></minis-illustration>
          <figcaption style="font:var(--typography-weight-regular) var(--typography-size-xs)/1.4 var(--typography-font-family-mono);color:var(--color-text-secondary)">${n}</figcaption>
        </figure>`,
      )}
    </div>
  `,
};

export const CogVersions: Story = {
  name: 'Cog versions',
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style="display:flex;flex-wrap:wrap;gap:var(--linear-sp-linear-8);align-items:flex-end">
      ${(['none', 'top'] as const).map(
        (c) => html`<figure style="margin:0;display:flex;flex-direction:column;align-items:center;gap:var(--linear-sp-linear-2)">
          <minis-illustration name="bell" size="xl" cog=${c}></minis-illustration>
          <figcaption style="font:var(--typography-weight-regular) var(--typography-size-xs)/1.4 var(--typography-font-family-mono);color:var(--color-text-secondary)">cog="${c}"</figcaption>
        </figure>`,
      )}
    </div>
  `,
};

export const CogOnTop: Story = {
  name: 'All with the cog on top',
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(140px,1fr));gap:var(--linear-sp-linear-6)">
      ${illustrationNames.map((n) => html`<minis-illustration name=${n} size="lg" cog="top"></minis-illustration>`)}
    </div>
  `,
};

export const Sizes: Story = {
  name: 'Sizes',
  parameters: { controls: { disable: true } },
  render: () => html`
    <div style="display:flex;gap:var(--linear-sp-linear-6);align-items:flex-end">
      <minis-illustration name="no-internet" size="xl" cog="top"></minis-illustration>
      <minis-illustration name="no-internet" size="lg" cog="top"></minis-illustration>
      <minis-illustration name="no-internet" size="md" cog="top"></minis-illustration>
      <minis-illustration name="no-internet" size="sm"></minis-illustration>
    </div>
  `,
};
