import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './promo-card.js';
import '../deal-card/deal-card.js';
import '@minis/icons';

const THEMES = ['pink', 'brand', 'yellow', 'summer', 'green', 'blue'] as const;

const meta: Meta = {
  title: 'Components/Promo Card',
  component: 'minis-promo-card',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-409" target="_blank" rel="noopener noreferrer">Open in Figma ↗</a></p>
<p><strong>Beta.</strong> A campaign banner that takes a Deal Card's place in a <strong>listing</strong> row. <strong>Listings only — never in carousels.</strong></p>
<ul>
  <li>Same spacing as <code>&lt;minis-deal-card usage="list"&gt;</code>, so the photo and title line up with the Deal Cards next to it.</li>
  <li>Container query on the card's own width (Figma <code>Width</code>): from 400px an 18px title and a rounded photo; below 400px a 16px title and a full-bleed square photo. The texts have an 8px inset at both widths, with 8px between title and description.</li>
  <li>The <code>headline</code> is live brand text on a cog-shaped badge. <code>theme</code> sets the badge colour (default <code>pink</code>, the only one in Figma); the text colour follows it.</li>
</ul>
<p>The card owns no outer spacing.</p>`,
      },
    },
  },
  argTypes: {
    theme: { control: 'inline-radio', options: THEMES },
    width: { control: { type: 'range', min: 220, max: 520, step: 1 } },
  },
};

export default meta;
type Story = StoryObj;

// Warm 2:1 placeholder "photo" (no binary asset in the repo).
const IMG = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">' +
    '<defs><radialGradient id="s" cx="0.7" cy="0.2" r="0.9"><stop offset="0" stop-color="#fff4c2"/><stop offset="0.45" stop-color="#f7a84a"/><stop offset="1" stop-color="#b8432c"/></radialGradient></defs>' +
    '<rect width="400" height="200" fill="url(#s)"/>' +
    '<path d="M0 160 L120 120 L260 150 L400 110 V200 H0Z" fill="#7a2e1f" opacity="0.5"/>' +
    '</svg>',
)}`;

const DEAL_IMG = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">' +
    '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7fb7e0"/><stop offset="1" stop-color="#d9ecf7"/></linearGradient></defs>' +
    '<rect width="400" height="200" fill="url(#s)"/>' +
    '<path d="M0 150 L90 80 L160 130 L250 60 L400 150 V200 H0Z" fill="#5b8a5a"/>' +
    '</svg>',
)}`;

const promo = (theme = 'pink', width?: number) => html`
  <minis-promo-card theme=${theme} href="#" style=${width ? `width:${width}px` : ''}>
    <img slot="image" src=${IMG} alt="" />
    <span slot="headline">Last minute<br />pobyty<br />se slevou</span>
    <span slot="title">Klikněte a jeďte třeba hned. Tady mají volno.</span>
    <span slot="description">Prázdný diář? Užijte si spontánní únik z každodenní rutiny. Žádné složité rezervace, stačí si jen vybrat a vyrazit za relaxem nebo dobrodružstvím.</span>
  </minis-promo-card>
`;

const deal = (width?: number) => html`
  <minis-deal-card href="#" style=${width ? `width:${width}px` : ''}>
    <img slot="image" src=${DEAL_IMG} alt="" />
    <span slot="title">Moderní resort v polských Beskydech s jídlem a wellness</span>
    <span slot="rating">Skvělé 4,7 / 5 (657 hodnocení)</span>
    <minis-sale-label slot="labels">- 8 %</minis-sale-label>
    <minis-price-label slot="labels">
      2 007 Kč<s slot="original">2 867 Kč</s>
      <span slot="stay">1 noc / 2 os.</span>
      <span slot="stay-short">1 noc</span>
    </minis-price-label>
    <span slot="provider">Vislow Resort</span>
    <span slot="location">Wisła - Polsko</span>
  </minis-deal-card>
`;

export const Playground: Story = {
  args: { theme: 'pink', width: 414 },
  parameters: { layout: 'fullscreen' },
  render: (args) => html`<div style="padding:24px">${promo(args.theme, args.width)}</div>`,
};

export const Wide: Story = {
  name: 'Wide (414px)',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`<div style="padding:24px">${promo('pink', 414)}</div>`,
};

export const Narrow: Story = {
  name: 'Narrow (304px)',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`<div style="padding:24px">${promo('pink', 304)}</div>`,
};

export const Themes: Story = {
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`
    <div style="padding:24px;display:grid;grid-template-columns:repeat(auto-fill,minmax(300px,1fr));gap:24px">
      ${THEMES.map((t) => promo(t))}
    </div>
  `,
};

// The grid stretches its items (default align-items): the Promo Card takes the
// Deal Cards' height, the spare space goes under its description.
export const InListingRow: Story = {
  name: 'In a listing row with Deal Cards',
  parameters: { layout: 'fullscreen', controls: { disable: true } },
  render: () => html`
    <div style="padding:24px;display:flex;flex-direction:column;gap:32px">
      <div style="display:grid;grid-template-columns:repeat(3,414px);gap:16px">
        ${deal()}${promo()}${deal()}
      </div>
      <div style="display:grid;grid-template-columns:repeat(2,304px);gap:16px">
        ${promo()}${deal()}
      </div>
    </div>
  `,
};
