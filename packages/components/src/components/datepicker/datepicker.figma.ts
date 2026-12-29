// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── date field ────────────────────────────────────────────────────────────────
// Figma "date field" component set (📁 Inputs page) → <minis-datepicker>.
// Variants: Size (md | lg) × State (Default | Filled | Hover | Focus | Error | Disabled | Readonly | Loading).
// Hover and Focus are browser states. What opens is the Figma set "date picker" (7061:2828), part of this element.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7061-1724',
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
      <minis-datepicker
        name="date"
        size=${size}
        label=${label}
        description=${description}
        error=${error}
        ?disabled=${disabled}
        ?readonly=${readonly}
        ?loading=${loading}
      ></minis-datepicker>
    `,
  },
);

// ── calendar ──────────────────────────────────────────────────────────────────
// Figma "calendar" component set → <minis-calendar>, the part both date components share.
// Variants: Header (title | selects) × Selection (none | day | range | preview).
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=7060-1898',
  {
    props: {
      yearSelect: figma.enum('Header', { selects: true }),
      value: figma.enum('Selection', { day: '2027-01-14' }),
      start: figma.enum('Selection', { range: '2027-01-12', preview: '2027-01-12' }),
      end: figma.enum('Selection', { range: '2027-01-21' }),
      picking: figma.enum('Selection', { preview: 'end' }),
    },
    example: ({ yearSelect, value, start, end, picking }) => html`
      <minis-calendar
        value=${value}
        start=${start}
        end=${end}
        picking=${picking}
        ?year-select=${yearSelect}
      ></minis-calendar>
    `,
  },
);
