// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── phone input ───────────────────────────────────────────────────────────────
// Figma "phone input" component set (📁 Inputs page) → <minis-phone-input>.
// Variants: Size (md | lg) × State (Default | Hover | Focus | Error | Disabled | Readonly | Loading).
// Built from a nested `select` (prefix) and `input` (number) instance.
// Hover and Focus are interaction states — no attribute. Error maps to the `error` message.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7053-1963',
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
      error: figma.enum('State', { Error: figma.string('Error') }),
      disabled: figma.enum('State', { Disabled: true }),
      readonly: figma.enum('State', { Readonly: true }),
      loading: figma.enum('State', { Loading: true }),
    },
    example: ({ size, label, description, error, disabled, readonly, loading }) => html`
      <minis-phone-input
        name="phone"
        size=${size}
        label=${label}
        description=${description}
        error=${error}
        ?disabled=${disabled}
        ?readonly=${readonly}
        ?loading=${loading}
      ></minis-phone-input>
    `,
  },
);
