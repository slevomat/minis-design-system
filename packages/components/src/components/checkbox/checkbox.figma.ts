// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── checkbox ──────────────────────────────────────────────────────────────────
// Figma "checkbox" component set (📁 Inputs page) → <minis-checkbox>.
// Variants: Selected (Unchecked | Checked | Indeterminate) × State (Default | Hover | Disabled).
// Hover is an interaction state — no attribute.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=4192-5150',
  {
    props: {
      checked: figma.enum('Selected', { Checked: true }),
      indeterminate: figma.enum('Selected', { Indeterminate: true }),
      disabled: figma.enum('State', { Disabled: true }),
    },
    example: ({ checked, indeterminate, disabled }) => html`
      <minis-checkbox
        ?checked=${checked}
        ?indeterminate=${indeterminate}
        ?disabled=${disabled}
      >
        Souhlasím s podmínkami
      </minis-checkbox>
    `,
  },
);
