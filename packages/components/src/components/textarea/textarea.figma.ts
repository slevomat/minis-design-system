// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── textarea ──────────────────────────────────────────────────────────────────
// Figma "textarea" component set (📁 Inputs page) → <minis-textarea>.
// Variants: Size (md | lg) × State (Default | Hover | Focus | Error | Disabled | Readonly | Loading)
// × Counter (on | off). Hover and Focus are interaction states — no attribute.
// Counter on = a `maxlength` in code (the Figma counter text is an example "120/500").
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6929-1053',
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
      maxlength: figma.enum('Counter', { on: '500' }),
      error: figma.enum('State', { Error: figma.string('Error') }),
      disabled: figma.enum('State', { Disabled: true }),
      readonly: figma.enum('State', { Readonly: true }),
      loading: figma.enum('State', { Loading: true }),
    },
    example: ({ size, label, description, value, maxlength, error, disabled, readonly, loading }) => html`
      <minis-textarea
        size=${size}
        label=${label}
        description=${description}
        value=${value}
        maxlength=${maxlength}
        rows="4"
        autoresize
        error=${error}
        ?disabled=${disabled}
        ?readonly=${readonly}
        ?loading=${loading}
      ></minis-textarea>
    `,
  },
);
