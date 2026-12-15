import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './topbar.js';
import '../button/button.js';
import '../tag/tag.js';
import '@minis/icons';

const meta: Meta = {
  title: 'Components/Topbar',
  component: 'minis-topbar',
  tags: ['autodocs'],
  argTypes: {
    variant: {
      control: 'select',
      options: ['web', 'vibe-apps'],
      description: 'Where the header is used — Slevomat website or a vibe-coded app',
    },
    'app-name': {
      control: 'text',
      description: 'App name shown next to the logo (vibe-apps variant only)',
    },
  },
  args: {
    variant: 'web',
    'app-name': 'My app',
  },
  parameters: {
    docs: {
      description: {
        component: '<a href="https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=5156-9287" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4"><svg width="13" height="13" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><path d="M10 57c5.523 0 10-4.477 10-10v-10H10c-5.523 0-10 4.477-10 10s4.477 10 10 10z" fill="#0ACF83"/><path d="M0 29c0-5.523 4.477-10 10-10h10v20H10C4.477 39 0 34.523 0 29z" fill="#A259FF"/><path d="M0 10C0 4.477 4.477 0 10 0h10v20H10C4.477 20 0 15.523 0 10z" fill="#F24E1E"/><path d="M20 0h10c5.523 0 10 4.477 10 10s-4.477 10-10 10H20V0z" fill="#FF7262"/><path d="M40 29c0 5.523-4.477 10-10 10s-10-4.477-10-10 4.477-10 10-10 10 4.477 10 10z" fill="#1ABCFE"/></svg> Open in Figma ↗</a>\n<p>The top bar is meant to be used at the top of any Slevomat web page or vibe-coded app — both purposes have their own variant. It sits above <code>&lt;minis-navigation&gt;</code> and <code>&lt;minis-page-header&gt;</code>.</p>\n<ul>\n  <li><strong><code>variant="web"</code></strong> (default) — the Slevomat website header: logo, optional search, and action buttons (shortcuts, account, cart) on the right.</li>\n  <li><strong><code>variant="vibe-apps"</code></strong> — the header for vibe-coded apps and prototypes: logo left with the app\'s own name (<code>app-name</code>) beside it, and optional app-level actions on the right — typically a toggle group of icon-only <code>&lt;minis-tag variant="toggle"&gt;</code>. No search.</li>\n</ul>\n<p><strong>Slots:</strong> <code>logo</code> (left, max-height 30px), <code>search</code> (<code>web</code> only — the design system has no input component yet, so slot your own; the slot reserves no width while empty), <code>actions</code> (right — buttons on <code>web</code>, a toggle group on <code>vibe-apps</code>).</p>\n<p><strong>Not done yet</strong> (Figma roadmap): the <code>web</code> variant is not yet fully aligned with production, and there are no breakpoint variants — both variants are desktop layouts.</p>\n<p><strong>Placement:</strong> the topbar is layout-neutral — no background, no max-width of its own. Put it inside <code>&lt;minis-container&gt;</code> (or your own full-bleed white band) to get the page\'s 1240px measure and responsive padding.</p>',
      },
    },
  },
};

export default meta;
type Story = StoryObj;

const slevomatLogo = html`
  <svg slot="logo" width="124" height="30" viewBox="0 0 124 30" fill="none" xmlns="http://www.w3.org/2000/svg">
    <g clip-path="url(#clip0)">
    <g clip-path="url(#clip1)">
    <path fill-rule="evenodd" clip-rule="evenodd" d="M28.7813 9.46644C29.6118 10.336 30.1652 11.4327 30.3713 12.6174V12.6213C30.5746 13.7815 30.4374 14.9757 29.9764 16.0597L29.8951 16.2552L27.0616 16.7584C26.9829 17.3054 26.8628 17.8456 26.7026 18.3745L29.0271 20.011V20.219C29.0051 21.4229 28.6244 22.5928 27.9335 23.579C27.2628 24.5441 26.3242 25.2916 25.2335 25.7293L25.0371 25.8077L21.1922 23.1039L21.6258 22.7777C21.8726 22.5939 22.1145 22.3897 22.3487 22.1777L22.58 21.9648L25.2026 23.8103C25.7333 23.4923 26.1889 23.0631 26.5381 22.5522C26.8872 22.0414 27.1216 21.461 27.2251 20.851L24.6277 19.0219L24.7439 18.7316C25.154 17.7341 25.3897 16.6735 25.4406 15.5961V15.2506L25.7958 15.2197L28.609 14.7213C28.7582 14.1308 28.781 13.5154 28.6758 12.9155C28.5689 12.2938 28.3242 11.7039 27.9597 11.189L24.8387 11.7426L24.7168 11.4523C24.3009 10.4529 23.7155 9.53293 22.9864 8.7329L22.7755 8.50064L24.619 5.87128C24.3098 5.34879 23.8932 4.89789 23.3968 4.54838C22.8811 4.18847 22.2927 3.946 21.6732 3.83806L19.8519 6.45193L19.5626 6.33483C18.5682 5.92505 17.511 5.68873 16.4368 5.63612L16.1242 5.62064L15.5697 2.45322C14.9712 2.30129 14.347 2.28084 13.7399 2.39327C13.1328 2.5057 12.5572 2.74835 12.0529 3.10451L12.6045 6.24386L12.3142 6.3658C12.0249 6.48767 11.742 6.62397 11.4664 6.77419L10.9903 7.03257L10.1813 2.42612L10.3332 2.28096C11.1882 1.45746 12.267 0.904315 13.4347 0.690706C14.6024 0.477096 15.8072 0.612504 16.8984 1.07999L17.0939 1.16225L17.5932 4.01128C18.1384 4.09051 18.6767 4.21118 19.2035 4.37225L20.8332 2.03709H21.0403C22.2397 2.05989 23.4046 2.44256 24.3839 3.13548C25.3469 3.81151 26.0914 4.75439 26.5255 5.84806L26.6029 6.04354L24.9509 8.41064C25.2868 8.85386 25.58 9.31354 25.8413 9.80709L28.6351 9.31354L28.7813 9.46644ZM21.4274 12.0687C22.0279 13.1594 22.2954 14.4023 22.1968 15.6435C22.1842 15.8371 22.1609 16.0306 22.1271 16.2174C22.0612 16.6133 21.9561 17.0016 21.8135 17.3768C21.376 18.5459 20.603 19.5599 19.5916 20.2916C19.4066 20.4269 19.214 20.5517 19.0148 20.6652C17.7644 21.3853 16.3051 21.6557 14.8797 21.4316C14.6295 21.3918 14.3817 21.3382 14.1374 21.271C13.3273 21.0451 12.57 20.6609 11.9094 20.1405C11.2487 19.62 10.6979 18.9738 10.2887 18.239C9.84227 17.4366 9.5748 16.547 9.50464 15.6314C9.43448 14.7159 9.56329 13.7959 9.88224 12.9348C10.3335 11.7114 11.1501 10.6563 12.2213 9.91257C12.5521 9.68104 12.9047 9.48236 13.2742 9.31935C14.2789 8.87316 15.3826 8.69639 16.4764 8.80645C16.6526 8.82386 16.8326 8.84999 17.0058 8.87999C17.2264 8.91967 17.4422 8.96999 17.6522 9.0329C19.2601 9.51006 20.6157 10.6005 21.4264 12.0687H21.4274ZM14.1239 17.5829C14.1577 17.61 14.1974 17.6361 14.2342 17.6603L14.2371 17.6564C14.7209 17.9826 15.3006 18.1693 15.9229 18.1693C16.07 18.1693 16.2132 18.1597 16.3564 18.1403L16.3661 18.1384C16.4164 18.1316 16.4697 18.1258 16.52 18.1132C17.277 17.9621 17.9474 17.5268 18.3935 16.8968L18.4255 16.8503C18.8651 16.2083 19.0395 15.4212 18.9122 14.6535C18.7842 13.8719 18.3561 13.1712 17.719 12.7006L17.6493 12.6523C17.1427 12.2971 16.5387 12.1072 15.92 12.1084C15.7564 12.1084 15.6006 12.1181 15.4439 12.1452L15.4303 12.1471L15.4148 12.15L15.3868 12.1548C14.6305 12.2888 13.9537 12.7058 13.4939 13.321C13.4677 13.3577 13.4406 13.3945 13.4145 13.4352C12.964 14.0921 12.7927 14.901 12.9384 15.6842C13.0755 16.4457 13.4999 17.1254 14.1239 17.5829ZM3.94127 19.5687C4.58459 19.5687 5.20156 19.3131 5.65646 18.8582C6.11136 18.4034 6.36692 17.7864 6.36692 17.1431C6.36692 16.4997 6.11136 15.8828 5.65646 15.4279C5.20156 14.973 4.58459 14.7174 3.94127 14.7174C3.29795 14.7174 2.68098 14.973 2.22608 15.4279C1.77118 15.8828 1.51563 16.4997 1.51562 17.1431C1.51563 17.7864 1.77118 18.4034 2.22608 18.8582C2.68098 19.3131 3.29795 19.5687 3.94127 19.5687ZM11.3319 24.9697C11.3319 25.2882 11.2692 25.6036 11.1473 25.8979C11.0254 26.1922 10.8467 26.4596 10.6215 26.6849C10.3962 26.9101 10.1288 27.0888 9.83452 27.2107C9.54023 27.3326 9.22481 27.3953 8.90627 27.3953C8.58773 27.3953 8.27231 27.3326 7.97802 27.2107C7.68372 27.0888 7.41632 26.9101 7.19108 26.6849C6.96584 26.4596 6.78717 26.1922 6.66527 25.8979C6.54337 25.6036 6.48063 25.2882 6.48063 24.9697C6.48063 24.3263 6.73618 23.7094 7.19108 23.2545C7.64598 22.7996 8.26295 22.544 8.90627 22.544C9.54959 22.544 10.1666 22.7996 10.6215 23.2545C11.0764 23.7094 11.3319 24.3263 11.3319 24.9697ZM17.9358 29.4116C18.5791 29.4116 19.1961 29.156 19.651 28.7012C20.1059 28.2463 20.3614 27.6293 20.3614 26.986C20.3614 26.3426 20.1059 25.7257 19.651 25.2708C19.1961 24.8159 18.5791 24.5603 17.9358 24.5603C17.2925 24.5603 16.6755 24.8159 16.2206 25.2708C15.7657 25.7257 15.5101 26.3426 15.5101 26.986C15.5101 27.6293 15.7657 28.2463 16.2206 28.7012C16.6755 29.156 17.2925 29.4116 17.9358 29.4116ZM8.47998 8.13096C8.47998 8.77428 8.22442 9.39125 7.76953 9.84615C7.31463 10.301 6.69766 10.5566 6.05433 10.5566C5.41101 10.5566 4.79404 10.301 4.33914 9.84615C3.88425 9.39125 3.62869 8.77428 3.62869 8.13096C3.62869 7.48764 3.88425 6.87067 4.33914 6.41577C4.79404 5.96087 5.41101 5.70532 6.05433 5.70532C6.69766 5.70532 7.31463 5.96087 7.76953 6.41577C8.22442 6.87067 8.47998 7.48764 8.47998 8.13096ZM78.1564 14.5664C78.1564 12.5923 78.1564 7.3558 83.1616 7.3558H83.1645C84.5474 7.3558 85.6564 7.76903 86.4626 8.58193C87.9335 10.0684 88.1077 12.5593 88.0961 14.5664C88.0845 17.1116 88.0187 22.4032 83.1268 22.4032C78.2329 22.4032 78.1826 17.3061 78.1564 14.5664ZM80.6135 14.5955C80.6339 18.9135 81.1961 20.16 83.1229 20.16C85.0506 20.16 85.6129 18.9106 85.6332 14.5955C85.6477 12.3377 85.3061 10.89 84.5881 10.1661C84.2116 9.78483 83.721 9.59903 83.0881 9.59903C82.491 9.59903 82.0235 9.77903 81.6577 10.1458C80.9397 10.8697 80.6 12.3232 80.6135 14.5955ZM43.1377 13.7032H43.1358L42.3693 13.4168L42.2455 13.3703L42.0964 13.3152C41.8235 13.2126 41.5497 13.111 41.2719 13.0093C40.5539 12.7432 40.2597 12.329 40.2597 11.5819C40.2597 10.3935 40.6013 9.60193 42.2755 9.60193C42.8368 9.60193 43.2935 9.77322 43.5935 10.1013C43.9139 10.4497 44.0648 10.9848 44.0174 11.6023L43.9787 12.0813H46.3951L46.4184 11.6652C46.4919 10.3732 46.1716 9.3358 45.468 8.58483C44.7142 7.78451 43.5403 7.36161 42.0751 7.36161C39.559 7.36161 37.8026 9.06967 37.8026 11.5132C37.8026 12.6929 38.0155 14.1523 39.6742 14.9826C40.2026 15.2584 40.9448 15.5226 41.6097 15.7577L41.6484 15.7723L41.7219 15.7984L41.8197 15.8332H41.8216C42.0355 15.9106 42.2377 15.9823 42.4168 16.0529C42.5445 16.1003 42.6684 16.1439 42.7874 16.1855L42.7913 16.1874L42.8958 16.2242C43.9642 16.5968 44.3648 16.7381 44.3648 18.24C44.3648 19.9152 42.9993 20.1658 42.1845 20.1658C41.3687 20.1658 40.8335 20.0013 40.5074 19.6616C40.1213 19.259 39.9771 18.571 40.0216 17.3497L40.039 16.8919H37.6061L37.6235 17.6158V17.6448C37.638 18.3997 37.6564 19.3287 37.9497 19.9945C38.6619 21.5971 40.0622 22.409 42.111 22.409C45.018 22.409 46.8239 20.6806 46.8239 17.8964C46.8239 15.7277 46.039 14.7793 43.4561 13.8281V13.8213L43.1377 13.7032ZM48.2503 7.62773H50.6542V19.8358H56.2622V22.0781H48.2493L48.2503 7.62773ZM60.2435 15.7132H65.2661V13.4671H60.2435V9.87096H65.5951V7.62773H57.8397V22.0781H65.6339V19.8358H60.2435V15.7132ZM69.5048 7.62773L72.3529 18.8371L75.2368 7.62773H77.8555L73.6361 22.0781H71.0842L66.8871 7.62773H69.5048ZM95.9784 18.1858L93.2881 7.62773H89.8081V22.0781H92.2119V12.329L94.7097 22.0781H97.2084L99.7622 12.2555V22.0781H102.166V7.62773H98.7084L95.9784 18.1858ZM112.968 7.63741V9.88064H116.523V22.0887H118.926V9.88064H122.484V7.63838L112.968 7.63741ZM107.5 7.62773L103.32 22.0781H105.935L106.945 18.1713H110.611L111.694 22.0781H114.301L110.181 7.62773H107.5ZM110.037 15.929H107.539L108.801 10.9103L110.037 15.929Z" fill="currentColor"/>
    </g>
    </g>
    <defs>
    <clipPath id="clip0"><rect width="124" height="30" fill="white"/></clipPath>
    <clipPath id="clip1"><rect width="124" height="30" fill="white"/></clipPath>
    </defs>
  </svg>
`;

/** Placeholder search field — the design system has no input component yet. */
const searchField = html`
  <input
    slot="search"
    type="search"
    placeholder="Co potřebujete nalézt?"
    aria-label="Hledat"
    style="width:100%;height:34px;box-sizing:border-box;padding:0 12px;border:1px solid var(--color-border-subtle,#e4e5e7);border-radius:var(--border-radius-sm,4px);font-family:var(--typography-font-family-sans);font-size:var(--typography-size-sm,14px);color:var(--color-text-primary,#000);background:var(--color-surface-primary,#fff)"
  />
`;

export const Playground: Story = {
  name: 'Playground',
  render: (args) => html`
    <minis-topbar variant=${args.variant} app-name=${args['app-name']}>
      ${slevomatLogo} ${args.variant === 'web' ? searchField : ''}
      ${args.variant === 'web'
        ? html`
            <minis-button slot="actions" variant="tertiary" size="sm">
              <minis-icon slot="icon" name="heart-fill" size="16"></minis-icon>
              Oblíbené
            </minis-button>
            <minis-button slot="actions" variant="cta-buy" size="sm">
              <minis-icon slot="icon" name="cart-fill"></minis-icon>
              Košík
            </minis-button>
          `
        : ''}
    </minis-topbar>
  `,
};

export const Web: Story = {
  name: 'Web — logo, search, actions',
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-topbar variant="web">
      ${slevomatLogo} ${searchField}
      <minis-button slot="actions" variant="tertiary" size="sm">
        <minis-icon slot="icon" name="heart-fill" size="16"></minis-icon>
        Oblíbené
      </minis-button>
      <minis-button slot="actions" variant="tertiary" size="sm">
        <minis-icon slot="icon" name="stick" size="16"></minis-icon>
        Neoblíbené
      </minis-button>
      <minis-button slot="actions" variant="cta-buy" size="sm">
        <minis-icon slot="icon" name="cart-fill"></minis-icon>
        Košík
      </minis-button>
    </minis-topbar>
  `,
};

export const VibeApps: Story = {
  name: 'Vibe apps — logo + app name',
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-topbar variant="vibe-apps" app-name="My app"> ${slevomatLogo} </minis-topbar>
  `,
};

/** Pressing one tag releases the others, so the toggles act as one group. */
const selectOne = (e: CustomEvent) => {
  const pressed = e.target as HTMLElement & { pressed: boolean };
  if (!e.detail.pressed) {
    pressed.pressed = true; // a group always keeps one option selected
    return;
  }
  pressed.parentElement
    ?.querySelectorAll<HTMLElement & { pressed: boolean }>('minis-tag[slot="actions"]')
    .forEach((tag) => {
      if (tag !== pressed) tag.pressed = false;
    });
};

export const VibeAppsWithActions: Story = {
  name: 'Vibe apps — with a toggle group',
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-topbar variant="vibe-apps" app-name="My app">
      ${slevomatLogo}
      <minis-tag slot="actions" variant="toggle" icon-only pressed @toggle=${selectOne}>
        <minis-icon slot="icon" name="sun" label="Světlý režim"></minis-icon>
      </minis-tag>
      <minis-tag slot="actions" variant="toggle" icon-only @toggle=${selectOne}>
        <minis-icon slot="icon" name="moon" label="Tmavý režim"></minis-icon>
      </minis-tag>
    </minis-topbar>
  `,
};

export const LogoOnly: Story = {
  name: 'Logo only',
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-topbar>
      ${slevomatLogo}
    </minis-topbar>
  `,
};

export const WithAllActions: Story = {
  name: 'With all actions',
  render: () => html`
    <minis-topbar>
      ${slevomatLogo}
      <minis-button slot="actions" variant="tertiary" size="sm">
        <minis-icon slot="icon" name="heart-fill" size="16"></minis-icon>
        Oblíbené
      </minis-button>
      <minis-button slot="actions" variant="tertiary" size="sm">
        <minis-icon slot="icon" name="stick" size="16"></minis-icon>
        Neoblíbené
      </minis-button>
      <minis-button slot="actions" variant="cta-buy" size="sm">
        <minis-icon slot="icon" name="cart-fill"></minis-icon>
        Kosik
      </minis-button>
    </minis-topbar>
  `,
};
