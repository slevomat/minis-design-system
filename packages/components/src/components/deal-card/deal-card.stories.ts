import type { Meta, StoryObj } from '@storybook/web-components';
import { html, type TemplateResult } from 'lit';
import './deal-card.js';
import '../tag/tag.js';
import '@minis/icons';

const meta: Meta = {
  title: 'Components/Deal Card',
  component: 'minis-deal-card',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-768" target="_blank" rel="noopener noreferrer">Open in Figma ↗</a></p>
<p><strong>Beta.</strong> Promotes a deal in listings and carousels. The page sends the same markup everywhere; the card decides what to show.</p>
<ul>
  <li><strong>usage="list"</strong> (default) — search results, category pages, any vertical list of deals. Container query on the card's own width: from 400px an 18px title and a rounded photo; below 400px a 16px title and a square photo. The photo always spans the card; the texts and feature chips have an 8px inset at both widths.</li>
  <li><strong>usage="carousel"</strong> — inside a carousel / card grid. Bordered text box, 16px title; hides <code>variants</code>, <code>distance</code> and <code>features</code>, and sets the slotted labels to <code>size="sm"</code>.</li>
</ul>
<p>Spacing follows "Updated spacing vol. 2" (2026-12-03). The card owns no outer spacing.</p>`,
      },
    },
  },
  argTypes: {
    usage: { control: 'inline-radio', options: ['list', 'carousel'] },
    width: { control: { type: 'range', min: 220, max: 520, step: 1 } },
  },
};

export default meta;
type Story = StoryObj;

// Neutral 2:1 placeholder "photo" (no binary asset in the repo).
const IMG = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">' +
    '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb7e0"/><stop offset="1" stop-color="#d9ecf7"/></linearGradient></defs>' +
    '<rect width="400" height="200" fill="url(#s)"/>' +
    '<path d="M0 150 L90 80 L160 130 L250 60 L400 150 V200 H0Z" fill="#5b8a5a"/>' +
    '<path d="M0 175 L120 140 L260 165 L400 135 V200 H0Z" fill="#3f6b3f"/>' +
    '</svg>',
)}`;

type Labels = 'default' | 'sale' | 'countdown' | 'urgent' | 'last-minute' | 'first-minute' | 'bundle';

const info = html`<minis-icon name="circle-info-fill" size="16"></minis-icon>`;

const sale: Record<Labels, TemplateResult | string> = {
  default: '',
  sale: html`<minis-sale-label slot="labels">- 8 %</minis-sale-label>`,
  countdown: html`<minis-sale-label slot="labels">Až 15 %<span slot="detail">do 23. března</span></minis-sale-label>`,
  urgent: html`<minis-sale-label slot="labels">Až 30 %<span slot="detail">Koupit do 23:12:22 ${info}</span></minis-sale-label>`,
  'last-minute': html`<minis-sale-label slot="labels">Až 7 %<span slot="detail">Last minute</span></minis-sale-label>`,
  'first-minute': html`<minis-sale-label slot="labels">Až 7 %<span slot="detail">First minute</span></minis-sale-label>`,
  bundle: html`<minis-sale-label slot="labels">Výhodný balíček</minis-sale-label>`,
};

const LONG_TITLE = 'Wellness pobyt v historickém zámku na jižní Moravě s polopenzí, vínem a privátní saunou';

const card = (usage: string, labels: Labels = 'sale', width?: number, title?: string) => {
  const discounted = labels !== 'default' && labels !== 'bundle';
  return html`
    <minis-deal-card usage=${usage} href="#" style=${width ? `width:${width}px` : ''}>
      <img slot="image" src=${IMG} alt="" />
      <minis-tag slot="action" variant="toggle" icon-only in-color aria-label="Přidat do oblíbených">
        <minis-icon slot="icon" name="heart" size="16"></minis-icon>
      </minis-tag>
      <span slot="title">${title ?? 'Moderní resort v polských Beskydech s jídlem a wellness'}</span>
      <span slot="variants">3 varianty nabídky</span>
      <span slot="rating">Skvělé <minis-icon name="star-fill" size="14" style="color:var(--color-feedback-info)"></minis-icon> 4,7 / 5 (657 hodnocení)</span>
      ${sale[labels]}
      <minis-price-label slot="labels">
        ${discounted ? '2 007 Kč' : '5 960 Kč'}
        ${discounted ? html`<s slot="original">2 867 Kč</s>` : ''}
        <span slot="stay">1 noc / 2 os. ${info}</span>
        <span slot="stay-short">1 noc</span>
      </minis-price-label>
      <span slot="provider">Vislow Resort</span>
      <span slot="location">Wisła - Polsko</span>
      <span slot="distance">cca 90 km / 1 h 15 min</span>
      <minis-tag slot="features" variant="clickable"><minis-icon slot="icon" name="credit-card" size="16"></minis-icon>Platba na zálohu</minis-tag>
      <minis-tag slot="features" variant="clickable"><minis-icon slot="icon" name="calendar" size="16"></minis-icon>Pojištění storna</minis-tag>
      <minis-tag slot="features" variant="clickable"><minis-icon slot="icon" name="gift" size="16"></minis-icon>Výměna dárku</minis-tag>
    </minis-deal-card>
  `;
};

export const Playground: Story = {
  args: { usage: 'list', width: 414 },
  parameters: { layout: 'fullscreen' },
  render: (args) => html`<div style="padding:24px">${card(args.usage, 'urgent', args.width)}</div>`,
};

export const ListWide: Story = {
  name: 'List — wide (414px)',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`<div style="padding:24px">${card('list', 'sale', 414)}</div>`,
};

export const ListNarrow: Story = {
  name: 'List — narrow (304px)',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`<div style="padding:24px">${card('list', 'urgent', 304)}</div>`,
};

// The row stretches its items (default align-items), so every card takes the
// tallest one's height and the bordered text boxes end on one line.
export const Carousel: Story = {
  name: 'Carousel (288 / 244px)',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`
    <div style="padding:24px;display:flex;gap:16px">
      ${card('carousel', 'default', 288)}
      ${card('carousel', 'default', 244)}
      ${card('carousel', 'sale', 288, LONG_TITLE)}
    </div>
  `,
};

export const ListRow: Story = {
  name: 'List — a row keeps one height',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`
    <div style="padding:24px;display:grid;grid-template-columns:repeat(3,414px);gap:16px">
      ${card('list', 'default')}
      ${card('list', 'urgent', undefined, LONG_TITLE)}
      ${card('list', 'sale')}
    </div>
  `,
};

export const AllLabelStates: Story = {
  name: 'All label states',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`
    <div style="padding:24px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px">
      ${(Object.keys(sale) as Labels[]).map((l) => card('list', l))}
    </div>
  `,
};
