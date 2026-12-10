import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './sale-label.js';
import '@minis/icons';

const meta: Meta = {
  title: 'Components/Deal Card/Sale Label',
  component: 'minis-sale-label',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><strong>Beta. Deal Card only</strong> — use it only in the <code>labels</code> slot of <code>&lt;minis-deal-card&gt;</code>, never on its own. The orange discount / urgency label on deal cards. A filled main segment, optionally followed by an outlined <code>detail</code> segment. Figma <code>Content</code> maps to which slots are filled; <code>Size</code> → <code>size</code> (<code>sm | md</code>). Countdown text is static — the page renders it.</p>`,
      },
    },
  },
  argTypes: {
    size: { control: 'inline-radio', options: ['md', 'sm'] },
  },
};

export default meta;
type Story = StoryObj;

export const Playground: Story = {
  args: { size: 'md' },
  render: (args) => html`
    <minis-sale-label size=${args.size}>
      Až 30 %
      <span slot="detail">Koupit do 23:12:22 <minis-icon name="circle-info-fill" size="16"></minis-icon></span>
    </minis-sale-label>
  `,
};

const all = (size: string) => html`
  <div style="display:flex;flex-direction:column;align-items:flex-start;gap:12px">
    <minis-sale-label size=${size}>- 8 %</minis-sale-label>
    <minis-sale-label size=${size}>Až 15 %<span slot="detail">do 23. března</span></minis-sale-label>
    <minis-sale-label size=${size}>Až 30 %<span slot="detail">Koupit do 23:12:22 <minis-icon name="circle-info-fill" size="16"></minis-icon></span></minis-sale-label>
    <minis-sale-label size=${size}>Až 7 %<span slot="detail">Last minute</span></minis-sale-label>
    <minis-sale-label size=${size}>Až 7 %<span slot="detail">First minute</span></minis-sale-label>
    <minis-sale-label size=${size}>Výhodný balíček</minis-sale-label>
  </div>
`;

export const AllContents: Story = {
  name: 'All contents (md)',
  parameters: { controls: { disable: true } },
  render: () => all('md'),
};

export const AllContentsSmall: Story = {
  name: 'All contents (sm)',
  parameters: { controls: { disable: true } },
  render: () => all('sm'),
};
