// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── date range ────────────────────────────────────────────────────────────────
// Figma "date range" component set (📁 Inputs page) → <minis-date-range>.
// Variants: Size (md | lg) × State (Default | Filled | Active | Error | Disabled).
// Active is a browser state: the end the open calendar is setting. Built from two nested "date field" instances.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7061-2291',
  {
    props: {
      size: figma.enum('Size', { md: 'md', lg: 'lg' }),
      error: figma.enum('State', { Error: figma.string('Error') }),
      disabled: figma.enum('State', { Disabled: true }),
    },
    example: ({ size, error, disabled }) => html`
      <minis-date-range
        start-name="since"
        end-name="until"
        size=${size}
        error=${error}
        ?disabled=${disabled}
      ></minis-date-range>
    `,
  },
);
