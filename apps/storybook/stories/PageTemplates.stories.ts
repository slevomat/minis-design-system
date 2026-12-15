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

/** Text stand-in for the Slevomat logo (the real SVG lives in the Topbar stories). */
const logo = html`<span
  slot="logo"
  style="font-family:var(--typography-font-family-sans);font-weight:var(--typography-weight-bold);font-size:var(--typography-size-lg);letter-spacing:.04em;color:var(--color-text-accent-link,#00b2e5)"
  >SLEVOMAT</span
>`;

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
      <div style="background:var(--color-surface-primary);border-bottom:1px solid var(--color-separator)">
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
          <minis-navigation variant="main-nav" aria-label="Hlavní menu">
            <minis-navigation-item>Cestování</minis-navigation-item>
            <minis-navigation-item>Zážitky a zábava</minis-navigation-item>
            <minis-navigation-item active>Krása a relax</minis-navigation-item>
            <minis-navigation-item>Restaurace a bary</minis-navigation-item>
            <minis-navigation-item>Zboží</minis-navigation-item>
            <minis-navigation-item>Dárky</minis-navigation-item>
          </minis-navigation>
        </minis-container>
      </div>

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
