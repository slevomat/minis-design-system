// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── search ────────────────────────────────────────────────────────────────────
// Figma "search" component set (📁 Inputs page) → <minis-search>.
// Variants: Size (md | lg) × State (Default | Filled | Focus | Error | Disabled) × Submit (false | true).
// Focus is a browser state, not an attribute. Filled sets a value, so the clear button shows.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6933-534',
  {
    props: {
      size: figma.enum('Size', { md: 'md', lg: 'lg' }),
      placeholder: figma.string('Placeholder'),
      submitLabel: figma.enum('Submit', { true: 'Vyhledat', false: undefined }),
      value: figma.enum('State', { Filled: 'Krkonoše', Error: 'K' }),
      error: figma.enum('State', { Error: 'Zadejte aspoň 2 znaky.' }),
      disabled: figma.enum('State', { Disabled: true }),
    },
    example: ({ size, placeholder, submitLabel, value, error, disabled }) => html`
      <minis-search
        label="Hledat"
        size=${size}
        placeholder=${placeholder}
        submit-label=${submitLabel}
        value=${value}
        error=${error}
        ?disabled=${disabled}
      ></minis-search>
    `,
  },
);
