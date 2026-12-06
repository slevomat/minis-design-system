import { css } from 'lit';

export const illustrationStyles = css`
  :host {
    /* xl 224 · lg 120 · md 96 · sm 64 — the in-app sizes from the illustration rules */
    --_size: var(--illustration-size, 96px);
    display: inline-block;
    inline-size: var(--_size);
    line-height: 0;
    vertical-align: middle;
  }

  :host([size='xl']) { --_size: var(--illustration-size, 224px); }
  :host([size='lg']) { --_size: var(--illustration-size, 120px); }
  :host([size='md']) { --_size: var(--illustration-size, 96px); }
  :host([size='sm']) { --_size: var(--illustration-size, 64px); }

  :host([hidden]) { display: none; }

  svg {
    display: block;
    inline-size: 100%;
    block-size: auto;
    /* a few pieces reach past their 400 × 400 frame in Figma too (lock, no-internet) */
    overflow: visible;
  }

  .tint-yellow { --_cog: var(--illustration-cog-color, var(--color-yellow-95)); }
  .tint-blue { --_cog: var(--illustration-cog-color, var(--color-blue-95)); }
  .tint-red { --_cog: var(--illustration-cog-color, var(--color-red-95)); }
  .tint-green { --_cog: var(--illustration-cog-color, var(--color-green-95)); }
`;
