// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── Deal Card (beta) ─────────────────────────────────────────────────────────
// Figma set "Deal Card" (5495:768). `Card usage` → `usage`. The `Content` axis
// (Desktop / Mobile / Carousel HP / Carousel Vypis) has no attribute: list
// density is a container query, and the carousels differ only in width.
// `Type` has no attribute either — it is which label components are slotted.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-768',
  {
    props: {
      usage: figma.enum('Card usage', {
        list: 'list',
        carousel: 'carousel',
      }),
    },
    example: ({ usage }) => html`
      <minis-deal-card usage=${usage} href="/deal/123">
        <img slot="image" src="deal.webp" alt="" />
        <minis-tag slot="action" variant="toggle" icon-only in-color aria-label="Přidat do oblíbených">
          <minis-icon slot="icon" name="heart"></minis-icon>
        </minis-tag>
        <span slot="title">Moderní resort v polských Beskydech s jídlem a wellness</span>
        <span slot="variants">3 varianty nabídky</span>
        <span slot="rating">Skvělé 4,7 / 5 (657 hodnocení)</span>
        <minis-sale-label slot="labels">- 8 %</minis-sale-label>
        <minis-price-label slot="labels">
          2 190 Kč
          <s slot="original">2 390 Kč</s>
          <span slot="stay">1 noc / 2 os.</span>
          <span slot="stay-short">1 noc</span>
        </minis-price-label>
        <span slot="provider">Vislow Resort</span>
        <span slot="location">Wisła - Polsko</span>
        <span slot="distance">cca 90 km / 1 h 15 min</span>
        <minis-tag slot="features" variant="clickable">Platba na zálohu</minis-tag>
      </minis-deal-card>
    `,
  },
);
