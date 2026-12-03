// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── Sale Label (beta) ────────────────────────────────────────────────────────
// Figma "_Sale Label" lives in a Slevomat team library, not in MiniS DS (the
// Deal Card uses it as a remote instance). TODO: replace the URL below with
// the set in its source file once that file is known (plan 002, question 11).
// Until then this points at the Deal Card set so `figma:parse` stays valid.
// `Content` maps to which slots are filled; `Size` is `sm | md` (question 9).
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-768',
  {
    variant: { 'Card usage': 'list' },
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
