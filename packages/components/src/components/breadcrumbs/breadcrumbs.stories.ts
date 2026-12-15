import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './breadcrumbs.js';
import '../container/container.js';
import '../tag/tag.js';
import '@minis/icons';

const meta: Meta = {
  title: 'Components/Navigations/Breadcrumbs',
  component: 'minis-breadcrumbs',
  tags: ['autodocs'],
  // Container-query component: no decorator padding, real iframe width only.
  parameters: {
    layout: 'fullscreen',
    docs: {
      description: {
        component: `<p>The trail from the home page to the current page — production's deal detail and listing pages.
Items are <code>&lt;minis-breadcrumbs-item&gt;</code>: a link when <code>href</code> is set; the last item is the
current page, plain text with <code>aria-current="page"</code>.</p>
<ul>
  <li><strong>Below desktop</strong> (the breadcrumbs narrower than 944px, i.e. a viewport under 1008px) the trail stays on one
  line and scrolls sideways, running into the container padding. It starts scrolled to the end, so the current
  page shows; edges with more to scroll fade into the page background.</li>
  <li><strong>Desktop</strong> — the trail wraps.</li>
  <li>The <code>action</code> slot holds a trailing control, such as the save toggle on a deal detail.</li>
</ul>
<p>Colours follow production in both modes: items <code>#000</code> / grey-90 in dark, chevrons grey-50 / grey-70.</p>`,
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const toggleHeart = (e: Event) => {
  const tag = e.currentTarget as HTMLElement & { pressed: boolean };
  const icon = tag.querySelector('minis-icon');
  icon?.setAttribute('name', tag.pressed ? 'heart-fill' : 'heart');
  const label = tag.querySelector('.label');
  if (label) label.textContent = tag.pressed ? 'Uloženo' : 'Uložit';
};

const page = (content: unknown) => html`
  <div style="background:var(--color-background);padding-block:var(--spacing-layout-md)">
    <minis-container>${content}</minis-container>
  </div>
`;

export const Default: Story = {
  render: () =>
    page(html`
      <minis-breadcrumbs>
        <minis-breadcrumbs-item href="#">Cestování</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="#">Wellness pobyty</minis-breadcrumbs-item>
        <minis-breadcrumbs-item>Hotel Marvelous</minis-breadcrumbs-item>
      </minis-breadcrumbs>
    `),
};

/** Deal detail row: breadcrumbs on the left, the save toggle on the right (`action` slot). */
export const WithSaveToggle: Story = {
  name: 'With save toggle',
  render: () =>
    page(html`
      <minis-breadcrumbs>
        <minis-breadcrumbs-item href="#">Cestování</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="#">Wellness pobyty</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="#">Česká republika</minis-breadcrumbs-item>
        <minis-breadcrumbs-item>Krkonoše</minis-breadcrumbs-item>
        <minis-tag slot="action" variant="toggle" in-color @toggle=${toggleHeart}>
          <minis-icon slot="icon" name="heart"></minis-icon><span class="label">Uložit</span>
        </minis-tag>
      </minis-breadcrumbs>
    `),
};

/** A long trail. Narrow the viewport (mobile preset) to see it scroll, start at the end and fade at the edges. */
export const LongTrail: Story = {
  name: 'Long trail (scrolls below desktop)',
  render: () =>
    page(html`
      <minis-breadcrumbs>
        <minis-breadcrumbs-item href="#">Cestování</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="#">Pobyty v zahraničí</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="#">Rakousko</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="#">Tyrolsko</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="#">Horské pobyty s polopenzí</minis-breadcrumbs-item>
        <minis-breadcrumbs-item href="#">Wellness a lázně</minis-breadcrumbs-item>
        <minis-breadcrumbs-item>Alpský hotel Edelweiss ****</minis-breadcrumbs-item>
      </minis-breadcrumbs>
    `),
};
