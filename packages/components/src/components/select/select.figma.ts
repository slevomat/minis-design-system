// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── select ────────────────────────────────────────────────────────────────────
// Figma "select" component set (📁 Inputs page) → <minis-select>.
// Variants: Size (md | lg) × State (Default | Hover | Focus | Error | Disabled | Readonly | Loading)
//           × Placeholder (true | false — production's empty first option "Vyberte" vs a chosen value).
// Hover and Focus are interaction states — no attribute. Error maps to the `error` message.
// Options are light-DOM <option> children; Figma only shows the selected text.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-349',
  {
    props: {
      size: figma.enum('Size', { md: 'md', lg: 'lg' }),
      label: figma.boolean('Show label', {
        true: figma.string('Label'),
        false: undefined,
      }),
      description: figma.boolean('Show description', {
        true: figma.string('Description'),
        false: undefined,
      }),
      value: figma.string('Value'),
      placeholder: figma.boolean('Placeholder', { true: 'Vyberte', false: undefined }),
      error: figma.enum('State', { Error: figma.string('Error') }),
      disabled: figma.enum('State', { Disabled: true }),
      readonly: figma.enum('State', { Readonly: true }),
      loading: figma.enum('State', { Loading: true }),
    },
    example: ({ size, label, description, value, placeholder, error, disabled, readonly, loading }) => html`
      <minis-select
        size=${size}
        label=${label}
        description=${description}
        placeholder=${placeholder}
        error=${error}
        ?disabled=${disabled}
        ?readonly=${readonly}
        ?loading=${loading}
      >
        <option value="1">${value}</option>
      </minis-select>
    `,
  },
);
