import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import '@minis/components'; // resolved to src via Vite alias in main.ts
import '@minis/icons';

// Page templates in code: the web-component counterparts of the Figma
// `page template/*` components (page `↳ Page templates`, 6483:146). Same
// sections, same width levels; the slots of the Figma template become real
// Mini*S markup here. See docs/ai-prompts/layouts/index.md.

const meta: Meta = {
  title: 'Page Templates',
  // Full page: no decorator padding, or the container-query components
  // (page-header, sidebar-layout) switch at the wrong width.
  parameters: { layout: 'fullscreen', controls: { disable: true } },
};

export default meta;
type Story = StoryObj;

// Neutral 2:1 placeholder "photo" (no binary asset in the repo).
const IMG = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 200">' +
    '<defs><linearGradient id="s" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e7b9c9"/><stop offset="1" stop-color="#f7e4ea"/></linearGradient></defs>' +
    '<rect width="400" height="200" fill="url(#s)"/>' +
    '<circle cx="300" cy="80" r="46" fill="#f3d1dc"/>' +
    '<path d="M0 160 Q120 120 220 150 T400 140 V200 H0Z" fill="#c98ea3"/>' +
    '</svg>',
)}`;

/**
 * The Slevomat logo, drawn the way production draws it: the SVG is only a
 * mask, the colour is --color-interaction-primary-surface (#006eb9 light,
 * #00b2e5 dark, follows the colour schema). Never show the SVG as an <img>:
 * its own fill is one fixed colour. Relative URL, so it works under the
 * GitHub Pages subpath.
 */
const logo = html`<span
  slot="logo"
  role="img"
  aria-label="Slevomat"
  style="display:block;width:124px;height:30px;background-color:var(--color-interaction-primary-surface);-webkit-mask:url(slevomat-logo.svg) center/contain no-repeat;mask:url(slevomat-logo.svg) center/contain no-repeat"
></span>`;

const categories = ['Cestování', 'Zážitky a zábava', 'Krása a relax', 'Restaurace a bary', 'Zboží', 'Dárky'];
const navItems = (active: string) =>
  categories.map((c) =>
    c === active
      ? html`<minis-navigation-item active>${c}</minis-navigation-item>`
      : html`<minis-navigation-item>${c}</minis-navigation-item>`,
  );

/** Header band: topbar + main nav, identical on every Slevomat web page. */
const headerBand = (active: string) => html`
  <!-- The band draws the full-width line under the main nav, as production's .horizontal-nav-wrapper does,
       so the nav's own line is switched off here (otherwise two lines stack). -->
  <div style="background:var(--color-surface-primary);border-bottom:1px solid var(--navigation-border-color)">
    <minis-container>
      <minis-topbar variant="web">
        ${logo}
        <minis-button slot="actions" variant="tertiary" size="sm">
          <minis-icon slot="icon" name="heart-fill" size="16"></minis-icon>Oblíbené
        </minis-button>
        <minis-button slot="actions" variant="cta-buy" size="sm">
          <minis-icon slot="icon" name="cart-fill"></minis-icon>Košík
        </minis-button>
      </minis-topbar>
      <minis-navigation variant="main-nav" aria-label="Hlavní menu" style="--navigation-border-color:transparent">${navItems(active)}</minis-navigation>
    </minis-container>
  </div>
`;

const deals = [
  ['Relaxační masáž zad a šíje v centru Mělníka', '60 min', '490 Kč', '890 Kč', '45 %'],
  ['Thajská olejová masáž pro jednoho', '90 min', '890 Kč', '1 390 Kč', '36 %'],
  ['Lávové kameny a aromaterapie', '75 min', '690 Kč', '1 150 Kč', '40 %'],
  ['Masáž pro páry s privátní saunou', '120 min', '1 990 Kč', '2 990 Kč', '33 %'],
];

const filterGroup = (title: string, options: string[]) => html`
  <fieldset style="border:0;margin:0;padding:0;display:grid;gap:var(--linear-sp-linear-2)">
    <legend
      style="padding:0;margin-bottom:var(--linear-sp-linear-2);font-family:var(--typography-font-family-sans);font-weight:var(--typography-weight-bold);font-size:var(--typography-size-sm);color:var(--color-text-primary)"
    >
      ${title}
    </legend>
    ${options.map((o) => html`<minis-checkbox>${o}</minis-checkbox>`)}
  </fieldset>
`;

/**
 * Category listing, as production's category pages
 * (`/melnik/krasa-zdravi-a-relaxace/masaze`): topbar + main nav, page header,
 * quick filters, then **filters on the left** and results on the right —
 * `<minis-sidebar-layout sidebar-position="left">`. Below 1008px the filters
 * stack above the results; keep them short there (production shows a filter
 * button that opens the full filters).
 */
export const Listing: Story = {
  name: 'Listing',
  render: () => html`
    <div style="background:var(--color-background);min-height:100vh;padding-bottom:var(--spacing-layout-xl)">
      ${headerBand('Krása a relax')}

      <minis-page-header layout="content-left" theme="pink" location="Mělník a okolí" no-badge>
        Masáže
      </minis-page-header>

      <minis-container style="display:block;margin-top:var(--spacing-layout-lg)">
        <div role="group" aria-label="Rychlé filtry" style="display:flex;flex-wrap:wrap;gap:var(--linear-sp-linear-2)">
          <minis-tag variant="clickable">Relaxační</minis-tag>
          <minis-tag variant="clickable">Thajská</minis-tag>
          <minis-tag variant="clickable">Pro páry</minis-tag>
          <minis-tag variant="clickable">Online rezervace</minis-tag>
        </div>
      </minis-container>

      <minis-container style="display:block;margin-top:var(--spacing-layout-lg)">
        <minis-sidebar-layout sidebar-position="left">
          <!-- Results: two cards a row on desktop, as production (one at narrow widths). -->
          <main
            aria-label="Nabídky"
            style="display:grid;grid-template-columns:repeat(auto-fill,minmax(min(100%,300px),1fr));gap:var(--spacing-layout-md);align-content:start"
          >
            ${deals.map(
              ([title, variants, price, original, sale]) => html`
                <minis-deal-card href="#">
                  <img slot="image" src=${IMG} alt="" />
                  <span slot="title">${title}</span>
                  <span slot="variants">${variants}</span>
                  <minis-sale-label slot="labels">${sale}</minis-sale-label>
                  <minis-price-label slot="labels">${price}<s slot="original">${original}</s></minis-price-label>
                </minis-deal-card>
              `,
            )}
          </main>
          <aside
            slot="sidebar"
            aria-label="Filtry"
            style="display:grid;gap:var(--spacing-layout-lg);align-content:start;padding:var(--spacing-layout-md);background:var(--color-surface-primary);border-radius:var(--border-radius-lg)"
          >
            ${filterGroup('Typ masáže', ['Relaxační', 'Thajská', 'Sportovní', 'Lávové kameny'])}
            ${filterGroup('Pro koho', ['Pro jednoho', 'Pro páry'])}
            ${filterGroup('Termín', ['Online rezervace', 'Dnes', 'Tento víkend'])}
          </aside>
        </minis-sidebar-layout>
      </minis-container>
    </div>
  `,
};

// ─── Deal detail ─────────────────────────────────────────────────────────────

/** Placeholder photo in a given tint (no binary assets in the repo). */
const photo = (top: string, bottom: string) =>
  `data:image/svg+xml,${encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid slice">' +
      `<defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient></defs>` +
      '<rect width="400" height="300" fill="url(#g)"/>' +
      '<path d="M0 220 L110 150 L190 200 L290 120 L400 210 V300 H0Z" fill="rgba(0,0,0,.18)"/>' +
      '</svg>',
  )}`;

const text = (size: string, weight = 'regular', color = 'primary') =>
  `margin:0;font-family:var(--typography-font-family-sans);font-size:var(--typography-size-${size});font-weight:var(--typography-weight-${weight});color:var(--color-text-${color})`;

/** A content section card inside the main or sidebar column. */
const section = (body: unknown, faded = false) => html`
  <section
    style="display:flex;flex-direction:column;gap:var(--spacing-layout-sm);padding:var(--spacing-layout-lg);border-radius:var(--border-radius-xl);background:var(--color-surface-${faded ? 'faded' : 'primary'})"
  >
    ${body}
  </section>
`;

const moreDeals = [
  ['Wellness pobyt v Krkonoších s polopenzí', '3 290 Kč', '4 990 Kč', '34 %'],
  ['Romantický víkend v Českém ráji', '2 490 Kč', '3 590 Kč', '31 %'],
  ['Lázeňský pobyt v Luhačovicích', '4 190 Kč', '5 990 Kč', '30 %'],
  ['Horský hotel s privátní saunou', '2 890 Kč', '4 290 Kč', '33 %'],
];

/**
 * Deal detail, as the Figma `page template/deal detail`: header band,
 * breadcrumbs + save toggle, photo gallery, title, tabs band, then main +
 * sidebar (`<minis-sidebar-layout>`, sidebar on the **right**: price box and
 * widgets) and more deals in a carousel. See docs/ai-prompts/layouts/deal-detail.md.
 * Below 1008px the sidebar stacks under the main column.
 */
export const DealDetail: Story = {
  name: 'Deal detail',
  render: () => html`
    <div style="background:var(--color-background);min-height:100vh;padding-bottom:var(--spacing-layout-xl)">
      ${headerBand('Cestování')}

      <minis-container>
        <div
          style="display:flex;align-items:center;justify-content:space-between;gap:var(--spacing-layout-sm);padding:var(--spacing-layout-sm) 0"
        >
          <nav aria-label="Drobečková navigace" style="display:flex;flex-wrap:wrap;gap:var(--linear-sp-linear-2);${text('sm', 'regular', 'secondary')}">
            <a href="#" style="color:inherit;text-decoration:none">Slevomat</a><span aria-hidden="true">›</span>
            <a href="#" style="color:inherit;text-decoration:none">Cestování</a><span aria-hidden="true">›</span>
            <span style="color:var(--color-text-primary)">Hotel Marvelous</span>
          </nav>
          <minis-tag variant="toggle"><minis-icon slot="icon" name="heart"></minis-icon>Uložit</minis-tag>
        </div>
      </minis-container>

      <minis-container>
        <minis-card-grid variant="photogallery">
          <img src=${photo('#8fc3e6', '#dcefff')} alt="Hotel zvenku" />
          <img src=${photo('#c9b38f', '#f1e6d2')} alt="Pokoj" />
          <img src=${photo('#7fd0c8', '#d8f3ef')} alt="Bazén" />
          <img src=${photo('#d7a48a', '#f6e1d6')} alt="Restaurace" />
        </minis-card-grid>
      </minis-container>

      <minis-container>
        <h1
          style="margin:var(--spacing-layout-md) 0;font-family:var(--typography-font-family-sans);font-size:var(--typography-heading-xl-size);font-weight:var(--typography-weight-bold);color:var(--color-text-primary)"
        >
          Hotel Marvelous Spa &amp; Wellness ****
        </h1>
      </minis-container>

      <!-- Tabs always sit in a full-width band with border-subtle edges, like production's .navigation. -->
      <div
        style="background:var(--color-surface-primary);border-top:1px solid var(--navigation-border-color);border-bottom:1px solid var(--navigation-border-color)"
      >
        <minis-container>
          <minis-navigation variant="tabs" aria-label="Části nabídky" style="--navigation-border-color:transparent">
            <minis-navigation-item active>Nabídka</minis-navigation-item>
            <minis-navigation-item>Hodnocení</minis-navigation-item>
            <minis-navigation-item>O hotelu</minis-navigation-item>
            <minis-navigation-item>Tipy na výlet</minis-navigation-item>
            <minis-navigation-item>Dotazy</minis-navigation-item>
          </minis-navigation>
        </minis-container>
      </div>

      <minis-container style="display:block;margin-top:var(--spacing-layout-lg)">
        <minis-sidebar-layout>
          <main style="display:flex;flex-direction:column;gap:var(--spacing-layout-md)">
            ${section(html`
              <h2 style=${text('xl', 'bold')}>3 dny pro 2 osoby s polopenzí a neomezeným wellness</h2>
              <p style=${text('md')}>
                Pobyt v hotelu na kraji lázeňského parku: snídaně formou bufetu, večeře o třech chodech a
                celodenní vstup do wellness s bazénem a saunovým světem.
              </p>
            `)}
            ${section(
              html`
                <h2 style=${text('lg', 'bold')}>Co je v ceně</h2>
                <ul style="${text('md')};padding-left:1.25em;display:grid;gap:var(--linear-sp-linear-2)">
                  <li>Ubytování ve dvoulůžkovém pokoji</li>
                  <li>Polopenze</li>
                  <li>Neomezený vstup do wellness</li>
                  <li>Parkování u hotelu</li>
                </ul>
              `,
              true,
            )}
          </main>
          <aside slot="sidebar" aria-label="Cena a rezervace" style="display:flex;flex-direction:column;gap:var(--spacing-layout-md)">
            ${section(html`
              <p style=${text('sm', 'regular', 'secondary')}>Cena za 2 osoby / 2 noci</p>
              <p style=${text('2xl', 'bold')}>3 290 Kč</p>
              <p style="${text('sm', 'regular', 'secondary')};text-decoration:line-through">4 990 Kč</p>
              <minis-button variant="cta-buy" size="lg">Koupit</minis-button>
            `)}
            ${section(
              html`
                <h2 style=${text('md', 'bold')}>Kde to je</h2>
                <p style=${text('sm')}>Lázeňská 12, Luhačovice</p>
              `,
              true,
            )}
          </aside>
        </minis-sidebar-layout>
      </minis-container>

      <minis-container style="display:block;margin-top:var(--spacing-layout-xl)">
        <h2 style="${text('xl', 'bold')};margin-bottom:var(--spacing-layout-md)">Mohlo by se vám líbit</h2>
        <!-- More deals: a swipeable row of carousel Deal Cards (Figma card grid/carousel has no code component yet). -->
        <div
          role="list"
          style="display:grid;grid-auto-flow:column;grid-auto-columns:minmax(244px,288px);gap:var(--spacing-layout-md);overflow-x:auto;scroll-snap-type:x mandatory;padding-bottom:var(--linear-sp-linear-2)"
        >
          ${moreDeals.map(
            ([title, price, original, sale], i) => html`
              <minis-deal-card role="listitem" usage="carousel" href="#" style="scroll-snap-align:start">
                <img slot="image" src=${photo(['#8fc3e6', '#c9b38f', '#7fd0c8', '#d7a48a'][i], '#f3f5f7')} alt="" />
                <span slot="title">${title}</span>
                <minis-sale-label slot="labels">${sale}</minis-sale-label>
                <minis-price-label slot="labels">${price}<s slot="original">${original}</s></minis-price-label>
              </minis-deal-card>
            `,
          )}
        </div>
      </minis-container>
    </div>
  `,
};
