import { css } from 'lit';

/**
 * <minis-file-upload> — production's "new" multiupload dropzone
 * (slevomat `components/_multiupload-new.styl`, KSS `Selection.multiupload`),
 * every value bound to the nearest Mini*S token. Differences are listed in
 * docs/ai-prompts/components/file-upload.md.
 *
 * Layout switches use a container query on the component's own width
 * (CSS custom properties can't be used in @container conditions):
 *   ≥ 408px (--breakpoint xs)  → 4-column thumbnail grid
 *   ≥ 600px (--breakpoint sm)  → 6 columns, "desktop" dropzone (min-height 240, padding 24 40),
 *                                full title text instead of the short one
 */
export const fileUploadStyles = css`
  :host {
    display: block;
    container-type: inline-size;
    font-family: var(--typography-font-family-sans);
    color: var(--color-text-primary);

    --_stroke: var(--color-border);                 /* #cbccce = grey-80 */
    --_stroke-drag: var(--color-border-focus);      /* #00b2e5 = blue-65 */
    --_focus: var(--color-text-accent-link);        /* blue-45 light / blue-65 dark */
    --_hover: color-mix(in srgb, var(--color-border-focus) 5%, transparent);
  }

  :host([hidden]) {
    display: none;
  }

  /* ── Dropzone ─────────────────────────────────────────────────────────── */

  .dropzone {
    position: relative;
    display: flex;
    box-sizing: border-box;
    border-radius: var(--border-radius-md);
    cursor: pointer;
    transition: background-color 0.3s;
  }

  /* The dashed border is an SVG rect, as in production (a CSS dashed border
     can't do 6/14 dashes). The stroke is centred on the edge, so half of the
     4px stroke is clipped — the visible line is 2px, like production. */
  .frame {
    position: absolute;
    inset: 0;
    width: 100%;
    height: 100%;
    overflow: hidden;
    border-radius: inherit;
    pointer-events: none;
  }

  .frame rect {
    fill: none;
    stroke: var(--_stroke);
    stroke-width: 4;
    stroke-dasharray: 6 14;
    stroke-linecap: square;
  }

  @media (hover: hover) {
    .dropzone:hover {
      background-color: var(--_hover);
    }
  }

  .dropzone:focus-within {
    outline: 3px dashed var(--_focus);
    outline-offset: 0;
  }

  .dropzone:focus-within .frame {
    display: none;
  }

  input[type='file'] {
    position: absolute;
    width: 1px;
    height: 1px;
    margin: -1px;
    padding: 0;
    overflow: hidden;
    clip: rect(0 0 0 0);
    border: 0;
    opacity: 0;
  }

  .content {
    position: relative;
    z-index: 1;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    width: 100%;
    max-width: 970px;
    margin: 0 auto;
    padding: var(--linear-sp-linear-4) var(--linear-sp-linear-10);  /* 16px 40px */
    text-align: center;
  }

  .title {
    display: flex;
    flex-direction: row;
    gap: var(--linear-sp-linear-2);   /* production 10px */
    justify-content: center;
    align-items: center;
    margin-bottom: var(--linear-sp-linear-1);
    font-size: var(--typography-size-md);
    line-height: var(--typography-body-md-line-height);
  }

  .title-icon {
    flex: none;
    width: 24px;
    height: 24px;
    color: var(--color-text-accent-link);
  }

  .action {
    color: var(--color-text-accent-link);
    font-weight: var(--typography-weight-bold);
  }

  .long {
    display: none;
  }

  .hint {
    color: var(--color-text-secondary);
    font-size: var(--typography-size-xs);  /* production 13px */
    line-height: var(--typography-body-sm-line-height);
  }

  .hint:not(.has-content) {
    display: none;
  }

  @container (min-width: 600px) {
    .content {
      min-height: 240px;
      padding: var(--linear-sp-linear-6) var(--linear-sp-linear-10);  /* 24px 40px */
    }
    .title {
      flex-direction: column;
      gap: var(--linear-sp-linear-3);
    }
    .title-icon {
      width: 32px;
      height: 32px;
    }
    .short {
      display: none;
    }
    .long {
      display: inline;
    }
  }

  /* ── Drag-over ────────────────────────────────────────────────────────── */

  .drop {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: none;
    justify-content: center;
    align-items: center;
    box-sizing: border-box;
    padding: var(--linear-sp-linear-4);
    border: 4px dashed var(--_stroke-drag);
    border-radius: var(--border-radius-md);
    background: var(--color-surface-primary);
    color: var(--color-text-accent-link);
    font-size: var(--typography-heading-md-size);
    font-weight: var(--typography-weight-bold);
    line-height: var(--typography-heading-md-line-height);
    text-align: center;
    pointer-events: none;
  }

  :host([dragging]) .drop {
    display: flex;
  }

  /* ── Disabled / full ──────────────────────────────────────────────────── */

  :host([disabled]) .dropzone,
  .dropzone.is-full {
    filter: grayscale(1);
    opacity: var(--input-disabled-opacity);
    cursor: not-allowed;
    pointer-events: none;
  }

  .single-full .dropzone {
    display: none;
  }

  .limit {
    display: none;
    margin: var(--linear-sp-linear-5) 0 0;   /* production 20px */
  }

  .limit.is-shown {
    display: block;
  }

  /* ── Errors ───────────────────────────────────────────────────────────── */

  .errors {
    display: flex;
    flex-direction: column;
    gap: var(--linear-sp-linear-1);
    margin-top: var(--linear-sp-linear-2);
  }

  .errors:empty {
    display: none;
  }

  .error {
    padding: var(--linear-sp-linear-1) var(--linear-sp-linear-2);
    border-radius: var(--border-radius-md);
    background: var(--color-feedback-error-light);   /* red-95 / dark surface-faded */
    color: var(--color-text-primary);
    font-size: var(--typography-size-sm);
    line-height: 18px;
    text-align: left;
  }

  /* ── Thumbnail grid ───────────────────────────────────────────────────── */

  .files {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: var(--linear-sp-linear-2);
    margin: var(--linear-sp-linear-5) 0 0;
    padding: 0;
    overflow: hidden;
    border-radius: var(--border-radius-md);
    list-style: none;
  }

  .files:empty {
    display: none;
  }

  .files.single {
    grid-template-columns: 200px;
    justify-content: center;
  }

  @container (min-width: 408px) {
    .files {
      grid-template-columns: repeat(4, 1fr);
    }
  }

  @container (min-width: 600px) {
    .files {
      grid-template-columns: repeat(6, 1fr);
    }
  }

  .file {
    position: relative;
    box-sizing: border-box;
    min-height: 90px;
    overflow: hidden;
    border: 1px solid var(--color-border-subtle);
    border-radius: var(--border-radius-md);
    background-color: var(--color-surface-faded);
  }

  @container (min-width: 408px) {
    .file {
      min-height: 70px;
    }
  }

  .files.single .file {
    min-height: 150px;
    aspect-ratio: 1 / 1;
  }

  .file-image {
    position: absolute;
    inset: 0;
    z-index: 1;
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  .file-placeholder {
    position: absolute;
    top: 50%;
    left: 50%;
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: var(--linear-sp-linear-1);
    max-width: calc(100% - 16px);
    color: var(--color-text-secondary);
    transform: translate(-50%, -50%);
  }

  .file-placeholder svg {
    width: 32px;
    height: 32px;
  }

  .file-name {
    max-width: 100%;
    overflow: hidden;
    font-size: var(--typography-size-2xs);
    line-height: 1.2;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  /* Progress overlay — fixed dark scrim over a photo, same in both modes */
  .overlay {
    position: absolute;
    inset: 0;
    z-index: 2;
    display: flex;
    flex-direction: column;
    gap: var(--linear-sp-linear-1);
    justify-content: center;
    align-items: center;
    padding: var(--linear-sp-linear-2);
    background-color: var(--color-black-a-black-a60);
  }

  .status {
    color: var(--color-core-white);
    font-size: var(--typography-size-sm);
    font-weight: var(--typography-weight-bold);
    white-space: nowrap;
  }

  .bar {
    display: flex;
    width: 100%;
    border-radius: var(--border-radius-md);
    background-color: var(--color-core-white);
  }

  .bar-step {
    height: 2px;
    border-radius: 0 var(--border-radius-sm) var(--border-radius-sm) 0;
    background-color: var(--color-interaction-primary-surface);  /* blue-45 */
    transition: width 0.2s linear;
  }

  /* Remove button — 48px hit area, 24px white cross-in-circle with a soft shadow */
  .remove {
    position: absolute;
    top: 0;
    right: 0;
    z-index: 3;
    display: flex;
    justify-content: flex-end;
    align-items: flex-start;
    width: 48px;
    height: 48px;
    margin: 0;
    padding: 6px;
    border: 0;
    border-radius: 0 var(--border-radius-md) 0 0;
    background: radial-gradient(circle at calc(100% - 18px) 18px, var(--color-black-a-black-a10) 0, transparent 18px);
    color: var(--color-core-white);
    cursor: pointer;
    filter: drop-shadow(0 0 8px rgb(0 0 0 / 0.4));
  }

  .remove svg {
    width: 24px;
    height: 24px;
  }

  .remove:focus-visible {
    outline: 2px solid var(--color-border-focus);
    outline-offset: -2px;
  }

  @media (prefers-reduced-motion: reduce) {
    .dropzone,
    .bar-step {
      transition: none;
    }
  }
`;
