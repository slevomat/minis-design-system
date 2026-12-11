import { LitElement, html } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import { sidebarLayoutStyles } from './sidebar-layout.styles.js';

export type SidebarPosition = 'right' | 'left';

/**
 * Mini*S Sidebar Layout
 *
 * The one main + sidebar rule of the layout guides (plan 030): a fluid main
 * column and a fixed 320px sidebar on the right (`--layout-sidebar-width`),
 * gap `--spacing-layout-lg`. It goes side by side from a 1008px viewport, and
 * only when its own width is at least 944px (what it gets inside a container
 * there); otherwise it stacks into one column, main first.
 *
 * `sidebar-position="left"` puts the sidebar on the left — the listing layout
 * of production's category pages (filters left, results right). The sidebar
 * then also comes first in the rendered order, so reading order, tab order and
 * the stacked order (sidebar above main) all follow what is seen.
 *
 * Put it inside `<minis-container>` (default or medium). It has no landmark
 * semantics of its own: slot `<main>` / `<aside>` elements as the page needs.
 *
 * @attr sidebar-position - `right` (default) | `left`. Maps to the Figma
 *   `Sidebar position` property.
 * @slot - Main column content.
 * @slot sidebar - Sidebar content (right column; below the main column when stacked).
 * @csspart main - The main column wrapper.
 * @csspart sidebar - The sidebar wrapper.
 *
 * @example
 * ```html
 * <minis-container>
 *   <minis-sidebar-layout>
 *     <article>Deal description</article>
 *     <aside slot="sidebar">Price box</aside>
 *   </minis-sidebar-layout>
 * </minis-container>
 *
 * <minis-container>
 *   <minis-sidebar-layout sidebar-position="left">
 *     <div>Result cards</div>
 *     <aside slot="sidebar" aria-label="Filtry">Filters</aside>
 *   </minis-sidebar-layout>
 * </minis-container>
 * ```
 */
@customElement('minis-sidebar-layout')
export class MinisSidebarLayout extends LitElement {
  static styles = sidebarLayoutStyles;

  /** Which side the sidebar sits on. `left` also renders it first (see above). */
  @property({ type: String, reflect: true, attribute: 'sidebar-position' })
  sidebarPosition: SidebarPosition = 'right';

  render() {
    const main = html`<div class="main" part="main"><slot></slot></div>`;
    const sidebar = html`<div class="sidebar" part="sidebar"><slot name="sidebar"></slot></div>`;
    // The shadow order is the flat-tree order: for `left` the sidebar goes
    // first, so reading/tab order and the stacked order match what is seen.
    return this.sidebarPosition === 'left'
      ? html`<div class="layout">${sidebar}${main}</div>`
      : html`<div class="layout">${main}${sidebar}</div>`;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'minis-sidebar-layout': MinisSidebarLayout;
  }
}
