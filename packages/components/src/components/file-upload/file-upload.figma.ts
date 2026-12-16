// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── file upload ──────────────────────────────────────────────────────────────
// Figma component set "file upload" on the 📁 Inputs page.
// State = default | hover | drag-over | with files | uploading | error.
// Hover, drag-over, uploading and error are runtime states — the markup is the
// same; the app drives progress with setProgress() / setDone() / setError().
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-500',
  {
    props: {
      label: figma.string('Label'),
      hint: figma.string('Hint'),
    },
    example: ({ label, hint }) => html`
      <minis-file-upload
        name="photos"
        accept="image/jpeg,image/png,image/heic,image/webp"
        multiple
        max-files="6"
        label=${label}
      >
        <span slot="hint">${hint}</span>
      </minis-file-upload>
    `,
  },
);
