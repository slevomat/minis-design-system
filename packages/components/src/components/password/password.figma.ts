// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── password ──────────────────────────────────────────────────────────────────
// Figma "password" component set (📁 Inputs page) → <minis-password>.
// Variants: Size (md | lg) × State (Default | Filled | Hover | Focus | Error | Disabled | Readonly | Loading) × Visible (false | true).
// Hover and Focus are browser states; "Caps Lock" shows by itself while typing. The value is never prefilled in markup.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7053-679',
  {
    props: {
      label: figma.string('Label'),
      size: figma.enum('Size', { md: 'md', lg: 'lg' }),
      visible: figma.enum('Visible', { true: true, false: false }),
      error: figma.enum('State', { Error: figma.string('Error') }),
      disabled: figma.enum('State', { Disabled: true }),
      readonly: figma.enum('State', { Readonly: true }),
      loading: figma.enum('State', { Loading: true }),
    },
    example: ({ label, size, visible, error, disabled, readonly, loading }) => html`
      <minis-password
        label=${label}
        name="password"
        size=${size}
        error=${error}
        ?visible=${visible}
        ?disabled=${disabled}
        ?readonly=${readonly}
        ?loading=${loading}
      ></minis-password>
    `,
  },
);
