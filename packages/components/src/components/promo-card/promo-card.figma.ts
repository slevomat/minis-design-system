// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// ── Promo Card (beta) ────────────────────────────────────────────────────────
// Figma set "Promo Card" (5495:409). `Width` (wide | narrow) has no attribute:
// in code it is the card's 400px container query. Figma has the pink badge
// only, which is the default `theme`.
figma.connect(
  'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5495-409',
  {
    props: {},
    example: () => html`
      <minis-promo-card href="/kampan/last-minute">
        <img slot="image" src="campaign.webp" alt="" />
        <span slot="headline">Last minute<br />pobyty<br />se slevou</span>
        <span slot="title">Klikněte a jeďte třeba hned. Tady mají volno.</span>
        <span slot="description">Prázdný diář? Užijte si spontánní únik z každodenní rutiny.</span>
      </minis-promo-card>
    `,
  },
);
