import { css } from 'lit';

/*
 * Breadcrumbs — mirrors production's .breadcrumb (app/stylus/components/_breadcrumb.styl):
 * one line that scrolls sideways below desktop, running into the container padding,
 * with fades on the edges that have more to scroll; wraps from desktop up.
 */
export const breadcrumbsStyles = css`
  :host {
    display: flex;
    align-items: center;
    gap: var(--breadcrumbs-gap, 8px);
    min-width: 0;
    container: breadcrumbs / inline-size;
    font-family: var(--typography-font-family-sans, Inter, sans-serif);
  }

  nav {
    position: relative;
    flex: 1 1 auto;
    min-width: 0;
  }

  .scroller {
    display: flex;
    align-items: center;
    overflow-x: auto;
    white-space: nowrap;
    /* Bleed into the container padding so the line scrolls edge to edge. */
    margin-inline: calc(-1 * var(--breadcrumbs-bleed, 8px));
    padding-inline: var(--breadcrumbs-bleed, 8px);
    scrollbar-width: none;
  }

  .scroller::-webkit-scrollbar {
    display: none;
  }

  /* With a trailing action the right edge stays inside the container. */
  :host([has-action]) .scroller {
    margin-inline-end: 0;
    padding-inline-end: 0;
  }

  .fade {
    position: absolute;
    top: 0;
    bottom: 0;
    z-index: 1;
    width: var(--linear-sp-linear-6, 24px);
    pointer-events: none;
    opacity: 0;
    transition: opacity 0.2s linear;
  }

  .fade--start {
    left: calc(-1 * var(--breadcrumbs-bleed, 8px));
    background: linear-gradient(90deg, var(--breadcrumbs-fade, #fff), transparent);
  }

  .fade--end {
    right: calc(-1 * var(--breadcrumbs-bleed, 8px));
    background: linear-gradient(-90deg, var(--breadcrumbs-fade, #fff), transparent);
  }

  :host([has-action]) .fade--end {
    right: 0;
  }

  .fade.visible {
    opacity: 1;
  }

  .action {
    display: flex;
    flex: none;
    align-items: center;
    margin-inline-start: auto;
  }

  :host(:not([has-action])) .action {
    display: none;
  }

  /*
   * Desktop: wrap instead of scrolling, no bleed, no fades.
   * 944px = the lg breakpoint (1008px — production switches at +desktop())
   * minus 2 × 32px container padding. Hardcoded: custom properties can't be used in
   * @container conditions.
   */
  @container breadcrumbs (min-width: 944px) {
    .scroller {
      flex-wrap: wrap;
      overflow: visible;
      white-space: normal;
      margin-inline: 0;
      padding-inline: 0;
    }

    .fade {
      display: none;
    }
  }
`;

export const breadcrumbsItemStyles = css`
  :host {
    display: inline-flex;
    align-items: center;
    flex: none;
    font-family: var(--typography-font-family-sans, Inter, sans-serif);
    font-size: var(--typography-size-sm, 14px);
    font-weight: var(--typography-weight-regular, 400);
    line-height: var(--breadcrumbs-line-height, 24px);
    color: var(--breadcrumbs-text, currentColor);
  }

  .separator {
    display: inline-flex;
    margin-inline: var(--breadcrumbs-gap, 8px);
    color: var(--breadcrumbs-separator, currentColor);
    --minis-icon-size: var(--breadcrumbs-separator-size, 10px);
  }

  :host([first]) .separator {
    display: none;
  }

  .label {
    padding-block: var(--breadcrumbs-item-padding-y, 12px);
    color: inherit;
    text-decoration: none;
  }

  a.label:hover,
  a.label:focus-visible {
    text-decoration: underline;
  }

  a.label:focus-visible {
    outline: 2px solid var(--color-border-focus, #3daee9);
    outline-offset: -2px;
    border-radius: var(--border-radius-sm, 4px);
  }
`;
