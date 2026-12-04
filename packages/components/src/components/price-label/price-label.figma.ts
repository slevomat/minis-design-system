// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── Price Label (beta) ───────────────────────────────────────────────────────
// Figma "_Price Label" set (hidden, Deal Card only) (6567:492) in MiniS DS, page ↳ Banners, Cards.
// `Content` Price ↔ Sale = whether the `original` slot is filled;
// `Just Price` / `Just Sale` = no `stay` slot. `Highlight` / `Reverse` are not in v1.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6567-492',
  {
    variant: { Highlight: 'True', Reverse: 'False' },
    props: {
      size: figma.enum('Size', { sm: 'sm', md: 'md' }),
    },
    example: ({ size }) => html`
      <minis-price-label size=${size}>
        2 190 Kč
        <s slot="original">2 390 Kč</s>
        <span slot="stay">1 noc / 2 os.</span>
        <span slot="stay-short">1 noc</span>
      </minis-price-label>
    `,
  },
);
