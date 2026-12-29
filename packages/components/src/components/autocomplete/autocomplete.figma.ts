// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── autocomplete ──────────────────────────────────────────────────────────────
// Figma "autocomplete" component set (📁 Inputs page) → <minis-autocomplete>.
// Variants: Variant (input | search) × Size (md | lg). The set shows the field with its panel open;
// the panel and its rows (sets "autocomplete panel", "autocomplete option") are rendered by the component.
// Suggestions are set from script: `field.items = […]` or `field.load = (query, { signal }) => …`.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7065-3472',
  {
    props: {
      variant: figma.enum('Variant', { input: 'input', search: 'search' }),
      size: figma.enum('Size', { md: 'md', lg: 'lg' }),
    },
    example: ({ variant, size }) => html`
      <minis-autocomplete
        label="Lokalita"
        name="locality"
        variant=${variant}
        size=${size}
      ></minis-autocomplete>
    `,
  },
);
