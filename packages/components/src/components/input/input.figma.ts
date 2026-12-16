// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── input ─────────────────────────────────────────────────────────────────────
// Figma "input" component set (📁 Inputs page) → <minis-input>.
// Variants: Size (md | lg) × State (Default | Hover | Focus | Error | Disabled | Readonly | Loading)
// × Counter (off | on). Counter=on = `maxlength` + `counter` (the Figma text "24/55" is an example).
// Hover and Focus are interaction states — no attribute. Error maps to the `error` message.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-622',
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
      maxlength: figma.enum('Counter', { on: '55' }),
      counter: figma.enum('Counter', { on: true }),
      error: figma.enum('State', { Error: figma.string('Error') }),
      disabled: figma.enum('State', { Disabled: true }),
      readonly: figma.enum('State', { Readonly: true }),
      loading: figma.enum('State', { Loading: true }),
    },
    example: ({ size, label, description, value, maxlength, counter, error, disabled, readonly, loading }) => html`
      <minis-input
        size=${size}
        label=${label}
        description=${description}
        value=${value}
        maxlength=${maxlength}
        ?counter=${counter}
        error=${error}
        ?disabled=${disabled}
        ?readonly=${readonly}
        ?loading=${loading}
      ></minis-input>
    `,
  },
);
