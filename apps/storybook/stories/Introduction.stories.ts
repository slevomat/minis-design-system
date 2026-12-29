import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';

const meta: Meta = {
  title: 'Introduction',
  parameters: {
    controls: { disable: true },
  },
};

export default meta;
type Story = StoryObj;

export const Overview: Story = {
  name: 'Overview',
  render: () => html`
    <div style="max-width:860px;font-family:inherit;line-height:1.6;color:var(--color-text-primary,#000)">
      <h1 style="font-size:2rem;margin-bottom:.5rem">Mini*S Design System</h1>
      <p>Mini*S is a lightweight, single-file design system for Slevomat — built with Lit + TypeScript Web Components, designed for <strong>AI-agent readiness</strong> and a modern <strong>bidirectional Figma ↔ Code</strong> workflow.</p>
      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        Here you can find basic info about Mini*S design system docs and the way they are organized and documented.
      </blockquote>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Core Requirements and Principles</h2>
      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        <em>The design system should be as simple as possible, with minimal dependencies for designers.<br>
        All decisions are driven by the principle of simplicity — whether it is keeping documentation concise, or limiting the scope of designs and the number of components.</em>
      </blockquote>

      <h3>0 External Dependencies</h3>
      <p>By leveraging current AI capabilities, the design system's dependence on external proprietary solutions and plugins — such as Token Studio — is significantly reduced. Mini*S DS is supplemented with custom-built Figma plugins tailored to specific needs.</p>

      <h3>Bidirectional Design System</h3>
      <p>Mini*S is envisioned as a modern, two-way design system: design tokens flow from Figma to code, and the code structure informs Figma component architecture.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>How to Use — for Designers</h2>
      <p>Connect the <strong>Mini*S</strong> library to your Figma project — simply enable it in <em>Assets → Libraries</em> and all components and tokens are ready to use.</p>
      <p>To streamline your workflow, you can also use one of the Mini*S Figma plugins — see the <strong>Figma Plugins</strong> section below.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Figma Plugins</h2>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Plugin</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Status</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Description</th>
        </tr></thead>
        <tbody>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><a href="https://github.com/slevomat/figma-plugins/tree/master/minis-designtokens-exporter" target="_blank" rel="noopener" style="color:var(--color-interaction-primary-surface,#006eb9)"><strong>Mini*S design tokens exporter</strong></a></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">✅ Active</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Simplifies exchange of design tokens between design and development</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><a href="https://github.com/slevomat/figma-plugins/tree/master/minis-heritage-cleaner" target="_blank" rel="noopener" style="color:var(--color-interaction-primary-surface,#006eb9)"><strong>Mini*S heritage cleaner</strong></a></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">⚠️ Deprecating</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Removes Heritage layer, moves reference to description</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><a href="https://github.com/slevomat/figma-plugins/tree/master/minis-color-docs-generator" target="_blank" rel="noopener" style="color:var(--color-interaction-primary-surface,#006eb9)"><strong>Mini*S Color docs generator</strong></a></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">🚧 In progress</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Generates palette swatch overview in a unified way</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Mini*S Palette generator</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">📋 TBD</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Generates OKLCH-based palette from the DS manifest</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Mini*S Docs style exporter</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">📋 TBD</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Exports components and helper styles/variables for plugins</td></tr>
        </tbody>
      </table>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Quick Start</h2>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>pnpm add @minis/components @minis/tokens</code></pre>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>&lt;link rel="stylesheet" href="@minis/tokens/dist/index.css"&gt;
&lt;script type="module"&gt;import '@minis/components';&lt;/script&gt;

&lt;minis-button variant="primary"&gt;Click me&lt;/minis-button&gt;</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <p>
        <a href="https://slevomat.github.io/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">Live Storybook</a> ·
        <a href="https://github.com/slevomat/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">GitHub</a> ·
        <a href="https://github.com/slevomat/figma-plugins" style="color:var(--color-interaction-primary-surface,#006eb9)">Figma Plugins</a>
      </p>
      <p><strong>Head of Design:</strong> Michal — michal.strnadel@slevomat.cz</p>
      <p><strong>Author:</strong> Alexandr Hudeček &amp; Slevomat team</p>
    </div>
  `,
};

export const DeveloperGuide: Story = {
  name: 'Developer guide',
  render: () => html`
    <div style="max-width:860px;font-family:inherit;line-height:1.6;color:var(--color-text-primary,#000)">
      <h1 style="font-size:2rem;margin-bottom:.5rem">Developer Guide</h1>
      <p>Mini*S components are standard <strong>Web Components</strong> built with <a href="https://lit.dev" style="color:var(--color-interaction-primary-surface,#006eb9)">Lit</a>. They work in any modern framework or plain HTML — no wrappers needed.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Installation</h2>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>pnpm add @minis/components @minis/tokens</code></pre>
      <p>Both packages ship full TypeScript types — no <code>@types/*</code> needed.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Setup</h2>
      <p>Load the token stylesheet once at the application root, then import components as ES modules:</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>&lt;!-- index.html --&gt;
&lt;link rel="stylesheet" href="node_modules/@minis/tokens/dist/index.css"&gt;</code></pre>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>// main entry (e.g. main.ts / main.js)
import '@minis/components';</code></pre>
      <p>With a bundler (Vite, Webpack) you can import the token CSS the same way:</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>import '@minis/tokens/dist/index.css';</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Framework Integration</h2>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Framework</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Notes</th>
        </tr></thead>
        <tbody>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Vanilla HTML</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Works out of the box — use custom element tags directly.</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Vue 3</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Works natively. Add <code>compilerOptions.isCustomElement: (tag) => tag.startsWith('minis-')</code> in <code>vite.config.ts</code> to suppress unknown element warnings.</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>React 18+</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Web Components work in React but event binding uses <code>ref</code> for custom events. React 19 adds full Web Component support — no workarounds needed.</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Angular</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Add <code>CUSTOM_ELEMENTS_SCHEMA</code> to the module/component where Mini*S elements are used.</td></tr>
        </tbody>
      </table>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Theme &amp; Mode Switching</h2>
      <p>Appearance is driven entirely by CSS custom properties. Set attributes on any ancestor element (typically <code>&lt;html&gt;</code> or a wrapper <code>&lt;div&gt;</code>):</p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Attribute</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Values</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Effect</th>
        </tr></thead>
        <tbody>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>data-mode</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>light</code> (default) · <code>dark</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Switches all color tokens to the dark palette</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>data-theme</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>classic</code> (default) · <code>gift</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Switches brand accent colors (e.g. CTA button)</td></tr>
        </tbody>
      </table>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>&lt;!-- dark mode --&gt;
&lt;html data-mode="dark"&gt;

&lt;!-- gift theme in dark mode --&gt;
&lt;div data-mode="dark" data-theme="gift"&gt;
  &lt;minis-button variant="cta-buy"&gt;Buy now&lt;/minis-button&gt;
&lt;/div&gt;</code></pre>
      <p>Toggle programmatically:</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>document.documentElement.dataset.mode = 'dark';
document.documentElement.dataset.theme = 'gift';</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Using Design Tokens in Custom Code</h2>
      <p>Once <code>@minis/tokens/dist/index.css</code> is loaded, all tokens are available as CSS custom properties on <code>:root</code>. Use them directly in your own stylesheets or inline styles:</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>.my-element {
  color: var(--color-text-primary);
  background: var(--color-surface-faded);
  border-radius: var(--border-radius-sm);   /* 4px */
  padding: var(--linear-sp-linear-8);       /* 8px */
  gap: var(--fibonachi-sp-fib-8);           /* 8px */
}</code></pre>
      <p>Token categories:</p>
      <ul>
        <li><strong>Color</strong> — <code>--color-text-*</code>, <code>--color-surface-*</code>, <code>--color-border-*</code>, <code>--color-interaction-{variant}-{surface|accent|border}</code></li>
        <li><strong>Spacing (linear)</strong> — <code>--linear-sp-linear-{n}</code> (4, 8, 12, 16, 20, 24…)</li>
        <li><strong>Spacing (Fibonacci)</strong> — <code>--fibonachi-sp-fib-{n}</code> (2, 3, 5, 8, 13, 21…)</li>
        <li><strong>Border radius</strong> — <code>--border-radius-sm</code> (4px), <code>--border-radius-md</code> (8px)</li>
        <li><strong>Pixel scale</strong> — <code>--pixel-px-{n}</code></li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Component API Patterns</h2>
      <p>All Mini*S components follow the same conventions:</p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Pattern</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Example</th>
        </tr></thead>
        <tbody>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">String attribute</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>variant="secondary"</code>, <code>size="medium"</code></td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Boolean attribute</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>disabled</code>, <code>icon-only</code> — presence = true, absence = false</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Named slot</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>&lt;minis-icon slot="icon" name="…"&gt;</code> — use the <code>slot</code> attribute on a child element</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Default slot</td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Text content between tags — <code>&lt;minis-button&gt;Label&lt;/minis-button&gt;</code></td></tr>
        </tbody>
      </table>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>&lt;!-- label only --&gt;
&lt;minis-button variant="primary" size="medium"&gt;Buy now&lt;/minis-button&gt;

&lt;!-- icon + label + counter pill --&gt;
&lt;minis-button variant="secondary" counter="3"&gt;
  &lt;minis-icon slot="icon" name="cart-fill"&gt;&lt;/minis-icon&gt;
  Cart
&lt;/minis-button&gt;

&lt;!-- icon-only with counter --&gt;
&lt;minis-button variant="primary" icon-only counter="5"&gt;
  &lt;minis-icon slot="icon" name="star"&gt;&lt;/minis-icon&gt;
&lt;/minis-button&gt;

&lt;!-- disabled --&gt;
&lt;minis-button variant="primary" disabled&gt;Unavailable&lt;/minis-button&gt;</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Browser Support</h2>
      <p>Mini*S targets <strong>evergreen browsers</strong> (Chrome, Firefox, Safari, Edge — last 2 major versions). No polyfills are required. Web Components with Shadow DOM and CSS custom properties are natively supported across all targets.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <p>
        <a href="https://slevomat.github.io/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">Live Storybook</a> ·
        <a href="https://github.com/slevomat/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">GitHub</a> ·
        <a href="https://github.com/slevomat/figma-plugins" style="color:var(--color-interaction-primary-surface,#006eb9)">Figma Plugins</a>
      </p>
      <p><strong>Head of Design:</strong> Michal — michal.strnadel@slevomat.cz</p>
      <p><strong>Author:</strong> Alexandr Hudeček &amp; Slevomat team</p>
    </div>
  `,
};

export const AIDesignIntegration: Story = {
  name: 'AI & Figma integration',
  render: () => html`
    <div style="max-width:860px;font-family:inherit;line-height:1.6;color:var(--color-text-primary,#000)">
      <h1 style="font-size:2rem;margin-bottom:.5rem">AI &amp; Figma Integration</h1>
      <p>Mini*S is designed with <strong>AI-first documentation</strong> — structured prompts and instruction sets that enable AI agents (Cursor, Claude Code, GitHub Copilot, etc.) to generate consistent, design-system-compliant code.</p>
      <p>Connect Figma directly to Claude Code so you can reference live designs in AI prompts — extract tokens, generate components, and keep code in sync with design without manual copy-paste.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Figma MCP Setup</h2>
      <p><strong>1. Install Claude Code CLI</strong></p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>brew install --cask claude-code</code></pre>

      <p><strong>2. Add the Figma MCP server</strong></p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user</code></pre>

      <p><strong>3. Authenticate</strong></p>
      <ul>
        <li>Start a Claude Code session: <code>claude</code></li>
        <li>Type <code>/mcp</code> → select <strong>Figma</strong> → <strong>Authenticate</strong> → <strong>Allow Access</strong> in the browser</li>
        <li>Type <code>/mcp</code> again to confirm "Connected to figma"</li>
      </ul>
      <p><em>Tip: In Figma, right-click any frame or component → <strong>Copy link to selection</strong> to get a URL you can paste directly into your AI prompt.</em></p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="figma-dev-mode-storybook">Figma Dev Mode ↔ Storybook</h2>
      <p>Every Figma component set that has a Lit counterpart carries a <strong>Storybook — &lt;Component&gt;</strong> link in Dev Mode (a Figma <em>dev resource</em>). It opens that component's docs page here. Components with no Figma design (Container, Menu, Icons) have no link.</p>

      <h3 style="margin-top:1rem">Why links instead of Code Connect</h3>
      <p>Every component has a <code>*.figma.ts</code> Code Connect mapping, and it must keep passing <code>pnpm figma:parse</code>. Slevomat is on the <strong>Figma Professional</strong> plan, though, and Code Connect requires Organization or Enterprise, so <code>pnpm figma:publish</code> cannot succeed. Dev Mode therefore shows the Storybook link, not live code snippets. The mappings are kept for a possible plan upgrade.</p>

      <h3 style="margin-top:1rem">Adding or updating a link</h3>
      <ul>
        <li>Links are managed through the Figma REST API with the <code>FIGMA_ACCESS_TOKEN</code> from <code>.env.local</code> (needs the <code>file_dev_resources:write</code> scope).</li>
        <li>First <code>GET /v1/files/:key/dev_resources</code>. A node can't hold the same URL twice.</li>
        <li>Then <code>POST /v1/dev_resources</code> with the name <code>Storybook — &lt;Component&gt;</code>, the component set's <code>node_id</code> and <code>https://slevomat.github.io/minis-design-system/?path=/docs/&lt;story-id&gt;</code>.</li>
        <li>Renaming a story title changes its docs id, so update the matching link too.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Example AI Prompts</h2>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code># Extract design tokens from a Figma file
"Extract all color and spacing tokens from this Figma file and compare with our existing tokens: https://www.figma.com/..."

# Generate a component from a Figma frame
"Generate a Lit web component for this button variant: https://www.figma.com/..."

# Sync check
"What CSS variables are missing in our tokens to match this design: https://www.figma.com/..."

# In Cursor or Claude Code
"Create a login form using Mini*S components and tokens"</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>AI Prompts Library</h2>
      <p>Every component has a matching <code>docs/ai-prompts/components/&lt;name&gt;.md</code> — the authoritative AI reference with API table, slots, real token names, usage examples, a11y notes, and a copy-paste prompt.</p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Folder</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Contents</th>
        </tr></thead>
        <tbody>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>docs/ai-prompts/components/</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Individual UI elements — props, variants, usage examples</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>docs/ai-prompts/patterns/</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Composable UI patterns combining multiple components</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>docs/ai-prompts/templates/</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Full page layouts and structures</td></tr>
        </tbody>
      </table>

      <h2>How AI Agents Use Mini*S</h2>
      <ol>
        <li><strong>Load context</strong> — AI reads the relevant <code>.md</code> instruction file</li>
        <li><strong>Understand tokens</strong> — AI learns available design tokens and CSS variables</li>
        <li><strong>Generate code</strong> — AI produces code that follows Mini*S conventions</li>
        <li><strong>Stay consistent</strong> — All generated code uses the same token system</li>
      </ol>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Project Structure</h2>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>minis-design-system/
├── packages/
│   ├── tokens/          # Design tokens (CSS)
│   ├── icons/           # SVG icon library (@minis/icons)
│   └── components/      # Web Components (Lit)
├── apps/
│   └── storybook/       # Interactive documentation
└── docs/
    ├── ai-prompts/      # AI agent instructions &amp; prompts
    └── examples/        # Working code examples</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <p>
        <a href="https://slevomat.github.io/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">Live Storybook</a> ·
        <a href="https://github.com/slevomat/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">GitHub</a> ·
        <a href="https://github.com/slevomat/figma-plugins" style="color:var(--color-interaction-primary-surface,#006eb9)">Figma Plugins</a>
      </p>
      <p><strong>Head of Design:</strong> Michal — michal.strnadel@slevomat.cz</p>
      <p><strong>Author:</strong> Alexandr Hudeček &amp; Slevomat team</p>
    </div>
  `,
};

export const DesignPrinciples: Story = {
  name: 'Design Principles',
  render: () => html`
    <div style="max-width:860px;font-family:inherit;line-height:1.6;color:var(--color-text-primary,#000)">
      <h1 style="font-size:2rem;margin-bottom:.5rem">Design Principles</h1>
      <p>A set of principles that express our shared vision of what makes Slevomat products great. They were created in-house during an internal workshop spanning design, product, engineering, brand and copy.</p>
      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        <em>They stem from our own vision, reflect our customers' needs, and align with our tone of voice and visual style.</em>
      </blockquote>

      <nav style="margin:1.5rem 0;padding:1rem 1.25rem;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce);border-radius:6px">
        <strong style="display:block;margin-bottom:.5rem">Contents</strong>
        <ol style="margin:0;padding-left:1.25rem">
          <li><a href="#proc" style="color:var(--color-interaction-primary-surface,#006eb9)">Why we need them</a></li>
          <li><a href="#princip-1" style="color:var(--color-interaction-primary-surface,#006eb9)">Usability and reliability as the baseline experience</a></li>
          <li><a href="#princip-2" style="color:var(--color-interaction-primary-surface,#006eb9)">Visual refinement</a></li>
          <li><a href="#princip-3" style="color:var(--color-interaction-primary-surface,#006eb9)">Clearly worth it</a></li>
          <li><a href="#princip-4" style="color:var(--color-interaction-primary-surface,#006eb9)">Experience without embellishment</a></li>
          <li><a href="#princip-5" style="color:var(--color-interaction-primary-surface,#006eb9)">We design the user journey, not just screens</a></li>
          <li><a href="#princip-6" style="color:var(--color-interaction-primary-surface,#006eb9)">We show direction and leave room to explore</a></li>
          <li><a href="#princip-7" style="color:var(--color-interaction-primary-surface,#006eb9)">Design that surprises</a></li>
          <li><a href="#pouziti" style="color:var(--color-interaction-primary-surface,#006eb9)">How to use them</a></li>
          <li><a href="#design-patterns" style="color:var(--color-interaction-primary-surface,#006eb9)">Design patterns (components)</a></li>
        </ol>
      </nav>

      <h2 id="proc" style="scroll-margin-top:1rem">Why we need them</h2>
      <p>Designing products requires fast decisions made constantly by many different people. To decide consistently — across design, engineering, product, copy and brand — we need a shared idea of what good design and a quality product mean to us.</p>
      <p>Our products won't feel consistent unless everyone works from the same understanding of what "quality" means.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="princip-1" style="scroll-margin-top:1rem">#1 — Usability and reliability as the baseline experience</h2>
      <p><strong>What it means.</strong> Slevomat's design is intuitive; it guides users clearly, naturally and without needless thinking. Design isn't just about looks for us — above all it's about how well it works. The interface has to be usable, reliable and snappy on a train, at home on Wi-Fi, and on an older device alike. We stick to proven patterns and don't experiment at the expense of usability. Mobile is the baseline, but we keep desktop in mind too.</p>
      <p><strong>Why.</strong> Even the prettiest design means nothing when the page jumps around, loads slowly, or doesn't work as it should. Quality doesn't show through animation alone, but through everything working, making sense, and not letting users down at the moment that matters. Design must be clear, accessible and consistent — ready even for the moments when technology fails or the user just isn't at their best.</p>
      <p><strong>How you can tell in practice:</strong></p>
      <ul>
        <li>The interface loads fast and smoothly; nothing jumps around or disappears during interaction.</li>
        <li>Components behave consistently and predictably — what looks like a button behaves like a button.</li>
        <li>The design stays clear and usable even in tougher conditions (weak signal, smaller screen).</li>
        <li>Critical situations are handled with fallbacks; clear error messages, skeletons and loading states keep the user in context.</li>
        <li>Everything important works equally well on mobile and desktop, without needing a manual or support.</li>
        <li><strong>We meet accessibility standards</strong> — sufficient colour contrast (WCAG AA), legibility in poor conditions, keyboard and screen-reader support, and consideration for users with motor or visual needs.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="princip-2" style="scroll-margin-top:1rem">#2 — Visual refinement (even a rich offering can look clear)</h2>
      <p><strong>What it means.</strong> Slevomat's design works with a rich offering, yet never feels cluttered. Even varied content can stay clear when handled with care and judgement. This isn't austere minimalism, but visual refinement — we're a colourful service, but we don't come across like a flashing flyer. We show what matters at the right time and in a way that feels clear even to someone just getting to know us. Every word, button and card is written with care and respect for people's attention.</p>
      <p><strong>Why.</strong> In a world full of noise, the design that wins is the one that helps rather than distracts. Refinement, good copy and visual harmony make orientation easier for everyone — from the digitally fluent to the less confident. Even a rich offering can be understandable and easy to grasp. Users move through the service without stress and without needing a manual.</p>
      <p><strong>How you can tell in practice:</strong></p>
      <ul>
        <li>We show only what truly matters at a given moment; we add the rest only when it genuinely makes sense.</li>
        <li>Texts are understandable and speak the language of an ordinary person, not advertising newspeak.</li>
        <li>The interface structure matches how people think — we don't push them down a path, we guide them naturally.</li>
        <li>Even with a lot to offer, we feel clear thanks to a strong visual hierarchy and consistency across the whole interface.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="princip-3" style="scroll-margin-top:1rem">#3 — Clearly worth it</h2>
      <p><strong>What it means.</strong> With us, it's always clear why something is worth it. Value is key and has its place in the design, but it doesn't have to shout. The user quickly grasps why an offer is a good deal — whether it's the price, a bundle, a benefit or a time-limited promotion. We help them easily recognise what delivers the most value, without overwhelm and without pressure. We present good deals legibly, clearly, and in the context of the whole journey.</p>
      <p><strong>Why.</strong> On Slevomat, people naturally expect a smart purchase. When the value stands out at first glance, trust grows, decisions get shorter, and users don't have to look elsewhere. They don't need to switch between tabs or verify whether it's cheaper somewhere else. They see that with us it makes sense. We help people decide quickly, with confidence and without doubt.</p>
      <p><strong>How you can tell in practice:</strong></p>
      <ul>
        <li>It's obvious at first glance why an offer is worth it — be it the price, a combination of services, or added value.</li>
        <li>We use visual accents (tags, icons, highlights) that draw attention to the best choices, without pressure.</li>
        <li>We communicate offers fairly, clearly and without tricks — including bundles, time-limited promotions or add-on benefits.</li>
        <li>Users feel they don't need to look anything up elsewhere. The value is evident, trustworthy and understandable.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="princip-4" style="scroll-margin-top:1rem">#4 — Experience without embellishment (authentic design you can trust)</h2>
      <p><strong>What it means.</strong> We build design on truthfulness and openness. We show things as they really are — whether it's a photo, text, or the overall impression of an experience. We believe trust grows where we embellish nothing and promise no more than we can deliver. The very first contact with the content should feel like an invitation into a real experience, not a marketing bubble.</p>
      <p><strong>Why.</strong> Trust isn't something you can design in a single decision — it's built in every detail. Authenticity, tone, visuals and the atmosphere of the interface together shape whether a person believes what they see. We want them to be sure that what they're choosing matches reality, and that Slevomat speaks straight.</p>
      <p><strong>How you can tell in practice:</strong></p>
      <ul>
        <li>We choose photos and 3D illustrations so they naturally evoke the atmosphere of a real experience — without exaggeration, but visually appealing.</li>
        <li>Texts describe reality, not dreams; we'd rather admit a limitation than promise something that won't come true.</li>
        <li>Ratings, reviews and others' experiences are easily accessible and become a natural part of decision-making.</li>
        <li>The whole design inspires trust — from visuals through tone of voice to the small details that confirm we stand behind what we offer.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="princip-5" style="scroll-margin-top:1rem">#5 — We design the user journey, not just screens</h2>
      <p><strong>What it means.</strong> Our design starts from understanding what people really need and the situation they're in. Whether they came for inspiration, comparison or to buy right away, we create an environment that makes sense to them in that moment, at their own pace. Every step, button and piece of text is created with an eye on where the person is heading and how to get them there as smoothly as possible. UX research is foundational for us.</p>
      <p><strong>Why.</strong> Every user is different, but our approach is always grounded in research, observation and feedback. When we understand intent, emotions and obstacles, we can create design that guides with confidence while staying out of the way. Every touchpoint, from the first offer to the booking, is thought through so it makes sense to the user in the context of what they're doing.</p>
      <p><strong>How you can tell in practice:</strong></p>
      <ul>
        <li>We make design decisions based on research — we listen to people, watch their behaviour, and reflect their needs, motivations and obstacles.</li>
        <li>When designing screens we consider the whole context: what comes before and what follows. We don't just deal with UI, but with the entire customer journey and its touchpoints.</li>
        <li>We think about what happens after the purchase — how the user gets to the venue, what awaits them there, how they rate the experience.</li>
        <li>We don't deal with individual screens in isolation, but with the whole story: from the first visit to how a person remembers the experience.</li>
        <li>We test in real situations, not in an ideal world — the way people actually use Slevomat.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="princip-6" style="scroll-margin-top:1rem">#6 — We show direction and leave room to explore</h2>
      <p><strong>What it means.</strong> Slevomat's design helps the user find what they're looking for, while also leaving room to discover something they didn't expect. We stand behind what's good; we know what makes sense and we know how to recommend it. We don't hide behind pure analytics — we're not afraid to be a guide who advises when needed. At the same time we respect that every user sometimes wants to explore in their own way.</p>
      <p><strong>Why.</strong> Everyone arrives with a different intent — some know exactly what they want, others are looking for inspiration. We're neither a passive catalogue nor machine personalisation. We're a brand that understands experiences, understands its users, and has the courage to say: "This is good." So the design balances guidance and freedom: it helps, but doesn't push.</p>
      <p><strong>How you can tell in practice:</strong></p>
      <ul>
        <li>The user can search for exactly what they need, but right next to it they come across something they wouldn't have looked for themselves.</li>
        <li>We recommend with judgement — not only based on data, but also through a curated selection.</li>
        <li>Our interface doesn't force a decision, but helps it mature by offering sense and inspiration at the same time.</li>
        <li>Elements like "Recommended for you", "Our tips" or "Discover more" act as gentle guidance, not a directive.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="princip-7" style="scroll-margin-top:1rem">#7 — Design that surprises (even a small moment can turn planning into an experience)</h2>
      <p><strong>What it means.</strong> Slevomat's design aims not only to serve, but also to delight. This isn't playfulness for its own sake, but deliberate moments that add depth and emotion to the experience. Where it makes sense, we allow ourselves to surprise — always with judgement, never at the expense of usability. A purchase can become a moment of inspiration where a person thinks "I didn't expect that, but I like it."</p>
      <p><strong>Why.</strong> People don't remember every feature, but they remember how they felt while using it. A strong experience doesn't come from function alone, but also from emotion. When design can spark curiosity, surprise in a detail, and at the same time not disrupt the main path, it leaves an impression. And that impression often decides whether a person comes back.</p>
      <p><strong>How you can tell in practice:</strong></p>
      <ul>
        <li>The user doesn't feel overwhelmed, but as if they're discovering.</li>
        <li>Photos, illustrations and texts don't just sell a discount — they create an appetite to experience something.</li>
        <li>Offer cards catch attention not only with the price, but with a detail that grabs the eye and stays in mind.</li>
        <li>Offers make sense in context and help discover even what the user wasn't originally looking for.</li>
        <li>The occasional small visual or textual surprise doesn't get in the way of orientation, but delights at the right moment.</li>
        <li>Even an ordinary purchase can start with a moment: "I wouldn't have expected that, but I want it."</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2 id="pouziti" style="scroll-margin-top:1rem">How to use them</h2>
      <p>For every product decision (feature design, screen design, copy, brand), go through all 7 principles and ask yourself: <strong>am I honouring each of them, or am I breaking one — and why?</strong></p>
      <p>For an automated check there's the <code>slevomat-design-principles</code> skill — send it a feature description or a screenshot and you'll get structured feedback against all 7 principles.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h1 id="design-patterns" style="font-size:2rem;margin-bottom:.5rem;scroll-margin-top:1rem">Design patterns</h1>
      <p>Rules for using components correctly and consistently — beyond the API.</p>

      <h2>Every prototype starts with the background token and a topbar</h2>
      <p><strong>Rule:</strong> Whenever you vibe-code anything with this design system — a prototype, a demo page, an internal tool, a full app — two things are non-negotiable: the page background is <code>var(--color-background)</code> (never <code>#fff</code>, never a hand-picked grey — the token carries dark mode and the colour schemas), and the page opens with <code>&lt;minis-topbar&gt;</code> set to the right variant.</p>
      <table style="border-collapse:collapse;margin:.75rem 0">
        <thead><tr><th style="text-align:left;padding:.35rem .75rem .35rem 0">You are building…</th><th style="text-align:left;padding:.35rem 0"><code>variant</code></th></tr></thead>
        <tbody>
          <tr><td style="padding:.35rem .75rem .35rem 0">Something on the <strong>Slevomat website</strong></td><td style="padding:.35rem 0"><code>web</code></td></tr>
          <tr><td style="padding:.35rem .75rem .35rem 0"><strong>Any other app</strong> — internal tools, dashboards, admin, client-facing apps, one-off prototypes</td><td style="padding:.35rem 0"><code>vibe-apps</code> + <code>app-name="…"</code></td></tr>
        </tbody>
      </table>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>body { background: var(--color-background); color: var(--color-text-primary); }

&lt;minis-container&gt;
  &lt;minis-topbar variant="vibe-apps" app-name="Refund Console"&gt;
    &lt;img slot="logo" src="/logo.svg" alt="Slevomat" /&gt;
  &lt;/minis-topbar&gt;
&lt;/minis-container&gt;</code></pre>
      <p>The topbar is what makes a page read as Slevomat rather than as a generic bootstrap of components, and its two variants exist precisely so one component covers both jobs. Rolling your own header bar — or skipping it — is the fastest way to make a prototype look off-system. Note <code>--color-background</code> is the <em>page</em> surface; <code>--color-surface-primary</code> is for components sitting on top of it.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Prefer active states over disabled</h2>
      <p><strong>Rule:</strong> Use <code>disabled</code> only when interaction is truly impossible — not just conditional or blocked by an incomplete prerequisite. When a component <em>could</em> work but requires something from the user first, keep it active and explain the requirement instead.</p>

      <h3>Why</h3>
      <p>Disabled elements are silent. They offer no feedback, are frequently invisible to assistive technologies, and leave users guessing about what went wrong or what they need to do. An active component paired with a <code>&lt;minis-alert&gt;</code> or inline message is clearer, more accessible, and more forgiving.</p>

      <h4>Prefer this</h4>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>&lt;minis-alert variant="warning"&gt;
  Complete your billing address before placing your order.
&lt;/minis-alert&gt;
&lt;minis-button variant="primary"&gt;Place order&lt;/minis-button&gt;</code></pre>

      <h3>Over this</h3>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>&lt;!-- Avoid: gives no hint about what is missing or how to fix it --&gt;
&lt;minis-button variant="primary" disabled&gt;Place order&lt;/minis-button&gt;</code></pre>

      <h3>When <code>disabled</code> is appropriate</h3>
      <p>Use it only when <strong>all</strong> of these apply:</p>
      <ol>
        <li><strong>The action is structurally impossible</strong> for this user — not just blocked by missing data. Examples: a premium feature unavailable on the current plan; a field pre-filled from an external read-only source.</li>
        <li><strong>No action exists</strong> that would make it available in this session.</li>
        <li><strong>Removing it from the tab order</strong> is actually correct — the user should not be able to focus or interact with it at all.</li>
      </ol>
      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        When in doubt, keep it active and explain with an alert.
      </blockquote>

      <h3>Components with <code>disabled</code></h3>
      <p>This principle applies to all components that expose a <code>disabled</code> attribute: <code>&lt;minis-button&gt;</code>, <code>&lt;minis-checkbox&gt;</code>, <code>&lt;minis-action-row&gt;</code>, <code>&lt;minis-tile&gt;</code>, <code>&lt;minis-tag&gt;</code>.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Style with tokens, never hardcoded values</h2>
      <p><strong>Rule:</strong> Every color, spacing, radius, and typography value comes from a design token (<code>--color-*</code>, <code>--spacing-layout-*</code>, <code>--linear-sp-linear-*</code>, <code>--typography-*</code>). Never write raw hex colors or magic pixel values.</p>
      <p>Tokens carry both light <strong>and</strong> dark values, scale with the viewport tier, and stay in sync with Figma. A hardcoded value opts out of all three silently — it looks right today and breaks the moment the theme, mode, or breakpoint changes.</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>/* Prefer */   background: var(--color-surface-primary);  padding: var(--spacing-layout-md);
/* Avoid  */   background: #ffffff;                        padding: 16px;</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Dark mode comes free — if you follow the token rule</h2>
      <p><strong>Rule:</strong> Never write component-level dark-mode styling. Dark mode is toggled globally with <code>&lt;html data-mode="dark"&gt;</code> — <code>tokens.css</code> overrides all semantic color tokens in one place. If something looks wrong in dark mode, use the right semantic token instead of adding a dark override.</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>&lt;html data-mode="dark"&gt;  &lt;!-- that's the entire integration --&gt;</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Use abbreviated size values only</h2>
      <p><strong>Rule:</strong> The <code>size</code> attribute accepts the abbreviated Figma variant names — <code>xs | sm | md | lg | xl</code> (each component exposes only its subset). Never use full words like <code>small</code> or <code>large</code>: an unrecognized value fails <strong>silently</strong> and the component renders at its default size.</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>&lt;minis-button size="sm"&gt;Save&lt;/minis-button&gt;     &lt;!-- Prefer --&gt;
&lt;minis-button size="small"&gt;Save&lt;/minis-button&gt;  &lt;!-- Avoid: silently falls back to md --&gt;</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Respect the two responsive mechanisms</h2>
      <p><strong>Rule:</strong> Page-level spacing and typography respond to the <strong>viewport</strong> through tokens (<code>--spacing-layout-*</code>, <code>--container-padding</code>) — you never write media queries for spacing. Components that rearrange their own internals (<code>&lt;minis-page-header&gt;</code>, <code>&lt;minis-card-grid&gt;</code>) use <strong>container queries</strong> on their own width — they adapt to the box they're placed in, not the screen.</p>
      <p>New layout-switching components must use container queries, with the breakpoint hardcoded from the <code>--breakpoint-*</code> scale plus a comment (CSS custom properties cannot be used inside <code>@container</code>/<code>@media</code> conditions).</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Brand font is for banner headlines only</h2>
      <p><strong>Rule:</strong> <code>--typography-font-family-brand</code> (Kensington Compressed Bold) is reserved for banner and campaign headlines — the <code>&lt;minis-page-header&gt;</code> heading and equivalent hero moments. Everything else — headings, body copy, UI labels, numbers — uses Inter (<code>--typography-font-family-sans</code>).</p>
      <p>Kensington is a display face: it works at large sizes in uppercase, and its impact comes from scarcity. Used in body text or UI controls it becomes hard to read and dilutes the brand moment it was designed for.</p>
      <p>Kensington is Slevomat-proprietary and is <strong>not distributed with this design system</strong>. Where it is not installed, the token falls back to <a href="https://fonts.google.com/specimen/Bebas+Neue" target="_blank" rel="noopener" style="color:var(--color-interaction-primary-surface,#006eb9)">Bebas Neue</a> (Google Fonts). Both faces are all-caps and single-weight, so always pair the brand family with <code>--typography-brand-weight</code> (400) and uppercase text — requesting bold only produces synthetic bolding.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <p>
        <a href="https://slevomat.github.io/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">Live Storybook</a> ·
        <a href="https://github.com/slevomat/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">GitHub</a>
      </p>
    </div>
  `,
};

const changelogHTML = `
    <div style="max-width:860px;font-family:inherit;line-height:1.6;color:var(--color-text-primary,#000)">
      <h1 style="font-size:2rem;margin-bottom:.25rem">Changelog</h1>
      <p style="color:var(--color-text-secondary,#666);margin-top:0">Notable changes to Mini*S components and tokens, newest first.</p>

      <style>
        .cl-heading { display:flex; align-items:center; gap:.5rem; }
        .cl-copy-btn {
          display:inline-flex; align-items:center; gap:.3rem;
          background:none; border:1px solid var(--color-border,#cbccce);
          border-radius:4px; padding:.15rem .5rem; cursor:pointer;
          font-size:.75rem; color:var(--color-text-secondary,#666);
          opacity:0; transition:opacity 100ms ease;
          white-space:nowrap;
        }
        .cl-heading:hover .cl-copy-btn { opacity:.6; }
        .cl-copy-btn:hover { opacity:1 !important; }
        .cl-copy-btn svg { flex-shrink:0; }
      </style>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-29 (search without own tokens) -->
      <div class="cl-heading">
        <h2 id="2026-12-29" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-29</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-29">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Datepicker and Date Range — new components</h3>
      <ul>
        <li><code>&lt;minis-datepicker&gt;</code>: a date typed as <code>1. 2. 2027</code> or picked from a calendar. Popover from 768px, full-screen view below.</li>
        <li><code>&lt;minis-date-range&gt;</code>: from–to with one calendar; picking the start moves on to the end, and the range is previewed. Submits two dates under <code>start-name</code> and <code>end-name</code>.</li>
        <li><code>&lt;minis-calendar&gt;</code>: the calendar both share, also usable alone. Written in Lit, no dependency.</li>
        <li>Limits: <code>min</code> / <code>max</code> (also <code>today</code>), <code>disabled-dates</code>, <code>only-dates</code>, <code>isDateDisabled</code>. <code>birthday</code> and <code>year-select</code> add month and year selects. Czech by default, Slovak with <code>locale="sk"</code>.</li>
        <li>The form value is ISO (<code>2027-02-01</code>). Production's backend has to accept it before adopting the component.</li>
        <li>Keyboard: arrows, Home / End, Page Up / Page Down, Escape; focus returns to the field.</li>
        <li>Not included yet: holiday and birthday marks.</li>
        <li>Figma: <code>date field</code>, <code>date range</code>, <code>date picker</code>, <code>calendar</code> and <code>calendar day</code> with a docs card on 📁 Inputs. No new tokens.</li>
      </ul>

      <h3 style="margin-top:1rem">Form fields — one set of tokens in code and Figma</h3>
      <p>Plan 036 cleanup, before the date picker and autocomplete reuse the shared field style. Covers input, textarea, select, search, password, phone, stepper, radio, checkbox and file upload.</p>
      <ul>
        <li><strong>No inset shadow</strong> on text fields in light mode, as on production's customer site since 2026-11-11. Dark mode never had one.</li>
        <li><strong>Field and radio group labels are 16px, 14px from 1008px</strong> (were 14px everywhere), as production's plain <code>label</code>. A labelled field or group is 3px taller on mobile. All use <code>--input-font-size</code>.</li>
        <li>Search keeps its 8px side padding.</li>
        <li>Nothing else changes visually: computed styles of every story were compared before and after, light and dark, at 375 and 1280px, with hover and focus.</li>
        <li>Figma 📁 Inputs: every size, gap, padding, radius, font and glow colour is bound to the variable the code uses. The error glow is now right in dark mode. <code>search</code> gained Hover, Readonly and Loading. Black outlines removed from the file-upload icons. The stepper label has the code's 150 % line height. Docs cards updated.</li>
        <li>Figma: the label sits 6px above the field in input, select, textarea, search, password and phone, as in code (was 10px). Field and messages moved into a <code>body</code> stack.</li>
        <li>Still typed in Figma on purpose: opacities (the exporter would write <code>60</code> instead of <code>0.6</code>), the italic placeholder and the file-upload remove button's shadow.</li>
      </ul>
      <p><strong>Tokens</strong></p>
      <ul>
        <li><strong>Added:</strong> <code>--color-border-focus-glow</code> and <code>--color-border-invalid-glow</code>, the border colour at 60 % (<code>color-mix(in srgb, var(--color-border-focus) 60%, transparent)</code>, same for <code>-invalid</code>), light and dark. Figma: <code>Color/Border/focus-glow</code>, <code>Color/Border/invalid-glow</code>.</li>
        <li><strong>In Figma now too:</strong> <code>Input/width</code> (220px) for the existing <code>--input-width</code>.</li>
        <li><code>tokens.json</code> and <code>tokens.rgb.json</code> re-exported (exporter 1.3.2): these three tokens are added, and several descriptions are shorter. No other token changed.</li>
        <li><strong>Breaking, removed.</strong> Each only renamed a general token; use the general one:
          <ul>
            <li><code>--input-shadow</code> (no replacement)</li>
            <li><code>--input-focus-shadow</code> → <code>0 0 4px var(--color-border-focus-glow)</code>, <code>--input-invalid-shadow</code> → <code>0 0 4px var(--color-border-invalid-glow)</code></li>
            <li><code>--input-label-font-size</code> → <code>--input-font-size</code> (now responsive), <code>--input-label-line-height</code> → <code>--typography-line-height-150</code>, <code>--input-label-font-weight</code> → <code>--typography-weight-bold</code></li>
            <li><code>--input-lg-font-size</code> → <code>--typography-size-md</code>, <code>--input-description-font-size</code> → <code>--typography-size-xs</code></li>
            <li><code>--input-error-message-font-size</code> → <code>--typography-size-sm</code>, <code>--input-error-message-line-height</code> → <code>--typography-line-height-130</code>, <code>--input-error-message-border-radius</code> → <code>--input-border-radius</code></li>
            <li><code>--input-loader-color</code> → <code>--input-border-focus</code>, <code>--input-counter-over-text</code> → <code>--color-text-accent-danger</code></li>
            <li><code>--textarea-lg-min-height</code> → <code>--input-lg-height</code>, <code>--textarea-lg-line-height</code> → <code>--typography-line-height-125</code></li>
            <li><code>--select-option-disabled-text</code> → <code>--color-border</code></li>
            <li><code>--stepper-button-font-size</code> → <code>--typography-size-xl</code>, <code>--stepper-button-font-weight</code> → <code>--typography-weight-bold</code>, <code>--stepper-disabled-opacity</code> → <code>0.5</code></li>
          </ul>
        </li>
      </ul>

      <h3 style="margin-top:1rem">Autocomplete — new component</h3>
      <ul>
        <li><strong><code>&lt;minis-autocomplete&gt;</code></strong>: a text field that suggests as people type, with the look of <code>&lt;minis-input&gt;</code> or, with <code>variant="search"</code>, of <code>&lt;minis-search&gt;</code>. Single choice only. Plan 036, session 10b.</li>
        <li>Suggestions come from a list (<code>items</code>, matched regardless of diacritics) or a function (<code>load</code>). The component handles the delay, loading, late answers and failure with a <em>Zkusit znovu</em> button.</li>
        <li>Free text by default. With <code>require-choice</code> the form gets the chosen item's ID, and text that matches nothing stays with an error.</li>
        <li>Rows show a label with the match in bold, an optional second line, and an icon or image. Full keyboard control and screen reader announcements.</li>
        <li>Search looks the same as before; it now shares the magnifier and clear button styles with the autocomplete. Its <code>results</code> slot stays, unused.</li>
        <li>Figma 📁 Inputs: component sets <code>autocomplete</code>, <code>autocomplete panel</code> and <code>autocomplete option</code>, with a docs card.</li>
        <li>No new tokens.</li>
      </ul>

      <h3 style="margin-top:1rem">Phone Input — new component</h3>
      <ul>
        <li><code>&lt;minis-phone-input&gt;</code>: country prefix (<code>&lt;minis-select&gt;</code>) and a number field under one label, as in the production checkout.</li>
        <li>Submits two form fields like production, <code>name[prefix]</code> (<code>420</code>) and <code>name[number]</code>. <code>internationalNumber</code> returns <code>+420777123456</code>.</li>
        <li>Prefixes are <code>&lt;option&gt;</code> children; the default list is +420 and +421.</li>
        <li>A pasted, autofilled or preset <code>+421 905…</code> / <code>00421 905…</code> is split into prefix and number (production answers with an error).</li>
        <li>Production look: 6px gap, prefix as wide as its content, sizes <code>md</code> / <code>lg</code>, error skin on the number only. No tokens of its own.</li>
        <li>Figma: <code>phone input</code> component set and docs card on 📁 Inputs.</li>
      </ul>

      <h3 style="margin-top:1rem">Select</h3>
      <ul>
        <li>New <code>autocomplete</code> attribute, passed to the native <code>&lt;select&gt;</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Password — new component <code>&lt;minis-password&gt;</code></h3>
      <ul>
        <li>Password field from the production login on the shared field skin, sizes <code>md</code> and <code>lg</code>. Its own element, not a type of <code>&lt;minis-input&gt;</code>.</li>
        <li>Show / hide toggle: a real button with <code>aria-pressed</code>. Focus and caret stay in the field; submitting or resetting the form hides the password again.</li>
        <li>Caps Lock hint under the field, announced to screen readers. Production listens on the toggle, so its hint never shows while typing.</li>
        <li><code>autocomplete</code> is <code>current-password</code> by default; use <code>new-password</code> for registration. Enter submits the form. No event carries the value.</li>
        <li>Figma: <code>password</code> component set and docs card on 📁 Inputs. No new tokens.</li>
      </ul>

      <h3 style="margin-top:1rem">Search — no tokens of its own, 1:1 with Figma</h3>
      <ul>
        <li><code>&lt;minis-search&gt;</code> uses only <code>--input-*</code> and general tokens, the same ones the Figma <code>search</code> set binds.</li>
        <li>Side padding follows the other fields: magnifier 8px in (was 12px, 10px from 1008px), text with a submit button 8px in (was 12px). Text after the magnifier stays at 32px.</li>
        <li>Clear and submit buttons are exactly as wide as the field is high. The loading dots no longer touch the submit button.</li>
        <li>Figma <code>search</code>: side padding, magnifier gap, submit corners and inset-shadow colour bound to variables.</li>
        <li><strong>Tokens removed:</strong> <code>--search-width</code> (now <code>100%</code>), <code>--search-icon</code> → <code>--color-text-accent-link</code>, <code>--search-icon-inset</code> and <code>--search-padding-start-plain</code> → <code>--input-padding-x</code>, <code>--search-padding-start</code> → <code>--input-padding-x</code> + 16px + <code>--linear-sp-linear-2</code>, <code>--search-clear-icon</code> → <code>--color-text-secondary</code>, <code>--search-clear-icon-hover</code> → <code>--color-text-primary</code>, <code>--search-submit-active-surface</code> → <code>--color-interaction-primary-surface</code>, <code>--search-submit-active-icon</code> → <code>--color-interaction-primary-accent</code>.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-22 (breadcrumbs dark text, tag toggle and topbar icons in Figma) -->
      <div class="cl-heading">
        <h2 id="2026-12-22" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-22</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-22">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tokens — brand headings step at tablet, 1% letter spacing, new <code>md</code></h3>
      <p>Follows feedback from Slevomat's production developers on the token import.</p>
      <ul>
        <li><strong>Sizes</strong> now reach their maximum from 768px, as production's <code>clamp()</code> does (about 800px), instead of 1480px: <code>--typography-brand-xl-size</code> 32px → 40px from 600px → 56px from 768px (was 32px, 56px from 1480px); <code>--typography-brand-lg-size</code> 24px → 32px from 600px → 40px from 768px (was 24px, 32px from 1480px).</li>
        <li><strong>Added</strong> for special cases that keep one size: <code>--typography-brand-md-size: var(--typography-size-2xl)</code> (24px at every breakpoint) and <code>--typography-brand-md-line-height: var(--typography-line-height-110)</code>.</li>
        <li><strong>Breaking — letter spacing:</strong> <code>--typography-spacing-3</code> (<code>0.03em</code>) is removed and replaced by <code>--typography-spacing-1: 0.01em</code>. Brand headings are the only text that used it.</li>
        <li>Figma: <code>Typography/spacing/3%</code> is renamed to <code>1%</code>, <code>typography/brand/md/{size,line-height}</code> are added, and the letter-spacing variables have short descriptions (they end up as comments in production's <code>_variables.styl</code>).</li>
        <li>Figma text styles: <code>Brand/Heading/xl</code> and <code>lg</code> use 1% letter spacing, <code>Brand/Heading/md</code> is new.</li>
        <li><code>pnpm tokens:check</code> expects the new letter-spacing set and the <code>md</code> tokens.</li>
        <li><code>tokens.json</code> and <code>tokens.rgb.json</code> re-exported (exporter 1.3.2). They also carry a rename already made in Figma for the textarea work: <code>--textarea-counter-gap</code> / <code>-text</code> → <code>--input-counter-gap</code> / <code>-text</code>. The code for it lands with that work; <code>tokens.css</code> is unchanged here.</li>
      </ul>

      <h3 style="margin-top:1rem">Page Header, Promo Card — brand heading changes</h3>
      <ul>
        <li><strong>Page Header heading</strong>: 40px from a 600px viewport and 56px from 768px (was 32px up to 1480px); letter spacing 3% → 1%. The badge seal is <code>sm</code> next to the 32px and 40px heading, <code>md</code> next to 56px.</li>
        <li><strong>Promo Card headline</strong>: letter spacing 3% → 1%. Its size is unchanged.</li>
      </ul>

      <h3 style="margin-top:1rem">Breadcrumbs — dark text follows production's <code>$color-text-primary</code></h3>
      <ul>
        <li>Production replaced its hardcoded grey-90 dark text with <code>$color-text-primary</code> (<a href="https://github.com/slevomat/minis-design-system/issues/46">issue 46</a>, live since 2026-12-21), so the breadcrumbs text no longer needs its own dark value. Light mode is unchanged. The chevron keeps its grey-70 dark override.</li>
        <li>Docs: <code>breadcrumbs.md</code> describes the new values; <code>input.md</code> no longer lists the dark value text as a difference, because production's input text now matches Mini*S.</li>
        <li><strong>Tokens:</strong> <code>--breadcrumbs-text</code> in dark: <code>var(--color-grey-90)</code> (#e3e4e6) → <code>var(--color-text-primary)</code> (#f1f3f5). The dark override is removed.</li>
      </ul>

      <h3 style="margin-top:1rem">Tag — Figma toggle icon follows its tokens</h3>
      <ul>
        <li>Figma <code>tag/toggle</code>, all 16 variants: the icon fill was a raw black, so the heart stayed black in dark mode and <code>In Color=true</code> never showed the red one. It is now bound to <code>Color/Interaction/secondary/default/accent</code> (<code>In Color=false</code>, same as the label) or <code>Color/Interaction/danger/default/accent</code> (<code>In Color=true</code>), as <code>&lt;minis-tag variant="toggle"&gt;</code> already does. The hidden <code>Icon/close</code> layers are bound too. No code or token change.</li>
        <li>Figma <code>tag/toggle</code>, icon only + disabled + in colour: the icon is now the outline <code>Icon/heart</code> (was <code>Icon/heart-fill</code>). Only <code>State=Toggled</code> uses the filled heart; every other state uses the outline.</li>
      </ul>

      <h3 style="margin-top:1rem">Topbar — Figma sun and moon icons follow the theme</h3>
      <ul>
        <li>Figma <code>TopBar</code>, <code>vibe-apps</code>: the icons in the light/dark toggle had a raw black fill and stayed black in dark mode. Both are now bound to <code>Color/Interaction/secondary/default/accent</code>. No code or token change.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-16 (input, file upload, textarea, radio, select, stepper, search) -->
      <div class="cl-heading">
        <h2 id="2026-12-16" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-16</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-16">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Navigation — Figma idle underline is transparent, as production</h3>
      <ul>
        <li>Figma <code>Navigation-item</code>, <code>State=default</code>: the underline is now <code>Color/core/transparent</code> (was <code>white-a5</code>, a faint line in dark mode), as production's <code>border-bottom 3px solid transparent</code>. The web component was already transparent.</li>
        <li>Idle text stays <code>--color-text-primary</code> (#f1f3f5 in dark), production's own semantic token; production's nav links hardcode grey-90 (#e3e4e6) instead.</li>
      </ul>

      <h3 style="margin-top:1rem">Search — new <code>&lt;minis-search&gt;</code></h3>
      <ul>
        <li>One search field for production's three (header, error page, filters), on the Input skin: sizes <code>md</code> / <code>lg</code>, hover, focus, error, disabled, <code>loading</code>.</li>
        <li>Leading magnifier, clear button once there is a value (Escape clears too). <code>submit-label</code> adds a submit button: the magnifier moves into it and turns blue while the field has focus. Enter and the button fire a cancelable <code>search</code> event and submit the form.</li>
        <li>Label visually hidden by default, still read by screen readers (<code>label-visible</code> shows it). A <code>results</code> slot is reserved for the autocomplete.</li>
        <li>New story <em>Components → Inputs → Search</em>; Figma <code>search</code> on the Inputs page with a docs card.</li>
        <li><strong>Tokens:</strong> new <code>--search-width</code> (100%), <code>--search-icon</code> (<code>var(--color-text-accent-link)</code>), <code>--search-icon-inset</code> (12px, 10px from 1008px), <code>--search-padding-start</code> (32px), <code>--search-padding-start-plain</code> (12px), <code>--search-clear-icon</code> (<code>var(--color-text-secondary)</code>), <code>--search-clear-icon-hover</code> (<code>var(--color-text-primary)</code>), <code>--search-submit-active-surface</code> (<code>var(--color-interaction-primary-surface)</code>), <code>--search-submit-active-icon</code> (<code>var(--color-interaction-primary-accent)</code>).</li>
      </ul>

      <h3 style="margin-top:1rem">Input — new <code>&lt;minis-input&gt;</code> and the shared field anatomy</h3>
      <ul>
        <li>Production's text field as a Mini*S component, production look on Mini*S tokens: types text, email, tel, url, number, search, date, time; sizes <code>md</code> (40 → 32 px from 1008 px) and <code>lg</code> (always 40 px, production <code>.input--big</code>).</li>
        <li>States hover, focus (blue + glow), invalid (red + glow, like <code>:user-invalid</code>), disabled, readonly and <code>loading</code>.</li>
        <li>Field anatomy: <code>label</code>, <code>description</code>, <code>error</code> (production <code>.inline-error-message</code>), each with a slot — from the base class <code>MinisFormField</code> that textarea, select, password, stepper and phone will reuse.</li>
        <li>Form-associated: value, name, reset, <code>&lt;fieldset disabled&gt;</code>, native validity mirrored.</li>
        <li>New story <em>Components → Inputs → Input</em>; Figma <code>input</code> component set with a docs card. <code>checkbox.figma.ts</code> added.</li>
        <li><strong>Tokens:</strong> new <code>--input-field-border-hover</code> (<code>var(--color-border-strong)</code>), <code>--input-border-focus</code>, <code>--input-shadow</code> (none in dark), <code>--input-focus-shadow</code>, <code>--input-invalid-shadow</code>, <code>--input-border-radius</code>, <code>--input-padding-x</code>, <code>--input-width</code> (220px), <code>--input-height</code> / <code>--input-font-size</code> (40 / 16, 32 / 14 from 1008px), <code>--input-lg-height</code>, <code>--input-lg-font-size</code>, <code>--input-disabled-opacity</code>, <code>--input-loader-color</code>, <code>--input-gap</code>, <code>--input-label-gap</code>, <code>--input-color-scheme</code>, <code>--input-label-*</code>, <code>--input-description-*</code>, <code>--input-error-message-*</code> (surface <code>var(--color-feedback-error-light)</code>, dark <code>var(--color-red-10)</code>).</li>
      </ul>

      <h3 style="margin-top:1rem">File Upload — new <code>&lt;minis-file-upload&gt;</code></h3>
      <ul>
        <li>Production's multiupload dropzone: dashed frame, hover tint, dashed focus outline, drag-over frame, thumbnail grid (3 / 4 / 6 per row by its own width) with a progress overlay and a remove button per file.</li>
        <li>Click or drop, <code>accept</code>, <code>multiple</code>, <code>max-files</code>, <code>max-size</code>, duplicates; events <code>files-added</code>, <code>file-rejected</code>, <code>file-removed</code>, <code>change</code>. It never uploads — the app calls <code>setProgress()</code>, <code>setDone()</code>, <code>setError()</code>.</li>
        <li>Form-associated: submits the files under <code>name</code>, resets with the form, supports <code>required</code>.</li>
        <li>Production look on Mini*S semantic tokens, no new tokens; differences listed in <code>docs/ai-prompts/components/file-upload.md</code>. Figma: <code>file upload</code> on <code>📁 Inputs</code> with a docs card.</li>
      </ul>

      <h3 style="margin-top:1rem">Textarea — new <code>&lt;minis-textarea&gt;</code></h3>
      <ul>
        <li>Production's textarea on the shared field anatomy (<code>MinisFormField</code>): label, description, inline error, form association, sizes <code>md</code> / <code>lg</code>, <code>loading</code>.</li>
        <li>Production skin: min-height 40 px (32 px from 1008 px), padding 8 px, 22 px lines from 1008 px, <code>resize: vertical</code>; <code>rows</code> (default 2).</li>
        <li><code>autoresize</code>: grows with the text and shrinks back, up to <code>--textarea-max-height</code>, then scrolls.</li>
        <li>Character counter: any <code>maxlength</code> shows <code>n/max</code> right-aligned on the description row; <code>no-counter</code> hides it. The counter lives in the shared <code>MinisFormField</code>, so <code>&lt;minis-input&gt;</code> has it too, opt-in with <code>counter</code>. <code>&lt;minis-search&gt;</code> inherits it the same way.</li>
        <li>New story <em>Components → Inputs → Textarea</em>; Figma <code>textarea</code> component set (Size × State × Counter) with a docs card. Differences from production in <code>docs/ai-prompts/components/textarea.md</code>.</li>
        <li><strong>Tokens:</strong> new <code>--textarea-min-height</code> (<code>var(--pixel-px-40)</code>, <code>var(--pixel-px-32)</code> from 1008px), <code>--textarea-lg-min-height</code> (<code>var(--pixel-px-40)</code>), <code>--textarea-padding-y</code> (<code>var(--linear-sp-linear-2)</code>), <code>--textarea-line-height</code> (<code>var(--typography-line-height-125)</code>, <code>var(--pixel-px-22)</code> from 1008px), <code>--textarea-lg-line-height</code>, <code>--textarea-max-height</code> (<code>none</code>), and the shared <code>--input-counter-gap</code> (<code>var(--linear-sp-linear-2)</code>), <code>--input-counter-text</code> (<code>var(--color-text-secondary)</code>), <code>--input-counter-over-text</code> (<code>var(--color-text-accent-danger)</code>).</li>
      </ul>

      <h3 style="margin-top:1rem">Radio — new <code>&lt;minis-radio&gt;</code> + <code>&lt;minis-radio-group&gt;</code></h3>
      <ul>
        <li>Production's form radio, production look on Mini*S tokens. The group owns <code>name</code>, <code>value</code>, <code>label</code>, <code>required</code>, form reset and <code>&lt;fieldset disabled&gt;</code>; one Tab stop, arrow keys move and select (skipping disabled options, wrapping). <code>orientation</code> = <code>vertical | horizontal</code>.</li>
        <li>Native look: 16px circle, thin accent ring and 10px dot, white face in both modes, label 6px right, 16px text (14px from 1008px).</li>
        <li><code>variant="list"</code> = production's settings list (bordered rows, separator, bold selected label).</li>
        <li>New story <em>Components → Inputs → Radio</em>; Figma <code>radio</code> and <code>radio-group</code> on the Inputs page with a docs card.</li>
        <li><strong>Tokens:</strong> new <code>--radio-accent</code> (<code>var(--color-interaction-primary-surface)</code>), <code>--radio-accent-hover</code> (<code>var(--color-interaction-primary-hover-surface)</code>), <code>--radio-border</code> (<code>var(--color-grey-50)</code>), <code>--radio-border-hover</code> (<code>var(--color-grey-40)</code>), <code>--radio-surface</code> (<code>var(--color-core-white)</code>), <code>--radio-label</code> (<code>var(--color-text-primary)</code>), <code>--radio-list-border</code> (<code>var(--color-border-subtle)</code>), <code>--radio-list-separator</code> (<code>var(--color-separator)</code>), <code>--radio-list-surface</code> (<code>var(--color-surface-primary)</code>).</li>
      </ul>

      <h3 style="margin-top:1rem">Select — new <code>&lt;minis-select&gt;</code></h3>
      <ul>
        <li>Production's native select on the shared field anatomy (label, description, error, form association, validity): sizes <code>md</code> (40 → 32 px from 1008 px) and <code>lg</code> (production <code>.select--big</code>), states hover, focus, invalid, disabled, readonly, <code>loading</code>.</li>
        <li>Options are light-DOM <code>&lt;option&gt;</code> / <code>&lt;optgroup&gt;</code> children, kept in sync; <code>placeholder</code> adds production's empty first option (<em>Vyberte</em>).</li>
        <li>Native OS arrow, no default width — as production.</li>
        <li>New story <em>Components → Inputs → Select</em>; Figma <code>select</code> component set on the Inputs page with a docs card.</li>
        <li><strong>Tokens:</strong> new <code>--select-option-disabled-text</code> (<code>var(--color-grey-80)</code>, dark <code>var(--color-grey-60)</code>).</li>
      </ul>

      <h3 style="margin-top:1rem">Stepper — new <code>&lt;minis-stepper&gt;</code></h3>
      <ul>
        <li>Production's dynamic counter (− number +) on the shared field anatomy: 44 × 40 px buttons with only the outer corners rounded, bold 20px link-coloured glyphs, 80px field (<code>input-width</code> = <code>narrow</code> 44 / <code>wide</code> 142), no shadow or glow.</li>
        <li><code>min</code> / <code>max</code> / <code>step</code>; the value is clamped on commit, non-numbers revert. At a limit the button turns grey but stays clickable, and + at <code>max</code> shows <code>max-hint</code> for 2 s. Arrow Up / Down, Home / End, Escape.</li>
        <li><code>unit</code> / <code>formatValue</code> show a count text ("2 ks") while not focused; <code>layout="one-line"</code> puts the label beside it (travel persons); <code>disabled</code> dims the whole counter to 50 %.</li>
        <li>Form-associated like Input. New story <em>Components → Inputs → Stepper</em>; Figma <code>stepper</code> on the Inputs page with a docs card.</li>
        <li><strong>Tokens:</strong> new <code>--stepper-height</code> (<code>var(--pixel-px-40)</code>), <code>--stepper-button-width</code> (<code>var(--pixel-px-44)</code>), <code>--stepper-button-border</code> (<code>var(--color-border)</code>, dark <code>var(--color-border-subtle)</code>), <code>--stepper-button-surface</code> / <code>--stepper-button-hover-surface</code> (<code>var(--color-interaction-secondary-surface)</code> / <code>-hover-surface</code>), <code>--stepper-button-accent</code> (<code>var(--color-text-accent-link)</code>), <code>--stepper-button-font-size</code> (<code>var(--typography-size-xl)</code>), <code>--stepper-button-font-weight</code> (<code>var(--typography-weight-bold)</code>), <code>--stepper-button-disabled-surface</code> (<code>var(--color-grey-95)</code>, dark <code>var(--color-background)</code>), <code>--stepper-button-disabled-accent</code> (<code>var(--color-grey-80)</code>, dark <code>var(--color-grey-70)</code>), <code>--stepper-input-width</code> (80px), <code>--stepper-input-wide-width</code> (142px), <code>--stepper-input-one-line-width</code> (<code>var(--pixel-px-48)</code>), <code>--stepper-one-line-max-width</code> (360px), <code>--stepper-disabled-opacity</code> (0.5).</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens — Figma re-export with the input variables</h3>
      <ul>
        <li>Figma re-export (exporter 1.3.2, 2026-12-16): <code>tokens.json</code> / <code>tokens.rgb.json</code> now carry the plan 036 input variables — 3 Layout (<code>--input-height</code>, <code>--input-font-size</code>, <code>--textarea-min-height</code>) and 35 Components (<code>--input-*</code>, <code>--radio-*</code>, <code>--textarea-*</code>, <code>--stepper-*</code>), all resolving to the values in <code>tokens.css</code>. Nothing removed, renamed or re-valued.</li>
        <li>The <code>--textarea-*</code> tokens reach <code>tokens.css</code> with the textarea branch (PR #49); until then <code>tokens:check --css</code> warns about <code>--textarea-min-height</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.9: the docs card template carries the TODO pill</h3>
      <ul>
        <li><code>/minis:figma-docs</code>: the Figma docs card template has a TODO pill next to Storybook — set it when a todo plan covers the component, delete it otherwise.</li>
        <li>Figma: TODO pills on the cards of every open plan that covers one (#001, #002, #030, #031, #034, #036).</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.8: docs cards link their todo plan</h3>
      <ul>
        <li><code>/minis:figma-docs</code>: next to the Storybook pill, a <code>TODO #NNN</code> pill links the todo plan that covers the component on GitHub.</li>
        <li><code>/minis:figma-docs</code>: components and docs cards sit directly on the page, never inside a Figma section.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-15 (minis 0.3.4: coach reminds to update Figma docs cards) -->
      <div class="cl-heading">
        <h2 id="2026-12-15" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-15</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-15">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Breadcrumbs — new <code>&lt;minis-breadcrumbs&gt;</code> + <code>&lt;minis-breadcrumbs-item&gt;</code></h3>
      <ul>
        <li>Built from production's breadcrumbs for the deal detail row, which was a hand-rolled <code>&lt;nav&gt;</code>. A <code>&lt;nav&gt;</code> landmark with a list of items and an <code>action</code> slot for one trailing control (the save toggle).</li>
        <li>Below 944px of its own width (a 1008px viewport) the trail stays on one line, scrolls sideways into the container padding, starts at the end and fades the edges with more to scroll; wider, it wraps.</li>
        <li>Items are links or the current page (last, <code>aria-current="page"</code>); a 10px <code>arrow-right</code> chevron between them.</li>
        <li>Matches production in light and dark: items #000 / #e3e4e6, chevrons #6b6b70 / #a8a9a8, 14px on a 24px line, 48px row.</li>
        <li>New story <em>Components → Navigations → Breadcrumbs</em>; <em>Page Templates → Deal detail</em>, <code>layouts/deal-detail.md</code> and the <code>create-minis</code> template use it.</li>
        <li>Figma: <code>breadcrumbs</code> and <code>breadcrumbs-item</code> on the Navigations page with a docs card; the deal detail page template's Breadcrumbs slot holds an instance.</li>
        <li><strong>Tokens:</strong> new <code>--breadcrumbs-text</code> (<code>var(--color-text-primary)</code>, dark <code>var(--color-grey-90)</code>), <code>--breadcrumbs-separator</code> (<code>var(--color-text-secondary)</code>, dark <code>var(--color-grey-70)</code>), <code>--breadcrumbs-fade</code> (<code>var(--color-background)</code>), <code>--breadcrumbs-gap</code>, <code>--breadcrumbs-separator-size</code>, <code>--breadcrumbs-item-padding-y</code>, <code>--breadcrumbs-line-height</code>, <code>--breadcrumbs-bleed</code> (<code>var(--container-padding)</code>).</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.7: <code>/minis:app</code> doesn't force the website layout</h3>
      <ul>
        <li><code>/minis:app</code>: the sidebar side is the vibe app's own choice. The production listing layout (filters on the left) applies only when the page is a Slevomat web page; the rule stays in the layout docs for Figma-to-production work.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.6: page-to-figma knows the breadcrumbs</h3>
      <ul>
        <li><code>/minis:page-to-figma</code>: production's <code>.breadcrumb</code> (with the save toggle) maps to the Figma <code>breadcrumbs</code> component and is no longer a gap.</li>
        <li>Version <code>0.3.5</code> → <code>0.3.6</code>; reaches people once tagged and the catalog entry moves to that tag.</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens — <code>--color-surface-header</code></h3>
      <ul>
        <li><strong>New</strong> <code>--color-surface-header</code>: <code>var(--color-surface-primary)</code> (#ffffff), dark <code>var(--color-background)</code> (#1b1c20). Compared with production, our dark header was #363b3e; production's header and tabs band are the page background.</li>
        <li>Figma: new Foundation variable <code>Color/Surface/header</code>, bound on TopBar, Navigation (main nav, Tabs), every page template header band and the deal detail Tabs band.</li>
        <li>Header and tabs bands in the layout docs, the <code>create-minis</code> template and the Page Templates stories use it. </li>
        <li>Figma re-export: <code>tokens.json</code> / <code>tokens.rgb.json</code> now carry <code>--color-surface-header</code> and the six Deal Card / Promo Card spacing tokens already in <code>tokens.css</code>; nothing removed or re-valued.</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens — dark-mode colours match Figma and production</h3>
      <ul>
        <li>Dark <code>--schemas-classic-interaction-primary-surface</code> / <code>-border</code>: blue-45 (#006eb9) → blue-65 (#00b2e5); <code>-hover-surface</code> / <code>-hover-border</code>: blue-35 → blue-75 (#4dcdff).</li>
        <li><code>--color-interaction-primary-hover-surface</code> / <code>-border</code> now go through <code>--theme-interaction-primary-hover-*</code>: classic light unchanged, the gift schema hovers to its own yellow.</li>
        <li>Dark <code>--color-interaction-secondary-border</code>: grey-80 → grey-70; <code>--color-interaction-danger-surface</code> → <code>var(--color-surface-primary)</code>; new dark <code>--color-interaction-transparent-hover-border</code>.</li>
        <li><code>--navigation-border-color</code>: <code>--color-border</code> → <code>--color-border-subtle</code>, as production; Figma Navigation strokes rebound to <code>Color/Border/subtle</code>.</li>
        <li><code>pnpm tokens:check --css</code> now compares colour references in light and dark, so this drift fails the check next time.</li>
      </ul>

      <h3 style="margin-top:1rem">Topbar — logo colour from the token</h3>
      <ul>
        <li><strong>Fix:</strong> the logo artwork hardcoded <code>#00B2E5</code>, the dark-mode colour, so light pages showed the wrong blue. <code>&lt;minis-topbar&gt;</code> now colours the logo with <code>--color-interaction-primary-surface</code> (override <code>--topbar-logo-color</code>), as production and Figma do; the artwork uses <code>fill="currentColor"</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Card Grid — slotted photos fill their cells</h3>
      <ul>
        <li><strong>Fix:</strong> a slotted <code>&lt;img&gt;</code> now fills its cell and crops (<code>object-fit: cover</code>). Before, it kept its own aspect ratio and covered the gaps — the photogallery's wide photo ran under the two thumbnails.</li>
      </ul>

      <h3 style="margin-top:1rem">Page Templates — Deal detail in Storybook</h3>
      <ul>
        <li>New story <em>Page Templates → Deal detail</em>: the Figma deal detail template built from Mini*S web components — header band, breadcrumbs + save toggle, photo gallery card grid, title, tabs band, <code>&lt;minis-sidebar-layout&gt;</code> with the price box on the right, and more deals as a swipeable row of carousel Deal Cards. Below 1008px the sidebar stacks under the main column.</li>
        <li>Both page stories show the real Slevomat logo in the topbar instead of a text stand-in.</li>
      </ul>

      <h3 style="margin-top:1rem">Page Templates — Listing in Storybook</h3>
      <ul>
        <li>New story <em>Page Templates → Listing</em>: the Figma listing template built from Mini*S web components — topbar + main nav, page header, quick-filter tags, then <code>&lt;minis-sidebar-layout sidebar-position="left"&gt;</code> with filters on the left and Deal Card results on the right. Below 1008px the filters stack above the results.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.5: listings get their filters on the left</h3>
      <ul>
        <li><code>/minis:app</code>: a listing with filters uses <code>sidebar-position="left"</code>, as production's category pages, and points to the Listing story.</li>
        <li>Version <code>0.3.4</code> → <code>0.3.5</code>; reaches people once tagged and the catalog entry moves to that tag.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.4: the coach reminds you to update Figma docs cards</h3>
      <ul>
        <li>New coach rule set <strong>figma-docs</strong>: after any <code>use_figma</code> write to the MiniS DS file, Claude is reminded to update the docs card of every page the change touches (overview, usage, dev notes, a changelog row dated that day) with <code>/minis:figma-docs</code>, in the same session. Once per session; reads and other files stay quiet.</li>
        <li><code>/minis:figma-docs</code> and <code>CLAUDE.md</code> state the rule: every change to Mini*S in Figma updates its docs card.</li>
        <li>The Figma-write pattern is shared by the rule sets and also counts descriptions, layout sizing, spacing and variable bindings as writes.</li>
        <li>Version <code>0.3.3</code> → <code>0.3.4</code>; reaches people once tagged and the catalog entry moves to that tag.</li>
      </ul>

      <h3 style="margin-top:1rem">Figma docs — sidebar-layout and page templates</h3>
      <ul>
        <li>Breakpoints &amp; Containers changelog card: 11 Dec 2026 row for the <code>Sidebar position</code> property.</li>
        <li>Page templates docs card: listing filters on the left in the overview, usage and dev notes, plus an 11 Dec 2026 changelog row.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-11 (minis 0.3.2: proposal issues assigned to the illustration designer) -->
      <div class="cl-heading">
        <h2 id="2026-12-11" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-11</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-11">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.3: backup assignee for proposal issues</h3>
      <ul>
        <li><code>/minis:illustration</code> and <code>/minis:animate</code>: when GitHub refuses <code>--assignee JirkaKlima</code>, the issue goes to the backup illustrator <code>michalstrnadel</code> (Michal Strnadel), and only then is it created unassigned. The user is told who it went to.</li>
        <li>Version <code>0.3.2</code> → <code>0.3.3</code>; reaches people once tagged and the catalog entry moves to that tag.</li>
      </ul>

      <h3 style="margin-top:1rem">Sidebar Layout — sidebar on the left for listings</h3>
      <ul>
        <li>New attribute <code>sidebar-position</code> = <code>right</code> (default, unchanged) | <code>left</code>. <code>left</code> puts the 320px sidebar left of the main column and renders it first, so reading order, tab order and the stacked order (sidebar above main below 1008px) follow what is seen. New type export <code>SidebarPosition</code>.</li>
        <li>Why: production's category listings put the filters on the left (<code>flex-wrapper--reverse</code>); the production reference had recorded "right". Corrected from the production code.</li>
        <li>Figma <code>sidebar-layout</code>: new <code>Sidebar position</code> property (right | left); all variants hug their height. Figma <code>page template/listing</code>: filters slot first — left from <code>lg</code>, above the results below it.</li>
        <li>New story <em>Sidebar Layout → Sidebar on the left (listing)</em>. No token changes.</li>
      </ul>

      <h3 style="margin-top:1rem">Topbar — <code>vibe-apps</code> gets an actions slot for a toggle group</h3>
      <ul>
        <li><code>&lt;minis-topbar variant="vibe-apps"&gt;</code> now renders the <code>actions</code> slot on the right — for app-level controls, typically a toggle group of icon-only <code>&lt;minis-tag variant="toggle"&gt;</code>. No search, still.</li>
        <li>Actions gap on <code>vibe-apps</code>: <code>--topbar-actions-gap</code> falls back to <code>--linear-sp-linear-2</code> (8px), matching Figma; <code>web</code> keeps 10px.</li>
        <li>Figma TopBar <code>vibe-apps</code>: new <strong>Actions</strong> slot, defaulting to a sun/moon toggle pair.</li>
        <li>New story <em>Topbar → Vibe apps — with a toggle group</em>.</li>
      </ul>

      <h3 style="margin-top:1rem">Topbar, Navigation — Figma components are layout-neutral, like the web components</h3>
      <ul>
        <li>Figma <code>TopBar</code> (both variants): removed the 100px side padding and the inner 1240px / 32px container. It now spans whatever it is placed in, exactly like <code>&lt;minis-topbar&gt;</code>, which has no padding or max-width of its own. In the page templates it no longer sits narrower than the Navigation below it.</li>
        <li>Production rebuilds: TopBar + Navigation wrapped in a container bound to <code>container/width</code> + <code>container/padding</code>.</li>
        <li>Figma <code>TopBar</code> search (<code>web</code> variant): no longer absolutely positioned at a fixed 300px. It sits in the auto-layout row and shrinks on narrower bars instead of sliding under the actions, like the web component's search. There is still no mobile topbar.</li>
        <li>Figma <code>Navigation</code> (<code>main nav</code> and <code>Tabs</code>): same fix — removed the inner 1240px container and its 32px side padding; the <code>main nav</code> item slot now fills. In the templates the TopBar logo and the first navigation item now start on the same edge.</li>
        <li>Web components unchanged: keep wrapping <code>&lt;minis-topbar&gt;</code> and a <code>main-nav</code> <code>&lt;minis-navigation&gt;</code> in <code>&lt;minis-container&gt;</code>.</li>
        <li>Figma docs cards for TopBar and Navigation updated.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.2: proposal issues are assigned to the illustration designer</h3>
      <ul>
        <li><code>/minis:illustration</code> and <code>/minis:animate</code>: the GitHub issue for a proposal is created with <code>--assignee JirkaKlima</code>, so it lands in the designer's queue. If GitHub refuses the assignee, the issue is created without one and the user is told to assign the designer by hand.</li>
        <li>Version <code>0.3.1</code> → <code>0.3.2</code>; reaches people once tagged and the catalog entry moves to that tag.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-09 (Navigation, Menu: "Další" selected instead of reordering) -->
      <div class="cl-heading">
        <h2 id="2026-12-09" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-09</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-09">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Navigation, Menu — "Další" is selected instead of the row reordering</h3>
      <ul>
        <li><code>&lt;minis-navigation variant="main-nav"&gt;</code>: the row keeps source order whatever is active. An active item that doesn't fit stays in the "Další" menu; <strong>"Další" is shown selected</strong> (blue, bold, underline; green for a <code>color="positive"</code> item) and the item is highlighted in the panel. Before, the item was pulled into the row and categories moved from page to page.</li>
        <li>New <code>current-label</code> attribute (default <code>aktuální stránka</code>): screen readers hear "Další, aktuální stránka: Dárky".</li>
        <li><code>&lt;minis-menu&gt;</code>: new <code>active</code>, <code>color</code> (<code>default | positive</code>) and <code>active-label</code> props for the selected trigger, which reserves its bold width.</li>
        <li><code>&lt;minis-navigation-item&gt;</code>: the active item carries <code>aria-current</code>.</li>
        <li>New stories: Navigation → Overflow — selected item in the menu, Menu → Selected trigger (a full navigation with "Další" selected). Figma Navigation component and docs card updated.</li>
      </ul>
      <h4>Tokens</h4>
      <ul>
        <li>No new tokens — the selected trigger reads <code>--navigation-item-active-accent</code>, <code>--navigation-item-active-border-color</code> and <code>--color-text-accent-positive</code>.</li>
      </ul>

      <!-- 2026-12-08 (Deal Card + Price Label: 8px blocks, wide inset, larger list price; Illustration: two versions; minis 0.3.1) -->
      <div class="cl-heading">
        <h2 id="2026-12-08" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-08</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-08">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Deal Card, Price Label — 8px blocks, wide inset, larger list price (beta)</h3>
      <ul>
        <li><code>&lt;minis-deal-card&gt;</code> list, wide (≥ 400px): the texts and feature chips now have the 8px inset too; the photo still spans the card. A long title can wrap one line earlier.</li>
        <li>Gap between the title, labels and info blocks: 8px in list (was 6) and carousel (was 4). Cards are 6px (list) / 8px (carousel) taller.</li>
        <li><code>&lt;minis-price-label size="md"&gt;</code>: the price is 18px / 133% (Figma Heading/md, was 16px); the label is 40px tall (was 38). <code>size="sm"</code> unchanged.</li>
        <li>Figma components and the Deal Card docs card updated the same day.</li>
        <li><code>&lt;minis-promo-card&gt;</code> follows: 8px between title and description (was 6) and the 8px text inset at both widths (was below 400px only). Cards are 2px taller; in a listing row the photo and title stay level with the Deal Card. Figma Promo Card and its docs card updated.</li>
      </ul>
      <h4 style="margin-top:.75rem">Tokens</h4>
      <ul>
        <li><code>--deal-card-texts-gap</code>: <code>var(--pixel-px-6)</code> (6px) → <code>var(--linear-sp-linear-2)</code> (8px)</li>
        <li><code>--deal-card-carousel-texts-gap</code>: <code>var(--linear-sp-linear-1)</code> (4px) → <code>var(--linear-sp-linear-2)</code> (8px)</li>
        <li><code>--deal-card-inset</code>: unchanged (8px), now on the list card at both widths</li>
        <li><code>--promo-card-texts-gap</code>: <code>var(--pixel-px-6)</code> (6px) → <code>var(--linear-sp-linear-2)</code> (8px)</li>
        <li><code>--promo-card-inset</code>: unchanged (8px), now at both widths</li>
        <li>Figma <code>.Components</code>: new <code>Deal-card/texts-gap</code>, <code>Deal-card/carousel-texts-gap</code>, <code>Deal-card/inset</code> (→ <code>linear/sp-linear-2</code>) and <code>Deal-card/features-padding-y</code> (→ <code>linear/sp-linear-1</code>), plus <code>Promo-card/texts-gap</code> and <code>Promo-card/inset</code> (→ <code>linear/sp-linear-2</code>), exported as the existing <code>--deal-card-*</code> / <code>--promo-card-*</code> names. Fixed on purpose, not the responsive <code>--spacing-layout-*</code> scale.</li>
      </ul>

      <h3 style="margin-top:1rem">Illustration — two versions; main components moved to MiniS DS</h3>
      <ul>
        <li><strong>The centred-cog version is dropped.</strong> Every piece has two versions: no background (400 × 400) and cog on top (400 × 457).</li>
        <li><code>&lt;minis-illustration&gt;</code>: <strong>breaking:</strong> <code>cog="centred"</code> is removed; <code>cog</code> is <code>none</code> · <code>top</code>. Nobody used it; leftover markup renders without a cog — use <code>cog="top"</code>.</li>
        <li>Main components moved from the designer's WIP file to <strong>MiniS DS</strong>, page ↳ Illustrations (<code>6486:3063</code>), each the first illustration in its <em>&lt;Name&gt; – animace</em> section, next to its animations. Only the illustration designer changes them; <code>email</code> is still only in the WIP file. Code Connect points to the new components.</li>
        <li>Storybook: Playground defaults to <code>cog="top"</code>; the cog select offers none / top; the story "All on the centred cog" is removed. Docs examples use <code>cog="top"</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.1: illustration skills follow the two decisions</h3>
      <ul>
        <li><code>/minis:illustration</code> and <code>/minis:animate</code>: two versions only; references point to the MiniS DS components and approved animations (new node IDs and component keys).</li>
        <li>Design coach: advice says <code>cog="top"</code>, and a new rule flags any <code>cog</code> value other than none / top.</li>
        <li>Version <code>0.3.0</code> → <code>0.3.1</code>; reaches people once tagged and the catalog entry moves to that tag.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-06 (minis 0.3.0: /minis:coach and the design coach; minis 0.2.0: /minis:illustration, /minis:animate; Illustration component) -->
      <div class="cl-heading">
        <h2 id="2026-12-06" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-06</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-06">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.3.0: the design coach (<code>/minis:coach</code>)</h3>
      <ul>
        <li><strong>Design coach</strong> (beta): Mini*S design advice while you work. In Claude Code a hooks module checks every edit and every Figma write against the rule sets; when a rule applies, Claude gets a short note (the rule quoted from its source, what was seen, the fix, the command to use) and you get one toast. Advice, never a block; each rule once per file per session.</li>
        <li><code>/minis:coach</code> (beta): the same rules on request — reviews a screen, file, diff, Figma frame or pasted snippet. Also works in claude.ai chat and Claude Design (no live coach there).</li>
        <li>First rule set: <strong>illustrations</strong>, from the Figma Illustrations docs card — one per screen, sizes 224 / 120 / 96 / 64, cog rules, motion, proposals only. It points to <code>/minis:illustration</code> and <code>/minis:animate</code>. Tokens, layout and patterns come as further rule sets (plan 035).</li>
        <li>Needs a current Claude Code (tested on 2.1.335). Version <code>0.2.0</code> → <code>0.3.0</code>, tag <code>minis--v0.3.0</code>; reaches people once the catalog entry moves to that tag.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.2.0: <code>/minis:illustration</code> and <code>/minis:animate</code></h3>
      <ul>
        <li><code>/minis:illustration</code> (beta): draws a new piece for the Slevomat illustration set from the designer's rules and measures it against library neighbours. Always a <strong>proposal</strong>: anyone in their own Figma file, design-system owners in MiniS DS → Illustrations → <em>Illustration proposals</em>. Ends with a review request for the illustration designer; only the designer moves a piece into the library.</li>
        <li><code>/minis:animate</code> (beta): animates an illustration in Figma Motion in the fixed style (1.8 s, last frame = the static picture), on a copy, after the user says what it should do; checked on video (needs ffmpeg).</li>
        <li>Tested end to end on 2026-12-06 in MiniS DS. Fixes from the test: neighbours are cloned or pasted (the illustration file isn't a published library), and a rotated gloss gets its gradient reset after import.</li>
        <li>Version <code>0.1.2</code> → <code>0.2.0</code>, tag <code>minis--v0.2.0</code>; reaches people once the catalog entry moves to that tag.</li>
      </ul>

      <h3 style="margin-top:1rem">Illustration — new component (beta)</h3>
      <ul>
        <li><code>&lt;minis-illustration&gt;</code>: the 16 pieces of the Slevomat illustration library, static. <code>name</code>, <code>size</code> (<code>sm</code> 64 · <code>md</code> 96 default · <code>lg</code> 120 · <code>xl</code> 224 px), <code>cog</code> (<code>none</code> default · <code>centred</code> · <code>top</code>), <code>label</code> (empty = decorative).</li>
        <li>Drawings exported from the library components; the cog takes the <code>-95</code> tint of the piece's main colour (<code>--color-yellow-95</code>, <code>-blue-95</code>, <code>-red-95</code>, <code>-green-95</code>). Overrides <code>--illustration-size</code> and <code>--illustration-cog-color</code>; no new tokens.</li>
        <li>Static only — animations come later. New pieces only through <code>/minis:illustration</code> and the illustration designer's approval.</li>
        <li>Docs: <code>docs/ai-prompts/components/illustration.md</code> and the new foundation page <code>docs/ai-prompts/illustrations.md</code>.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-04 (minis 0.1.2: /minis:app in claude.ai chat; Promo Card component; Deal Card Figma cleanup, labels moved into MiniS) -->
      <div class="cl-heading">
        <h2 id="2026-12-04" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-04</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-04">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Deal Card, Promo Card — equal heights in a row</h3>
      <ul>
        <li>Both cards fill their host's height: in a grid or flex row that stretches its items (the default <code>align-items</code>), every card is as tall as the tallest one.</li>
        <li><code>&lt;minis-deal-card&gt;</code>: list — spare height under the info rows, <code>features</code> chips on the bottom edge; carousel — the bordered text box grows to the bottom.</li>
        <li><code>&lt;minis-promo-card&gt;</code>: spare height under the description; the photo stays level with the Deal Cards'.</li>
        <li>Outside a stretching parent nothing changes. No token changed.</li>
        <li>Figma: the inner frames of both components fill the height, so a stretched instance behaves like the code; natural heights unchanged.</li>
      </ul>

      <h3 style="margin-top:1rem">Promo Card — new component (beta)</h3>
      <ul>
        <li><code>&lt;minis-promo-card&gt;</code>: a campaign banner in a listing row next to Deal Cards. Listings only, never carousels. <code>theme</code> (<code>pink</code> default, <code>brand</code>, <code>yellow</code>, <code>summer</code>, <code>green</code>, <code>blue</code>), <code>href</code>, <code>heading-level</code>; slots <code>image</code>, <code>headline</code>, <code>title</code>, <code>description</code>.</li>
        <li>Same spacing and 400px container query as the Deal Card list: 304 / 290px tall at 414 / 304px, as in Figma.</li>
        <li>Headline: live brand text on the cog-shaped badge; white on pink / green / blue, dark blue on brand / yellow / summer.</li>
        <li>Tokens: <code>--promo-card-image-radius</code>, <code>--promo-card-texts-gap</code> (6px), <code>--promo-card-title-padding-top</code> (4px), <code>--promo-card-inset</code> (8px), <code>--promo-card-headline-padding-x</code> / <code>-y</code> (16 / 12px), <code>--promo-card-title-text</code>, <code>--promo-card-description-text</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.1.2: <code>/minis:app</code> also runs in claude.ai chat with code execution</h3>
      <ul>
        <li>Tested: in claude.ai chat with code execution, <code>/minis:app</code> built a prototype in the cloud sandbox and returned a zip plus desktop, mobile and dark-mode screenshots. The 0.1.1 docs called chat ✘; that was too strict.</li>
        <li><code>app</code> skill: Step 0 now tells three cases apart. Claude Code as before; a cloud sandbox goes on, says the user gets files rather than a live preview, checks with a headless browser and treats a blocked esm.sh as expected; with no shell it stops and explains.</li>
        <li>The "Where each command works" table has three columns: Claude Code, claude.ai chat with code execution, no shell.</li>
        <li>Version 0.1.1 → 0.1.2, tag <code>minis--v0.1.2</code>; it reaches people once the catalog entry moves to that tag.</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens — <code>--color-text-on-branding</code> (new)</h3>
      <ul>
        <li><code>--color-text-on-branding</code>: <code>var(--color-core-white)</code> in light and dark mode — text and icons on a <code>--color-branding-*</code> surface, which doesn't change with the mode. Figma <code>Color/Text/on-branding</code> (Foundation); in <code>tokens.json</code> / <code>tokens.rgb.json</code> from the 2026-12-04 export.</li>
        <li>Figma Promo Card headline bound to it instead of a raw <code>#FFFFFF</code>.</li>
        <li><strong>Page Header</strong>: <code>--page-header-text</code> for <code>pink</code>, <code>green</code>, <code>blue</code> <code>var(--color-core-white)</code> → <code>var(--color-text-on-branding)</code> (same colour); Figma PageHeader rebound too.</li>
      </ul>

      <h3 style="margin-top:1rem">Promo Card — Figma: Width property and the Deal Card spacing</h3>
      <ul>
        <li><strong>Figma Promo Card</strong>: <code>Breakpoint</code> → <code>Width</code> = <code>wide | narrow</code>, like the Deal Card. Listings only, never in carousels.</li>
        <li>Spacing matched to the Deal Card list (vol. 2) and bound to variables; narrow photo full-bleed with a 16px title. Desktop 316 → 304px, Mobile 306 → 290px. No web component yet.</li>
        <li>The pink shape is bound to <code>Color/Branding/pink</code> (<code>--color-branding-pink</code>) instead of the raw <code>pink-45</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Deal Card, Sale Label, Price Label — Figma cleanup</h3>
      <ul>
        <li><strong>Figma Deal Card</strong>: 28 variants → 3. <code>Card usage</code> → <code>Usage</code>; <code>Content</code> → <code>Width</code> = <code>wide | narrow</code> (the 400px container query); <code>Type</code> → a <code>Sale label</code> boolean plus the exposed <code>Sale Label</code> / <code>Price Label</code> instances. Instances of removed variants in other files need a swap.</li>
        <li><strong>Figma labels moved into MiniS DS</strong>: <code>_Sale Label</code> and <code>_Price Label</code> are now local hidden components (Deal Card only) bound to MiniS variables, <code>Size</code> = <code>sm | md</code>.</li>
        <li>Code Connect mappings and Storybook dev-resource links updated. No component API or token changed.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-12-03 (Deal Card, Sale Label, Price Label — beta; .deal-card → .deal-section) -->
      <div class="cl-heading">
        <h2 id="2026-12-03" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-12-03</h2>
        <button class="cl-copy-btn" data-anchor="2026-12-03">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Deal Card, Sale Label, Price Label — new components (beta)</h3>
      <ul>
        <li><strong><code>&lt;minis-deal-card&gt;</code></strong> — one deal in a listing (<code>usage="list"</code>) or a carousel (<code>usage="carousel"</code>). List density follows the card's own width (container query at 400px): below it a 16px title, a full-bleed square photo and an 8px text inset. Carousel adds the bordered text box, hides variants / distance / features and sets the labels to <code>size="sm"</code>. No <code>type</code> attribute.</li>
        <li><strong>Spacing = "Updated spacing vol. 2"</strong> (adopted 2026-12-03): about 9–10 % shorter cards. Measured against Figma: 304px list 415.6px (415), carousel 288px 280.2px (280), 244px 258.2px (258).</li>
        <li><strong><code>&lt;minis-sale-label&gt;</code></strong> — orange discount / urgency label with an optional <code>detail</code> segment; <code>size="sm | md"</code>.</li>
        <li><strong><code>&lt;minis-price-label&gt;</code></strong> — price, struck original price (with hidden "Původní cena"), <code>stay</code> and <code>stay-short</code> segments; <code>size="sm | md"</code>.</li>
      </ul>
      <h4 style="margin-top:.75rem">Tokens (new)</h4>
      <ul><li><code>--sale-label-surface</code>: <code>var(--color-feedback-warning)</code></li><li><code>--sale-label-text</code>: <code>var(--color-text-primary)</code></li><li><code>--sale-label-detail-surface</code>: <code>var(--color-surface-primary)</code></li><li><code>--sale-label-detail-border</code>: <code>var(--color-feedback-warning)</code></li><li><code>--sale-label-border-radius</code>: <code>var(--border-radius-md)</code></li><li><code>--sale-label-padding-x</code>: <code>var(--linear-sp-linear-2)</code></li><li><code>--sale-label-padding-y</code>: <code>var(--pixel-px-6)</code></li><li><code>--sale-label-sm-padding-y</code>: <code>var(--linear-sp-linear-1)</code></li><li><code>--sale-label-gap</code>: <code>var(--pixel-px-2)</code></li><li><code>--sale-label-icon-size</code>: <code>var(--pixel-px-16)</code></li><li><code>--price-label-surface</code>: <code>var(--color-feedback-info)</code></li><li><code>--price-label-text</code>: <code>var(--color-interaction-primary-accent)</code></li><li><code>--price-label-stay-surface</code>: <code>var(--color-surface-primary)</code></li><li><code>--price-label-stay-border</code>: <code>var(--color-feedback-info)</code></li><li><code>--price-label-stay-text</code>: <code>var(--color-feedback-info)</code></li><li><code>--price-label-border-radius</code>: <code>var(--border-radius-md)</code></li><li><code>--price-label-padding-x</code>: <code>var(--linear-sp-linear-2)</code></li><li><code>--price-label-padding-y</code>: <code>var(--linear-sp-linear-2)</code></li><li><code>--price-label-sm-padding-y</code>: <code>var(--linear-sp-linear-1)</code></li><li><code>--price-label-gap</code>: <code>var(--linear-sp-linear-1)</code></li><li><code>--price-label-stay-gap</code>: <code>var(--pixel-px-2)</code></li><li><code>--price-label-icon-size</code>: <code>var(--pixel-px-16)</code></li><li><code>--deal-card-image-radius</code>: <code>var(--border-radius-lg)</code></li><li><code>--deal-card-texts-gap</code>: <code>var(--pixel-px-6)</code></li><li><code>--deal-card-carousel-texts-gap</code>: <code>var(--linear-sp-linear-1)</code></li><li><code>--deal-card-title-padding-top</code>: <code>var(--linear-sp-linear-1)</code></li><li><code>--deal-card-title-gap</code>: <code>var(--pixel-px-2)</code></li><li><code>--deal-card-rating-padding-top</code>: <code>var(--pixel-px-2)</code></li><li><code>--deal-card-labels-gap</code>: <code>var(--linear-sp-linear-1)</code></li><li><code>--deal-card-info-gap</code>: <code>var(--pixel-px-2)</code></li><li><code>--deal-card-info-row-gap</code>: <code>var(--linear-sp-linear-4)</code></li><li><code>--deal-card-inset</code>: <code>var(--linear-sp-linear-2)</code></li><li><code>--deal-card-carousel-padding-bottom</code>: <code>var(--linear-sp-linear-1)</code></li><li><code>--deal-card-carousel-radius</code>: <code>var(--border-radius-md)</code></li><li><code>--deal-card-carousel-border</code>: <code>var(--color-border-subtle)</code></li><li><code>--deal-card-surface</code>: <code>var(--color-surface-primary)</code></li><li><code>--deal-card-features-padding-y</code>: <code>var(--linear-sp-linear-1)</code></li><li><code>--deal-card-features-gap</code>: <code>var(--linear-sp-linear-2)</code></li><li><code>--deal-card-action-inset</code>: <code>var(--linear-sp-linear-2)</code></li><li><code>--deal-card-title-text</code>: <code>var(--color-text-primary)</code></li><li><code>--deal-card-meta-text</code>: <code>var(--color-text-secondary)</code></li><li><code>--deal-card-meta-icon-size</code>: <code>var(--pixel-px-14)</code></li></ul>

      <h3 style="margin-top:1rem">Docs — <code>.deal-card</code> class renamed to <code>.deal-section</code></h3>
      <ul>
        <li>The deal-detail layout recipe and the <code>create-minis</code> template used <code>.deal-card</code> for section panels; renamed so agents don't confuse it with <code>&lt;minis-deal-card&gt;</code>.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-11-30 (minis 0.1.1 tool checks; plugin distributed through the Slevomat catalog; re-export with exporter 1.3.2, tokens:check format messages) -->
      <div class="cl-heading">
        <h2 id="2026-11-30" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-11-30</h2>
        <button class="cl-copy-btn" data-anchor="2026-11-30">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.1.1: each command checks for its tools first</h3>
      <ul>
        <li>The Slevomat catalog lists the plugin in claude.ai chat and Claude Design too, but the commands are built for Claude Code. Each skill now checks for its tools first and, where they're missing, says what's needed and stops: <code>app</code> needs a shell (git, pnpm, a dev server), <code>page-to-figma</code> needs Claude in Chrome, Figma and a shell, <code>figma-docs</code> needs the Figma tools.</li>
        <li>The skills' descriptions say "Claude Code only" (or what they need), so Claude in chat is less likely to pick them up unasked.</li>
        <li>Docs: a "Where each command works" table in the plugin README and in Vibe Coding Guide → Skills.</li>
        <li>Version 0.1.0 → 0.1.1, tag <code>minis--v0.1.1</code>; it reaches people once the catalog entry moves to that tag.</li>
      </ul>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> now comes from the Slevomat catalog</h3>
      <ul>
        <li>The plugin is listed in the Slevomat plugin catalog (<code>slevomat/claude-marketplace</code>), which claude.ai syncs for the whole organisation, so it now works in <strong>claude.ai chat and Claude Design</strong> as well as Claude Code. The entry points at <code>plugins/minis</code>, pinned to the tag <code>minis--v0.1.0</code>.</li>
        <li>This repo is <strong>no longer a marketplace</strong>: <code>.claude-plugin/marketplace.json</code> is gone, so nobody gets the commands twice. New install in Claude Code: <code>claude plugin marketplace add --claudeai claudeai-slevomat-claude-marketplace</code>, then <code>claude plugin install minis@claudeai-slevomat-claude-marketplace</code>. If you installed <code>minis@minis-design-system</code> yourself, uninstall it.</li>
        <li>Release now ends with a PR in the catalog that moves the pin to the new tag; a merge to <code>master</code> alone releases nothing. Plugin version unchanged (0.1.0).</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens — Figma exports re-exported with exporter 1.3.2 (no token changed)</h3>
      <ul>
        <li><code>tokens.json</code> (references, OKLCH) and <code>tokens.rgb.json</code> (resolved, HEX) re-exported from Figma with exporter 1.3.2, through the <code>minis-token-update</code> skill (plan 009 phase 3, the dry run). <code>pnpm tokens:diff</code>: no token added, removed, renamed or re-valued in either file; only <code>$metadata.exportDate</code> and <code>exporterVersion</code> (1.3.1 → 1.3.2) changed. <code>pnpm tokens:check</code> and <code>--css</code> pass; <code>tokens.css</code>, <code>palette-data.json</code> and the Storybook Tier values are unchanged.</li>
      </ul>

      <h3 style="margin-top:1rem">Tooling — <code>tokens:check</code> names the exporter setting that went wrong</h3>
      <ul>
        <li>A file exported with the plugin's Format set to <strong>CSS</strong> (a <code>.json</code> name with CSS inside) now fails with <code>format: the file is CSS, not JSON</code> and says which settings to use, instead of a raw JSON parse error.</li>
        <li>A resolved value in <code>tokens.json</code> (the export mode was not References) now says so, instead of "never pixels".</li>
        <li><code>minis-token-update</code> step 4: a table of Format / Mode / Colour per file, and how to read an export that only reached the clipboard. Both mistakes happened in the dry run and both were caught.</li>
        <li>32 tests (<code>pnpm --filter @minis/tokens test</code>).</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-11-27 (tokens:check figma-only, Figma page templates) -->
      <div class="cl-heading">
        <h2 id="2026-11-27" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-11-27</h2>
        <button class="cl-copy-btn" data-anchor="2026-11-27">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tooling — <code>tokens:check</code> rejects the <code>figma-only/</code> group</h3>
      <ul>
        <li>New check <code>no-figma-only</code>: an export with a <code>figma-only/</code> token fails, like <code>line-height-px</code>; <code>tokens:check --css</code> also fails on a <code>--figma-only-*</code> token in <code>tokens.css</code>.</li>
        <li>Why: Figma's Layout collection has <code>figma-only/sidebar/width</code>, a helper that lets the new Figma page templates stack their sidebar by Layout mode alone. No CSS meaning; the token exporter skips the group from 1.3.2. No token in <code>tokens.css</code> changed.</li>
        <li>Figma: six page template components (listing, deal detail, cart, homepage, magazine, vibe app) on the new <em>Page templates</em> page.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-11-26 (minis plugin 0.1.0; G12 layout spacing, layout guides; token-update skill and export checks) -->
      <div class="cl-heading">
        <h2 id="2026-11-26" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-11-26</h2>
        <button class="cl-copy-btn" data-anchor="2026-11-26">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Plugin — <code>minis</code> 0.1.0, the Mini*S plugin for Claude Code</h3>
      <ul>
        <li><strong>New Claude Code plugin <code>minis</code></strong> (<code>plugins/minis/</code>), with the repo as its own public marketplace (<code>minis-design-system</code>). Install: <code>/plugin marketplace add slevomat/minis-design-system</code>, then <code>/plugin install minis@minis-design-system</code>. See Vibe Coding Guide → <strong>Install the Mini*S plugin</strong>.</li>
        <li><strong>Commands:</strong> <code>/minis:app</code> (scaffold and verify a prototype on the web components), <code>/minis:figma-docs</code> (documentation cards in the MiniS DS Figma file) and <code>/minis:page-to-figma</code> (rebuild a live slevomat.cz page in Figma from Mini*S instances and bound variables, with findings cards; <code>skip-audit</code> = rebuild only; plan 031).</li>
        <li><strong>Skills moved, not copied:</strong> their source is now <code>plugins/minis/skills/{app,figma-docs,page-to-figma}/</code>. <code>.claude/skills/minis-app</code>, <code>minis-figma-docs</code> and <code>minis-page-to-figma</code> are symlinks to them, so the old names keep working inside this repo (transition names).</li>
        <li><code>minis-app</code>: the <code>cp -r</code> instructions are replaced by the plugin install; with no checkout, step 1 offers to clone the public repo.</li>
        <li><strong>Beta:</strong> every command, and <code>minis-token-update</code>, is marked beta in the docs, the Storybook Skills table and the Figma READ-ME card.</li>
        <li><strong>Versioning:</strong> the plugin has its own semver (<code>plugins/minis/.claude-plugin/plugin.json</code>); releases are tagged <code>minis--v&lt;version&gt;</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens — layout spacing follows Figma, one CSS tier per Figma mode (G12)</h3>
      <ul>
        <li><strong>Why:</strong> Figma's Layout collection and <code>tokens.css</code> disagreed on <code>--spacing-layout-*</code> below 1008px. Production's <code>_variables.styl</code> carries the same Figma Layout collection, mode for mode, so Figma is right and <code>tokens.css</code> follows it. From 1008px up nothing changes.</li>
        <li><strong>Tiers:</strong> one media query per Figma mode, named like its breakpoint: <code>default</code> &lt; 360px, <code>2xs</code> 360px (new step), <code>xs</code> 408px, <code>sm</code> 600px (new step), <code>md</code> 768px, <code>lg</code> 1008px, <code>xl</code> 1256px, <code>2xl</code> 1480px, <code>3xl</code>, <code>4xl</code>.</li>
        <li><code>--spacing-layout-xs</code>: 408–599px 8px → 4px.</li>
        <li><code>--spacing-layout-sm</code>: &lt; 360px 12px → 8px; 408–599px 16px → 12px.</li>
        <li><code>--spacing-layout-md</code>: &lt; 360px 16px → 12px; 408–767px 24px → 16px; 768–1007px 24px → 20px.</li>
        <li><code>--spacing-layout-lg</code>: &lt; 600px 20 / 32px → 16px; 600–767px 32px → 20px; 768–1007px 32px → 24px.</li>
        <li><code>--spacing-layout-xl</code>: &lt; 408px 32px → 20px; 408–599px 48px → 24px; 600–1007px 48px → 32px.</li>
        <li><code>--container-width</code>: the 1240px cap starts at 1008px (was 1256px), like production's <code>max-width: 1240px</code>. Figma <code>lg</code>/<code>xl</code> 100000px → 1240.</li>
        <li><code>--container-padding</code>, <code>--container-narrow-padding</code>: Figma only — <code>default</code> mode 32 → 8px, <code>xs</code> mode 8 → 16px. <code>tokens.css</code> unchanged.</li>
        <li><code>--page-width</code>: 408–599px <code>var(--breakpoint-sm)</code> → <code>var(--breakpoint-xs)</code>.</li>
        <li><strong>New</strong> <code>--container-medium-width</code>: 100% below 1008px, 1008px from 1008px. <strong>New</strong> <code>--layout-sidebar-width</code>: 320px.</li>
        <li><strong>Effect</strong> between 360 and 1007px (tighter, as in Figma): alert padding/gap and card-grid gap 8 → 4px at 408–599px; tag padding 8 → 4px and 16 → 12px at 408–599px; page-header <code>lg</code> 32px → 16 / 20 / 24px below 1008px.</li>
        <li><strong>Storybook:</strong> the Tier toolbar has one entry per Figma mode (<code>default</code> … <code>2xl – 4xl</code>) instead of five grouped tiers.</li>
        <li><strong>Export:</strong> re-exported with exporter 1.3.1, <code>pnpm tokens:check</code> passes. Also in it: Gift theme <code>--theme-background</code> / <code>-surface-faded</code> / <code>-surface-primary</code> now reference <code>--color-schemas-gift-*</code> (tokens.css already had it); the self-referencing <code>.Components</code> copy of <code>--accordion-padding-y</code> is no longer exported (the Layout token stays).</li>
      </ul>

      <h3 style="margin-top:1rem">Container — <code>variant="medium"</code> (1008px), and a Figma component</h3>
      <ul>
        <li><strong>New</strong> <code>variant="medium"</code>: max width <code>--container-medium-width</code> (1008px from 1008px), padding <code>--container-padding</code>. For task pages (cart, login, checkout), like production's 1008px <code>grid-wrap</code>. Non-breaking: <code>default</code> (1240px) and <code>narrow</code> (752px, now documented as the reading / form column) are unchanged.</li>
        <li><strong>Figma:</strong> new <code>container</code> component set (Breakpoints &amp; Containers page), <code>Variant</code> = default | medium | narrow, a <code>Content</code> slot, bound to the Layout variables; <code>container.figma.ts</code>. The Containers diagram gets a Medium container row.</li>
        <li>Story: <em>Default vs Narrow</em> is replaced by <em>Width levels</em>; the stories are fullscreen and the padding table follows the real tiers.</li>
      </ul>

      <h3 style="margin-top:1rem">Sidebar Layout — new <code>&lt;minis-sidebar-layout&gt;</code></h3>
      <ul>
        <li><strong>New component</strong> for main + sidebar pages: default slot = fluid main column, <code>slot="sidebar"</code> = fixed 320px right sidebar (<code>--layout-sidebar-width</code>), gap <code>--spacing-layout-lg</code>. Side by side from a 1008px viewport when its own width is at least 944px (media query + container-query guard); otherwise stacked, main first.</li>
        <li><strong>Figma:</strong> <code>sidebar-layout</code> component set, <code>Layout</code> = columns | stacked, slots Main and Sidebar; <code>sidebar-layout.figma.ts</code>, docs, Storybook link.</li>
      </ul>

      <h3 style="margin-top:1rem">Tooling — token-update skill and export checks</h3>
      <ul>
        <li><strong>New skill <code>minis-token-update</code></strong> (<code>.claude/skills/minis-token-update/</code>, with a <code>typography.md</code> reference file), for the design-system team: the one procedure for turning a Figma token export into repo changes (validate, diff, <code>tokens.css</code> merge, build, both changelogs, production hand-over note). <strong>Every typography change goes through it</strong> (a size, a line-height ratio, letter spacing, a new text role), because Figma's responsive text depends on generated <code>-px</code> line heights, typed percentages and exporter rules that are easy to get silently wrong by hand.</li>
        <li><code>pnpm tokens:check</code> validates <code>tokens.json</code> and <code>tokens.rgb.json</code>: exporter version &gt;= 1.3.1 and the same in both files, the four plugin settings on, no <code>line-height-px</code> token, no self-referencing value, sentinel names (<code>--color-border</code>, <code>--color-separator</code>, <code>--color-interaction-primary-surface</code> present, <code>--color-border-default</code> absent), the letter-spacing set <code>--typography-spacing-{n2,n1,n0_3,0,3}</code> with values matching their names, Layout line heights as percentages and sizes as px. <code>--css</code> also compares <code>tokens.css</code> with the export in every Layout mode (mode widths come from the export's <code>breakpoints</code> group); <code>--group-file &lt;file&gt;</code> checks a single-group file made for production and compares it with <code>tokens.rgb.json</code>. Exit code 1 on a failure, so CI can use it.</li>
        <li><code>pnpm tokens:diff</code> lists added, removed, renamed and re-valued tokens against <code>HEAD</code> (typography first, the Storybook Tier effect flagged) and fails when a token disappears that was not announced with <code>--expect-removed</code>.</li>
        <li><code>pnpm --filter @minis/tokens test</code>: 27 tests for both scripts, using in-memory fixtures.</li>
        <li>No token or component changed. The current <code>tokens.json</code> (exporter 1.3.0) fails <code>tokens:check</code> until it is re-exported with exporter 1.3.1: it still holds the <code>--accordion-padding-y</code> self-reference and is one version behind <code>tokens.rgb.json</code>.</li>
        <li>Docs: <code>CLAUDE.md</code> → Token exports and <code>docs/ai-prompts/typography.md</code> §6 point to the skill. Plans: 015 and 016 <code>done</code>, 009 <code>in-progress</code>.</li>
        <li><strong>Vibe Coding Guide → Skills</strong>: a <code>minis-token-update</code> row (For: design-system team) and a "Where they live" note. Same listing in <code>README.md</code> (AI Skills table) and <code>docs/ai-prompts/index.md</code>.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-11-20 (Figma exports re-exported with exporter 1.3) -->
      <div class="cl-heading">
        <h2 id="2026-11-20" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-11-20</h2>
        <button class="cl-copy-btn" data-anchor="2026-11-20">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tokens — container padding reaches 32px at 1008px</h3>
      <ul>
        <li><code>--container-padding</code> and <code>--container-narrow-padding</code>: the 1008–1255px tier (Figma Layout mode <code>lg</code>) changed from <code>var(--linear-sp-linear-4)</code> (16px) to <code>var(--linear-sp-linear-8)</code> (32px). The 32px value now starts at 1008px instead of 1256px, the same as the production <code>grid-wrap</code>. Other tiers are unchanged: 8px base, 16px from 408px, 32px from 1008px.</li>
        <li>Changed in Figma (Layout collection, <code>lg</code> mode), <code>tokens.json</code>, <code>tokens.rgb.json</code> and <code>tokens.css</code>.</li>
        <li>Effect: <code>&lt;minis-container&gt;</code> (both variants) and <code>&lt;minis-page-header&gt;</code> get 32px side padding between 1008 and 1255px. The narrow container keeps its 752px width, so its content area there is 688px (was 720px), which matches production's cart reading column.</li>
        <li>Storybook: the Tier toolbar's <code>md / lg</code> tier is split into <code>md</code> (768–1007px, Figma mode <code>md</code>) and <code>lg</code> (1008–1255px, Figma mode <code>lg</code>), because the two tiers now differ.</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens — Figma exports re-exported with exporter 1.3</h3>
      <ul>
        <li><code>tokens.json</code> (references, OKLCH, exporter 1.3.0) and <code>tokens.rgb.json</code> (resolved, HEX, exporter 1.3.1) re-exported from Figma, all collections, Light + Dark, naming settings on. The previous exports dated from 2026-05-22 and 2026-03-13. Both files now record <code>$metadata.exporterVersion</code> and <code>$metadata.settings</code>.</li>
        <li><code>tokens.css</code> is <strong>not</strong> changed. Where Figma now differs from it (see "Figma ≠ tokens.css"), the CSS stays as it is until merged by hand. <code>palette-data.json</code> regenerated.</li>
        <li>Checks: no <code>line-height-px</code> value; <code>--color-border</code>, <code>--color-separator</code>, <code>--color-interaction-primary-surface</code> present, <code>--color-border-default</code> absent; Layout line-height ratios match <code>tokens.css</code> in every mode.</li>
      </ul>
      <h4>Renamed in the export (now match tokens.css)</h4>
      <ul>
        <li><code>--typography-heading-large-*</code> → <code>--typography-heading-lg-*</code>, <code>-medium-*</code> → <code>-md-*</code>, <code>-small-*</code> → <code>-sm-*</code> (<code>-size</code>, <code>-line-height</code>), <code>--typography-mega-poster-size</code> → <code>--typography-heading-2xl-size</code>, <code>--typography-poster-size</code> → <code>--typography-heading-xl-size</code>. The aliases in <code>tier-tokens.ts</code> no longer match anything.</li>
        <li>Heritage names that contained spaces: <code>--color-dark mode-*</code> → <code>--color-darkmode-*</code>, <code>--color-premium club-*</code> → <code>--color-premiumclub-*</code>.</li>
      </ul>
      <h4>Added to the export (already in tokens.css)</h4>
      <ul>
        <li>Typography collection: <code>--typography-font-family-*</code>, <code>--typography-size-*</code>, <code>--typography-weight-*</code>, <code>--typography-line-height-{90…157}</code>, letter spacing <code>--typography-spacing-{n2,n1,n0_3,0,3}</code> (<code>-0.02em</code>, <code>-0.01em</code>, <code>-0.003em</code>, <code>0</code>, <code>0.03em</code>).</li>
        <li>Layout: <code>--typography-brand-{lg,xl}-{size,line-height}</code>, <code>--container-bleeding-edge-padding</code>, <code>--accordion-padding-y</code>.</li>
        <li>Foundation: <code>--color-separator</code> (black-a5 light / white-a35 dark), <code>--color-branding-*</code>, <code>--color-schemas-{classic,gift}-*</code>, <code>--font-text-bold</code>; primitive <code>--color-white-a-white-a60</code>. Components: accordion, actionrow, tile, menuitem, <code>--separator-color</code>, <code>--separator-height</code>, <code>--tag-_togglestate</code> (Figma-only).</li>
        <li>Text styles now carry letter spacing (headings <code>-0.02em</code>, heading lg <code>-0.01em</code>, body <code>-0.003em</code>); <code>--typography-heading-md</code> / <code>-sm</code> weight 500 → 600; line heights reference the Layout role tokens; <code>--typography-brand-heading-{lg,xl}</code> added.</li>
      </ul>
      <h4>Export caught up with tokens.css</h4>
      <ul>
        <li><code>--button-border-radius</code>: <code>var(--border-radius-sm)</code> → <code>var(--border-radius-md)</code> (4px → 8px). <code>--button-large-padding-x</code>: <code>var(--linear-sp-linear-4)</code> → <code>var(--linear-sp-linear-12)</code> (16px → 48px).</li>
        <li><code>--theme-*</code> now reference <code>--color-schemas-*</code> (was <code>--schemas-*</code>). <code>tokens.rgb.json</code> only: dark <code>--color-background</code> <code>#000000</code> → <code>#1b1c20</code>, dark surfaces → <code>#363b3e</code>; body line heights <code>1.38</code> → <code>138%</code>.</li>
      </ul>
      <h4>Figma ≠ tokens.css (not merged)</h4>
      <ul>
        <li>Layout <code>--spacing-layout-*</code>: Figma <code>xs</code> (CSS base tier) <code>lg</code> 16px, <code>xl</code> 24px (CSS 20px, 32px); Figma <code>sm</code> (CSS 408px tier) <code>md</code> 16px, <code>lg</code> 20px, <code>xl</code> 32px (CSS 24px, 32px, 48px); Figma <code>md</code> <code>md</code> 20px, <code>lg</code> 24px, <code>xl</code> 32px (CSS 24px, 32px, 48px). The <strong>Tier</strong> toolbar follows the export, so its <code>2xs – xs</code> and <code>sm</code> tiers now show the Figma spacing.</li>
        <li><code>--tag-padding-x</code>: Figma <code>var(--spacing-layout-sm)</code>, CSS <code>var(--spacing-layout-xs)</code>.</li>
        <li>Dark mode: <code>--color-interaction-primary-{surface,border}</code> Figma blue-65 / CSS blue-45, <code>-hover-*</code> Figma blue-75 / CSS blue-35; <code>--color-interaction-secondary-border</code> Figma grey-70 / CSS grey-80; <code>--color-interaction-danger-surface</code> Figma <code>var(--color-surface-primary)</code> / CSS transparent; <code>--color-interaction-transparent-hover-border</code> Figma white / CSS blue-95.</li>
        <li>Gift theme <code>--theme-background</code>: Figma <code>var(--color-schemas-classic-background)</code>, CSS <code>var(--schemas-gift-background)</code>. <code>--color-blue-10</code>: Figma hue 238, CSS 239.</li>
        <li>Never copy into CSS: <code>--accordion-padding-y</code> in <code>.Components</code> is <code>var(--accordion-padding-y)</code> (exporter self-reference); <code>--typography-weight-*</code> / <code>--font-text-bold</code> are names (<code>Bold</code>), not numbers; <code>--button-icon-opacity*</code> are <code>100</code> / <code>75</code>; <code>--color-premiumclub-premium-gradient</code> is an SCSS string; brand text styles say weight 700 (CSS uses 400).</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-11-13 (Alert success token typo) -->
      <div class="cl-heading">
        <h2 id="2026-11-13" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-11-13</h2>
        <button class="cl-copy-btn" data-anchor="2026-11-13">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tokens — transparent surface</h3>
      <ul>
        <li><strong>Added</strong> <code>--color-surface-transparent: var(--color-core-transparent)</code> (Foundation, same in light and dark mode). Figma: <code>Foundation</code> → <code>Color/Surface/transparent</code>, aliasing <code>Color/core/transparent</code> in both modes. In <code>tokens.json</code> / <code>tokens.rgb.json</code> under <code>color.foundation.{light,dark}.surface</code>.</li>
      </ul>

      <h3>Accordion</h3>
      <h4>Tokens</h4>
      <ul>
        <li><code>--accordion-surface</code>: <code>var(--color-core-transparent)</code> → <code>var(--color-surface-transparent)</code>. It skipped the Foundation layer and pointed at a primitive; the rendered value is unchanged (fully transparent). Figma: <code>.Components</code> → <code>Accordion/default/surface</code> now aliases <code>Color/Surface/transparent</code>.</li>
      </ul>

      <h3>ActionRow</h3>
      <h4>Tokens</h4>
      <ul>
        <li><code>--action-row-surface</code>: <code>var(--button-tertiary-surface)</code> → <code>var(--color-surface-transparent)</code>. It borrowed the Button's token instead of a Foundation one; the rendered value is unchanged (fully transparent). Figma: <code>.Components</code> → <code>ActionRow/default/surface</code> now aliases <code>Color/Surface/transparent</code> (was <code>Button/tertiary/default/surface</code>).</li>
        <li><code>--action-row-hover-surface</code>: <code>var(--button-tertiary-hover-surface)</code> → <code>var(--color-interaction-tertiary-hover-surface)</code>, the Foundation token the Button resolves to anyway. Same value (blue-95 light, grey-20 dark). Figma: <code>ActionRow/hover/surface</code> now aliases <code>Color/Interaction/tertiary/hover/surface</code> (was <code>Button/tertiary/hover/surface</code>).</li>
      </ul>

      <h3>Alert</h3>
      <h4>Tokens</h4>
      <ul>
        <li><strong>Renamed</strong> (typo fix): <code>--alert-sucess-color-border</code> → <code>--alert-success-color-border</code> (<code>var(--color-feedback-success)</code>), <code>--alert-sucess-color-surface</code> → <code>--alert-success-color-surface</code> (<code>var(--color-feedback-success-light)</code>). Values unchanged.</li>
        <li>Figma: <code>.Components</code> → <code>Alert/sucess/color/*</code> renamed to <code>Alert/success/color/*</code>; same variable IDs, so every binding follows. <code>tokens.json</code> / <code>tokens.rgb.json</code> updated to match.</li>
        <li><strong>Breaking</strong> for anyone who referenced the old names directly. <code>&lt;minis-alert variant="success"&gt;</code> now reads the new names; production never used them.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-11-12 (minis-figma-docs skill listed) -->
      <div class="cl-heading">
        <h2 id="2026-11-12" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-11-12</h2>
        <button class="cl-copy-btn" data-anchor="2026-11-12">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Wheel of Fortune — new placeholder component <code>&lt;minis-wheel-of-fortune&gt;</code></h3>
      <ul>
        <li><strong>New component</strong>, standing in until the animated Rive wheel (built by a separate team) is ready. It draws a simplified SVG wheel and spins it with a CSS transition. The API is the contract the Rive version keeps; only the internals will change.</li>
        <li><code>variant</code>: <code>default | broken | black-friday</code> (Figma <code>Variant</code>). <code>language</code>: <code>cz | sk</code> (Figma <code>Language</code>), switching segment labels and the spin button (ZATOČIT / ZATOČIŤ).</li>
        <li><code>spin(index?)</code> → <code>Promise&lt;{ index, label }&gt;</code>; events <code>minis-spin-start</code> (cancelable) and <code>minis-spin-end</code>. The result is announced to screen readers; reduced motion shortens the spin.</li>
        <li>Component-scoped custom properties, no <code>tokens.css</code> change: <code>--wheel-of-fortune-size</code> (<code>320px</code>), <code>--wheel-of-fortune-spin-duration</code> (<code>4.5s</code>), segment fills <code>-blue</code> → <code>var(--color-blue-65)</code>, <code>-orange</code> → <code>var(--color-orange-75)</code>, <code>-red</code> → <code>var(--color-pink-55)</code>, <code>-dark</code> → <code>var(--color-grey-20)</code>, <code>-button</code> → <code>var(--color-blue-45)</code>, <code>-button-hover</code> → <code>var(--color-orange-75)</code>.</li>
        <li>Figma: the Kolotoč artwork became one <code>WheelOfFortune</code> component set (<code>Variant</code> × <code>Language</code> × <code>State</code>) with a <code>_Spin button</code> sub-component and a docs card. The wheel's <code>Language</code> sets the copy and the button together; <code>State</code> (hover) is Figma-only, plain CSS hover in code.</li>
      </ul>

      <h3>Docs — <code>minis-figma-docs</code> skill listed</h3>
      <ul>
        <li><strong>New skill <code>minis-figma-docs</code></strong> (<code>.claude/skills/minis-figma-docs/</code>), for the design-system team: writes and updates the documentation cards in the Mini*S Figma file from the file's internal docs kit. Figma only; it never writes the code docs.</li>
        <li><strong>Vibe Coding Guide → Skills</strong>: the table gained a <strong>For</strong> column (anyone prototyping / anyone designing a feature / design-system team) and a <code>minis-figma-docs</code> row; "Where they live" says it needs the Figma MCP.</li>
        <li><strong>Contribution guide</strong>: new checklist row, <em>Figma docs card</em>.</li>
        <li>Same listing in the repo <code>README.md</code> (AI Skills table, with the For column) and in <code>docs/ai-prompts/index.md</code>.</li>
        <li>The Figma READ-ME page lists the skills too, in the <em>AI prototyping toolkit</em> card.</li>
        <li>No component or token change.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-11-06 (letter spacing named by percentage; Figma line height per Layout mode) -->
      <div class="cl-heading">
        <h2 id="2026-11-06" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-11-06</h2>
        <button class="cl-copy-btn" data-anchor="2026-11-06">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tokens — letter spacing named by percentage</h3>
      <p>The old <code>--typography-spacing-*</code> block was a February 2026 leftover: px values and names that no longer matched Figma or production. Letter spacing is now em, so it scales with the font size, and each name carries its percentage: <code>n</code> = minus, <code>_</code> = decimal point.</p>
      <ul>
        <li><strong>Removed</strong>: <code>--typography-spacing-normal</code> (<code>0px</code>), <code>-tight</code> (<code>-0.16px</code>), <code>-tighter</code> (<code>-0.32px</code>), <code>-wide</code> (<code>0.4px</code>), <code>-wider</code> (<code>0.8px</code>). Nothing in the components used them.</li>
        <li><strong>Added</strong>: <code>--typography-spacing-0: 0</code>, <code>--typography-spacing-3: 0.03em</code> (Brand heading lg/xl), <code>--typography-spacing-n0_3: -0.003em</code> (Body md/sm), <code>--typography-spacing-n1: -0.01em</code> (Heading lg), <code>--typography-spacing-n2: -0.02em</code> (Heading 2xl/xl/md/sm).</li>
        <li>Figma: <code>Typography/spacing/-2%</code>, <code>-1%</code>, <code>-0,3%</code> (Figma forbids a dot in names), <code>0%</code>, <code>3%</code>. Text styles type the percentage instead of binding them, because Figma applies a bound number as pixels. Brand heading lg/xl are now 3 %. Needs exporter 1.2.1 or newer.</li>
      </ul>

      <h3>Page header</h3>
      <ul>
        <li><strong>Heading letter spacing</strong>: <code>var(--typography-spacing-extra-wide, 1px)</code> → <code>var(--typography-spacing-3, 0.03em)</code>. The old token never existed, so the heading always used 1px. <strong>Visible change</strong> at the 56px desktop size: 1px → 1.68px (at 32px it stays about 1px).</li>
        <li>Location switcher <code>-0.02em</code> → <code>--typography-spacing-n2</code>; description, "more" content and its toggle <code>-0.003em</code> → <code>--typography-spacing-n0_3</code>. Same values.</li>
      </ul>

      <h3>Topbar</h3>
      <ul>
        <li><code>vibe-apps</code> app name: <code>-0.01em</code> → <code>--typography-spacing-n1</code>. Same value.</li>
      </ul>

      <h3>Figma — line height follows the Layout modes</h3>
      <ul>
        <li>Heading lg/md/sm and Body md/sm bind new Figma-only variables <code>typography/&lt;role&gt;/line-height-px</code> (rounded size × ratio per Layout mode), so their line height changes with the mode, as font size already did. The exporter (1.1.0 or newer) skips them; <code>tokens.css</code> is unchanged.</li>
        <li>The <code>-px</code> and new <code>Typography/spacing/*</code> variables carry Web Code Syntax, so Dev Mode shows the CSS token (<code>var(--typography-heading-lg-line-height)</code>) instead of a pixel value.</li>
        <li>Ratio variables have no scopes any more, so they can't be bound by accident (binding gave e.g. 1.3px).</li>
        <li>Line-height primitive values corrected to match their names: <code>140%</code> 1.96 → 1.40, <code>90%</code> −0.10 → 0.90, <code>130%</code> / <code>110%</code> restored. CSS unaffected.</li>
        <li>Requires the token exporter <strong>1.2.1</strong>.</li>
      </ul>

      <h3>Docs</h3>
      <ul>
        <li>New <code>docs/ai-prompts/typography.md</code>: a self-contained guide covering type roles per breakpoint, CSS tokens, the Figma rules, the exporter, the production (Nette/Stylus) mapping, and how to change typography. Linked from <code>index.md</code>, <code>getting-started.md</code> and <code>CLAUDE.md</code>.</li>
        <li>Design Tokens: a <strong>Letter Spacing</strong> table on the Typography page; Text Styles rows show their letter-spacing token.</li>
        <li>Topbar docs: Heading/lg steps at ≥768px (was wrongly ≥1480px).</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-10-29 (icons synced with Slevomat Icons 2.0) -->
      <div class="cl-heading">
        <h2 id="2026-10-29" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-10-29</h2>
        <button class="cl-copy-btn" data-anchor="2026-10-29">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tokens package — exports only what the build writes</h3>
      <p><code>@minis/tokens</code> advertised files its build stopped writing on 2026-02-27, when the build switched to copying the Figma-exported <code>tokens.css</code>. Their content ships in <code>tokens.css</code> now.</p>
      <ul>
        <li><strong>Removed package exports</strong> (all 404'd): <code>./foundation</code>, <code>./foundation/light</code>, <code>./foundation/dark</code>, <code>./layout</code>, <code>./breakpoints</code>, <code>./themes/default</code>, <code>./themes/gift</code>. Use <code>tokens.css</code> instead: dark mode is <code>&lt;html data-mode="dark"&gt;</code>, the gift schema is <code>[data-theme="gift"]</code>, breakpoints and layout tokens are in the same file. Remaining exports: <code>.</code> (<code>dist/index.css</code>), <code>./tokens.rgb</code>, <code>./fonts/*</code>.</li>
        <li><strong><code>create-prototype</code> fix</strong>: the template no longer links <code>/vendor/layout.css</code>, so a freshly scaffolded prototype loads without a 404. The same dead link was removed from the page skeleton in <code>docs/ai-prompts/layouts/deal-detail.md</code>.</li>
        <li>The build no longer creates empty <code>dist/foundation/</code> and <code>dist/themes/</code> directories.</li>
        <li><code>packages/tokens/README.md</code> rewritten for the single-file package; the legacy <code>src/foundation</code>, <code>src/layout</code>, <code>src/breakpoints</code> and <code>src/themes</code> files are marked as not built (their values have drifted from <code>tokens.css</code>).</li>
        <li>No token added, renamed or re-valued; <code>tokens.css</code> unchanged.</li>
      </ul>

      <h3 style="margin-top:1rem">Packages — <code>@minis/icons</code> and <code>@minis/components</code> ship their type declarations</h3>
      <p>Both <code>package.json</code> files point <code>types</code> at <code>dist/index.d.ts</code>, but no build ever wrote one.</p>
      <ul>
        <li><strong>Cause</strong>: both packages extend the root <code>tsconfig.json</code>, whose <code>noEmit: true</code> silenced the <code>declaration: true</code> in their own config. Their <code>tsc</code> step only type-checked. TypeScript consumers got <code>any</code> for everything (TS7016), and <code>IconName</code> gave no autocomplete.</li>
        <li><strong>Fix</strong>: each package's <code>tsconfig.json</code> sets <code>noEmit: false</code> + <code>emitDeclarationOnly: true</code>, and the build runs <code>vite build &amp;&amp; tsc</code>, because Vite empties <code>dist</code> first. <code>dist</code> now has a <code>.d.ts</code> (+ map) next to every module: 291 in icons, 39 in components.</li>
        <li><strong><code>dist</code> mirrors <code>src</code> file names</strong>: Vite's <code>fileName: 'index'</code> was applied to every preserved module, so <code>dist</code> held <code>index.js</code> … <code>index294.js</code>. Files are now named after their source (<code>dist/icons/plus.js</code>, <code>dist/components/button/button.js</code>). This also makes the <code>@minis/components/button</code> subpath export and the documented <code>@minis/icons/dist/icon.js</code> import resolve; both pointed at files that did not exist. <code>dist/index.js</code> is unchanged, so <code>create-minis</code> prototypes are unaffected.</li>
        <li><strong>Lit is no longer bundled</strong>: <code>external: ['lit']</code> matched only bare <code>lit</code>, so <code>lit/decorators.js</code> and <code>lit/directives/*</code> (with their <code>lit-html</code> / <code>@lit/reactive-element</code> internals) were copied into <code>dist</code>, a second Lit next to the <code>lit</code> dependency. <code>external</code> now covers every <code>lit/…</code> entry point. The <code>create-minis</code> import map already maps <code>lit/</code>.</li>
        <li><strong>Root <code>pnpm typecheck</code></strong> resolves <code>@minis/icons</code> / <code>@minis/components</code> to their <code>src</code>, like Storybook's Vite alias, and skips <code>dist</code>. With declarations present it would otherwise see every custom element declared twice. The package <code>tsconfig</code>s reset <code>paths</code>, so their declaration build stays inside their own <code>src</code>.</li>
        <li>The Storybook icon story imports <code>iconSets</code> / <code>iconAliases</code> from <code>@minis/icons</code> again, replacing the source-path workaround from the Icons 2.0 sync.</li>
        <li>No component, icon or token change.</li>
      </ul>

      <h3 style="margin-top:1rem">Icons — synced with the Slevomat Icons 2.0 Figma library</h3>
      <p>Source: <a href="https://www.figma.com/design/lZsWlkVSBRTlpI2vKpnAXT/Slevomat-Icons?node-id=2-4" target="_blank" rel="noopener">Slevomat Icons → Icons</a>. The library was rebuilt as "Icons 2.0": every glyph sits on a 24×24 frame with a 20px live area, centred on its ink, and duplicate drawings were merged.</p>
      <ul>
        <li><strong>All 194 existing icons redrawn</strong> from the new Figma artwork. Same names, but glyphs are now consistently sized and centred, so most render a little larger or shifted compared to before. Some names now carry a different drawing because Figma kept the clearer twin of a duplicate pair: <code>calendar</code>, <code>document</code>, <code>home</code>, <code>mail</code>, <code>plane</code> and <code>position</code> changed style (outline ↔ filled).</li>
        <li><strong>93 new icons</strong>, 287 in total. New: 12 Core icons (e.g. <code>explore</code>, <code>like-outline</code>, <code>moon</code>, <code>sun</code>, <code>practical</code>), 39 UI icons drawn in Figma only (e.g. <code>plus</code>, <code>minus</code>, <code>eye-outline</code>, <code>login</code>, <code>sign-out</code>, <code>settings-outline</code>, <code>home-outline</code>) and the S-icons, Premise, USP, HR, Admins and Allergens sets.</li>
        <li><strong>25 deprecated aliases</strong>: names Figma merged into another icon still render, as their merge target: <code>bus1</code>, <code>calendar1</code>, <code>calendar2</code>, <code>car1</code>, <code>car2</code>, <code>chest</code> → <code>chest-outline</code>, <code>children1</code>, <code>circle-dollar-fill</code> → <code>circle-dolar-fill</code>, <code>document1</code>, <code>document2</code>, <code>error</code> → <code>error-fill</code>, <code>eye1</code>, <code>like</code>, <code>like1</code> → <code>like-fill</code>, <code>mail1</code>, <code>meal1</code>, <code>no-signal</code> → <code>no-wifi</code>, <code>photo-gallery</code> → <code>photo-library-gallery-images</code>, <code>plane1</code>, <code>plane2</code>, <code>position1</code>, <code>term</code> → <code>calendar</code>, <code>train1</code>, <code>train2</code>, <code>wifi1</code>. The full table is in <code>docs/ai-prompts/components/icon.md</code>. Use the target name in new code.</li>
        <li><strong>New exports</strong> from <code>@minis/icons</code>: <code>iconSets</code> (names grouped by Figma section) and <code>iconAliases</code> (deprecated name → target). The <code>error</code> path export is now a deprecated alias of the new <code>errorFill</code>.</li>
        <li><strong>Not shipped</strong>: colour sets (flags, colour allergens, socials, brand logos, menu, benefits) because <code>&lt;minis-icon&gt;</code> is mono; <code>usp/fortune-wheel</code> (multicolour); <code>hr/bulb</code> (name clash with <code>usp/bulb</code>); the provisional Legacy and Uncategorised sections.</li>
        <li><code>plus</code>, <code>minus</code> and <code>chat-outline</code> are stroke-based in Figma; they render with <code>stroke="currentColor"</code>, so colour inheritance works as for every other icon.</li>
        <li>Storybook <strong>Components → Icons</strong> now groups the grid by Figma section and lists the deprecated aliases.</li>
        <li>No <code>tokens.css</code> change.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-10-22 (page header content-left mobile padding) -->
      <div class="cl-heading">
        <h2 id="2026-10-22" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-10-22</h2>
        <button class="cl-copy-btn" data-anchor="2026-10-22">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Page header — <code>content-left</code> mobile text keeps clear of the photo</h3>
      <p>Matches Figma (<code>Layout=Content left</code>, <code>Breakpoint=xs</code>, node <code>5678:2832</code>).</p>
      <ul>
        <li><strong>Mobile (container below 768px)</strong>: the content column gets <code>padding-right: var(--linear-sp-linear-16)</code> (64px), so the heading, description and "more" text wrap before the top-right photo instead of running under it.</li>
        <li>Desktop is unchanged (the existing <code>--_text-limit</code> already keeps text off the 280px photo). <code>inspirations</code> is unchanged.</li>
        <li>No <code>tokens.css</code> change.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-10-09 (page header content-left) -->
      <div class="cl-heading">
        <h2 id="2026-10-09" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-10-09</h2>
        <button class="cl-copy-btn" data-anchor="2026-10-09">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Page header — badge seal uses the badge's own sizes</h3>
      <p>Matches Figma: the seal is never an in-between size.</p>
      <ul>
        <li><strong>Seal size follows the heading</strong>: the 32px heading gets <code>&lt;minis-badge size="sm"&gt;</code> (32px) with a 4px gap; the 56px heading (1480px viewport and up) gets <code>size="md"</code> (43px) with an 8px gap (<code>--linear-sp-linear-1</code> / <code>--linear-sp-linear-2</code>). Applies to every layout, <code>default</code> included.</li>
        <li><strong>Was</strong>: a size computed from the heading font-size — <code>0.8em</code> / <code>0.27em</code> gap in <code>default</code> (≈26px / ≈45px seals), and a 32→43px / 4→16px interpolation in the newer layouts, so mid-size viewports got seals no badge size defines.</li>
        <li>The component reads the heading's computed font-size and sets the badge's <code>size</code> attribute; a <code>ResizeObserver</code> on the heading re-checks it, so it follows viewport changes even inside a fixed-width column.</li>
        <li>Internal <code>--_badge-size</code> removed. No <code>tokens.css</code> change.</li>
      </ul>

      <h3 style="margin-top:1rem">Page header — badge seal size is fixed (breaking)</h3>
      <p>The seal's size and gap are set by the design system, not per page.</p>
      <ul>
        <li><strong>Removed</strong> the public <code>--page-header-badge-size</code> and <code>--page-header-badge-gap</code> properties. The seal now always uses the internal <code>--_badge-size</code> / <code>--_badge-gap</code> (<code>0.8em</code> / <code>0.27em</code>; the <code>inspirations</code>, <code>content-left</code> and <code>centric</code> layouts interpolate them to Figma's 32px→43px seal and 4px→16px gap). Any page setting the old properties gets the standard seal.</li>
        <li><strong>Storybook</strong>: the pink banner in <strong>Default — Badge Anchoring</strong> no longer overrides the seal (it was the only one, so its seal never matched the others); it is now a normal two-line example with a description. Docs say the seal is not adjustable.</li>
        <li><code>--page-header-badge-check</code> (checkmark colour) is unchanged.</li>
        <li>No <code>tokens.css</code> change — these were component-level properties.</li>
      </ul>

      <h3 style="margin-top:1rem">Alert, Card grid — Figma links fixed</h3>
      <ul>
        <li><strong>Alert</strong>: the "Open in Figma" link on the docs page and in <code>alert.md</code> pointed at <code>2513:8007</code>, a colour-swatch frame. It now opens the <code>alert</code> component set (<code>1751:351</code>).</li>
        <li><strong>Card grid</strong>: <code>3583:12247</code> no longer exists. The docs page now links the <em>Card Grids</em> page (<code>2513:7484</code>), and <code>card-grid.md</code> also lists its three component sets: <code>card grid/navigation</code> <code>3729:5817</code>, <code>/photogallery</code> <code>3729:5830</code>, <code>/carousel</code> <code>3729:5897</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Page header — new <code>content-left</code> and <code>centric</code> layouts (Figma “Content left”, “Centric”)</h3>
      <ul>
        <li><strong>New <code>layout="content-left"</code></strong>: Figma <code>Layout=Content left</code>: Inspirations <strong>without controls</strong> — the controls wrapper isn't rendered, so <code>slot="controls"</code> children are ignored.</li>
        <li><strong>Desktop photo rules (≥768px container)</strong>: 280×280, right-aligned to the container padding and <strong>vertically centred</strong>; the banner height comes from the content only, so a taller photo is cropped top and bottom; opening “Více informací” grows the banner but the photo <strong>stays where it was</strong>. That last rule is measured: a <code>ResizeObserver</code> sets <code>--_visual-center</code> (collapsed height ÷ 2), with <code>50%</code> as the CSS fallback.</li>
        <li><strong>Search and filters belong in <code>inspirations</code> only</strong>: <code>content-left</code> has no controls area by design. The docs and the <code>minis-app</code> skill now say so explicitly (never put inputs into its other slots; switch to <code>inspirations</code> when a page needs search), and the component logs a console warning when <code>content-left</code> receives <code>slot="controls"</code> children.</li>
        <li><strong>Mobile</strong>: same as Inspirations — 144px photo in the top-right corner.</li>
        <li><strong>Storybook</strong>: new stories <strong>Content left / — All Themes / — Collapsible / — Mobile</strong>; the Playground <code>layout</code> control gains <code>content-left</code>.</li>
        <li><strong>Code Connect</strong>: <code>page-header.figma.ts</code> is split into one <code>figma.connect</code> per <code>Layout</code> (<code>variant</code> filter); the snippets now carry a literal <code>layout="inspirations"</code> / <code>layout="content-left"</code>, and Content left leaves out <code>Controls</code>. Also documented that the Figma <code>Slot [brandCheckmark]</code> slot properties (the badge seal's Figma-only workaround) are intentionally unmapped.</li>
        <li><strong>Text no longer runs under the photo (<code>inspirations</code> and <code>content-left</code>, desktop)</strong>: heading row, description, opened <code>more</code> text and <code>message</code> stop one column gap (<code>--spacing-layout-xxl</code>) short of the 280px photo — <code>max-width: min(&lt;Figma width&gt;, calc(100% - 280px - var(--spacing-layout-xxl)))</code> with Figma widths 507px (description), 660px (<code>more</code>, Figma <code>_Collapsible</code>, previously unlimited) and 746px (<code>message</code>). The heading now wraps instead of staying <code>nowrap</code>.</li>
        <li><strong>New <code>layout="centric"</code></strong>: Figma <code>Layout=Centric</code>: <strong>no photo</strong> (the image area isn't rendered) and every part centred. The heading wraps with <code>text-wrap: balance</code>, so the badge stays after the last character of the centred last line and never ends up alone on a line.</li>
        <li><strong>Centric controls</strong>: a row of category tags (Figma <code>_Centered controls</code>), 12px gap. Desktop: centred and wrapping. Mobile: one row that scrolls sideways edge to edge, centred when it fits (<code>justify-content: safe center</code>), with a 32px fade in <code>--page-header-surface</code> on each edge that still has tags to scroll to (<code>data-fade-start</code> / <code>data-fade-end</code>, set from the scroll position).</li>
        <li><strong>Search-and-filters rule updated</strong>: the <code>controls</code> slot of <code>inspirations</code> (search box) and <code>centric</code> (category tags) is the only place for them; <code>content-left</code> still has none. The console warning now points to both layouts.</li>
        <li><strong>Storybook (Centric)</strong>: new stories <strong>Centric / — All Themes / — All Parts / — Mobile</strong>; Playground <code>layout</code> gains <code>centric</code> (with demo category tags).</li>
        <li><strong>Code Connect (Centric)</strong>: a third <code>figma.connect</code> for <code>Layout=Centric</code> — no <code>Visuals</code>; <code>Controls</code> maps to four <code>&lt;minis-tag variant="clickable"&gt;</code>, matching the Figma <code>Clickable</code> tags in <code>_Centered controls</code>.</li>
        <li><strong>Tag — <code>clickable</code> restyled to the updated Figma <code>Clickable</code></strong> (<code>2523:339</code>): resting background is now tinted <code>--color-interaction-secondary-hover-surface</code> (was transparent); hover and press turn it white <code>--color-interaction-secondary-surface</code> (was the tint); the border stays the grey <code>--color-interaction-secondary-border</code> in every state (hover border was the tint). New override <code>--tag-clickable-surface</code>; <code>--tag-clickable-hover-surface</code> / <code>--tag-clickable-hover-border</code> fallbacks changed accordingly. No <code>tokens.css</code> change — these are component-level fallbacks.</li>
        <li><strong>Centric padding fix</strong>: the banner inherited the legacy layout's desktop <code>min-height: 328px</code>, so short content got extra space at the bottom (53px instead of 32px). Centric now resets it like Inspirations / Content left, so the padding is 32px top and bottom on desktop and 12px on mobile.</li>
        <li><strong>Centric controls type</strong>: the controls area sets 14px Inter regular (<code>--typography-size-sm</code>, <code>--typography-weight-regular</code>, <code>--typography-line-height-138</code>), so slotted tags match Figma (they inherited 16px before).</li>
        <li>No token changes.</li>
      </ul>

      <!-- 2026-10-02 (spacing-layout-xxl) -->
      <div class="cl-heading">
        <h2 id="2026-10-02" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-10-02</h2>
        <button class="cl-copy-btn" data-anchor="2026-10-02">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Page header — new <code>inspirations</code> layout (Figma “With Controls”), new theme palette</h3>
      <p>Synced with the reworked Figma <code>PageHeader</code> set. Figma will have three layouts — <em>Simple</em>, <em>With Controls</em> and <em>Centered simple</em>; only <em>With Controls</em> is finished, as variant <code>Layout=Inspirations</code>.</p>
      <ul>
        <li><strong>New <code>layout</code> attribute</strong>: <code>default</code> (no attribute — the original hero, unchanged, no longer in Figma; kept until Simple / Centered simple land) and <code>inspirations</code>. <code>inspirations</code>: left-aligned at every width; the container has the same box as <code>&lt;minis-container&gt;</code>; photo 280×280 (desktop) / 144×144 (mobile) in the top-right corner, cropped by the banner and never affecting its height, with <strong>no mask</strong> — the blob shape comes baked into a transparent PNG. Badge seal 32px / 4px gap at the 32px heading → 43px / 16px gap at the 56px heading.</li>
        <li><strong>New parts</strong> (all optional): <code>message</code> slot for the draft “Message on product” banner; <code>location</code> attribute — underlined button with an <code>expand</code> chevron, fires <code>location-click</code>; <code>more</code> slot behind a “Více informací” toggle (<code>more-label</code>, reflected <code>expanded</code>, fires <code>more-toggle</code>); <code>controls</code> slot — stacked full-width on mobile, a row up to 600px on desktop where buttons hug and other children grow.</li>
        <li><strong>Theme palette changed (both layouts)</strong>: text on <code>pink</code> / <code>green</code> / <code>blue</code> is now <code>--color-core-white</code> (was <code>--color-pink-95</code> / <code>--color-green-95</code> / <code>--color-blue-95</code>); text on <code>summer</code> is now <code>--color-blue-25</code> (was <code>--color-green-95</code>). Seals: <code>yellow</code> → pink (was summer), <code>pink</code> → brand (was blue), <code>green</code> → summer (was yellow). The green theme’s blue checkmark is gone — every check is white.</li>
        <li><strong>Fix</strong>: the tag pill referenced the non-existent <code>--color-interaction-secondary-default-accent</code> and always fell back to black; it now uses <code>--color-interaction-secondary-accent</code>.</li>
        <li><strong>Storybook</strong>: new stories <strong>Inspirations — With Controls / All Themes / All Parts / Mobile</strong> with the Figma demo photo; Playground gains <code>layout</code>, <code>location</code> and <code>more-label</code>; the old stories are relabelled <strong>Default — …</strong>.</li>
        <li><strong>Code Connect</strong> remapped to the new set — <code>Layout</code>, <code>Theme</code>, <code>Badge</code>, <code>Description</code>, <code>Tag</code>, <code>Location</code>, <code>Message</code>, <code>Collapsible</code>, <code>Button</code>, <code>Visuals</code>, <code>Controls</code>.</li>
        <li>No token changes.</li>
      </ul>

      <h3 style="margin-top:1rem">Message standalone — close button works, <code>no-visual</code>, <code>no-close</code></h3>
      <p>Bug fixes found while reviewing the new stories.</p>
      <ul>
        <li><strong>Close icon centred</strong>: the button held a hand-inlined 24px SVG in a 20px icon slot, so it overflowed down-right (visible on hover). Now <code>&lt;minis-icon name="circle-close-fill"&gt;</code> at the button's 20px icon size, matching Figma. The invalid <code>size="medium"</code> is now <code>size="md"</code>.</li>
        <li><strong>Breaking — <code>visual</code> / <code>closable</code> replaced by <code>no-visual</code> / <code>no-close</code></strong>: both were Boolean properties that defaulted to <code>true</code>, so <code>visual="false"</code>, <code>closable="false"</code> or <code>?visual=\${false}</code> could never switch them off. The thumbnail box and close button always rendered, reserving empty space. Follows the <code>no-*</code> convention of <code>&lt;minis-alert no-icon&gt;</code>. With either attribute set, the element is not rendered and takes no space.</li>
        <li><strong>Close button now closes the message</strong>: it used to only fire a <code>close</code> event, so without a listener nothing happened. The message now hides itself (sets <code>hidden</code>). The <code>close</code> event is now cancelable — <code>event.preventDefault()</code> keeps the message visible so the page can animate, persist or confirm the dismissal itself. New story <strong>Standalone — Dismiss</strong>.</li>
        <li><strong>Message on product</strong>: the inline link is now underlined on hover.</li>
        <li>No token changes.</li>
      </ul>

      <h3 style="margin-top:1rem">Message — split into “standalone” and “on product” (draft)</h3>
      <p>Documented the quick Figma change on the Message page. Both variants are <strong>draft concepts</strong> — no design decision on communication components yet.</p>
      <ul>
        <li><strong>Message standalone</strong> — the former Figma <code>Message</code> set was renamed <code>Message/Message standalone</code>. Still <code>&lt;minis-message&gt;</code>, API unchanged; stories renamed <code>Standalone — …</code>.</li>
        <li><strong>Message on product</strong> — new Figma variant for page headers: warning-tinted banner, bold 14px text, inline orange link. <strong>No Lit component</strong>; a markup-only <strong>On product (draft)</strong> story and a recipe in the AI docs document it.</li>
        <li>The Message page now opens with a draft notice and Figma links.</li>
        <li>No component code or token changes — the recipe uses existing tokens (<code>--alert-warning-color-surface</code>, <code>--color-gold-85</code>, <code>--color-orange-65</code>, <code>--border-radius-lg</code>, <code>--linear-sp-linear-4</code>, <code>--spacing-layout-xxl</code>).</li>
      </ul>

      <h3 style="margin-top:1rem">Badge — colour order matches Figma</h3>
      <p>Reordered the <code>color</code> variants to match the updated Figma <code>Brand/Badge</code> set and the other components / styleguides.</p>
      <ul>
        <li><strong>New order</strong>: <code>brand</code>, <code>yellow</code>, <code>summer</code>, <code>pink</code>, <code>green</code>, <code>blue</code> (was <code>pink</code>, <code>yellow</code>, <code>blue</code>, <code>brand</code>, <code>green</code>, <code>summer</code>).</li>
        <li>Applied to the <code>BadgeColor</code> type, Storybook controls and the <strong>All colors</strong> story, <code>badge.figma.ts</code>, the variant CSS and the AI docs.</li>
        <li>No behaviour or token changes — <code>pink</code> is still the default.</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens — new <code>--spacing-layout-xxl</code></h3>
      <p>Synced with the new <code>Spacing/layout/xxl</code> variable in Figma.</p>
      <ul>
        <li><strong>Tokens (new)</strong>: <code>--spacing-layout-xxl</code> → <code>var(--linear-sp-linear-6)</code> (24px), defined once in the base <code>:root</code> block of <code>tokens.css</code>.</li>
        <li><strong>Fixed across breakpoints</strong> — unlike <code>xs</code>–<code>xl</code>, it does not change at 408px / 768px / 1256px.</li>
        <li><strong>Note</strong>: 24px is smaller than <code>--spacing-layout-xl</code> (32px base, 48px from 408px up), so <code>xxl</code> is not the largest step in the scale.</li>
        <li>Added to <code>tokens.json</code> / <code>tokens.rgb.json</code>, the Spacing &amp; Layout page, <code>docs/ai-prompts/layouts/index.md</code> and the <code>create-minis</code> template <code>CLAUDE.md</code>.</li>
      </ul>


      <!-- 2026-10-01 (pill counter lg text size) -->
      <div class="cl-heading">
        <h2 id="2026-10-01" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-10-01</h2>
        <button class="cl-copy-btn" data-anchor="2026-10-01">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Action row — Code Connect mapping fixed</h3>
      <p><code>pnpm figma:publish</code> failed validation on <code>action-row.figma.ts</code>: <em>The property "Label" does not exist on the Figma component</em>. The label is plain text inside the Figma component, not a text property, so <code>figma.string('Label')</code> pointed at nothing — and because the CLI validates all mapping files as one batch, that one error blocked every component.</p>
      <ul>
        <li><strong><code>Label</code> prop removed</strong>; the snippet now hard-codes the label text.</li>
        <li><strong><code>Show Counter</code> → <code>counter="3"</code></strong> added (the component already had a <code>counter</code> attribute). <code>Show visuals</code> stays unmapped — no code equivalent.</li>
        <li>All eight mapping files now validate against Figma. No component or token changes.</li>
      </ul>

      <h3 style="margin-top:1rem">Navigation item — optional counter pill</h3>
      <p>Synced with the updated Figma <code>navigation-item</code> component set, which gained a <code>Pill_counter</code> boolean.</p>
      <ul>
        <li><strong>New prop <code>counter</code></strong> on <code>&lt;minis-navigation-item&gt;</code> (string, default empty): renders a <code>&lt;minis-pill-counter size="lg"&gt;</code> after the label, 4px gap. Empty = no pill.</li>
        <li>Pill colour follows the item state — black at rest/hover, blue when <code>active</code>, green when <code>active</code> + <code>color="positive"</code>.</li>
        <li>New story <strong>With counter</strong>; AI docs updated.</li>
        <li><strong>Code Connect</strong> — <code>navigation.figma.ts</code> now also maps the <code>Navigation-item</code> set: <code>State</code> → <code>active</code> (<code>default</code> and <code>hover</code> fall through, hover is a CSS pseudo-state), <code>Variant</code> → <code>color</code>, <code>Icon</code> → the <code>icon</code> slot, <code>Pill counter</code> → <code>counter</code>.</li>
        <li><strong>Tokens (new)</strong>: <code>--navigation-item-counter-surface</code> → <code>var(--button-secondary-text)</code>, <code>--navigation-item-counter-text</code> → <code>var(--button-secondary-surface)</code>, <code>--navigation-item-counter-active-surface</code> → <code>var(--button-primary-surface)</code>, <code>--navigation-item-counter-positive-active-surface</code> → <code>var(--button-cta-buy-surface)</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Pill counter — <code>lg</code> text size 14px</h3>
      <p>Synced <code>size="lg"</code> with the updated Figma variant (<code>Pill_counter</code> → <code>Size=lg</code>).</p>
      <ul>
        <li><strong>Font size</strong>: <code>--typography-size-xs</code> (12px) → <code>--typography-size-sm</code> (14px).</li>
        <li><strong>Horizontal padding</strong>: <code>--pixel-px-3</code> (3px) → <code>--pixel-px-4</code> (4px). Height and min-width stay 18px (<code>--pixel-px-18</code>).</li>
        <li>AI docs now list <code>lg</code>, which was missing from the size table.</li>
        <li>No token changes — only existing tokens are referenced.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- 2026-09-10 (separator token renamed to the exporter naming rule) -->
      <div class="cl-heading">
        <h2 id="2026-09-10" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-09-10</h2>
        <button class="cl-copy-btn" data-anchor="2026-09-10">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tokens — separator colour follows the exporter naming rule</h3>
      <p>The Figma token exporter drops every <code>default</code> path segment, so <code>Foundation → Color/Separator/default</code> exports as <code>--color-separator</code>. The shipped name <code>--color-separator-default</code> was hand-added and would have disappeared on the next export.</p>
      <ul>
        <li><strong><code>--color-separator-default</code> → <code>--color-separator</code></strong> (renamed, <strong>no alias</strong>). Values unchanged: light <code>var(--color-black-a-black-a5)</code> (black 5%), dark <code>var(--color-white-a-white-a35)</code> (white 35%).</li>
        <li><code>--separator-color</code> — <code>var(--color-separator-default)</code> → <code>var(--color-separator)</code>.</li>
        <li><strong>Breaking</strong> only for code that references <code>--color-separator-default</code> directly — switch to <code>--color-separator</code>, or to <code>--separator-color</code> for dividers. Components consume <code>--separator-color</code> (the accordion divider included) and are unaffected.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-08-14 (navigation realigned with Figma)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-08-14" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-08-14</h2>
        <button class="cl-copy-btn" data-anchor="2026-08-14">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Menu / navigation — dropdown rows had no hover in Safari</h3>
      <p>Menu rows styled and hovered correctly in Chrome but not in Safari. Two WebKit-sensitive mechanisms, both replaced with engine-independent ones:</p>
      <ul>
        <li><strong><code>:host([in-menu])</code> styling → a class inside the shadow tree.</strong> WebKit does not reliably re-evaluate <code>:host()</code> attribute selectors when the attribute is added after first render — exactly what the menu does when it stamps <code>in-menu</code> at runtime. <code>&lt;minis-navigation-item&gt;</code> now exposes <code>in-menu</code> as a reactive property and mirrors it to a class on its internal <code>.item</code>.</li>
        <li><strong><code>assignedElements({ flatten: true })</code> → an explicit nested-slot walk.</strong> Navigation forwards overflow items through its own slot, so what is directly assigned to the menu is that slot element, not the items. The menu now resolves nested slots by hand.</li>
        <li>The item's host <code>display</code> is set by the shadow root that slots it, via <code>::slotted()</code>, rather than by a <code>:host()</code> rule.</li>
      </ul>

      <h3 style="margin-top:1rem">New component <code>&lt;minis-menu&gt;</code></h3>
      <p>A labelled trigger that opens a panel of items below it. Built for the navigation overflow and usable on its own.</p>
      <ul>
        <li><strong>Props</strong>: <code>label</code>, <code>open</code> (reflected), <code>placement</code> (<code>start | end</code>). <strong>Slots</strong>: default (menu items), <code>icon</code>. <strong>Fires</strong> <code>toggle</code> with <code>{ open: boolean }</code>. <strong>Parts</strong>: <code>trigger</code>, <code>panel</code>.</li>
        <li><strong>Item handling</strong> — slotted children get <code>role="menuitem"</code>, <code>tabindex="-1"</code> and an <code>in-menu</code> attribute. <code>in-menu</code> is the styling hook a component reads to render itself as a full-width panel row.</li>
        <li><strong>Keyboard</strong>: arrow keys move between items, <code>Home</code>/<code>End</code> jump to the ends, <code>Escape</code> closes and returns focus to the trigger, <code>Tab</code> lets focus leave, a click outside closes.</li>
        <li><strong>No Figma component exists yet</strong>, so this is the one component without a <code>.figma.ts</code> — a known gap, recorded in its docs.</li>
      </ul>

      <h3 style="margin-top:1rem">Navigation — overflow behaviour</h3>
      <p>A bar with eleven categories does not fit every screen. <code>main-nav</code> now has two behaviours, split by the new <code>breakpoint</code> prop and measured against the component's <strong>own width</strong>. <strong><code>tabs</code> is unaffected</strong> — a tab bar scrolls at every width, matching Figma, where the <code>Tabs</code> variant has no "Další" item.</p>
      <ul>
        <li><strong>New <code>breakpoint</code> prop</strong> (<code>2xs … 4xl</code>, default <code>md</code>). At or below it the bar scrolls horizontally as before; above it, items that don't fit collapse into a trailing <code>&lt;minis-menu&gt;</code>. <code>main-nav</code> only.</li>
        <li><strong>New <code>overflow-label</code> prop</strong> (default <code>Další</code>) — the label of that menu. <code>main-nav</code> only.</li>
        <li><strong>The active item is never hidden in the menu.</strong> If it would overflow, it stays in the row and the last item that fits is pushed into the menu instead.</li>
        <li><strong>Above the breakpoint the bar is no longer a scroll container</strong> — <code>overflow-x: auto</code> makes the vertical axis a scrollport too, which would clip the open panel.</li>
      </ul>

      <h3 style="margin-top:1rem">Navigation — realigned with the updated Figma component</h3>
      <p>The Figma component set now carries two variants, <code>main nav</code> and <code>Tabs</code>. The component follows.</p>
      <ul>
        <li><strong><code>variant="horizontal"</code> → <code>variant="main-nav"</code></strong>, matching the Figma variant name. The old value still works — it is silently normalised to <code>main-nav</code>, so existing prototypes keep rendering.</li>
        <li><strong><code>main-nav</code> distributes its items across the full container width</strong> (<code>justify-content: space-between</code>), as in Figma. <code>tabs</code> keeps items left-aligned with the 24px gap.</li>
        <li><strong>Items no longer shrink</strong> — the bar scrolls instead, which is what makes the distributed <code>main-nav</code> layout hold.</li>
        <li><strong>An empty <code>actions</code> slot is dropped from the layout.</strong> The slot is a flex item with <code>margin-inline-start: auto</code>; while empty, that auto margin absorbed all the free space and <code>main-nav</code> had nothing left to distribute. It is now hidden until something is slotted into it; with content it still pushes to the right edge as before.</li>
        <li><strong>Item box matches Figma</strong>: fixed 38px height with a 2px gap above the underline, replacing the previous <code>8px 0</code> vertical padding.</li>
        <li><strong>Item icons are 24px</strong>, up from 20px; the icon ↔ label gap is 4px, down from 8px.</li>
        <li><strong>Placement rule documented</strong>: <code>main-nav</code> appears exactly once per page, directly under <code>&lt;minis-topbar&gt;</code>, and the two together are mandatory on every Slevomat web page. <code>tabs</code> is for in-page switching, may repeat, and never sits at the top.</li>
        <li><strong>Code Connect added</strong> — the component had no <code>.figma.ts</code> before.</li>
      </ul>

      <h4 style="margin-top:.75rem">Tokens</h4>
      <ul>
        <li><strong><code>--navigation-item-gap</code></strong> — <code>var(--linear-sp-linear-2)</code> (8px) → <code>var(--menu-item-gap)</code> (4px)</li>
        <li><strong><code>--navigation-item-icon-size</code></strong> — <code>var(--pixel-px-20)</code> (20px) → <code>var(--pixel-px-24)</code> (24px)</li>
        <li><strong>New <code>--navigation-item-height</code></strong> → <code>38px</code> (literal — 38 is not on the pixel scale)</li>
        <li><strong>New <code>--navigation-item-padding-bottom</code></strong> → <code>var(--fibonachi-sp-fib-2)</code> (2px)</li>
        <li><strong>Removed <code>--navigation-item-padding-y</code></strong> — replaced by the height + bottom-padding pair above</li>
      </ul>

      <h4 style="margin-top:.75rem">Tokens — menu</h4>
      <p><code>--menu-item-gap</code> existed already (commented "upcoming component"); the rest are new and back <code>&lt;minis-menu&gt;</code>.</p>
      <ul>
        <li><strong>Panel</strong>: <code>--menu-surface</code> → <code>var(--color-surface-primary)</code>, <code>--menu-border-color</code> → <code>var(--color-border)</code>, <code>--menu-border-radius</code> → <code>var(--border-radius-md)</code>, <code>--menu-shadow</code> → <code>var(--effect-elevation)</code>, <code>--menu-padding</code> → <code>var(--linear-sp-linear-2)</code>, <code>--menu-offset</code> → <code>var(--linear-sp-linear-1)</code>, <code>--menu-min-width</code> → <code>200px</code>, <code>--menu-max-height</code> → <code>70vh</code>, <code>--menu-z-index</code> → <code>100</code></li>
        <li><strong>Trigger</strong>: <code>--menu-trigger-height</code> → <code>var(--navigation-item-height)</code>, <code>--menu-trigger-padding-bottom</code> → <code>var(--navigation-item-padding-bottom)</code>, <code>--menu-trigger-gap</code> → <code>var(--menu-item-gap)</code>, <code>--menu-trigger-icon-size</code> → <code>var(--navigation-item-icon-size)</code>, <code>--menu-trigger-text</code> → <code>var(--color-text-primary)</code>, <code>--menu-trigger-accent</code> → <code>var(--color-text-accent-link)</code></li>
        <li><strong>Item</strong>: <code>--menu-item-padding-y</code> → <code>var(--linear-sp-linear-2)</code>, <code>--menu-item-padding-x</code> → <code>var(--linear-sp-linear-3)</code>, <code>--menu-item-border-radius</code> → <code>var(--border-radius-sm)</code>, <code>--menu-item-hover-surface</code> → <code>var(--color-surface-faded)</code></li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-08-11 (topbar vibe-apps app name moves left)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-08-11" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-08-11</h2>
        <button class="cl-copy-btn" data-anchor="2026-08-11">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">New <code>todo-plans/</code> folder</h3>
      <p>Long-lived plans for work we intend to do but are not doing yet now live in <code>todo-plans/</code>, numbered <code>NNN-kebab-title.md</code> with a status in frontmatter. Conventions are in <code>todo-plans/README.md</code> and summarised in <code>CLAUDE.md</code>. Numbers are permanent and plans are never deleted — a dead plan is marked <code>abandoned</code> with the reason, because the dead end is the useful part.</p>
      <ul>
        <li><strong>001 — Move the colour ramps onto a curve</strong> (<code>draft</code>). The ramps are not generated: 40 of 94 primitives are heritage anchors — the original Slevomat colour scheme, slotted into whichever step number they landed nearest — so a step number is a position in the ramp rather than a lightness, and there is no rule to extend when adding steps. The plan splits the two jobs those tokens are doing: heritage colours get a frozen namespace, ramps become generated output fitted to stay within a small ΔE of the 24 values that are both heritage-anchored and actually consumed. <strong>Heritage values must keep working unchanged until production has fully adopted MiniS and its tokens</strong> — every phase is built around that.</li>
      </ul>

      <h3 style="margin-top:1rem">Colour primitives — new darkest <code>-10</code> step on every ramp</h3>
      <p>Eight new primitives extend each colour ramp one step below its current darkest value. <code>--color-grey-10</code> already existed and is unchanged.</p>

      <h4 style="margin-top:.75rem">Tokens</h4>
      <ul>
        <li><strong>New <code>--color-blue-10</code></strong> → <code>oklch(0.21 0.04 239)</code> (<code>#041b29</code>)</li>
        <li><strong>New <code>--color-gold-10</code></strong> → <code>oklch(0.49 0.1 111)</code> (<code>#636512</code>)</li>
        <li><strong>New <code>--color-green-10</code></strong> → <code>oklch(0.26 0.08 142)</code> (<code>#062d04</code>)</li>
        <li><strong>New <code>--color-orange-10</code></strong> → <code>oklch(0.27 0.08 37)</code> (<code>#451405</code>)</li>
        <li><strong>New <code>--color-pink-10</code></strong> → <code>oklch(0.27 0.09 15)</code> (<code>#490c18</code>)</li>
        <li><strong>New <code>--color-purple-10</code></strong> → <code>oklch(0.15 0.07 279)</code> (<code>#070427</code>)</li>
        <li><strong>New <code>--color-red-10</code></strong> → <code>oklch(0.28 0.1 27)</code> (<code>#4f0a0a</code>)</li>
        <li><strong>New <code>--color-yellow-10</code></strong> → <code>oklch(0.36 0.07 75)</code> (<code>#523709</code>)</li>
      </ul>
      <p>Each value continues the straight-line L and C slope of its ramp's two darkest existing steps, holding hue fixed, with chroma clamped to what sRGB can express at that lightness. All eight are in gamut and clear 4.5:1 against white text (lowest is <code>gold-10</code> at 6.18:1).</p>
      <ul>
        <li><strong>The step number is a position in the ramp, not a lightness.</strong> <code>blue-25</code> sits at L 0.34 while <code>gold-25</code> sits at L 0.56, so <code>-10</code> is not a uniform darkness tier — <code>purple-10</code> is L 0.15 while <code>gold-10</code> is L 0.49. This matches how the existing palette already behaves.</li>
        <li><strong><code>gold-10</code> and <code>yellow-10</code> do not read as gold and yellow.</strong> sRGB has no dark saturated yellow; below roughly L 0.45 the hue turns olive/brown. They exist to complete the ramps — do not use them as brand gold or brand yellow. The <em>Color Palette</em> story carries the same caveat.</li>
        <li>No semantic/Foundation tokens point at these yet — nothing consumes them.</li>
      </ul>

      <h3 style="margin-top:1rem"><code>minis-topbar</code> — the vibe-apps app name moved to the left</h3>
      <ul>
        <li><strong><code>variant="vibe-apps"</code>: <code>app-name</code> now sits directly beside the logo</strong> instead of on the right-hand side, following the redesigned Figma frame (<code>5156:9285</code>). The name renders outside the <code>actions</code> group, 32px from the logo artwork — the logo's existing 16px right padding plus a new 16px gap.</li>
        <li><strong>The vibe-apps bar carries no actions.</strong> The variant is logo + app name and nothing else, so it no longer renders the <code>actions</code> slot (it already did not render <code>search</code>). Anything passed to <code>slot="actions"</code> on a vibe-apps topbar stays unassigned and is not displayed — put those controls in the page body instead. <strong>Breaking</strong> for prototypes that slotted buttons into a vibe-apps bar; the <code>web</code> variant is unchanged.</li>
        <li>The <em>Vibe apps — with an action</em> story was removed, since the arrangement it showed no longer exists.</li>
      </ul>

      <h4 style="margin-top:.75rem">Tokens</h4>
      <ul>
        <li><strong>New <code>--topbar-app-name-gap</code></strong> (default <code>var(--linear-sp-linear-4)</code> = 16px) — the space between the logo group and the app name. A fixed step rather than <code>--spacing-layout-*</code>, because Figma specifies 16px at desktop where the responsive layout tokens are 24px/32px.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-08-07 (summer branding, badge & page header colours, topbar variants, action row xs)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-08-07" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-08-07</h2>
        <button class="cl-copy-btn" data-anchor="2026-08-07">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Summer branding colour — new token, badge variant, page header theme</h3>
      <p>Figma added <code>Color/Branding/summer</code> and rebuilt the Badge and PageHeader component sets around it. The design system follows.</p>

      <h4 style="margin-top:.75rem">Tokens</h4>
      <ul>
        <li><strong>New <code>--color-branding-summer</code></strong> → <code>var(--color-yellow-45)</code> (<code>#ffa400</code>), a campaign orange. Joins <code>--color-branding-{pink,yellow,blue,brand,green}</code>. Light and dark resolve to the same value, matching the Figma export.</li>
        <li><em>Not the same as <code>--color-branding-yellow</code>:</em> <code>yellow</code> is <code>--color-yellow-75</code> (<code>#ffd666</code>, pale gold), <code>summer</code> is <code>--color-yellow-45</code> (<code>#ffa400</code>, saturated orange).</li>
      </ul>

      <h4 style="margin-top:.75rem"><code>minis-badge</code></h4>
      <ul>
        <li><strong>Two new <code>color</code> values: <code>green</code> and <code>summer</code></strong> — the full set is now <code>pink</code> (default) · <code>yellow</code> · <code>blue</code> · <code>brand</code> · <code>green</code> · <code>summer</code>, matching the Figma <code>color</code> variant one-to-one.</li>
        <li><strong>New <code>--badge-check-color</code> custom property</strong> (default <code>var(--color-core-white)</code>) — the checkmark was a hardcoded <code>white</code> in the SVG and could not be recoloured. It is a variable now because the page header's <code>green</code> theme needs a blue mark on its yellow seal. Existing usage is unchanged.</li>
        <li>New <strong>Custom Checkmark Color</strong> story; <em>All Variants</em> shows all six colours.</li>
      </ul>

      <h4 style="margin-top:.75rem"><code>minis-page-header</code></h4>
      <ul>
        <li><strong>New <code>summer</code> theme</strong> — surface <code>--color-branding-summer</code>, text <code>--color-green-95</code> (the same pale tone the <code>green</code> theme uses, per Figma). Themes are now <code>brand</code> (default) · <code>yellow</code> · <code>blue</code> · <code>pink</code> · <code>green</code> · <code>summer</code>.</li>
        <li><strong>The badge seal colour per theme was rebuilt.</strong> It used to be "pink on everything, brand on the pink theme". Figma now specifies a distinct pairing per theme, each chosen so the seal reads against its own surface: <code>brand</code>→<code>pink</code>, <code>yellow</code>→<code>summer</code> (was <code>pink</code>), <code>blue</code>→<code>brand</code> (was <code>pink</code>), <code>pink</code>→<code>blue</code> (was <code>brand</code>), <code>green</code>→<code>yellow</code> with a blue checkmark (was <code>pink</code>), <code>summer</code>→<code>green</code>.</li>
        <li><strong>New <code>--page-header-badge-check</code> custom property</strong> — the checkmark colour, forwarded to the badge's <code>--badge-check-color</code>. Defaults to white; <code>theme="green"</code> sets it to <code>--color-branding-blue</code>, because a white mark on the pale gold seal has too little contrast.</li>
        <li>The mapping lives in one <code>BADGE_COLOR_BY_THEME</code> record rather than a ternary, so adding a theme is a single line.</li>
      </ul>

      <h3 style="margin-top:1rem"><code>minis-app</code> skill — scaffold and build an app end to end</h3>
      <ul>
        <li><strong>New skill at <code>.claude/skills/minis-app/SKILL.md</code></strong>, committed with the design system so it can't drift from the components it describes. Invoked when someone asks to create, start or vibe-code an app/prototype/page with Mini*S. It asks what is being built (which decides the topbar variant), runs <code>pnpm build &amp;&amp; pnpm create-prototype</code>, starts the dev server in the browser, builds the requested screens from <code>docs/ai-prompts/</code>, and verifies the result (console, screenshot, mobile width, dark mode) before reporting done.</li>
        <li>Carries the non-negotiables as a checklist: background token, topbar variant, tokens-only styling, abbreviated sizes, page-header outside the container / topbar inside it, borders vs separators, avoid <code>disabled</code>, no per-component dark CSS.</li>
        <li><strong>Human-readable skill listing</strong> — skills were only discoverable by reading source files. Added a <strong>Skills</strong> section to the Vibe Coding Guide (what a skill is, what each one does, what to say to trigger it, where it lives), an <strong>AI Skills</strong> table in the repo <code>README.md</code>, and a pointer in <code>docs/ai-prompts/index.md</code>. Both <code>minis-app</code> and the externally-provided <code>slevomat-design-principles</code> are listed.</li>
        <li><strong>Scaffold fix found while testing it:</strong> <code>packages/create-minis/template/_index.html</code> loaded <code>&lt;minis-icon&gt;</code> twice — both <code>/vendor/components/index.js</code> and <code>/vendor/icons/index.js</code>, though the components bundle already inlines the icon component. Every generated prototype threw <code>NotSupportedError: … "minis-icon" has already been used with this registry</code> on load. Dropped the second script tag; icons render unchanged.</li>
      </ul>

      <h3 style="margin-top:1rem">AI docs — the vibe-coding rule: background token + topbar</h3>
      <p>A single rule now stated in every place an agent (Claude Code, Cursor, or a human) looks, so generated prototypes stop drifting off-system: <em>whatever you vibe-code — prototype, demo, internal tool, full app — the page background is <code>var(--color-background)</code> (never a hardcoded colour), and the page opens with <code>&lt;minis-topbar&gt;</code>: <code>variant="web"</code> when working on the Slevomat website, <code>variant="vibe-apps"</code> + <code>app-name="…"</code> for any other internal or external app.</em></p>
      <ul>
        <li><strong><code>docs/ai-prompts/principles.md</code></strong> — new first principle, "Every prototype starts with the background token and a topbar", with prefer/avoid examples and the reasoning (<code>--color-background</code> is the page surface, <code>--color-surface-primary</code> is for components on top of it).</li>
        <li><strong><code>docs/ai-prompts/getting-started.md</code></strong> — the HTML skeleton now includes the topbar, and the copy-paste AI prompt template carries both requirements.</li>
        <li><strong><code>CLAUDE.md</code></strong> — new "Vibe-coding rule" section; <strong><code>docs/ai-prompts/index.md</code></strong> lists the principle first.</li>
        <li><strong>Prototype scaffold</strong> — <code>packages/create-minis/template/_CLAUDE.md</code> (the generated project's own AI context file) leads with the two rules; <code>_index.html</code> sets <code>variant="web"</code> explicitly with a comment pointing at <code>vibe-apps</code>.</li>
        <li><strong>Design Principles page</strong> (this Storybook) — same rule as the first design pattern.</li>
        <li><strong><code>docs/examples/simple-landing.html</code></strong> — replaced its hand-rolled <code>&lt;header class="topbar"&gt;</code> with <code>&lt;minis-topbar variant="web"&gt;</code>, and fixed six <code>size="small"</code> values that violated the abbreviated-size rule.</li>
      </ul>

      <h3 style="margin-top:1rem">Topbar (Figma: <strong>Header</strong>) — <code>web</code> and <code>vibe-apps</code> variants</h3>
      <p>The Figma <em>Header</em> component set (<code>5156:9287</code>) gained a second variant for vibe-coded apps. <code>&lt;minis-topbar&gt;</code> now covers both — the tag keeps its name (renamed from <code>&lt;minis-header&gt;</code> in March 2026 to keep it apart from <code>&lt;minis-page-header&gt;</code>), and existing markup is unaffected: <code>web</code> is the default and renders exactly as before.</p>
      <ul>
        <li><strong><code>variant</code> property</strong> — <code>'web' | 'vibe-apps'</code>, default <code>'web'</code>, reflected. Maps 1:1 to the Figma <code>Property 1</code> variant. <code>web</code> is the Slevomat website header (logo, optional search, action buttons); <code>vibe-apps</code> is the header for vibe-coded apps and prototypes (logo left, app name right).</li>
        <li><strong><code>app-name</code> attribute</strong> — <code>vibe-apps</code> only. Right-aligned <code>&lt;span&gt;</code> (not a heading, so it doesn't compete with the page <code>&lt;h1&gt;</code>) in Heading/lg: <code>--typography-heading-lg-size</code>, <code>--typography-weight-semibold</code>, line-height 1.25, letter-spacing <code>-0.01em</code> (Figma's −1%).</li>
        <li><strong>New <code>search</code> slot</strong> (<code>web</code> only) — the design system has no input component yet, so nothing is rendered for you. The slot is hidden while empty, so a topbar without search keeps the original logo-left / actions-right layout with no phantom gap.</li>
        <li><strong><code>actions</code> slot works in both variants</strong> — in <code>vibe-apps</code> the buttons render after the app name.</li>
        <li><strong>Bar height is now <code>min-height</code></strong> instead of a fixed <code>height</code>, so tall slotted content grows the bar instead of overflowing it.</li>
        <li><strong><code>topbar.figma.ts</code> added</strong> — the component had no Code Connect file at all.</li>
        <li>New <strong>Web — logo, search, actions</strong>, <strong>Vibe apps — logo + app name</strong> and <strong>Vibe apps — with an action</strong> stories; the Playground gained <code>variant</code> and <code>app-name</code> controls.</li>
        <li><strong>Figma component set renamed <em>Header</em> → <em>TopBar</em></strong> (<code>5156:9287</code>), matching the code tag. The variant property is unchanged (<code>Property 1</code> = <code>web</code> | <code>vibe-apps</code>), so the Code Connect mapping still resolves.</li>
        <li>Documented the Figma roadmap gaps: the <code>web</code> variant is not yet fully aligned with production, and there are no breakpoint variants — both variants are desktop-only layouts.</li>
        <li>Docs rewritten (<code>docs/ai-prompts/components/topbar.md</code>) — variant table, Figma↔code naming note, placement (topbar → navigation → page-header, wrapped in <code>&lt;minis-container&gt;</code>), and a warning that the search field and avatar in the Figma frame are pasted screenshots of the live site, not design-system components.</li>
      </ul>

      <h4 style="margin-bottom:.25rem">Tokens</h4>
      <ul>
        <li><strong><code>--topbar-logo-gap</code></strong> (new) → <code>16px</code> — space after the logo, previously hardcoded as <code>--linear-sp-linear-4</code>.</li>
        <li><strong><code>--topbar-search-width</code></strong> (new) → <code>300px</code> — search slot width (Figma: 300px).</li>
        <li><strong><code>--topbar-search-gap</code></strong> (new) → <code>48px</code> — space between search and the actions group.</li>
        <li><strong><code>--topbar-app-name-size</code></strong> (new) → <code>var(--typography-heading-lg-size)</code> — <code>vibe-apps</code> app name size.</li>
        <li><strong><code>--topbar-app-name-color</code></strong> (new) → <code>var(--color-text-primary)</code> — <code>vibe-apps</code> app name colour.</li>
        <li><strong><code>--topbar-height</code></strong> — unchanged at <code>64px</code>, now applied as <code>min-height</code> rather than <code>height</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Page Header — definition and placement clarified</h3>
      <ul>
        <li>Documented that page headers are also known as <strong>heroes</strong>, come in the brand colour themes, and are the <strong>first content element</strong> of a page — placed directly under the Slevomat header (<code>&lt;minis-topbar&gt;</code>) and the main navigation (<code>&lt;minis-navigation&gt;</code>).</li>
        <li>Added a <strong>Placement</strong> section: <strong>one page header per page</strong>, at the very top of the content area, never mid-page and never two stacked; it sits <strong>outside</strong> <code>&lt;minis-container&gt;</code> — its root is already a full-bleed colour strip that applies <code>--container-padding</code> and centres a 1240px inner container, so nesting it would inset the background from the viewport edges and double the padding.</li>
        <li>Wording synced across the component JSDoc, this Storybook docs page, <code>docs/ai-prompts/components/page-header.md</code> and both AI-prompt indexes. No API or visual change.</li>
      </ul>

      <h3 style="margin-top:1rem">Action Row — <code>breakpoint="xs"</code> mobile layout, and the full state matrix in Figma</h3>
      <p>The Figma set already had an <code>xs</code> (mobile) breakpoint but only in its <code>Default</code> state, and the web component knew nothing about it at all. Both sides now cover the same 24 combinations.</p>
      <ul>
        <li><strong><code>breakpoint</code> property</strong> — <code>'desktop' | 'xs'</code>, default <code>'desktop'</code>, reflected. Maps 1:1 to the Figma <code>Breakpoint</code> variant. It is an explicit attribute, not a container query: the row is used inside dropdowns and narrow sidebars where a width-driven switch would fire at the wrong moment.</li>
        <li><strong><code>xs</code> layout</strong> — 56px row (up from 32px), plain 8px padding on both sides, and a <strong>trailing action pinned to the right edge</strong>: an <code>arrow-right</code> chevron, or the checkbox when <code>variant="checkbox"</code>. The label group (icon, label, counter) stays left.</li>
        <li><strong>The leading icon is no longer mutually exclusive with the checkbox.</strong> Figma's <code>w/ Checkbox</code> variant has always shown a checkbox <em>and</em> a leading icon; the component rendered one or the other. The <code>icon</code> slot now renders in every variant whenever something is slotted into it. Existing markup is unaffected — the icon box collapses when empty, so the flex gap leaves no hole.</li>
        <li><strong>Leading inset now follows the icon, not the variant</strong> — <code>padding-left</code> drops to 3px whenever an icon is present, with <code>variant="checkbox"</code> still overriding to 5px. Matches Figma's per-variant padding (8 / 3 / 5).</li>
        <li><strong>ARIA corrected for the checkbox variant</strong> — <code>variant="checkbox"</code> now exposes <code>role="checkbox"</code> + <code>aria-checked</code> instead of <code>role="button"</code> + <code>aria-pressed</code>.</li>
        <li>New <strong>All variants — xs</strong>, <strong>xs — mobile list</strong> and <strong>xs — filter list</strong> stories, a <code>breakpoint</code> control on the Playground, and a <code>Disabled</code> row added to the desktop grid, which previously stopped at <code>Active</code>.</li>
        <li><strong><code>action-row.figma.ts</code> added</strong> — the component had no Code Connect file at all.</li>
      </ul>

      <h4 style="margin-bottom:.25rem">Tokens</h4>
      <ul>
        <li><strong><code>--action-row-height</code></strong> (new) → <code>var(--pixel-px-32)</code> (32px) — desktop row height, previously hardcoded in the stylesheet.</li>
        <li><strong><code>--action-row-xs-height</code></strong> (new) → <code>var(--linear-sp-linear-14)</code> (56px) — xs row height.</li>
        <li><strong><code>--action-row-xs-action-size</code></strong> (new) → <code>var(--pixel-px-24)</code> (24px) — xs trailing action box.</li>
        <li><strong><code>--action-row-xs-action</code></strong> (new) → <code>var(--action-row-icon)</code> — xs trailing chevron colour, the same tertiary blue (<code>#006eb9</code>) Figma binds to the arrow.</li>
      </ul>

      <h4 style="margin-bottom:.25rem">Figma</h4>
      <ul>
        <li><strong>9 variants added to the <code>ActionRow</code> component set</strong> (<code>4202:3867</code>), taking it from 15 to the full 24: <code>State</code> = <code>Hover</code> / <code>Active</code> / <code>Disabled</code> for each of <code>Label</code>, <code>w/ Icon</code>, <code>w/ Checkbox</code> at <code>Breakpoint=xs</code>. The <code>State</code> property already declared all four values — only the <code>xs</code> rows were missing.</li>
        <li>No new Figma variables: the xs states reuse exactly what desktop uses — the hover surface (<code>#e6f7fc</code>), the active surface (<code>#f1f3f5</code>), and the same white <code>disabler</code> overlay at 60% opacity for <code>Disabled</code>.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-08-06 (separator: opacity-based colour)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-08-06" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-08-06</h2>
        <button class="cl-copy-btn" data-anchor="2026-08-06">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Accordion — <code>size="compact"</code> variant (no horizontal inset)</h3>
      <p>A compact row for accordions nested inside an already-padded container (card, narrow column, drawer), where the default 16px inset stacks on the parent's padding and knocks the headings out of alignment with everything around them.</p>
      <ul>
        <li><strong><code>size</code> on both <code>&lt;minis-accordion&gt;</code> and <code>&lt;minis-accordion-item&gt;</code></strong> — <code>'default' | 'compact'</code>, default <code>'default'</code>, reflected. Set it on the container and it is pushed down to every item (same mechanism as <code>heading-level</code>); set it per item only for a deliberately mixed list.</li>
        <li><strong><code>compact</code> zeroes the horizontal padding only</strong> — trigger and panel left/right go to 0. Vertical padding, type scale, chevron and dividers are untouched: despite the name it trims the <em>inset</em>, not the density — rows stay exactly as tall as they are at <code>default</code>.</li>
        <li><strong>Naming</strong> — the accordion is the one component <em>not</em> on the abbreviated <code>xs/sm/md/lg/xl</code> scale: the values are <code>default</code> and <code>compact</code> in Figma <em>and</em> in code, identical strings on both sides.</li>
        <li><strong>Tokens</strong> — new <code>--accordion-compact-padding-x</code> → <code>var(--linear-sp-linear-0)</code> (0) · Figma <code>.Components → Accordion/compact/padding/x</code>.</li>
        <li><strong>Figma</strong> — <code>accordion-item</code> (<code>4984:9556</code>) gained a <code>Size</code> property (6 variants → 12), and the <code>accordion</code> container is now a component set with <code>Size=default</code> / <code>Size=compact</code>. Existing instances are unaffected: the originals became the <code>default</code> variants. Note the container's <code>Size</code> cannot reach items dropped into its Slot — Figma has no property forwarding into slot content — whereas in code <code>&lt;minis-accordion size="compact"&gt;</code> always wins over its children.</li>
        <li>New <strong>Size — compact</strong> story comparing both sizes in the same padded card, plus a <code>size</code> control on the Playground.</li>
      </ul>

      <h3 style="margin-top:1rem">Code Connect — <code>figma connect publish</code> was failing for every component</h3>
      <p><code>page-header.figma.ts</code> used ternaries inside its <code>html</code> template (<code>${"${description ? 'description=\"…\"' : ''}"}</code>). The HTML parser only accepts prop placeholders there, so it threw <em>"Expected a call expression as a placeholder in the template, got ConditionalExpression"</em> — and because the CLI parses every mapping file as one batch, that one file took down the whole publish, including components whose mappings were fine.</p>
      <ul>
        <li><strong>Conditional markup now lives in the boolean's value mapping</strong> — the pattern <code>button.figma.ts</code> already used for its counter: <code>figma.boolean('Description', { true: 'description="…"', false: undefined })</code>, and likewise for <code>Tag</code>, <code>Button</code> and the inverted <code>Badge</code> → <code>no-badge</code>.</li>
        <li>The accordion container mapping moved to the new component set (<code>5136-9716</code>) — mapping the <code>Size=default</code> variant would only have covered half the set.</li>
        <li><strong>Rule for new <code>.figma.ts</code> files</strong>: no ternaries and no logic of any kind inside the <code>html</code> template — only <code>${'${prop}'}</code> placeholders. <code>pnpm figma:parse</code> catches it before a publish does.</li>
      </ul>

      <h3 style="margin-top:1rem">Separator — opacity-based colour, and the accordion now follows it</h3>
      <p>The separator rule was a solid grey (<code>--color-border-subtle</code> → <code>#e3e4e6</code>), which only reads correctly on white. It is now an alpha colour, so the same token works on faded surfaces, tinted banners and photography without a per-surface override. In Figma the <code>accordion-item</code> divider dropped its colour/height override, so the accordion consumes the same rule.</p>
      <ul>
        <li><strong>Tokens</strong>
          <ul>
            <li><strong>New <code>--color-white-a-white-a35</code></strong> (primitive) → <code>oklch(1 0 0 / 0.35)</code> = <code>rgba(255,255,255,0.35)</code> · Figma <code>.Primitives → Color/white-a/white-a35</code>.</li>
            <li><strong>New <code>--color-separator-default</code></strong> (foundation) → light <code>var(--color-black-a-black-a5)</code> (black 5%, <code>#0000000d</code>), dark <code>var(--color-white-a-white-a35)</code> (white 35%) · Figma <code>Foundation → Color/Separator/default</code>.</li>
            <li><code>--separator-color</code> — <code>var(--color-border-subtle)</code> → <code>var(--color-separator-default)</code>. <code>--separator-height</code> unchanged (<code>var(--border-width-thin)</code>, 1px).</li>
            <li>Both new tokens listed on the <strong>Design Tokens</strong> page (Border table and White Alpha palette).</li>
          </ul>
        </li>
        <li><strong>Accordion dividers are now the shared separator rule</strong> — black 5% instead of solid grey-90, visibly lighter and correct on non-white surfaces. Matches Figma, where the divider is now an <em>unmodified</em> <code>separator</code> instance: <code>accordion-item</code> no longer binds <code>Accordion/default/border</code> / <code>Accordion/border/width</code> at all. <code>--accordion-border-color</code> → <code>var(--separator-color)</code> and <code>--accordion-border-width</code> → <code>var(--separator-height)</code>; the names stay as hooks so a single accordion can still be restyled without touching every rule in the system.</li>
        <li><strong>Docs — Borders vs. Separators</strong>. Borders wrap content (cards, inputs, buttons) and are <em>solid</em>, because a border defines an object's edge. Separators (dividers) split content inside a block (accordion rows, list items, section breaks) and use an <em>alpha</em> colour, because a divider only has to read as a break and must do so on every surface it lands on — one alpha token covers a faded panel, a tinted banner and a photo, where a solid grey tuned for white goes muddy on a mid-tone and vanishes on a dark one. Written up in <code>docs/ai-prompts/getting-started.md</code> (comparison table + example), on the <strong>Design Tokens → Colors</strong> page (Border table lead-in, plus a separate <strong>Separator</strong> section), and as a <code>CLAUDE.md</code> pitfall.</li>
        <li>No Lit <code>&lt;minis-separator&gt;</code> yet — these tokens stay registered ahead of the component.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-07-30 (brand font: Kensington out of repo, Bebas Neue fallback)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-07-30" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-07-30</h2>
        <button class="cl-copy-btn" data-anchor="2026-07-30">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Brand font — Kensington removed from the repository, Bebas Neue fallback</h3>
      <p>Kensington Compressed Bold is Slevomat-proprietary. It is no longer committed or redistributed, so this repo can be shared without shipping a licensed typeface. Kensington remains the <em>definition</em> — still first in the brand stack, still what Figma uses — but it is now resolved from your machine rather than from the repo.</p>
      <ul>
        <li><strong>The woff2 is gone from the repo</strong> — deleted, git-ignored, and purged from git history. <code>packages/tokens/src/fonts/README.md</code> documents how to enable the real font locally.</li>
        <li><strong>Two zero-config ways to get it back</strong> — install Kensington on your machine (resolved via <code>local()</code>: no files, no network request), or drop the woff2 into <code>packages/tokens/src/fonts/</code> and run <code>pnpm --filter tokens build</code>. Storybook and <code>create-minis</code> prototypes pick either up automatically.</li>
        <li><strong>Public fallback is <a href="https://fonts.google.com/specimen/Bebas+Neue" target="_blank" rel="noopener">Bebas Neue</a></strong> (Google Fonts, OFL) — a condensed all-caps display face with near-identical proportions. Verified to render Czech diacritics (both <code>latin</code> and <code>latin-ext</code> subsets are served).</li>
        <li><strong><code>@font-face</code> no longer lives in <code>tokens.css</code></strong> — the tokens build now generates <code>dist/fonts/kensington.css</code>, always with <code>local('Kensington Compressed Bold'), local('Kensington')</code> and with the <code>url(...)</code> source appended <em>only</em> when the woff2 is present. The file is written either way, so consumers link it unconditionally and never hit a 404.</li>
        <li><strong><code>Bebas+Neue</code> added to the existing Google Fonts request</strong> (one combined <code>&lt;link&gt;</code>) and the overlay linked in Storybook, the <code>create-minis</code> template, and <code>docs/examples/simple-landing.html</code>.</li>
        <li><strong>Licensing</strong> — added a root <code>LICENSE</code> with <strong>verbatim, unmodified MIT</strong> (the README claimed MIT with no file present). Scope notes went into a new <code>NOTICE</code> file instead of the licence body: appending text to MIT drops it below GitHub's template-similarity threshold, and the repo reported <code>spdx_id: NOASSERTION</code> rather than <code>MIT</code>. <code>NOTICE</code> records that the grant covers code/tokens/docs and conveys no rights to Slevomat brand assets (Kensington, the Slevomat name, logos) — a clarification, not a restriction, since a copyright licence never conveys trademark rights — plus Inter and Bebas Neue credits (OFL, referenced not redistributed).</li>
        <li><strong>New "Project scope" section in <code>README.md</code></strong> — Mini*S is built for Slevomat's own products and internal prototyping: no support, no external contributions, APIs change without notice. This is deliberately a <strong>statement of intent, not a licence condition</strong> — an "internal use only" clause inside MIT would contradict its "without restriction … any person obtaining a copy" grant and leave the licence self-contradictory and non-standard.</li>
      </ul>

      <h4 style="margin-top:1rem">Tokens</h4>
      <ul>
        <li><code>--typography-font-family-brand</code> — <code>'Kensington'</code> → <code>'Kensington', 'Bebas Neue', 'Arial Narrow', sans-serif</code>.</li>
        <li><strong>New <code>--typography-brand-weight</code></strong> → <code>400</code>. Both brand faces are single-weight (Kensington ships Bold only, Bebas Neue ships 400 only), so requesting 700 synthesised a fake bold on the fallback. Requesting 400 renders Bebas Neue correctly <em>and</em> still resolves to Kensington, because the generated <code>@font-face</code> declares <code>font-weight: 400 700</code>.</li>
        <li><strong>Removed</strong> the <code>@font-face</code> block from the top of <code>tokens.css</code>. That <code>FONTS</code> section is now a comment explaining how fonts load, marked <code>HAND-MAINTAINED — preserve on Figma re-export</code> along with <code>--typography-font-family-*</code> and <code>--typography-brand-*</code>, none of which exist in <code>tokens.json</code>.</li>
      </ul>

      <h4 style="margin-top:1rem">Page Header</h4>
      <ul>
        <li><code>.heading</code> now uses <code>--typography-brand-weight</code> (400) instead of <code>--typography-weight-bold</code> (700), and its <code>font-family</code> fallback chain is <code>'Kensington', 'Bebas Neue', sans-serif</code> instead of <code>'Kensington', serif</code>.</li>
        <li>Brand Badge anchoring needed no change — <code>firstUpdated()</code> already re-measures the word-space advance on <code>document.fonts.ready</code>, so it adapts to whichever face lands (measured 0.120 em for Kensington vs 0.178 em for Bebas Neue).</li>
        <li>⚠️ <strong>Code and Figma will diverge for anyone without Kensington.</strong> Bebas Neue is taller and narrower, so brand headlines re-flow slightly.</li>
        <li><strong>Warning callout added to the Page Header docs page</strong> — the licensed Kensington font is required for a 1:1 match with Figma, Bebas Neue is substituted otherwise, how to tell which face you are currently looking at, and the two ways to enable the real one. Mirrored in <code>docs/ai-prompts/components/page-header.md</code>.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-07-25 (accordion: production row heights)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-07-25" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-07-25</h2>
        <button class="cl-copy-btn" data-anchor="2026-07-25">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Accordion</h3>
      <ul>
        <li>
          <strong>Row heights matched to production</strong> — content box is now <strong>62px</strong> below 768px and <strong>72px</strong> from 768px up (was ~65px at both). Row pitch including the 1px divider is 63 / 73.
          <ul>
            <li><strong>Why it was stuck at 65</strong> — <code>.trigger</code> is a centred flex row, so its height is <code>max(heading line box, chevron)</code>. The 24px chevron was taller than the heading at <em>both</em> breakpoints (22.08px XS, 23.94px LG), pinning every row to 65px so the height never responded to padding or the type ramp.</li>
            <li><strong>New <code>--accordion-icon-size</code></strong> → <code>var(--pixel-px-20)</code>. A 20px chevron sits under the line box at both breakpoints, so type drives row height again. <code>&lt;minis-icon&gt;</code> writes width/height inline on its <code>&lt;svg&gt;</code>, so the template passes <code>size="20"</code> as well as setting <code>--minis-icon-size</code> from the token.</li>
            <li><strong><code>--accordion-padding-y</code> is now responsive</strong> — 20px (<code>--linear-sp-linear-5</code>) below 768px → 24px (<code>--linear-sp-linear-6</code>) from 768px up. No typography token was touched.</li>
            <li><strong>New <code>COMPONENT RESPONSIVE OVERRIDES</code> section at the end of <code>tokens.css</code></strong> — <code>:root</code> inside a media query has the same specificity as a bare <code>:root</code>, so a component override placed with the existing layout-tier media queries (which sit <em>before</em> the component block) would lose the cascade to the component default. Component-level responsive overrides must come after the component block.</li>
            <li><strong>Figma</strong> — new <code>accordion/padding/y</code> in the <strong>Layout</strong> collection carrying the per-tier values (20 for <code>default/2xs/xs/sm</code>, 24 for <code>md</code>+), with <code>.Components → Accordion/padding/y</code> re-pointed to alias it, mirroring how <code>typography/heading/sm/size</code> already works (<code>.Components</code> has only one mode). Added <code>Accordion/icon/size</code> → <code>pixel/px-20</code>; chevrons resized to 20×20 and bound.</li>
            <li>⚠️ <strong>Known 1px gap at LG</strong> — Figma measures the content box at 73, not 72. The <code>Heading/sm</code> text style binds <code>fontSize</code>, <code>fontStyle</code> and <code>fontFamily</code> to variables but <strong>not <code>lineHeight</code></strong>, which is hardcoded at 138%, so Figma computes 18 × 138% = 24.84 → 25 where CSS uses the 133% tier value → 23.94. Fix is to bind that style's <code>lineHeight</code> to the existing <code>typography/heading/sm/line-height</code> Layout variable. Not changed here — it is a shared text style affecting every component that uses it. XS matches exactly (62 / 63 in both).</li>
          </ul>
        </li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-07-24 (accordion: new component + tokens)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-07-24" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-07-24</h2>
        <button class="cl-copy-btn" data-anchor="2026-07-24">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Separator <em style="font-weight:400;font-size:.85em">(new Figma component)</em></h3>
      <ul>
        <li><strong>New <code>separator</code> Figma component</strong> (node <code>4987:147</code>) on the previously empty ↳ Separator page (<code>4977:346</code>) — a horizontal 1px rule, width-filling, colour and height variable-bound. Its first consumer is the <code>accordion-item</code> divider.</li>
        <li>No Lit component yet — <code>&lt;minis-separator&gt;</code> is not implemented. The tokens below are registered ahead of it, matching the existing "upcoming component" precedent for card-grid and menu-item.</li>
        <li>
          <strong>Tokens</strong> — new <code>/* Separator (upcoming component) */</code> block in <code>packages/tokens/src/tokens.css</code>, mirrored as <code>Separator/*</code> variables in <code>.Components</code>:
          <code>--separator-color</code> → <code>var(--color-border-subtle)</code>;
          <code>--separator-height</code> → <code>var(--border-width-thin)</code> (1px).
        </li>
      </ul>

      <h3 style="margin-top:1rem">Accordion <em style="font-weight:400;font-size:.85em">(new component)</em></h3>
      <ul>
        <li>
          <strong>New <code>&lt;minis-accordion&gt;</code> + <code>&lt;minis-accordion-item&gt;</code></strong> —
          vertical expand/collapse list for FAQ sections, built from the Figma "Accordeon" page
          (<code>node-id=4977-145</code>). Each row is a bold heading on the left with a blue
          <code>arrow-down</code> chevron on the right, separated by 1px dividers; opening a row reveals its
          panel below.
          <ul>
            <li><strong><code>&lt;minis-accordion&gt;</code></strong> — <code>single</code> (exclusive mode: opening one item closes the others), <code>bordered</code> (rule above the first and below the last item too), <code>heading-level</code> (ARIA level applied to every child item, default <code>3</code>; <code>0</code> omits the heading role). Read-only <code>items</code> getter returns the child items in DOM order.</li>
            <li><strong><code>&lt;minis-accordion-item&gt;</code></strong> — <code>heading</code> (string), <code>open</code> (reflected), <code>disabled</code>, <code>heading-level</code>. Slots: default (panel content), <code>heading</code> (custom heading markup). Fires <code>toggle</code> with <code>{ open: boolean }</code>, bubbling and composed — that is how <code>single</code> mode closes siblings. CSS parts: <code>trigger</code>, <code>panel</code>.</li>
            <li><strong>Responsive typography, no container query</strong> — the heading uses <code>--typography-heading-sm-size</code> / <code>-line-height</code>: 16px/138% below 768px, 18px/133% from 768px up. The component only rescales, it never rearranges its internals, so the viewport-driven tokens are the correct mechanism. Row height ends up 65px desktop / ~57px mobile for a single-line heading; long headings wrap and the chevron stays vertically centred.</li>
            <li><strong>Panel animation</strong> uses <code>grid-template-rows: 0fr → 1fr</code> (no measured height); the chevron rotates 180° when open. Both are suppressed under <code>prefers-reduced-motion: reduce</code>.</li>
            <li><strong>Accessibility</strong> — the trigger is a real <code>&lt;button type="button"&gt;</code> with <code>aria-expanded</code> / <code>aria-controls</code>; the panel is a <code>role="region"</code> labelled by the trigger and <code>inert</code> while closed, so closed content stays out of the tab order.</li>
            <li>Exported from <code>@minis/components</code>; AI docs added at <code>docs/ai-prompts/components/accordion.md</code> and linked from the index.</li>
          </ul>
        </li>
        <li>
          <strong>Built in Figma</strong> on the previously empty ↳ Accordeon page (<code>4977:145</code>):
          <ul>
            <li><strong><code>accordion-item</code> component set</strong> (node <code>4984:9556</code>) — 6 variants, <code>State</code> (Default / Hover / Disabled) × <code>Open</code> (True / False), plus <code>Label</code> and <code>Body</code> TEXT properties. Every fill, stroke, stroke-weight, padding and gap is bound to an <code>Accordion/*</code> variable — binding audit reports <strong>0 unbound properties</strong>.</li>
            <li><strong><code>accordion</code> component</strong> (node <code>4984:9557</code>) — list container with four stacked <code>accordion-item</code> instances, <code>Show divider</code> off on the last row.</li>
            <li><strong><code>Show divider</code> boolean property</strong> on <code>accordion-item</code> (default <code>true</code>). The bottom rule is no longer a frame stroke — it is a nested <code>separator</code> instance as the item's last child, so a boolean property can toggle its visibility (Figma booleans drive layer visibility only, not stroke weight). Colour/height are overridden to <code>Accordion/default/border</code> / <code>Accordion/border/width</code>, keeping the accordion's own tokens authoritative. <strong>No code change</strong> — the CSS already hides the last rule via <code>:last-of-type</code>. Chosen over an <code>Item + Separator + Item</code> sibling structure, which would put a node on the canvas with no DOM counterpart and force designers to hand-maintain the alternation on every add/remove/reorder.</li>
            <li><strong>XS / LG demo frames</strong> use explicit Layout-collection mode overrides (<code>xs</code> / <code>lg</code>) to show the 16px → 18px heading shift without resizing anything.</li>
            <li>The chevron is a real instance of <code>Icon/arrow-down</code> from the <strong>Slevomat Icons</strong> library, rotated 180° when open — not a redrawn vector.</li>
            <li>The heading uses the <code>Heading/sm</code> text style, whose <code>fontSize</code> is already bound to <code>typography/heading/sm/size</code>, so the Figma component inherits the responsive type ramp automatically.</li>
            <li><strong>Code Connect is wired</strong> in <code>accordion.figma.ts</code> for both nodes: <code>Label</code> → <code>heading</code>, <code>Body</code> → slot content, <code>Open</code> → <code>open</code>, <code>State=Disabled</code> → <code>disabled</code>. Parses clean via <code>pnpm figma:parse</code>.</li>
            <li>⚠️ <strong>Known divergence</strong> — the Figma <code>Heading/sm</code> text style is Inter <strong>Semi Bold (600)</strong>; the CSS <code>--accordion-heading-weight</code> is <strong>Bold (700)</strong>. Figma follows the text style; pick one before this ships.</li>
          </ul>
        </li>
        <li>
          <strong>Tokens</strong> — new <code>/* Accordion */</code> block in <code>packages/tokens/src/tokens.css</code>:
          <code>--accordion-surface</code> → <code>var(--color-core-transparent)</code>;
          <code>--accordion-border-color</code> → <code>var(--color-border-subtle)</code>;
          <code>--accordion-border-width</code> → <code>1px</code>;
          <code>--accordion-padding-x</code> → <code>var(--linear-sp-linear-4)</code> (16px);
          <code>--accordion-padding-y</code> → <code>var(--linear-sp-linear-5)</code> (20px);
          <code>--accordion-panel-padding-bottom</code> → <code>var(--linear-sp-linear-5)</code> (20px);
          <code>--accordion-gap</code> → <code>var(--linear-sp-linear-4)</code> (16px);
          <code>--accordion-heading-text</code> → <code>var(--color-text-primary)</code>;
          <code>--accordion-heading-hover-text</code> → <code>var(--color-text-accent-link)</code>;
          <code>--accordion-heading-weight</code> → <code>var(--typography-weight-bold)</code>;
          <code>--accordion-icon-color</code> → <code>var(--button-tertiary-text)</code>;
          <code>--accordion-panel-text</code> → <code>var(--color-text-primary)</code>;
          <code>--accordion-transition-duration</code> → <code>200ms</code>.
        </li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-07-17 (page header: storybook regrouping)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-07-17" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-07-17</h2>
        <button class="cl-copy-btn" data-anchor="2026-07-17">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Page Header</h3>
      <ul>
        <li>
          <strong>Badge is now typography-relative and anchored to the heading's last line.</strong>
          The seal sizes off the heading font-size (<code>0.8em</code> — ≈26px at the 32px heading, ≈45px at the 56px heading),
          sits exactly centred on the <strong>last line's line-height</strong>, and keeps a <strong>0.27em gap</strong> after the end of
          that line — for any number of heading lines, at every breakpoint. Previously two fixed-px badges were rendered:
          a <code>md</code> (43px) one bottom-aligned beside the whole heading block on desktop, and an <code>sm</code> (32px) one
          absolutely positioned at the heading's top-right on mobile.
          <ul>
            <li><strong>Implementation</strong> — the badge is an inline box inside the <code>&lt;h1&gt;</code>, after the slot. Its anchor is <code>height: 1lh</code> with <code>vertical-align: top</code>, so its box coincides with the last line's line-height band regardless of the font's ascent/descent metrics; the seal is centred inside it. Sizing and centring are pure CSS. The gap needs one JS assist: slotted markup usually ends in a whitespace text node that renders as a word space before the badge, making the gap ~1.12em for some authors and 1.00em for others depending only on HTML formatting. The component now emits exactly one space in its template — any slotted trailing space collapses into it — and measures that space's advance in the heading font (on <code>slotchange</code> and after <code>document.fonts.ready</code>), publishing it as the <code>--_space-advance</code> ratio that the anchor's margin subtracts.</li>
            <li><strong>Fallback</strong> — <code>height: 1.1em</code> is declared before <code>height: 1lh</code> for browsers without the <code>lh</code> unit (pre-Chrome 109 / Safari 16.4 / Firefox 120).</li>
            <li><strong>Consequences</strong> — the heading slot must stay inline-level (a block child pushes the badge onto its own line), and the badge may wrap to its own line on narrow viewports like any inline content.</li>
            <li><strong>Tokens</strong> — added <code>--page-header-badge-size</code> (<code>0.8em</code>) and <code>--page-header-badge-gap</code> (<code>0.27em</code>), both overridable per instance. Added the <code>badge-anchor</code> and <code>badge</code> CSS shadow parts.</li>
          </ul>
        </li>
        <li><strong>Storybook grouping changed</strong> — moved out of the "Brand" folder: story path is now <code>Components/Page Header</code> (was <code>Components/Brand/Page Header</code>). PageHeader has been adopted across all page types, not just brand/campaign pages, so it no longer belongs under the Brand grouping. No API, prop, or token changes — <code>theme="brand"</code> remains a valid theme value.</li>
        <li><strong>XS/mobile vertical padding reduced to 24px</strong> (was 40px), realigned to Figma. The root padding on the sub-768px breakpoint now uses the <code>--linear-sp-linear-6</code> spacing token instead of a hardcoded <code>40px</code>.</li>
        <li><strong>AI docs refreshed</strong> (<code>docs/ai-prompts/components/page-header.md</code>) — removed stale references to <code>--page-header-image-radius</code>, the −3deg image rotation, and the circular mobile image; documented that the layout switch is a container query on the component's own width, not a viewport media query.</li>
      </ul>

      <h3 style="margin-top:1rem">Badge</h3>
      <ul>
        <li><strong>New <code>--badge-size</code> custom property</strong> drives the seal's width/height, enabling fluid sizing off any unit — e.g. <code>--badge-size: 0.8em</code> to track the surrounding font-size (used by Page Header). The <code>size</code> attribute (<code>sm</code> 32px · <code>md</code> 43px · <code>xl</code> 82px) is now a shorthand that sets this property; setting <code>--badge-size</code> directly overrides it. No visual change to existing usage.</li>
      </ul>

      <h3 style="margin-top:1rem">Storybook</h3>
      <ul>
        <li><strong>Tier toolbar tokens are now generated from <code>tokens.json</code></strong> (<code>.storybook/tier-tokens.ts</code>) instead of a hand-copied table in <code>preview.ts</code> — the Tier simulation can no longer drift from the Figma export. Each Storybook tier maps to a representative Figma Layout mode (<code>2xs_xs</code>→xs, <code>sm</code>→sm, <code>md_lg</code>→lg, <code>xl</code>→2xl); <code>100000px</code> is translated to <code>100%</code> and the export names are aliased to the tokens.css names. Tiers now also simulate <code>--container-width</code> / <code>--container-narrow-width</code> / <code>--page-width</code>.</li>
        <li><strong>Fullscreen stories no longer get the 24px decorator padding.</strong> The global preview decorator padded every story, which shrank full-width components below the iframe width and broke container-query breakpoints — Page Header showed its mobile layout at the 768px "tablet" viewport (container was only 720px). Stories with <code>layout: 'fullscreen'</code> now render edge-to-edge, so the layout switch happens exactly at 768px.</li>
      </ul>

      <h3 style="margin-top:1rem">Docs</h3>
      <ul>
        <li><strong>Dark mode documented correctly</strong> — <code>docs/ai-prompts/index.md</code> and <code>getting-started.md</code> now document <code>&lt;html data-mode="dark"&gt;</code> as the only dark-mode mechanism. The old instruction to link <code>dist/foundation/dark.css</code> was removed (legacy file with hardcoded hex values and no toggle) and <code>packages/tokens/src/index.css</code> carries a deprecation notice.</li>
        <li><strong><code>--spacing-layout-*</code> guidance fixed</strong> — CLAUDE.md and <code>getting-started.md</code> claimed no <code>--spacing-*</code> tokens exist; the responsive <code>--spacing-layout-{xs|sm|md|lg|xl}</code> set is real and now documented. The unimplementable "use <code>--breakpoint-*</code> tokens in media queries" advice was replaced with the viewport-scaling layout tokens.</li>
        <li>Removed dead links to nonexistent pattern/template docs and deleted two empty brace-expansion artifact directories.</li>
        <li><strong>Five new design principles</strong> in <code>docs/ai-prompts/principles.md</code> and the Design Principles page (previously only "Prefer active states over disabled"): style with tokens, never hardcoded values · dark mode comes free if you follow the token rule · use abbreviated size values only · respect the two responsive mechanisms · brand font is for banner headlines only.</li>
        <li><strong>Components README rebuilt</strong> (<code>docs/ai-prompts/components/README.md</code>) — now lists all 16 component docs (previously only Button + "coming soon"); removed naming examples showing nonexistent components. <code>getting-started.md</code> gained a "Token Export Files" section (the <code>100000px</code> full-width sentinel and the Figma-export naming drift) so external AI tools reading <code>tokens.json</code> don't need CLAUDE.md.</li>
        <li><strong>"How to Use with AI" rewritten as a real context-loading guide</strong> (<code>docs/ai-prompts/index.md</code>) — the folder is documented as a self-contained context pack with a load order (index + getting-started + principles, then per-component docs), concrete setup for Claude Code, Cursor and chat tools, and example prompts referencing files that actually exist (the old section referenced a never-written "Auth Page template" and "Hero Section pattern").</li>
        <li><strong>Responsive architecture documented</strong> — new "Two Responsive Mechanisms" section in <code>docs/ai-prompts/layouts/index.md</code>: viewport-driven tokens for page-level spacing/typography vs container queries for component-internal layout, the convention for new layout-switching components, and the narrow-embed caveat. CLAUDE.md gained the matching pitfall plus a table of the Figma-export naming drift (<code>heading-large</code>/<code>poster</code>/<code>mega-poster</code> → <code>heading-lg</code>/<code>heading-xl</code>/<code>heading-2xl</code>).</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-06-18 (button large/xl padding)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-06-18" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-06-18</h2>
        <button class="cl-copy-btn" data-anchor="2026-06-18">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tile</h3>
      <ul>
        <li><strong>Labels now wrap to up to 3 lines</strong> (then ellipsis), realigned to Figma (node <code>4208:4297</code>). Previously labels were single-line with truncation.</li>
        <li><strong>Content is top-aligned</strong> — the icon and first label line start at the same level for every tile in a row, regardless of how many lines a neighbouring label takes (the tile fills the grid cell with <code>height: 100%</code> and <code>justify-content: flex-start</code>).</li>
        <li><strong>Counter pill recoloured to tertiary blue</strong> with white text (was an inverted black pill).</li>
      </ul>

      <h3 style="margin-top:1rem">Tile · Tokens</h3>
      <ul>
        <li><code>--tile-counter-surface</code> retargeted <code>var(--button-secondary-text)</code> → <code>var(--button-tertiary-text)</code> (blue <code>#006eb9</code>).</li>
        <li><code>--tile-counter-text</code> retargeted <code>var(--button-secondary-surface)</code> → <code>var(--color-core-white)</code>.</li>
        <li>Added <code>--tile-label-line-height</code> (<code>var(--pixel-px-18)</code> = 18px) and <code>--tile-label-max-lines</code> (<code>3</code>). Removed <code>--tile-label-row-height</code> (label row is no longer fixed-height).</li>
      </ul>

      <h3 style="margin-top:1rem">Button</h3>
      <ul>
        <li><strong>Large &amp; XL horizontal padding widened to 48px</strong> to match Figma (node <code>284:5283</code>). The <code>lg</code> and <code>xl</code> sizes now use a more spacious <code>--button-large-padding-x</code> (48px, was 16px); vertical padding (12px) is unchanged.</li>
        <li><strong>New <code>full-width</code> boolean attribute</strong> (Figma "Fill container" sizing). <code>&lt;minis-button full-width&gt;</code> stretches the button to its container's width and centres the content — no consumer CSS needed. Use for stacked, full-width layouts such as the <code>xs</code> breakpoint or a mobile sheet. By default the button still hugs its content (<code>display: inline-block</code>).</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens</h3>
      <ul>
        <li><strong><code>--button-large-padding-x</code> retargeted</strong> to <code>var(--linear-sp-linear-12)</code> (48px), was <code>var(--linear-sp-linear-4)</code> (16px). Affects both the <code>lg</code> and <code>xl</code> button sizes. Fallbacks in <code>button.styles.ts</code> updated <code>16px</code> → <code>48px</code> to match.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-06-12 (quality fixes: checkbox forms, no-icon/no-badge, build & CI)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-06-12" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-06-12</h2>
        <button class="cl-copy-btn" data-anchor="2026-06-12">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tag</h3>
      <ul>
        <li><strong>New <code>in-color</code> boolean attribute</strong> on the <code>toggle</code> variant (mirrors the Figma "In Color" property). When set, the icon renders in the brand/danger accent (<code>--color-interaction-danger-accent</code>, red) and the hover tint uses the danger palette; the label and borders stay neutral. Typical use: a red "like"/favourite heart. Works with <code>icon-only</code> too.</li>
        <li><strong>Toggle state model aligned to Figma</strong> — the toggled state no longer paints a background. Default and toggled share the resting surface; the outline ↔ filled icon (swapped by the consumer) is the state indicator, and <strong>hover</strong> is the only state that tints the background.</li>
        <li><strong>Icon-only toggle is now borderless</strong> over a primary (white) surface (<code>--color-surface-primary</code>) — these sit over photos.</li>
        <li>Added <code>tag.figma.ts</code> Code Connect mapping for the <code>tag/toggle</code> Figma component (maps <code>Icon only</code>, <code>State</code>, <code>In Color</code>).</li>
        <li><strong>Tokens</strong> (component override hooks): added <code>--tag-toggle-surface</code>, <code>--tag-toggle-icon-only-surface</code>, <code>--tag-toggle-color-accent</code>, <code>--tag-toggle-color-hover-surface</code>, <code>--tag-toggle-color-hover-border</code>; <code>--tag-toggle-hover-border</code> now defaults to the neutral border colour; removed <code>--tag-toggle-pressed-surface</code> / <code>--tag-toggle-pressed-border</code>.</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens</h3>
      <ul>
        <li><strong><code>--color-branding-green</code> retargeted to primitive green 45</strong> — now <code>var(--color-green-45)</code> (<code>#088107</code>), was <code>var(--color-green-35)</code> (<code>#136110</code>). Brightens the <code>green</code> page-header theme; matches the updated Figma <code>Color/Branding/green</code> variable.</li>
        <li><strong>New <code>--button-primary-hover-shadow</code></strong> — the primary button's layered blue-toned hover <code>box-shadow</code> (five <code>rgba(0, 71, 120, …)</code> layers), previously hardcoded in <code>button.styles.ts</code>, is now a component token.</li>
        <li><code>button.styles.ts</code> and <code>message.styles.ts</code> now reference <code>var(--button-primary-hover-shadow)</code> / <code>var(--message-shadow)</code> without hardcoded fallbacks. Rendered values unchanged.</li>
      </ul>

      <h3 style="margin-top:1rem">Badge</h3>
      <ul>
        <li><strong>New <code>brand</code> color variant</strong> — <code>&lt;minis-badge color="brand"&gt;</code> paints the seal in Slevomat brand cyan via <code>--color-branding-brand</code> (<code>var(--color-blue-65)</code> → <code>#00b2e5</code>). Joins <code>pink</code> (default), <code>yellow</code>, and <code>blue</code>.</li>
        <li><strong>Code Connect mapping fixed</strong> — <code>badge.figma.ts</code> referenced a non-existent <code>Color</code> property (the Figma variant property is lowercase <code>color</code>) and didn't map <code>Size</code>. Both now mapped.</li>
      </ul>

      <h3 style="margin-top:1rem">Checkbox</h3>
      <ul>
        <li><strong>Form association via ElementInternals</strong> — <code>&lt;minis-checkbox name="…" value="…"&gt;</code> now actually submits with a surrounding <code>&lt;form&gt;</code>. Previously the hidden native input lived inside Shadow DOM where forms cannot see it, so <code>name</code>/<code>value</code> were silently ignored.</li>
        <li>Participates in <code>form.reset()</code> (restores initial checked state) and <code>&lt;fieldset disabled&gt;</code>.</li>
        <li>Redundant hidden <code>&lt;input&gt;</code> removed; keyboard, ARIA and click behaviour unchanged.</li>
      </ul>

      <h3 style="margin-top:1rem">Alert</h3>
      <ul>
        <li><strong>BREAKING</strong>: <code>icon</code> attribute replaced by <code>no-icon</code>. <code>icon="false"</code> never worked — HTML boolean attributes are true whenever present. Use <code>&lt;minis-alert no-icon&gt;</code> to hide the icon (shown by default).</li>
      </ul>

      <h3 style="margin-top:1rem">Page Header</h3>
      <ul>
        <li><strong>BREAKING</strong>: <code>badge</code> attribute replaced by <code>no-badge</code>, for the same reason as Alert's <code>icon</code>. The seal is shown by default; use <code>&lt;minis-page-header no-badge&gt;</code> to hide it.</li>
        <li><strong>Badge color realigned to Figma</strong> — the checkmark seal is now red (<code>color="pink"</code>) on every theme, except the <code>pink</code> theme, which uses a brand-cyan seal (<code>color="brand"</code>) for contrast. Desktop (<code>md</code>) and mobile (<code>sm</code>) badges now share the same color (previously a per-theme pink/yellow mix that differed between breakpoints).</li>
      </ul>

      <h3 style="margin-top:1rem">Build &amp; tooling</h3>
      <ul>
        <li><strong>Fixed broken package build</strong> — the three <code>*.figma.ts</code> Code Connect files imported <code>html</code> from the React-only root of <code>@figma/code-connect</code>, failing <code>tsc</code> (TS2614). They now import from <code>@figma/code-connect/html</code> and are excluded from the build tsconfig.</li>
        <li><strong>New CI workflow</strong> — <code>pnpm build</code> + <code>pnpm lint</code> run on every push and pull request.</li>
        <li>Added <code>.eslintignore</code> — lint previously crashed on a symlink loop in <code>storybook-static</code>; also removed dead code it flagged (unused imports/helpers in navigation &amp; page-header stories and the tokens build script).</li>
        <li><strong>Size naming convention corrected in CLAUDE.md</strong> — components use abbreviated sizes matching Figma variant names (<code>xs | sm | md | lg | xl</code>); the documented full-word convention never matched the shipped code.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-06-11 (badge size attribute)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-06-11" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-06-11</h2>
        <button class="cl-copy-btn" data-anchor="2026-06-11">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Page Header</h3>
      <ul>
        <li><strong>New component <code>&lt;minis-page-header&gt;</code></strong> — full-width branded banner for category and campaign pages.</li>
        <li><strong>5 themes</strong>: <code>brand</code> (cyan, default), <code>blue</code>, <code>yellow</code>, <code>pink</code>, <code>green</code> — uses <code>--color-branding-*</code> tokens for the background.</li>
        <li><strong>Responsive layout</strong>: horizontal on desktop (≥768 px) — content left, image right; stacked on mobile — image top, content below.</li>
        <li><strong>Slots</strong>: default (heading HTML), <code>image</code> (decorative photo), <code>button</code> (CTA).</li>
        <li><strong>Attributes</strong>: <code>description</code> (string), <code>tag</code> (string, countdown pill), <code>badge</code> (boolean, default <code>true</code> — shows Brand/Badge seal).</li>
        <li>Desktop layout corrected to match Figma: all content left-aligned; heading row is natural-width so the Brand/Badge seal sits right after the last line of heading text — not pushed to the far right.</li>
        <li>Mobile badge uses yellow on most themes, pink on the yellow theme.</li>
        <li><strong>Responsive layout now uses CSS container queries</strong> — <code>@container page-header (min-width: 768px)</code> with <code>container-type: inline-size</code> on <code>:host</code>. The component responds to its own rendered width so the Storybook viewport toolbar correctly switches between layouts.</li>
        <li>Storybook: added <strong>Mobile Layout</strong> story; use the viewport toolbar (device icon) to resize the canvas below 768 px to see mobile layout.</li>
      </ul>

      <h3 style="margin-top:1rem">Storybook / preview.ts</h3>
      <ul>
        <li><strong>xl viewport tier</strong> now injects <code>--typography-brand-xl-size: var(--typography-size-5xl)</code> (56 px) and <code>--typography-brand-xl-line-height: var(--typography-line-height-100)</code> — matches the Figma 1480 px+ breakpoint value when the xl tier is selected in the Storybook toolbar.</li>
        <li><strong>Tier toolbar renamed</strong> from <code>viewport</code> to <code>tier</code> in <code>globalTypes</code>, freeing <code>globals.viewport</code> for the standard Storybook viewport addon. The device-selector icon in the toolbar now actually resizes the iframe so container queries respond.</li>
        <li><strong>One-click viewport + tier sync</strong> — selecting a device preset (e.g. "Small mobile") now automatically applies the matching tier tokens AND updates the Tier toolbar label. A <code>window resize</code> listener reads <code>window.innerWidth</code> when the viewport addon resizes the iframe and derives the correct tier. The Tier dropdown remains available for forcing a specific tier at responsive (full) width.</li>
      </ul>

      <h3 style="margin-top:1rem">Tokens</h3>
      <p><strong>New <code>--color-branding-*</code> tokens</strong> — semantic aliases over colour primitives:</p>
      <ul>
        <li><code>--color-branding-pink</code> → <code>var(--color-pink-45)</code></li>
        <li><code>--color-branding-yellow</code> → <code>var(--color-yellow-75)</code></li>
        <li><code>--color-branding-blue</code> → <code>var(--color-blue-45)</code></li>
        <li><code>--color-branding-brand</code> → <code>var(--color-blue-65)</code></li>
        <li><code>--color-branding-green</code> → <code>var(--color-green-35)</code></li>
      </ul>
      <p><strong>New <code>--font-text-bold</code></strong> — <code>var(--typography-weight-bold)</code> in light; overridden to <code>var(--typography-weight-semibold)</code> in dark.</p>

      <h3 style="margin-top:1rem">Badge</h3>
      <ul>
        <li><strong>Colors now use branding semantic tokens</strong> — <code>--color-branding-pink/yellow/blue</code> instead of primitives. The <code>yellow</code> variant now resolves to <code>--color-yellow-75</code> (warm golden amber) instead of <code>--color-yellow-45</code>.</li>
        <li><strong>New <code>size</code> attribute</strong> — <code>sm</code> 32 px, <code>md</code> 43 px, <code>xl</code> 82 px (default).</li>
        <li><code>sm</code> is intended for XS/SM breakpoint headlines; <code>md</code> for headline companions on larger viewports.</li>
        <li>Existing usage without <code>size</code> is unaffected — defaults to <code>xl</code>.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-06-05 (brand-check new component + tokens)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-06-05" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-06-05</h2>
        <button class="cl-copy-btn" data-anchor="2026-06-05">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Badge</h3>
      <p><strong>New component <code>&lt;minis-badge&gt;</code></strong></p>
      <ul>
        <li>Decorative scalloped seal badge with a white checkmark — three color variants: <code>pink</code> (default), <code>yellow</code>, <code>blue</code>.</li>
        <li>Natural size 82×82 px; scale freely via CSS <code>width</code> / <code>height</code>.</li>
        <li>Inline SVG — no external assets, no slots, no events.</li>
        <li>Colors use existing primitive tokens: <code>--color-pink-45</code>, <code>--color-yellow-45</code>, <code>--color-blue-45</code>.</li>
        <li>Storybook path: <strong>Components / Brand / Badge</strong>.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-06-04 (card-grid navigation vertical-slots)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-06-04" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-06-04</h2>
        <button class="cl-copy-btn" data-anchor="2026-06-04">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Card Grid</h3>
      <p><strong><code>&lt;minis-card-grid&gt;</code> navigation variant — <code>vertical-slots</code> subvariants (desktop only)</strong></p>
      <ul>
        <li>New attribute <code>vertical-slots</code> (<code>"0" | "1" | "2"</code>, default <code>"0"</code>) on <code>&lt;minis-card-grid variant="navigation"&gt;</code>.</li>
        <li><code>vertical-slots="0"</code> — unchanged standard layout: featured wide card top-left, wide card bottom-right.</li>
        <li><code>vertical-slots="1"</code> — item 2 spans both rows in col 3 (one tall vertical photo). Layout: <code>[C1 C1 C2 C3] / [C4 C5 C2 C6]</code>.</li>
        <li><code>vertical-slots="2"</code> — items 2 and 4 each span both rows (two tall vertical photos in cols 1–2). Layout: <code>[C4 C2 C1 C3] / [C4 C2 C5 C6]</code>.</li>
        <li>All three subvariants collapse to the same 3×2 horizontal scroll strip on mobile (&lt;768px).</li>
      </ul>
      <p><strong>Bug fix — mobile height for <code>navigation</code> variants</strong></p>
      <ul>
        <li>Previous mobile height was <code>172px</code> (1 row), clipping the second row — the breakpoint switch appeared to have no effect.</li>
        <li>Fixed to <code>352px</code> (<code>calc(2 × --card-grid-xs-item-size + --card-grid-gap)</code>), matching the Figma xs spec. Applies to <code>navigation</code>, <code>navigation-small</code> (rows=2 and rows=3).</li>
      </ul>
      <p><strong>Bug fix — navigation mobile grid: 3 columns for equal row distribution</strong></p>
      <ul>
        <li>With 4 columns and 6 items: row 1 had 4, row 2 had 2 (unequal). Fixed to <strong>3 columns</strong>: 3 items per row in both rows. Grid is 3 × 172px = 516px — the third column peeks at ~390px to invite scrolling.</li>
      </ul>
      <p><strong>Improvement — container queries replace media queries</strong></p>
      <ul>
        <li>All <code>@media (max-width: 767px)</code> replaced with <code>@container (max-width: 767px)</code>. <code>:host</code> is now <code>container-type: inline-size</code>. An inner <code>.host-wrapper</code> div carries height and overflow.</li>
        <li>The Storybook breakpoint switcher now correctly triggers the mobile layout.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-05-29 (tokens: Kensington + new typography scale)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-05-29" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-05-29</h2>
        <button class="cl-copy-btn" data-anchor="2026-05-29">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="margin-top:1rem">Tokens</h3>
      <p><strong>Kensington — brand typeface name corrected &amp; new typography scale tokens (Figma sync)</strong></p>
      <ul>
        <li><code>@font-face</code> font-family name corrected: <code>'Kensington Compressed Bold'</code> → <code>'Kensington'</code> (matches Figma family name).</li>
        <li><code>--typography-font-family-brand</code> updated: <code>'Kensington Compressed Bold'</code> → <code>'Kensington'</code>.</li>
        <li>New <code>--typography-line-height-110: 110%</code> — tight line-height for brand headlines.</li>
        <li>New <code>--typography-size-3xs: var(--linear-sp-linear-2)</code> — 8px, smallest size in the scale.</li>
        <li>New <code>--typography-size-5xl: var(--linear-sp-linear-14)</code> — 56px, largest size in the scale.</li>
        <li>New brand heading composite responsive tokens:
          <ul>
            <li><code>--typography-brand-lg-size</code> — 24px base → 32px at 1480px+</li>
            <li><code>--typography-brand-lg-line-height: var(--typography-line-height-110)</code></li>
            <li><code>--typography-brand-xl-size</code> — 32px base → 56px at 1480px+</li>
            <li><code>--typography-brand-xl-line-height: var(--typography-line-height-110)</code></li>
          </ul>
        </li>
        <li><code>@font-face</code> added for <code>'Kensington'</code> typeface; font file distributed via <code>@minis/tokens</code> dist.</li>
      </ul>

      <h3 style="margin-top:1rem">Docs</h3>
      <ul>
        <li>Storybook <strong>Design Tokens → Typography → Font Families</strong> — updated brand row to <code>'Kensington'</code>.</li>
        <li>Storybook <strong>Design Tokens → Typography → Font Sizes</strong> — added <code>--typography-size-3xs</code> (8px) and <code>--typography-size-5xl</code> (56px).</li>
        <li>Storybook <strong>Design Tokens → Typography → Line Heights</strong> — added <code>--typography-line-height-110</code> (110%).</li>
        <li>Storybook <strong>Design Tokens → Text Styles</strong> — new "Brand Headings" section with <em>Brand / LG</em> and <em>Brand / XL</em> responsive live previews.</li>
        <li>Typography section in <code>docs/ai-prompts/getting-started.md</code> — all three font-family tokens documented.</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-05-28 (docs: design principles)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-05-28" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-05-28</h2>
        <button class="cl-copy-btn" data-anchor="2026-05-28">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="font-size:1rem;margin:.75rem 0 .25rem">Docs — Design Principles</h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <p style="margin:0 0 .5rem"><strong>New: Design Principles section</strong> — establishes the first system-wide design principle: <em>Prefer active states over disabled</em>.</p>
        <ul style="margin:0;padding-left:1.25rem">
          <li>New <code>docs/ai-prompts/principles.md</code> — canonical reference with rationale, before/after code examples, and the 3-condition rule for when <code>disabled</code> is actually appropriate.</li>
          <li>New <strong>Design Principles</strong> Storybook story under Introduction.</li>
          <li><code>docs/ai-prompts/index.md</code> — Principles navigation section added.</li>
          <li><code>CLAUDE.md</code> — rule added to Common pitfalls so Claude Code follows it automatically.</li>
          <li><code>docs/ai-prompts/components/{button,checkbox,action-row,tile,tag}.md</code> — callout added near each component's <code>disabled</code> documentation, linking to the principles page.</li>
        </ul>
      </div>

      <h3 style="font-size:1rem;margin:.75rem 0 .25rem">Checkbox — indeterminate state</h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <p style="margin:0 0 .5rem"><strong>Indeterminate state added</strong> — new <code>indeterminate</code> boolean attribute displays a dash inside the box, using the same filled-blue background as the checked state.</p>
        <ul style="margin:0;padding-left:1.25rem">
          <li>Hover and disabled variants supported for the indeterminate state.</li>
          <li>Clicking an indeterminate checkbox resolves to <code>checked=true, indeterminate=false</code>.</li>
          <li><code>aria-checked</code> now outputs <code>"mixed"</code> when indeterminate (ARIA 1.2 tri-state checkbox).</li>
          <li><code>change</code> event detail extended: <code>{ checked: boolean, indeterminate: boolean }</code>.</li>
          <li>New <strong>Indeterminate</strong> story; <strong>States</strong> story updated to a 3-column grid.</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-05-22 (tokens: dark mode background + surface)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-05-22" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-05-22</h2>
        <button class="cl-copy-btn" data-anchor="2026-05-22">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="font-size:1rem;margin:.75rem 0 .25rem">Tokens — dark mode colours</h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <p style="margin:0 0 .5rem"><strong>Dark mode background and surface tokens updated</strong> to match production dark mode colours.</p>
        <ul style="margin:0;padding-left:1.25rem">
          <li><code>--color-background</code> (dark): <code>var(--color-core-black)</code> → <code>var(--color-grey-10)</code></li>
          <li><code>--color-surface-primary</code> (dark): <code>var(--color-grey-20)</code> → <code>var(--color-grey-25)</code></li>
          <li><code>--color-surface-faded</code> (dark): <code>var(--color-grey-10)</code> → <code>var(--color-grey-25)</code></li>
        </ul>
        <p style="margin:.5rem 0 0;font-size:.875rem;color:var(--color-text-secondary,#666)">Both classic and gift schema dark-mode overrides updated.</p>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-05-21 (tokens: typography line-height export fix)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-05-21" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-05-21</h2>
        <button class="cl-copy-btn" data-anchor="2026-05-21">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="font-size:1rem;margin:.75rem 0 .25rem">Tokens — typography line-height</h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li><strong>Line-height scale export fixed.</strong> The Figma token exporter plugin now emits the <code>typography/line-height</code> collection correctly — previously Figma stored meaningless internal floats and produced CSS-invalid variable names containing <code>%</code>.</li>
          <li>Renamed scale tokens <code>--typography-line-height-percentage-{n}%</code> → <code>--typography-line-height-{n}</code> (the trailing <code>%</code>, invalid in a CSS custom property name, is gone).</li>
          <li>Values changed from unitless ratios to percentages — e.g. <code>--typography-line-height-138</code> is now <code>138%</code> (was <code>1.38</code>).</li>
          <li>New token <code>--typography-line-height-90</code> (<code>90%</code>).</li>
          <li>Responsive tokens <code>--typography-heading-{lg,md,sm}-line-height</code>, <code>--typography-body-md-line-height</code>, <code>--typography-body-sm-line-height</code> now reference the renamed scale.</li>
          <li>Body responsive line-height tokens renamed <code>--typography-body-line-height</code> → <code>--typography-body-md-line-height</code> and <code>--typography-body-s-line-height</code> → <code>--typography-body-sm-line-height</code>, aligning the Layout collection with the <code>body/md</code> · <code>body/sm</code> text-style tiers — body text styles now resolve their <code>line-height</code> to a <code>var()</code> reference instead of a frozen value.</li>
          <li>Caption text style <code>--typography-caption-s</code> renamed to <code>--typography-caption-sm</code>, consistent with the <code>xs</code> / <code>xxs</code> siblings.</li>
          <li>Heading MD and SM weights corrected to <strong>semibold (600)</strong> to match the Figma text styles — Storybook previously showed them as medium (500).</li>
          <li>Components updated to the new names: <code>&lt;minis-alert&gt;</code>, <code>&lt;minis-button&gt;</code>, <code>&lt;minis-checkbox&gt;</code>, <code>&lt;minis-navigation-item&gt;</code>, <code>&lt;minis-pill-counter&gt;</code>.</li>
        </ul>
      </div>

      <h3 style="font-size:1rem;margin:.75rem 0 .25rem">Storybook</h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li><strong>Design Tokens → Typography</strong> — new <em>Line Heights</em> table documenting the full <code>--typography-line-height-{n}</code> scale with rendered previews.</li>
          <li><strong>Design Tokens → Text Styles</strong> — new <em>Responsive line-heights</em> table. Heading and Body previews and Spec columns read live values and re-flow when the Viewport toolbar tier changes.</li>
          <li><strong>Design Tokens → Text Styles</strong> — each row's Token column leads with the Figma composite text-style token (<code>--typography-heading-sm</code>, <code>--typography-body-md</code>…) and lists the <code>size</code> + <code>line-height</code> tokens it resolves to. Headings, Body and Caption tables now share one consistent layout.</li>
          <li>The Viewport switcher now overrides the responsive line-height tokens per tier, so line-heights visibly tighten/loosen across <strong>2xs/xs · sm · md/lg · xl</strong>.</li>
        </ul>
      </div>

      <h3 style="font-size:1rem;margin:.75rem 0 .25rem">Tile</h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li><strong>Storybook docs updated</strong> — <em>Grid Example</em> story replaced by <em>Navigation Grid</em>: a realistic 4-column shortcut grid (Moje nákupy, Košík, Oblíbené, Profil, Dárky, Extra slevy, Cashback, Benefity) demonstrating the primary grid usage pattern with <code>gap:8px</code> (<code>--linear-sp-linear-2</code>) on both axes and optional counter pills.</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-05-15 (new component: tile + storybook: Navigations folder)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-05-15" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-05-15</h2>
        <button class="cl-copy-btn" data-anchor="2026-05-15">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-tile&gt;</code> — New component
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li>Vertical, icon-based navigation tile for primary shortcuts — typically arranged in a 4-column homepage grid.</li>
          <li>Renders as <code>&lt;button&gt;</code> by default; as <code>&lt;a&gt;</code> when <code>href</code> is set.</li>
          <li>Props: <code>href</code> (string), <code>counter</code> (string — inline pill after label), <code>disabled</code> (boolean).</li>
          <li>Required slots: <code>icon</code> (24×24 px, use <code>&lt;minis-icon slot="icon"&gt;</code>) and default slot (label text).</li>
          <li>States: <code>default</code>, <code>hover</code> (blue-tinted surface), <code>disabled</code> (opacity 0.6, no pointer events).</li>
          <li>Fixed height <strong>70 px</strong>: 1 px border + 12 px top pad + 24 px icon + 4 px gap + 16 px label row + 12 px bottom pad + 1 px border.</li>
          <li>Icon colour: blue <code>#006eb9</code> via <code>--tile-icon-color</code> — separate from label colour (black).</li>
          <li>Counter pill uses inverted colours: black background (<code>--tile-counter-surface</code>), white text (<code>--tile-counter-text</code>).</li>
          <li><code>:host</code> enforces <code>min-width: calc(2 × --tile-padding-x)</code> = 64 px — x-padding (32 px each side) is always visible; labels truncate with <code>…</code> rather than padding collapsing.</li>
          <li>Grid: use <code>repeat(N, 1fr)</code> for equal-width columns. Reduce column count in tighter spaces — do not shrink tiles to squeeze more columns in.</li>
          <li>New tokens: <code>--tile-surface</code>, <code>--tile-border</code>, <code>--tile-text</code>, <code>--tile-icon-color</code>, <code>--tile-hover-surface</code>, <code>--tile-counter-surface</code>, <code>--tile-counter-text</code>, <code>--tile-padding-top</code>, <code>--tile-padding-bottom</code>, <code>--tile-padding-x</code>, <code>--tile-gap-elements-y</code>, <code>--tile-gap-elements-x</code>, <code>--tile-label-row-height</code>.</li>
          <li>Storybook stories: Playground, States, With Counter, As Link, Grid Example — under <strong>Components / Navigations / Tile</strong>.</li>
          <li>AI prompt reference: <code>docs/ai-prompts/components/tile.md</code>.</li>
        </ul>
      </div>

      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-action-row&gt;</code> — Tokens
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li><code>--action-row-text</code> updated: now references <code>--color-text-primary</code> (was <code>--color-interaction-secondary-accent</code>). Same value in light mode; slightly different in dark mode.</li>
          <li><code>--action-row-icon</code> added: references <code>--button-tertiary-text</code> (blue <code>#006eb9</code>). Leading icons in <code>variant="icon"</code> now use the tertiary-action blue, separate from the text colour.</li>
        </ul>
      </div>

      <h3 style="font-size:1rem;margin:.75rem 0 .25rem">Storybook</h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li>Navigation and Action Row components grouped under a new <strong>Navigations</strong> folder, reflecting their shared role in building all kinds of navigation and menus.</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-05-14 (new components: action-row, checkbox + token sync)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-05-14" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-05-14</h2>
        <button class="cl-copy-btn" data-anchor="2026-05-14">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-action-row&gt;</code>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li><strong>New component</strong> — interactive list row for vertical menus, dropdowns and filter lists. Always clickable.</li>
          <li>Leading <code>variant</code> (mutually exclusive): <code>none</code> (label only), <code>icon</code> (24×24 icon slot), <code>checkbox</code> (leading <code>&lt;minis-checkbox&gt;</code>).</li>
          <li>States: <code>default</code> / <code>hover</code> (auto on hover or forced via <code>state="hover"</code>) / <code>active</code> (persistent highlight). Hover wins over active — an active row turns blue-tinted on hover.</li>
          <li>Optional trailing counter via <code>counter</code> prop — always sits directly after the label, rendered as <code>&lt;minis-pill-counter size="lg"&gt;</code> with white background and primary text.</li>
          <li><code>checked</code> property only applies to <code>variant="checkbox"</code>.</li>
          <li>
            New design tokens added in <code>@minis/tokens</code>:
            <code>--action-row-border-radius</code>,
            <code>--action-row-surface</code>,
            <code>--action-row-text</code>,
            <code>--action-row-hover-surface</code>,
            <code>--action-row-active-surface</code>,
            <code>--action-row-padding-x</code>,
            <code>--action-row-padding-y</code>,
            <code>--action-row-padding-x-icon-only</code>,
            <code>--action-row-padding-x-checkbox</code>,
            <code>--action-row-gap-icon</code>,
            <code>--action-row-gap-checkbox</code>.
          </li>
          <li>AI prompt doc added at <code>docs/ai-prompts/components/action-row.md</code>.</li>
        </ul>
      </div>

      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-checkbox&gt;</code>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li><strong>New component</strong> — binary selection input with <code>checked</code> / <code>disabled</code> props, optional label slot, and a <code>change</code> event firing <code>{ checked }</code>.</li>
          <li>Initial states: unchecked &amp; checked, each with a hover variant. More states (indeterminate, error) will follow.</li>
          <li>Storybook reorganized — checkbox lives under <code>Components / Inputs / Checkbox</code>.</li>
          <li>AI prompt doc added at <code>docs/ai-prompts/components/checkbox.md</code>.</li>
        </ul>
      </div>

      <h3 style="font-size:1rem;margin-bottom:.25rem">Tokens (Figma sync)</h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li><strong>New button tokens</strong> — <code>--button-padding-x-icon-only</code> and <code>small</code>/<code>large</code> variants; <code>--button-gap-addon</code> (8px), <code>--button-gap-spacer</code> (2px) and size variants; <code>--button-icon-opacity</code> (1) + <code>--button-icon-opacity-icon-only-counter-pill</code> (0.75)</li>
          <li><strong>New</strong> <code>--cardgrid-gap</code>, <code>--menu-item-gap</code> for upcoming components</li>
          <li><strong>New typography line-height composites</strong> (responsive at md+): <code>--typography-body-line-height</code>, <code>--typography-body-s-line-height</code>, <code>--typography-heading-{lg,md,sm}-line-height</code></li>
          <li><strong>New layout tokens</strong>: <code>--container-bleeding-edge-padding</code> (0 → 16px lg → 32px xl+) and <code>--page-width</code> (tracks current breakpoint)</li>
          <li><strong>New effect tokens</strong>: <code>--effect-background-blur-10</code>, <code>--effect-elevation</code></li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-04-24 (button corner radius → md 8px)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-04-24" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-04-24</h2>
        <button class="cl-copy-btn" data-anchor="2026-04-24">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- minis-button -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-button&gt;</code>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:0;padding-left:1.25rem">
          <li><strong>Updated</strong> <code>--button-border-radius</code> from <code>--border-radius-sm</code> (4px) to <code>--border-radius-md</code> (8px)</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-04-02 (card-grid rows property, button icon sizing)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-04-02" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-04-02</h2>
        <button class="cl-copy-btn" data-anchor="2026-04-02">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="font-size:1rem;margin-bottom:.25rem">Card Grid</h3>
      <ul>
        <li>Merged <code>navigation-small-3</code> variant into <code>navigation-small</code> — removed standalone variant in favour of a <code>rows</code> attribute</li>
        <li>New property <code>rows</code> (number, reflected) — controls row count for <code>navigation-small</code>: <code>rows="2"</code> (default, 8 slots) or <code>rows="3"</code> (12 slots)</li>
        <li>Playground story dynamically renders the correct number of slots based on selected variant and rows</li>
        <li>AI prompt doc updated with new API and travel-themed Unsplash placeholder images</li>
      </ul>
      <h3 style="font-size:1rem;margin-top:.5rem">Button</h3>
      <ul>
        <li><strong>Updated</strong> icon sizing tokens — each button size now has its own dedicated icon size instead of a shared value for md/lg/xl</li>
        <li><code>sm</code> → 16px (unchanged), <code>md</code> → 20px (was 24px), <code>lg</code> → 22px (was 24px), <code>xl</code> → 24px (unchanged)</li>
        <li><strong>New token</strong> <code>--button-icon-sizing-lg</code> (24px)</li>
        <li><strong>Changed</strong> <code>--button-icon-sizing-sm</code> 18→20px, <code>--button-icon-sizing-md</code> 20→22px</li>
        <li>Icon sizing tokens now exported to <code>tokens.css</code></li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-20 (topbar rename, full nav list)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-20" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-20</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-20">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <h3 style="font-size:1rem;margin-bottom:.25rem">Topbar <span style="font-weight:400;color:var(--color-text-secondary,#666)">(renamed from Header)</span></h3>
      <ul>
        <li>Renamed <code>&lt;minis-header&gt;</code> → <code>&lt;minis-topbar&gt;</code> for semantic clarity — it is a brand identity bar (logo, shortcuts, cart), not a generic page header</li>
        <li>CSS tokens renamed: <code>--header-height</code> → <code>--topbar-height</code>, <code>--header-actions-gap</code> → <code>--topbar-actions-gap</code></li>
        <li>AI prompt doc moved: <code>components/header.md</code> → <code>components/topbar.md</code></li>
        <li>All layout docs updated to <code>&lt;minis-topbar&gt;</code> with the full 11-item Slevomat category navigation list</li>
      </ul>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-19 (card-grid, tag icon-only, button sizes)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-19" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-19</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-19">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- layouts -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">Layouts (AI Prompt Docs)</code>
        <span style="background:var(--color-interaction-primary-surface,#006eb9);color:#fff;font-size:.7rem;padding:.15rem .5rem;border-radius:9999px;font-weight:600">NEW</span>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>New <code>docs/ai-prompts/layouts/</code> directory</strong> — layout instructions for AI agents to vibe-code responsive pages.</li>
          <li><strong>Layout system overview</strong> — breakpoint tiers, spacing tokens, 12-col grid, container primitives, page structure pattern.</li>
          <li><strong>Deal detail layout</strong> — hotel/experience page: header band, photo gallery, tabbed navigation, aside + main content grid, responsive mobile stacking, complete page skeleton.</li>
          <li><strong>Checkout (Košík) layout</strong> — single-column flow with <code>&lt;minis-container variant="narrow"&gt;</code>, step tabs, stacked cards.</li>
        </ul>
      </div>

      <!-- minis-header -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-header&gt;</code>
        <span style="background:var(--color-interaction-primary-surface,#006eb9);color:#fff;font-size:.7rem;padding:.15rem .5rem;border-radius:9999px;font-weight:600">NEW</span>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>New component</strong> — main brand bar (64px) with <code>logo</code> slot (left) and <code>actions</code> slot (right).</li>
          <li>Slot-based layout — use <code>&lt;minis-button&gt;</code> elements in the <code>actions</code> slot.</li>
          <li>Figma buttons mapped: <code>variant="tertiary" size="sm"</code> for secondary actions, <code>variant="cta-buy"</code> for cart.</li>
          <li><strong>Fix:</strong> stories import corrected from broken relative path to <code>@minis/icons</code>.</li>
          <li><strong>Fix:</strong> logo replaced with real Slevomat wordmark SVG — previous version used reconstructed icon paths with <code>currentColor</code>.</li>
          <li><strong>Fix:</strong> Košík (<code>cta-buy</code>) button given <code>size="sm"</code> to match the tertiary action buttons.</li>
          <li><strong>Fix:</strong> <code>::slotted([slot="actions"])</code> gets <code>display: flex !important</code> so all action buttons align on the same vertical axis — <code>!important</code> is required because <code>::slotted()</code> in a parent shadow tree has lower precedence than <code>:host</code> styles in the slotted element's own shadow tree.</li>
        </ul>
      </div>

      <!-- minis-container -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-container&gt;</code>
        <span style="background:var(--color-interaction-primary-surface,#006eb9);color:#fff;font-size:.7rem;padding:.15rem .5rem;border-radius:9999px;font-weight:600">NEW</span>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>New component</strong> — responsive layout wrapper that applies <code>--container-*</code> tokens for max-width, horizontal padding (8→16→32px), and auto centering.</li>
          <li><code>narrow</code> variant — uses <code>--container-narrow-width</code> and <code>--container-narrow-padding</code> for narrower content areas.</li>
          <li>No internal media queries — responsive behaviour comes from the token layer.</li>
          <li><strong>Fix:</strong> container widths corrected — <code>100000px</code> Figma placeholder replaced with <code>100%</code> on mobile, <code>752px</code> narrow from 768px+, <code>1240px</code> default from 1256px+.</li>
        </ul>
      </div>

      <!-- minis-card-grid -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-card-grid&gt;</code>
        <span style="background:var(--color-interaction-primary-surface,#006eb9);color:#fff;font-size:.7rem;padding:.15rem .5rem;border-radius:9999px;font-weight:600">NEW</span>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>New component</strong> — responsive CSS-grid layout wrapper for cards and images. Pure layout — slot any content.</li>
          <li><code>navigation</code> — 4-col grid, item 1 featured (2-col), item 6 wide (2-col); mobile: horizontal scroll strip.</li>
          <li><code>navigation-small</code> — uniform 4-col grid, row count from slot count (8 items = 2 rows, 12 = 3 rows); same mobile behaviour.</li>
          <li><code>photogallery</code> — asymmetric 5-col layout: large main photo left, wide image top-right, two small thumbnails bottom-right; mobile: only main photo shown.</li>
        </ul>
      </div>

      <!-- minis-tag -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-tag&gt;</code>
        <span style="background:var(--color-interaction-primary-surface,#006eb9);color:#fff;font-size:.7rem;padding:.15rem .5rem;border-radius:9999px;font-weight:600">NEW</span>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong><code>icon-only</code> attribute on <code>toggle</code> variant</strong> — hides the label and renders the tag as a square icon button. Useful for compact favourite/like buttons in tight layouts.</li>
        </ul>
      </div>

      <!-- minis-button -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-button&gt;</code>
        <span style="background:var(--color-gold-45,#c89a00);color:#fff;font-size:.7rem;padding:.15rem .5rem;border-radius:9999px;font-weight:600">BREAKING</span>
      </h3>
      <div style="border-left:3px solid var(--color-gold-45,#c89a00);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>Font size per size</strong> — <code>sm</code> uses <code>--typography-size-sm</code> (14px); <code>md</code>, <code>lg</code>, <code>xl</code> use <code>--typography-size-md</code> (16px).</li>
          <li><strong>Size values renamed</strong> — <code>small</code> → <code>sm</code>, <code>medium</code> → <code>md</code>, <code>large</code> → <code>lg</code> to align with design system conventions.</li>
          <li><strong>New size <code>xl</code></strong> (48px height) — use for prominent hero CTAs.</li>
          <li><strong>Heights adjusted</strong>: <code>sm</code> 24px · <code>md</code> 32px · <code>lg</code> 40px · <code>xl</code> 48px.</li>
          <li>Icon-only variant uses height token for width (square) at all sizes.</li>
          <li>Default size changed from <code>medium</code> to <code>md</code>.</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-13 (navigation)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-13-nav" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-13</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-13-nav">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- minis-navigation + minis-navigation-item -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-navigation&gt; &amp; &lt;minis-navigation-item&gt;</code>
        <span style="background:var(--color-interaction-primary-surface,#006eb9);color:#fff;font-size:.7rem;padding:.15rem .5rem;border-radius:9999px;font-weight:600">NEW</span>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>New components</strong> — horizontal scrollable navigation bar based on slevomat.cz production patterns.</li>
          <li><code>&lt;minis-navigation&gt;</code> — wrapper with two variants:
            <ul style="margin:.25rem 0;padding-left:1.5rem">
              <li><code>horizontal</code> — top-level category nav bar (homepage menu)</li>
              <li><code>tabs</code> — product detail tab switcher (Nabídka / Hodnocení / O hotelu)</li>
            </ul>
          </li>
          <li><code>&lt;minis-navigation-item&gt;</code> — individual item:
            <ul style="margin:.25rem 0;padding-left:1.5rem">
              <li>Renders <code>&lt;a&gt;</code> when <code>href</code> is set, <code>&lt;button&gt;</code> otherwise</li>
              <li><code>active</code> — blue underline (2px) + bold text for the current page/tab</li>
              <li><code>color="positive"</code> — green accent: icon is green at rest; text + underline turn green on hover and active</li>
            </ul>
          </li>
          <li>Icon slot (20×20px) for leading icons.</li>
          <li><code>actions</code> slot for right-aligned content (e.g. <code>&lt;minis-tag variant="toggle"&gt;</code> favourite).</li>
          <li>Horizontal overflow scroll with hidden scrollbar.</li>
          <li><strong>No layout shift on active</strong>: label reserves bold width via CSS <code>::after</code> ghost — sibling items never move when active changes.</li>
          <li>Typography: Inter, 16px, no horizontal padding on items.</li>
        </ul>
      </div>

      <!-- Tokens -->
      <h3 style="font-size:1rem;margin:.75rem 0 .25rem">Tokens</h3>
      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li>Navigation tokens added: <code>--navigation-gap</code>, <code>--navigation-border-color</code>, <code>--navigation-item-padding-y</code>, <code>--navigation-item-gap</code>, <code>--navigation-item-icon-size</code>, <code>--navigation-item-accent</code>, <code>--navigation-item-active-accent</code>, <code>--navigation-item-active-border-color</code>, <code>--navigation-item-active-border-width</code>, <code>--navigation-item-hover-border-color</code>.</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-13 (tag)
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-13-tag" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-13</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-13-tag">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- minis-tag -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-tag&gt;</code>
        <span style="background:var(--color-interaction-primary-surface,#006eb9);color:#fff;font-size:.7rem;padding:.15rem .5rem;border-radius:9999px;font-weight:600">NEW</span>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>New component</strong> — compact pill-shaped label with four variants:</li>
          <ul style="margin:.25rem 0;padding-left:1.5rem">
            <li><code>static</code> — read-only label/badge, no interaction</li>
            <li><code>clickable</code> — triggers a lightweight action (open modal/tooltip); returns to default state after click</li>
            <li><code>toggle</code> — persists pressed/unpressed state, fires <code>toggle</code> event; icon typically switches outline ↔ filled (e.g. <code>heart</code> ↔ <code>heart-fill</code>)</li>
            <li><code>dismissible</code> — applied filter with built-in ✕ button; fires <code>dismiss</code> event</li>
          </ul>
          <li>Fixed height <code>32px</code>; typography fully inherited from context.</li>
          <li>Icon sizes: <code>20×20px</code> for static/clickable/dismissible, <code>24×24px</code> for toggle.</li>
          <li><code>pressed</code> boolean attribute for pre-selected toggle state (<code>toggle</code> variant only).</li>
          <li><code>disabled</code> boolean attribute (<code>clickable</code> and <code>toggle</code> variants).</li>
          <li>All colours via <code>--color-interaction-secondary-*</code> tokens — light/dark mode automatic.</li>
          <li><strong>Padding tokens aligned with Figma</strong>: <code>--tag-padding-x</code> (8px with icon), <code>--tag-padding-x-noicon</code> (16px label-only), <code>--tag-padding-y</code> (0px) — padding switches automatically via <code>.tag--has-icon</code> class.</li>
          <li><strong>Dismiss button</strong>: replaced hand-rolled <code>&lt;button&gt;</code> with <code>&lt;minis-button variant="tertiary" size="small" icon-only&gt;</code> — inherits full tertiary button styling, hover, and focus states.</li>
        </ul>
      </div>

      <!-- tokens -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">Tokens</code>
      </h3>
      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li>Tag component tokens added: <code>--tag-height</code>, <code>--tag-padding-x</code>, <code>--tag-padding-y</code>, <code>--tag-gap-elements</code>, <code>--tag-icon-size</code>, <code>--tag-toggle-icon-size</code>.</li>
          <li>Tag tokens updated from Figma: <code>--tag-padding-x</code> 8px (with icon); new <code>--tag-padding-x-noicon</code> 16px (label only); <code>--tag-padding-y</code> 0px; <code>--tag-gap-elements</code> 4px; new <code>--tag-gap-icon-correction</code> 2px.</li>
        </ul>
      </div>

      <!-- storybook -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">Storybook</code>
      </h3>
      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>Story source panel:</strong> added <code>docs.source.excludeDecorators: true</code> globally in <code>preview.ts</code> — decorator wrapper div no longer appears in "Show code" examples, so users see only the component markup when copying code snippets.</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-12
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-12" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-12</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-12">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- minis-button -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-button&gt;</code>
      </h3>
      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>Size fallback:</strong> <code>size</code> property now normalises invalid or missing values to <code>'medium'</code> via a setter; attribute is reflected so CSS selectors always match a valid value.</li>
        </ul>
      </div>

      <!-- minis-message -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-message&gt;</code>
      </h3>
      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>Vertical layout redesign:</strong> replaced column-flex + absolute-positioned close button with a proper flex-row structure — visual left, body column right (<code>.header</code> row: title + close button; description below).</li>
          <li><strong>Close button alignment:</strong> <code>.header</code> uses <code>align-items: flex-start</code> so the close button aligns with the top of the title text.</li>
          <li><strong>Bug fix:</strong> close button was using invalid <code>size="md"</code> — corrected to <code>size="medium"</code>.</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-07
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-07" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-07</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-07">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- minis-button -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-button&gt;</code>
      </h3>

      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><strong>Accessibility fix:</strong> <code>aria-label</code>, <code>aria-labelledby</code>, and <code>aria-describedby</code> set on <code>&lt;minis-button&gt;</code> are now forwarded to the inner <code>&lt;button&gt;</code> element — screen readers correctly announce icon-only buttons.</li>
          <li><strong>Accessibility fix:</strong> In <code>icon-only</code> mode the label slot is now visually hidden instead of removed from the DOM, preserving slotted text in the accessibility tree.</li>
          <li>Host element receives <code>role="none"</code> to prevent a redundant button role announcement from the custom element wrapper.</li>
        </ul>
      </div>

      <!-- minis-alert -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-alert&gt;</code>
      </h3>

      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li>Typography updated to use design tokens: <code>--typography-font-family-sans</code> (Inter), <code>--typography-weight-regular</code>, <code>--typography-line-height-percentage-133%</code> (1.33)</li>
          <li>Icon optical alignment: when icon is visible, content gets <code>margin-top/bottom: var(--pixel-px-3)</code> (3px) via <code>.icon ~ .content</code> selector</li>
          <li>Storybook docs page: added Figma link (node-id <code>2513-8007</code>), consistent with Button and Pill Counter</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-06
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-06" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-06</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-06">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- minis-button -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-button&gt;</code>
      </h3>

      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <p style="margin:.25rem 0 .5rem"><strong>Size naming aligned to design system convention</strong>
          <span style="display:inline-block;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce);border-radius:4px;font-size:.75rem;padding:.1rem .4rem;margin-left:.5rem;vertical-align:middle">Breaking change</span>
        </p>
        <p style="margin:.25rem 0">The <code>size</code> attribute values have been renamed for consistency across all Mini*S components:</p>
        <table style="width:100%;border-collapse:collapse;margin:.75rem 0;font-size:.9rem">
          <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
            <th style="padding:.5rem .75rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Before</th>
            <th style="padding:.5rem .75rem;text-align:left;border:1px solid var(--color-border,#cbccce)">After</th>
            <th style="padding:.5rem .75rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Height</th>
          </tr></thead>
          <tbody>
            <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)"><code>sm</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)"><code>small</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)">22px</td></tr>
            <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)"><code>md</code> (default)</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)"><code>medium</code> (default)</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)">34px</td></tr>
            <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)"><code>lg</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)"><code>large</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce)">44px</td></tr>
          </tbody>
        </table>
        <p style="margin:.25rem 0 .75rem"><strong>Migrate:</strong> find-replace <code>size="sm"</code> → <code>size="small"</code>, <code>size="md"</code> → <code>size="medium"</code>, <code>size="lg"</code> → <code>size="large"</code>.</p>
      </div>

      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <p style="margin:.25rem 0 .5rem"><strong>Typography tokens applied to button text</strong></p>
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li><code>font-family</code> now uses <code>--typography-font-family-sans</code> (Inter)</li>
          <li><code>font-weight</code> now uses <code>--typography-weight-semibold</code> (600)</li>
          <li><code>font-size</code> uses <code>--typography-size-sm</code> (14px) — all sizes</li>
          <li><code>line-height</code> uses <code>--typography-line-height-percentage-100%</code> (1) — replaces hardcoded 20px</li>
        </ul>
      </div>

      <div style="border-left:3px solid var(--color-interaction-primary-surface,#006eb9);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <p style="margin:.25rem 0 .5rem"><strong>Explicit height per size</strong></p>
        <p style="margin:.25rem 0 .75rem">Each size now enforces a fixed height via token or raw value (<code>small</code>: <code>--pixel-px-22</code> · <code>medium</code>: <code>--fibonachi-sp-fib-8</code> · <code>large</code>: <code>44px</code>), so button dimensions are predictable regardless of content.</p>
      </div>

      <!-- minis-pill-counter -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-pill-counter&gt;</code>
      </h3>

      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <p style="margin:.25rem 0 .75rem">No API change. Button now passes the correct new size strings internally — pill sizes are still chosen automatically.</p>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-05
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-05" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-05</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-05">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- minis-button -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-button&gt;</code>
      </h3>

      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li>Added counter pill color overrides per variant (<code>--pill-counter-bg</code>, <code>--pill-counter-color</code>)</li>
          <li>Added Storybook stories: Playground, AllVariants, AllSizes, IconOnly, LabelOnly, CounterPill, States, VariantsAndStates</li>
          <li>Updated AI prompt doc (<code>docs/ai-prompts/components/button.md</code>)</li>
        </ul>
      </div>

      <!-- minis-pill-counter -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-pill-counter&gt;</code>
      </h3>

      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li>Sizes: <code>md</code> 15×15px · <code>sm</code> 11×11px · <code>xs</code> 8×8px</li>
          <li>Single digit → circle, multi-digit → capsule</li>
          <li>Used inside <code>&lt;minis-button&gt;</code> — floating (icon-only) or inline (label) mode</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════
           2026-03-03
           ═══════════════════════════════════════════════════════════ -->
      <div class="cl-heading">
        <h2 id="2026-03-03" style="font-size:1.25rem;margin-bottom:.25rem;margin-top:0">2026-03-03</h2>
        <button class="cl-copy-btn" data-anchor="2026-03-03">
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>
          <span class="copy-label">Copy link</span>
        </button>
      </div>

      <!-- minis-button -->
      <h3 style="display:flex;align-items:center;gap:.5rem;font-size:1rem;margin:.75rem 0 .25rem">
        <code style="background:var(--color-surface-faded,#f1f3f5);padding:.2rem .5rem;border-radius:4px">&lt;minis-button&gt;</code>
      </h3>

      <div style="border-left:3px solid var(--color-border,#cbccce);padding:.75rem 1rem 0 1rem;margin:.5rem 0 1rem 0">
        <ul style="margin:.25rem 0 .75rem;padding-left:1.5rem">
          <li>Initial implementation imported from Figma — variants, sizes, icon slot, disabled state, transparent backdrop-filter</li>
          <li>AI prompt doc created</li>
        </ul>
      </div>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <p style="color:var(--color-text-secondary,#666);font-size:.875rem">
        All changes are reflected in <a href="https://github.com/slevomat/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">GitHub</a> and the <code>docs/ai-prompts/components/</code> instruction files.
      </p>
    </div>
`;

export const Changelog: Story = {
  name: 'Changelog',
  render: () => {
    const root = document.createElement('div');
    root.innerHTML = changelogHTML;

    // Wire up copy-link buttons
    root.querySelectorAll<HTMLButtonElement>('button[data-anchor]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const id = btn.getAttribute('data-anchor')!;
        const url = `${window.location.origin}${window.location.pathname}?path=/story/introduction--changelog#${id}`;
        navigator.clipboard.writeText(url).then(() => {
          const label = btn.querySelector('.copy-label')!;
          label.textContent = 'Copied!';
          btn.style.opacity = '1';
          setTimeout(() => {
            label.textContent = 'Copy link';
            btn.style.opacity = '';
          }, 1500);
        });
      });
    });

    return root;
  },
};

export const VibeCodingGuide: Story = {
  name: 'Vibe Coding Guide',
  render: () => html`
    <div style="max-width:860px;font-family:inherit;line-height:1.6;color:var(--color-text-primary,#000)">
      <h1 style="font-size:2rem;margin-bottom:.5rem">Vibe Coding Guide</h1>
      <p>Build fully functional page prototypes using Mini*S components and an AI coding assistant — <strong>no coding experience required</strong>. You describe what you want in natural language, and the AI writes the HTML and CSS for you.</p>

      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        <strong>What is vibe coding?</strong> You use an AI tool (Claude Code, Cursor) to generate code by describing the design you want. The AI knows all Mini*S components, tokens, and layout patterns — you just tell it what to build.
      </blockquote>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!--  PART 0 — SKILLS                                             -->
      <!-- ═══════════════════════════════════════════════════════════════ -->

      <h2 id="skills" style="scroll-margin-top:1rem">Skills — shortcuts you can just ask for</h2>
      <p>A <strong>skill</strong> is a set of instructions your AI assistant loads on demand. You don't run a command or read the file — you describe what you want in plain language, and the assistant picks the matching skill up automatically. You can also invoke one by name with a slash, e.g. <code>/minis:app</code>. In Claude Code, all Mini*S skills come in one install: the <strong><code>minis</code> plugin</strong> (below). All Mini*S skills are <strong>beta</strong>: they work and have been tested, but their steps and options may still change between releases.</p>

      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce);width:18%">Skill</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce);width:14%">For</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">What it does</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce);width:28%">Say something like</th>
        </tr></thead>
        <tbody>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong><code>/minis:app</code></strong> <span style="display:inline-block;margin-left:.25rem;padding:0 .4rem;border-radius:4px;font-size:.75rem;font-weight:600;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce)">Beta</span></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Anyone prototyping</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Builds a whole app or prototype from scratch: sets the project up, picks the right topbar variant, writes your screens with real Mini*S components and tokens, then checks the result in a browser (desktop, mobile and dark mode) before telling you it's done.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><em>"Build me an app for handling refund requests"</em><br/><br/><em>"Make a landing page for the summer campaign"</em></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong><code>slevomat-design-principles</code></strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Anyone designing a feature</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Reviews a feature description or a screenshot against the 7 Slevomat design principles and gives structured feedback.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><em>"Check this screen against our design principles"</em></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong><code>/minis:figma-docs</code></strong> <span style="display:inline-block;margin-left:.25rem;padding:0 .4rem;border-radius:4px;font-size:.75rem;font-weight:600;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce)">Beta</span></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Design-system team</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Writes and updates the documentation cards in the Mini*S Figma file (overview, usage, changelog, roadmap, dev notes) in one look and one voice. Builds only from the file's internal docs kit; it never touches the code docs.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><em>"Document the Tag component in Figma"</em><br/><br/><em>"Add today's change to the Checkbox changelog card"</em></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong><code>/minis:page-to-figma</code></strong> <span style="display:inline-block;margin-left:.25rem;padding:0 .4rem;border-radius:4px;font-size:.75rem;font-weight:600;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce)">Beta</span></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Design-system team, designers</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Rebuilds a live slevomat.cz page in the Mini*S Figma file from Mini*S components and bound variables (1280, 768 and 375 wide), with findings cards beside it: what Mini*S is missing and where it conflicts with production. Add <code>skip-audit</code> to get the rebuild only, to design on. Read-only on production.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><em>"Rebuild the slevomat.cz homepage in Figma"</em><br/><br/><code>/minis:page-to-figma /cestovani skip-audit</code></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong><code>/minis:illustration</code></strong> <span style="display:inline-block;margin-left:.25rem;padding:0 .4rem;border-radius:4px;font-size:.75rem;font-weight:600;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce)">Beta</span></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Anyone needing an illustration; the illustration designer</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Draws a new piece for the Slevomat illustration set so it matches the 16 in the library (contour, light, gloss, Mini*S token palette, size), measures it against library neighbours and hands it in as a <strong>proposal</strong>: drawn in your own Figma file (design-system owners: a proposals section in MiniS DS), with a ready Figma comment and GitHub issue. Only the illustration designer moves it into the library. Usage rules: <code>docs/ai-prompts/illustrations.md</code>.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><em>"Draw an illustration of a suitcase with a ticket for the empty Trips screen"</em></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong><code>/minis:animate</code></strong> <span style="display:inline-block;margin-left:.25rem;padding:0 .4rem;border-radius:4px;font-size:.75rem;font-weight:600;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce)">Beta</span></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">The illustration designer, design-system owners</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Animates an illustration in Figma Motion in the fixed style (1.8 s, the last frame is the static drawing, rigid shapes, static cog) on a copy, after asking you what it should do; checks it on video and hands it in as a proposal.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><em>"Animate the bell: it swings, then the badge pops"</em></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong><code>/minis:coach</code></strong> <span style="display:inline-block;margin-left:.25rem;padding:0 .4rem;border-radius:4px;font-size:.75rem;font-weight:600;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce)">Beta</span></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Anyone building with Mini*S</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">The <strong>design coach</strong>. In Claude Code it watches live: after an edit or a Figma write that breaks a Mini*S design rule, Claude gets a short note with the rule and the fix, and you get a toast. Advice, never a block; each rule once per file per session. <code>/minis:coach</code> reviews a screen, file, diff or Figma frame on request, anywhere. Rule sets: illustrations (one per screen, sizes, the brand cog, motion, proposals only) and Figma docs cards (a change to MiniS DS updates its docs card).</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><em>"Review my empty state against Mini*S"</em><br/><br/><code>/minis:coach src/offline.html</code></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong><code>minis-token-update</code></strong> <span style="display:inline-block;margin-left:.25rem;padding:0 .4rem;border-radius:4px;font-size:.75rem;font-weight:600;background:var(--color-surface-faded,#f1f3f5);border:1px solid var(--color-border,#cbccce)">Beta</span></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Design-system team</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Turns a Figma token export into repo changes: checks the export, shows what changed, proposes the <code>tokens.css</code> merge for review, then drives the build, both changelogs and the note for production. <strong>Required for every typography change.</strong> It never edits Figma and never pushes.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><em>"I re-exported the tokens from Figma, is it OK?"</em><br/><br/><em>"Heading/lg gets bigger on desktop — what do I need to do?"</em></td>
          </tr>
        </tbody>
      </table>

      <h3 id="minis-plugin">Install the Mini*S plugin</h3>
      <p>The <code>minis</code> plugin carries every Mini*S skill as a <code>/minis:</code> command. It is in the Slevomat plugin catalog on claude.ai, so with your Slevomat claude.ai account you need no GitHub access. In <strong>claude.ai chat and Claude Design</strong>, turn it on under Customize (Plugins &amp; skills). In <strong>Claude Code</strong>:</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto;margin:.5rem 0"><code>claude plugin marketplace add --claudeai claudeai-slevomat-claude-marketplace
claude plugin install minis@claudeai-slevomat-claude-marketplace</code></pre>
      <p>Start a new session (or run <code>/reload-plugins</code>) and type <code>/minis:</code> to see the commands. To get a new release:</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto;margin:.5rem 0"><code>/plugin marketplace update claudeai-slevomat-claude-marketplace
/plugin update minis@claudeai-slevomat-claude-marketplace</code></pre>
      <ul>
        <li><strong><code>/minis:app</code></strong> needs a checkout of the design system repo for its scaffolder; if you don't have one, it offers to clone it. You also need Node 20+ and pnpm.</li>
        <li><strong><code>/minis:figma-docs</code></strong> only works on the Mini*S Figma file and needs the Figma MCP connection described in <strong>AI &amp; Figma integration</strong>.</li>
        <li><strong><code>/minis:page-to-figma</code></strong> needs Claude in Chrome connected (the in-app browser can't open slevomat.cz) and the Figma MCP with edit access to the Mini*S file.</li>
        <li><strong><code>/minis:illustration</code></strong> and <strong><code>/minis:animate</code></strong> work in <em>your own</em> Figma file (only design-system owners can edit MiniS DS, and they use a proposals section there). Enable the Slevomat Illustration library in that file so the skill can lay library pieces next to your proposal. Everything they make is a proposal for the illustration designer.</li>
        <li><strong><code>/minis:coach</code></strong> works anywhere on request. The <strong>live coach</strong> (notes after edits and Figma writes, plus a toast) needs a current Claude Code; it is advice only and stays silent on files no rule set covers. To turn it off, disable the plugin.</li>
        <li><strong>Inside the design system repo</strong>, <code>/minis-app</code>, <code>/minis-figma-docs</code>, <code>/minis-page-to-figma</code>, <code>/minis-illustration</code>, <code>/minis-animate</code> and <code>/minis-coach</code> keep working without the install. They are transition names; prefer the <code>/minis:</code> ones. Don't copy skills into <code>~/.claude/skills/</code> any more: a copy goes stale on the first token change.</li>
        <li>More commands join one at a time, each once its skill works. Full install, update and project-setup notes: <code>plugins/minis/README.md</code> in the repo.</li>
      </ul>

      <h4>Where each command works</h4>
      <p>The catalog lists the plugin in claude.ai chat and Claude Design too, but the commands are built for <strong>Claude Code</strong>. Each one checks for its tools first; where they're missing, it says what's needed and stops.</p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)"><th style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top;text-align:left">Command</th><th style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top;text-align:left">Claude Code</th><th style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top;text-align:left">claude.ai chat, code execution on</th><th style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top;text-align:left">No shell (chat without code execution, Claude Design)</th></tr></thead>
        <tbody>
          <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><code>/minis:app</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔ with a live preview</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔ builds in a cloud sandbox, returns a zip plus desktop, mobile and dark screenshots; no live preview</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✘ explains how to get set up</td></tr>
          <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><code>/minis:page-to-figma</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✘ needs Claude in Chrome on the live page</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✘</td></tr>
          <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><code>/minis:figma-docs</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Only with the Figma connector on; not tested yet</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Same; not tested yet</td></tr>
          <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><code>/minis:illustration</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔ with the Figma connector on; not tested yet</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔ with the Figma connector on (the review issue is handed over as text); not tested yet</td></tr>
          <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><code>/minis:animate</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Builds with the Figma connector on; the video check needs ffmpeg in the sandbox; not tested yet</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Builds, but stops before the video check and says so</td></tr>
          <tr><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><code>/minis:coach</code></td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔ on request, plus the live coach (current Claude Code)</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔ on request (files, pasted code; Figma frames with the connector); no live coach; not tested yet</td><td style="padding:.5rem .75rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">✔ on request for pasted code or a description; no live coach; not tested yet</td></tr>
        </tbody>
      </table>

      <h3>Other skills</h3>
      <ul>
        <li><strong><code>minis-token-update</code></strong> ships with this design system, at <code>.claude/skills/minis-token-update/</code>, and works inside this repo. Its checks are also plain commands you can run without an AI assistant: <code>pnpm tokens:check</code> and <code>pnpm tokens:diff</code>.</li>
        <li><strong><code>slevomat-design-principles</code></strong> is not shipped in this repo — it comes from the wider Slevomat AI setup. If your assistant doesn't know it, ask whoever set up your tooling.</li>
      </ul>

      <p style="color:var(--color-text-secondary,#6b6b70)">Skills are added as the design system grows. If you find yourself explaining the same multi-step routine to your AI assistant more than twice, that routine probably wants to be a skill — see the <strong>Contribution guide</strong>.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!--  PART 1 — QUICK START                                        -->
      <!-- ═══════════════════════════════════════════════════════════════ -->

      <h2>Quick Start (5 minutes)</h2>
      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        <strong>Using Claude Code?</strong> Skip the manual steps — the <code>/minis:app</code> command from the Mini*S plugin (see <strong>Install the Mini*S plugin</strong> above) does all of this for you: it asks what you're building, scaffolds the project, picks the right topbar variant, builds your screens from the component docs, and checks the result in a browser. Just say what you want to build.
      </blockquote>
      <p>Prefer to do it by hand, or using Cursor? Get a working prototype running in three steps.</p>

      <h3>Step 1 — Prerequisites</h3>
      <p>You need two things installed on your machine:</p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Tool</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">What it does</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Install</th>
        </tr></thead>
        <tbody>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Node.js</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Runs the dev server</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><a href="https://nodejs.org" style="color:var(--color-interaction-primary-surface,#006eb9)">nodejs.org</a> (LTS version)</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>pnpm</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Installs dependencies</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>npm install -g pnpm</code> (run in Terminal after installing Node.js)</td>
          </tr>
        </tbody>
      </table>
      <p>You also need an AI coding tool — pick one:</p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Tool</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Best for</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Link</th>
        </tr></thead>
        <tbody>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Claude Code</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Terminal-based, runs in your project directory, reads CLAUDE.md automatically</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><a href="https://docs.anthropic.com/en/docs/claude-code" style="color:var(--color-interaction-primary-surface,#006eb9)">docs.anthropic.com</a></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Cursor</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Visual editor with AI chat sidebar, good for seeing code + preview side by side</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><a href="https://cursor.com" style="color:var(--color-interaction-primary-surface,#006eb9)">cursor.com</a></td>
          </tr>
        </tbody>
      </table>

      <h3>Step 2 — Scaffold the project</h3>
      <p>Open Terminal, navigate to the design system repo, and run:</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code># Make sure packages are built first (one-time)
pnpm build

# Create your prototype project
pnpm create-prototype ~/prototypy/my-deal-page</code></pre>
      <p>This creates a complete project folder with all Mini*S components, tokens, icons, and AI documentation pre-loaded. Pick a folder that doesn't exist yet — the command never overwrites an existing one.</p>

      <h3>Step 3 — Start coding</h3>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>cd ~/prototypy/my-deal-page
pnpm install
pnpm dev</code></pre>
      <p>Open <code>http://localhost:5173</code> in your browser — you should see a sample Slevomat deal page with the topbar, the main navigation, a photo gallery, tabs, and a few buttons. Now open the same folder in your AI tool and start describing what you want to build.</p>
      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        <strong>Not building a Slevomat web page?</strong> The sample is a page of the Slevomat website, so it starts with the website topbar and the main navigation. For any other app, tell the AI so in your first prompt — see <a href="#choosing-the-topbar" style="color:var(--color-interaction-primary-surface,#006eb9)">Choosing the topbar</a>.
      </blockquote>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <!-- ═══════════════════════════════════════════════════════════════ -->
      <!--  PART 2 — COMPREHENSIVE TUTORIAL                             -->
      <!-- ═══════════════════════════════════════════════════════════════ -->

      <h2>Comprehensive Tutorial</h2>

      <h3>What you get in the project</h3>
      <p>The scaffolded project contains:</p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">File / Folder</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Purpose</th>
        </tr></thead>
        <tbody>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>index.html</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Your page — edit this file to build your prototype</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>CLAUDE.md</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">AI context file — automatically read by Claude Code and Cursor. Contains the page rules, a component overview, token reference, and page structure patterns.</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>public/vendor/</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Pre-built design system files (tokens CSS, components JS, icons JS). Don't edit these.</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>docs/ai-prompts/</code></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Detailed API docs for every component — the AI reads these to know exactly how each component works.</td></tr>
        </tbody>
      </table>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h3>How to talk to the AI</h3>
      <p>The AI understands natural language. You don't need to know HTML, CSS, or any code syntax. Here are examples of effective prompts:</p>

      <h4>Starting a page</h4>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>"Replace the sample content with a deal detail page. It should have:
- Photo gallery at the top (use placeholder images)
- Deal title and price
- A green CTA Buy button
- Description section with bullet points
- An info alert saying 'Limited time offer'"</code></pre>

      <h4>Starting an app that isn't the Slevomat website</h4>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>"This is an internal tool called Refund Console, not a Slevomat web page.
Switch the topbar to vibe-apps with that app name and remove the main navigation.
Then show a list of refund requests, each row with a checkbox."</code></pre>

      <h4>Modifying a section</h4>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>"Add a sidebar to the right of the main content.
Put a secondary button 'Add to favorites' with a heart icon,
and below it show 3 message cards with deal highlights."</code></pre>

      <h4>Styling and layout</h4>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>"Make the content area a two-column layout:
60% main content on the left, 40% sidebar on the right.
Add some spacing between sections.
Use the light grey background for the sidebar."</code></pre>

      <h4>Iterating quickly</h4>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>"The buttons are too close together — add more space between them."

"Change the alert from notice to success and update the text."

"Make the navigation item 'Cestování' active instead of 'Extra slevy'."

"Add a yellow page header under the navigation with the title 'Letní slevy'."

"Remove the description section and replace it with a tab switcher
that has three tabs: Overview, Reviews, Location."</code></pre>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h3>Available Components</h3>
      <p>These are all the building blocks you can use. The AI knows them all — just describe what you need and reference component names if you want to be specific:</p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Component</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">What it looks like</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Key variants</th>
        </tr></thead>
        <tbody>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Topbar</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">The bar at the very top of every page. On the website: logo, optional search and action buttons (favourites, cart). In an app: logo and the app's name.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>web</code> (Slevomat website), <code>vibe-apps</code> + <code>app-name</code> (any other app) — see <a href="#choosing-the-topbar" style="color:var(--color-interaction-primary-surface,#006eb9)">Choosing the topbar</a></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Navigation</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Category menu or tab switcher. Scrolls sideways on narrow screens; on wide ones the main nav folds extra items into a "Další" menu.</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>main-nav</code> (the site menu, under the topbar), <code>tabs</code> (in-page tab switcher). <code>horizontal</code> is an old name for <code>main-nav</code> — it still works, but don't use it.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Page Header</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Big coloured hero banner with a heading, optional photo, badge seal, search box or category tags</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Layouts: <code>inspirations</code> (with search), <code>content-left</code> (no search or filters), <code>centric</code> (no photo, category tags). Themes: <code>brand</code>, <code>blue</code>, <code>yellow</code>, <code>pink</code>, <code>green</code>, <code>summer</code></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Container</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Centered content wrapper with responsive padding</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>default</code> (wide), <code>narrow</code> (checkout-width)</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Button</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Clickable button with optional icon and counter badge</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>primary</code>, <code>secondary</code>, <code>tertiary</code>, <code>danger</code>, <code>cta-buy</code> (green), <code>transparent</code> · sizes <code>sm</code>, <code>md</code> (default), <code>lg</code>, <code>xl</code></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Tag</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Compact pill label</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>static</code>, <code>clickable</code>, <code>toggle</code> (like/favourite), <code>dismissible</code></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Alert</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Colored banner with icon for feedback messages</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>notice</code> (blue), <code>success</code> (green), <code>error</code> (red), <code>warning</code> (yellow)</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Message</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Notification card with image, title, description (design still a draft)</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>vertical</code>, <code>horizontal</code> layout</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Accordion</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">FAQ-style list of rows that open and close: bold heading, blue chevron</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Sizes <code>default</code>, <code>compact</code> (no side padding) · <code>single</code> = only one row open at a time</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Action Row</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Clickable row for vertical menus and filter lists, with an optional counter</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>none</code>, <code>icon</code>, <code>checkbox</code> · <code>desktop</code> or <code>xs</code> (mobile) row</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Checkbox</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Tick box with a label</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Unchecked, checked, or indeterminate (a dash)</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Menu</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">A labelled button that opens a small dropdown panel</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Panel opens from the <code>start</code> or <code>end</code> edge. No Figma design yet.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Tile</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Vertical tile with a big icon and a label — for shortcuts, usually in a grid</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">No variants; optional link and counter</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Badge</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Decorative scalloped seal with a white checkmark</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Colours <code>brand</code>, <code>yellow</code>, <code>summer</code>, <code>pink</code> (default), <code>green</code>, <code>blue</code> · sizes <code>sm</code>, <code>md</code>, <code>xl</code> (default)</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Card Grid</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Responsive grid for cards</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>navigation</code> (featured), <code>navigation-small</code>, <code>photogallery</code></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Pill Counter</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Small numeric badge (usually inside buttons)</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Sizes: <code>xs</code>, <code>sm</code>, <code>md</code> (default), <code>lg</code></td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Icon</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">SVG icon from the icon library</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Set <code>name</code> (e.g. "heart-fill", "cart-fill", "star") and optional <code>size</code> in pixels (default 24)</td>
          </tr>
        </tbody>
      </table>
      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        <strong>Sizes are always short codes</strong> — <code>sm</code>, <code>md</code>, <code>lg</code> and so on, never <code>small</code> or <code>large</code>. A full word is silently ignored and the component falls back to its default size. The one exception is the accordion, which uses <code>default</code> and <code>compact</code>.
      </blockquote>
      <p>Browse the <strong>Components</strong> section in this Storybook sidebar to see live interactive examples of each component.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h3>Page structure</h3>
      <p>Every Mini*S page follows a consistent structure. The AI already knows this, but it helps to understand the building blocks. A Slevomat web page looks like this:</p>
      <div style="background:var(--color-surface-faded,#f1f3f5);padding:1.5rem;border-radius:8px;margin:1rem 0;font-family:monospace;font-size:14px;line-height:2">
        <div style="border:2px dashed var(--color-border,#cbccce);padding:8px 12px;margin-bottom:8px;border-radius:4px">
          <strong style="color:var(--color-interaction-primary-surface,#006eb9)">TOPBAR</strong> — Slevomat logo + Favorites + Cart <span style="color:var(--color-text-secondary,#6b6b70)">· every page</span>
        </div>
        <div style="border:2px dashed var(--color-border,#cbccce);padding:8px 12px;margin-bottom:8px;border-radius:4px">
          <strong style="color:var(--color-interaction-primary-surface,#006eb9)">NAVIGATION</strong> — Extra slevy | Cestování | Zážitky | ... | Benefity <span style="color:var(--color-text-secondary,#6b6b70)">· Slevomat web pages only, exactly once</span>
        </div>
        <div style="border:2px dashed var(--color-border,#cbccce);padding:8px 12px;margin-bottom:8px;border-radius:4px">
          <strong style="color:var(--color-interaction-primary-surface,#006eb9)">PAGE HEADER</strong> — coloured hero banner <span style="color:var(--color-text-secondary,#6b6b70)">· one per page, full width, outside the container</span>
        </div>
        <div style="border:2px dashed var(--color-border,#cbccce);padding:8px 12px;border-radius:4px">
          <strong style="color:var(--color-interaction-primary-surface,#006eb9)">CONTAINER</strong> — Your page content goes here
          <div style="border:1px dotted var(--color-border,#cbccce);padding:8px 12px;margin-top:8px;border-radius:4px;opacity:0.7">
            Headings, text, buttons, alerts, grids, cards, tabs...
          </div>
        </div>
        <div style="color:var(--color-text-secondary,#6b6b70);margin-top:8px">The whole page sits on <code>var(--color-background)</code></div>
      </div>

      <h4 id="choosing-the-topbar" style="scroll-margin-top:1rem">Choosing the topbar</h4>
      <p>Every page starts with a topbar — never a home-made header, and never no header at all. Which one depends on a single question: <strong>is this a page of the Slevomat website?</strong></p>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">You are building…</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Topbar</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Main navigation</th>
        </tr></thead>
        <tbody>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">A page of the <strong>Slevomat website</strong> — category, campaign, deal, checkout…</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><code>variant="web"</code></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Required, directly under the topbar</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><strong>Any other app</strong> — internal tool, dashboard, admin, client-facing app, one-off prototype</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top"><code>variant="vibe-apps"</code> with <code>app-name="Your app name"</code></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Optional — only if the app really has top-level sections</td>
          </tr>
        </tbody>
      </table>
      <p>If you're not sure, it's almost certainly the second row: most things you build that have a name of their own are apps, not website pages.</p>

      <h4>The main navigation appears once, at the top</h4>
      <p>On a Slevomat web page, the main navigation (<code>variant="main-nav"</code>) goes directly under the topbar — <strong>exactly once per page</strong>, never lower down. Switching between sections <em>inside</em> a page (product tabs, filters) uses the tab switcher (<code>variant="tabs"</code>) instead, which can appear as many times as you need.</p>

      <h4>The page background is a token, never a colour</h4>
      <p>The page background is always <code>var(--color-background)</code> — never white, and never a colour code. That token is what makes dark mode and the colour themes work; a fixed colour quietly switches them off. Cards and panels sitting <em>on top of</em> the page use <code>var(--color-surface-primary)</code>. If you want "a white page", ask the AI for the background token instead.</p>

      <h4>The page header goes outside the container</h4>
      <p>The page header (the big coloured hero) is the first thing under the topbar and navigation. A page has only one, and it sits <strong>outside</strong> the content container — it runs the full width of the screen and handles its own padding.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h3>Tips for effective prompting</h3>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce);width:50%">Do</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce);width:50%">Don't</th>
        </tr></thead>
        <tbody>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Say <strong>what you're building</strong> — a Slevomat web page or another app — so the AI picks the right topbar</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Ask for a white page or a colour code for the background — ask for the background token</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Describe the <strong>layout</strong> you want: "two columns, sidebar on the right"</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Write HTML or CSS yourself — let the AI do it</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Reference <strong>component names</strong> when you know them: "add a cta-buy button"</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Worry about exact code syntax — the AI handles that</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Iterate in <strong>small steps</strong>: change one section at a time</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Try to describe an entire complex page in one prompt</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Ask the AI to <strong>"check the Storybook"</strong> for visual reference</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Edit files in <code>public/vendor/</code> — those are the design system source</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Say <strong>"undo that"</strong> or <strong>"go back"</strong> if something looks wrong</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce);vertical-align:top">Be afraid to experiment — nothing can break permanently</td>
          </tr>
        </tbody>
      </table>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h3>Adding more pages</h3>
      <p>Your prototype can have multiple pages. Ask the AI:</p>
      <pre style="background:var(--color-surface-faded,#f1f3f5);padding:1rem;border-radius:4px;overflow-x:auto"><code>"Create a new page called checkout.html with the same header and navigation,
but use a narrow container and add tabs for Step 1, Step 2, Step 3."</code></pre>
      <p>The AI will create a new HTML file, copy the shared header structure, and update navigation links between pages.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h3>Working with Figma</h3>
      <p>If you have a Figma design you want to replicate:</p>
      <ol>
        <li>Share the Figma frame URL with the AI</li>
        <li>Ask: <em>"Build this design using Mini*S components. Use the Figma MCP to read the design."</em></li>
        <li>The AI will read the Figma frame and translate it into Mini*S components</li>
      </ol>
      <blockquote style="border-left:4px solid var(--color-interaction-primary-surface,#006eb9);padding:.5rem 1rem;margin:1rem 0;background:var(--color-surface-faded,#f1f3f5)">
        <strong>Note:</strong> This requires Figma MCP to be configured in your AI tool. Ask the design system team for setup help if needed.
      </blockquote>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h3>Troubleshooting</h3>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Problem</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Solution</th>
        </tr></thead>
        <tbody>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Components show as empty/unstyled boxes</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Check browser console for errors. The import map in <code>index.html</code> must be present. Ask the AI to fix it.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Console error saying <code>minis-icon</code> "has already been defined"</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">The page loads the icons twice. The components script already includes every icon — remove the extra <code>&lt;script&gt;</code> tag for <code>/vendor/icons/index.js</code>.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>pnpm dev</code> fails</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Run <code>pnpm install</code> first. If that fails, check that Node.js and pnpm are installed.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>create-prototype</code> says "Missing built packages"</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Run <code>pnpm build</code> in the design system repo first — the CLI copies built files.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><code>create-prototype</code> says "Directory already exists"</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Choose a new folder name. The command never overwrites an existing folder.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Colors or fonts look wrong</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Make sure the <code>&lt;link&gt;</code> tags for tokens CSS and Google Fonts are in the <code>&lt;head&gt;</code>. The template includes them by default.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">In dark mode, part of the page stays light</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Something uses a fixed colour instead of a token. Ask the AI to replace it — the page background must be <code>var(--color-background)</code>.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">A size you asked for has no effect</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Sizes are short codes (<code>sm</code>, <code>md</code>, <code>lg</code>…). A full word like <code>small</code> or <code>large</code> is ignored and the default size is used.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Banner headlines aren't in the Slevomat brand font</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Expected: Kensington is proprietary and not shipped, so headlines fall back to Bebas Neue. To get the real face, install Kensington on your machine or drop the woff2 into the design system's <code>packages/tokens/src/fonts/</code> and re-run <code>pnpm build</code> before scaffolding — see <code>packages/tokens/src/fonts/README.md</code>.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">The AI doesn't know a component</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Point it to the docs: <em>"Read docs/ai-prompts/components/button.md for the button API"</em></td>
          </tr>
        </tbody>
      </table>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h3>Example workflow</h3>
      <p>Here's a typical 15-minute session building a deal detail page:</p>
      <ol style="line-height:2">
        <li><strong>Scaffold:</strong> in the design system repo, <code>pnpm build</code> (first time only), then <code>pnpm create-prototype ~/prototypy/hotel-deal</code></li>
        <li><strong>Start:</strong> <code>cd ~/prototypy/hotel-deal && pnpm install && pnpm dev</code></li>
        <li><strong>Open AI tool</strong> in the project folder</li>
        <li><strong>Prompt:</strong> <em>"Replace the sample content with a hotel deal page. Show a big photo at the top, the hotel name, price with a green buy button, and a description."</em></li>
        <li><strong>Review</strong> in browser at localhost:5173</li>
        <li><strong>Refine:</strong> <em>"Add a tab switcher below the photo with tabs: Overview, Reviews, Map. Show the overview tab content by default."</em></li>
        <li><strong>Refine:</strong> <em>"Add a success alert at the top saying 'Last 3 vouchers available!'"</em></li>
        <li><strong>Refine:</strong> <em>"Make it look more like the Slevomat deal page — add a sidebar with the price card on the right."</em></li>
        <li><strong>Done!</strong> Share the HTML file or keep iterating.</li>
      </ol>
      <p>In Claude Code you can skip steps 1–3: ask <code>/minis:app</code> for <em>"a hotel deal page on the Slevomat website"</em> and continue from step 5.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <p>
        <a href="https://slevomat.github.io/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">Live Storybook</a> ·
        <a href="https://github.com/slevomat/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">GitHub</a>
      </p>
      <p><strong>Need help?</strong> Ask the design system team or Head of Design: Michal — michal.strnadel@slevomat.cz</p>
    </div>
  `,
};

export const ContributionGuide: Story = {
  name: 'Contribution guide',
  render: () => html`
    <div style="max-width:860px;font-family:inherit;line-height:1.6;color:var(--color-text-primary,#000)">
      <h1 style="font-size:2rem;margin-bottom:.5rem">Contribution Guide</h1>
      <p>Mini*S is a shared resource — maintained by designers and developers together. Whether you spotted an inconsistency, need a missing component, or want to improve documentation, your input is welcome. This guide applies to everyone using the system.</p>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Before Proposing a Change</h2>
      <p>A few steps that save everyone time:</p>
      <ol>
        <li><strong>Check what already exists</strong> — Browse this Storybook and the Figma library. The component or token you need may already be there.</li>
        <li><strong>Validate the need</strong> — Is this a recurring pattern across multiple screens/features, or a one-off edge case? The DS prioritises recurring needs.</li>
        <li><strong>Align with your team first</strong> — Confirm the requirement has broader utility before escalating it as a DS change.</li>
      </ol>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Types of Contributions</h2>
      <table style="width:100%;border-collapse:collapse;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Type</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Who</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">How</th>
        </tr></thead>
        <tbody>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>New component or variant</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Designer · Developer</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Raise with Head of Design. Provide a Figma frame or code prototype showing the intended behaviour.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>New or changed token</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Designer · Developer</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Tokens must be agreed by both design and engineering — changes cascade across the entire system. Discuss before adding.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Bug fix / code improvement</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Developer</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Open a PR against <code>master</code>. Include a Storybook story or screenshot demonstrating the fix.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Documentation update</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Anyone</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Edit the relevant story or <code>docs/ai-prompts/</code> file and open a PR. No design review required for docs-only changes.</td>
          </tr>
          <tr>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)"><strong>Feedback or question</strong></td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Anyone</td>
            <td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Reach out to the Head of Design directly or raise it in your team's design-system channel.</td>
          </tr>
        </tbody>
      </table>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <h2>Checklist for Any Change</h2>
      <table style="border-collapse:collapse;width:100%;margin:1rem 0">
        <thead><tr style="background:var(--color-surface-faded,#f1f3f5)">
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Check</th>
          <th style="padding:.75rem 1rem;text-align:left;border:1px solid var(--color-border,#cbccce)">Question</th>
        </tr></thead>
        <tbody>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">☐ <strong>No duplication</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Does an equivalent component, variant, or token already exist?</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">☐ <strong>Naming</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Does it follow the system's naming conventions (semantic, not descriptive)?</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">☐ <strong>Theme &amp; mode</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Does it work correctly in both light/dark mode and classic/gift theme?</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">☐ <strong>Design + code aligned</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Is the intent clear to both a designer and a developer?</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">☐ <strong>Documented</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Is the change reflected in the Storybook story and/or <code>docs/ai-prompts/</code>?</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">☐ <strong>Figma Dev Mode link</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">New component? Add its <strong>Storybook — &lt;Component&gt;</strong> dev-resource link to the Figma component set. See <em>Introduction → AI &amp; Figma integration → Figma Dev Mode ↔ Storybook</em>.</td></tr>
          <tr><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">☐ <strong>Figma docs card</strong></td><td style="padding:.75rem 1rem;border:1px solid var(--color-border,#cbccce)">Is the component's docs card in Figma up to date (changelog, roadmap, dev notes)? Ask your assistant: the <code>minis-figma-docs</code> skill builds and updates these cards. See <em>Vibe Coding Guide → Skills</em>.</td></tr>
        </tbody>
      </table>

      <hr style="border:none;border-top:1px solid var(--color-border,#cbccce);margin:2rem 0"/>

      <p>
        <a href="https://slevomat.github.io/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">Live Storybook</a> ·
        <a href="https://github.com/slevomat/minis-design-system" style="color:var(--color-interaction-primary-surface,#006eb9)">GitHub</a> ·
        <a href="https://github.com/slevomat/figma-plugins" style="color:var(--color-interaction-primary-surface,#006eb9)">Figma Plugins</a>
      </p>
      <p><strong>Head of Design:</strong> Michal — michal.strnadel@slevomat.cz</p>
      <p><strong>Author:</strong> Alexandr Hudeček &amp; Slevomat team</p>
    </div>
  `,
};
