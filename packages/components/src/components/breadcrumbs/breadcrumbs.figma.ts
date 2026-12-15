// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── breadcrumbs ───────────────────────────────────────────────────────────────
// Figma `breadcrumbs` (Navigations page) → <minis-breadcrumbs>.
// `Action` (boolean) shows the trailing save toggle, which goes in the `action` slot.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6898-1032',
  {
    props: {
      action: figma.boolean('Action', {
        true: html`<minis-tag slot="action" variant="toggle" in-color>
          <minis-icon slot="icon" name="heart"></minis-icon>Uložit
        </minis-tag>`,
        false: undefined,
      }),
    },
    example: ({ action }) => html`
      <minis-breadcrumbs>
        <minis-breadcrumbs-item href="/cestovani">Cestování</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="/cestovani/wellness">Wellness pobyty</minis-breadcrumbs-item>
        <minis-breadcrumbs-item>Hotel Marvelous</minis-breadcrumbs-item>
        ${action}
      </minis-breadcrumbs>
    `,
  },
);

// ── breadcrumbs-item ──────────────────────────────────────────────────────────
// Figma `breadcrumbs-item` (State = default | hover | current, Separator, Label)
// → <minis-breadcrumbs-item>. The parent sets `first` / `current` itself, so the
// Separator property and the current state have no attribute of their own: the
// last item without href is the current page.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6898-1031',
  {
    props: {
      label: figma.string('Label'),
      href: figma.enum('State', {
        default: '#',
        hover: '#',
        current: undefined,
      }),
    },
    example: ({ label, href }) => html`
      <minis-breadcrumbs-item href=${href}>${label}</minis-breadcrumbs-item>
    `,
  },
);
