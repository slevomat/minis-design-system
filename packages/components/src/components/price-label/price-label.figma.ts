// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── Price Label (beta) ───────────────────────────────────────────────────────
// Figma "_Price Label" lives in a Slevomat team library, not in MiniS DS.
// TODO: replace the URL with the set in its source file (plan 002, question 11).
// `Content` Price ↔ Sale = whether the `original` slot is filled;
// `Just Price` / `Just Sale` = no `stay` slot. `Highlight` / `Reverse` are not in v1.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-768',
  {
    variant: { 'Card usage': 'carousel' },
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
