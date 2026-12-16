// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── stepper ───────────────────────────────────────────────────────────────────
// Figma "stepper" component set (📁 Inputs page) → <minis-stepper>.
// Variants: State (default | at-min | at-max | disabled) × Layout (stacked | one-line).
// at-min / at-max are not attributes — they follow from value vs. min / max,
// so the example sets value to the limit.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-1666',
  {
    props: {
      layout: figma.enum('Layout', { stacked: 'stacked', 'one-line': 'one-line' }),
      label: figma.string('Label'),
      value: figma.enum('State', { default: '2', 'at-min': '1', 'at-max': '5', disabled: '2' }),
      disabled: figma.enum('State', { disabled: true }),
    },
    example: ({ layout, label, value, disabled }) => html`
      <minis-stepper
        layout=${layout}
        label=${label}
        value=${value}
        min="1"
        max="5"
        ?disabled=${disabled}
      ></minis-stepper>
    `,
  },
);
