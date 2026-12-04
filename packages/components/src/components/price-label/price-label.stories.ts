import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './price-label.js';
import '@minis/icons';

const meta: Meta = {
  title: 'Components/Deal Card/Price Label',
  component: 'minis-price-label',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><strong>Beta. Deal Card only</strong> — use it only in the <code>labels</code> slot of <code>&lt;minis-deal-card&gt;</code>, never on its own. The blue price label on deal cards. Default slot = current price; <code>original</code> (use <code>&lt;s&gt;</code>) turns on the sale look and gets a hidden "Původní cena" for screen readers; <code>stay</code> = outlined stay segment; <code>stay-short</code> replaces it at <code>size="sm"</code> (carousels) and falls back to <code>stay</code>.</p>`,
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
    <minis-price-label size=${args.size}>
      2 190 Kč
      <s slot="original">2 390 Kč</s>
      <span slot="stay">1 noc / 2 os. <minis-icon name="circle-info-fill" size="16"></minis-icon></span>
      <span slot="stay-short">1 noc</span>
    </minis-price-label>
  `,
};

const all = (size: string) => html`
  <div style="display:flex;flex-direction:column;align-items:flex-start;gap:12px">
    <minis-price-label size=${size}>5 960 Kč<span slot="stay">1 noc / 2 os.</span><span slot="stay-short">1 noc</span></minis-price-label>
    <minis-price-label size=${size}>2 190 Kč<s slot="original">2 390 Kč</s><span slot="stay">1 noc / 2 os.</span><span slot="stay-short">1 noc</span></minis-price-label>
    <minis-price-label size=${size}>5 960 Kč</minis-price-label>
    <minis-price-label size=${size}>2 190 Kč<s slot="original">2 390 Kč</s></minis-price-label>
  </div>
`;

export const AllContents: Story = {
  name: 'All contents (md)',
  parameters: { controls: { disable: true } },
  render: () => all('md'),
};

export const AllContentsSmall: Story = {
  name: 'All contents (sm, stay-short)',
  parameters: { controls: { disable: true } },
  render: () => all('sm'),
};
