// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── Sale Label (beta) ────────────────────────────────────────────────────────
// Figma "_Sale Label" set (hidden, Deal Card only) (6567:429) in MiniS DS, page ↳ Banners, Cards.
// `Content` maps to which slots are filled; `Size` is `sm | md` (question 9).
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6567-429',
  {
    props: {
      size: figma.enum('Size', { sm: 'sm', md: 'md' }),
    },
    example: ({ size }) => html`
      <minis-sale-label size=${size}>
        Až 30 %
        <span slot="detail">Koupit do 23:12:22</span>
      </minis-sale-label>
    `,
  },
);
