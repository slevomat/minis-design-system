# Mini*S Design System

Modern Web Components design system built with Lit + TypeScript, designed for **AI-agent readiness** with structured prompts and instructions for seamless AI-assisted development.

**→ [Live Storybook](https://slevomat.github.io/minis-design-system)** · **[GitHub](https://github.com/slevomat/minis-design-system)** · **[Figma Plugins](https://github.com/slevomat/figma-plugins)**

## 🏗️ Project Structure

```
minis-design-system/
├── packages/
│   ├── tokens/          # Design tokens (CSS)
│   └── components/      # Web Components (Lit)
├── apps/
│   └── storybook/       # Interactive documentation
└── docs/
    ├── ai-prompts/      # AI agent instructions & prompts
    └── examples/        # Working code examples
```

### Related: Figma Plugins

Figma plugins for Mini*S design-to-code workflow: [github.com/slevomat/figma-plugins](https://github.com/slevomat/figma-plugins)

## 🔗 Figma MCP — AI Design Integration

Connect Figma directly to Claude Code so you can reference live designs in AI prompts — extract tokens, generate components, and keep code in sync with design without manual copy-paste.

### Setup

**1. Install Claude Code CLI**
```bash
brew install --cask claude-code
```

**2. Add the Figma MCP server**
```bash
claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user
```

**3. Authenticate**
- Start a Claude Code session: `claude`
- Type `/mcp` → select **Figma** → **Authenticate** → **Allow Access** in the browser
- Type `/mcp` again to confirm "Connected to figma"

### Example prompts

```
# Extract design tokens from a Figma file
"Extract all color and spacing tokens from this Figma file and compare with our existing tokens: https://www.figma.com/..."

# Generate a component from a Figma frame
"Generate a Lit web component for this button variant: https://www.figma.com/..."

# Sync check
"What CSS variables are missing in our tokens to match this design: https://www.figma.com/..."
```

> Tip: In Figma, right-click any frame or component → **Copy link to selection** to get the URL.

## 🤖 AI Skills

A **skill** is a set of instructions your AI assistant (Claude Code) loads on demand — you describe what you want in plain language and it picks the right one up, or you invoke it by name with a slash.

| Skill | For | What it does | Say something like |
|---|---|---|---|
| `minis-app` (beta) | Anyone prototyping | Builds a whole app or prototype from scratch: scaffolds the project, picks the right topbar variant, writes the screens with real Mini*S components and tokens, and verifies the result in a browser (desktop, mobile, dark mode) before reporting done. | *"Build me an app for handling refund requests"* |
| `slevomat-design-principles` | Anyone designing a feature | Reviews a feature description or screenshot against the 7 Slevomat design principles. Not shipped in this repo — part of the wider Slevomat AI setup. | *"Check this screen against our design principles"* |
| `minis-figma-docs` (beta) | Design-system team | Writes and updates the documentation cards in the Mini*S Figma file (overview, usage, changelog, roadmap, dev notes) in one look and one voice, built only from the file's internal docs kit. Figma only; it never writes the code docs. Needs the Figma MCP. | *"Document the Tag component in Figma"* |
| `minis-page-to-figma` (beta) | Design-system team, designers | Rebuilds a live slevomat.cz page in the Mini*S Figma file from Mini*S components and bound variables (1280 / 768 / 375), with findings cards beside it: what Mini*S is missing and where it conflicts with production. `skip-audit` = rebuild only. Read-only on production. Needs Claude in Chrome and the Figma MCP. | *"Rebuild the slevomat.cz homepage in Figma"* |
| `minis-illustration` (beta) | Anyone needing an illustration; the illustration designer | Draws a new piece for the Slevomat illustration set so it matches the library (contour, light, gloss, Mini*S tokens, size), measures it against library neighbours and hands it in as a **proposal**: in your own Figma file (design-system owners: a MiniS DS proposals section), with a ready Figma comment and GitHub issue. Only the illustration designer moves it into the library. Needs the Figma tools. | *"Draw an illustration of a suitcase with a ticket for the empty Trips screen"* |
| `minis-animate` (beta) | The illustration designer, design-system owners | Animates an illustration in Figma Motion in the fixed style (1.8 s, last frame = the static drawing, rigid shapes, static cog) on a copy, after asking what it should do; checks it on video and hands it in as a proposal. Needs the Figma tools; the video check needs ffmpeg. | *"Animate the bell: it swings, then the badge pops"* |
| `minis-coach` (beta) | Anyone building with Mini*S | The **design coach**. In Claude Code it watches live: after an edit or a Figma write that breaks a Mini*S design rule, Claude gets a short note with the rule and the fix, and you get a toast. `/minis:coach` reviews a screen, file, diff or Figma frame on request, anywhere. Rule sets: illustrations (one per screen, sizes, the brand cog, motion, proposals only) and Figma docs cards (a change to MiniS DS updates its docs card). Advice, never a block. | *"Review my empty state against Mini*S"* · `/minis:coach src/offline.html` |
| `minis-token-update` (beta) | Design-system team | Turns a Figma token export into repo changes: checks the export (`pnpm tokens:check`), shows what changed (`pnpm tokens:diff`), proposes the `tokens.css` merge for review, then drives the build, both changelogs and the note for production. **Required for every typography change.** Works inside this repo; it never edits Figma or pushes. | *"I re-exported the tokens from Figma, is it OK?"* · *"Heading/lg gets bigger on desktop — what do I need to do?"* |

All Mini*S skills are **beta**: they work and have been tested, but their steps and options may still change.

**Get them anywhere with the `minis` plugin** — every Mini*S skill as a `/minis:` command. It is in the Slevomat plugin catalog on claude.ai (`slevomat/claude-marketplace`), so with your Slevomat claude.ai account you turn it on in claude.ai chat or Claude Design, and in Claude Code:

```bash
claude plugin marketplace add --claudeai claudeai-slevomat-claude-marketplace
claude plugin install minis@claudeai-slevomat-claude-marketplace
```

Then `/minis:app`, `/minis:figma-docs`, `/minis:page-to-figma`, `/minis:illustration`, `/minis:animate` and `/minis:coach`; in Claude Code the design coach also gives advice live while you work. Inside this repo `/minis-app`, `/minis-figma-docs`, `/minis-page-to-figma`, `/minis-illustration`, `/minis-animate` and `/minis-coach` keep working without an install (transition names). Install, update and project setup: [`plugins/minis/README.md`](plugins/minis/README.md).

Full details: the Storybook **Vibe Coding Guide → Skills**.

## 🚀 Quick Start

```bash
# Install dependencies
pnpm install

# Build tokens
cd packages/tokens
pnpm build

# Run Storybook
cd ../..
pnpm storybook
```

## 📦 Packages

### @minis/tokens
Design tokens exported as CSS custom properties.

```bash
pnpm add @minis/tokens
```

```html
<link rel="stylesheet" href="@minis/tokens/dist/index.css">
```

### @minis/components
Lit-based Web Components.

```bash
pnpm add @minis/components
```

```html
<script type="module">
  import '@minis/components';
</script>

<minis-button variant="primary">Click me</minis-button>
```

## 🔄 Workflow: Figma → Code

To export Tokens, use Mini*S tokens exporter from [Mini*S Figma plugin set](https://github.com/slevomat/figma-plugins).

### 1. Update Tokens
Follow [QUICK-START.md](QUICK-START.md) → "Updating tokens from Figma". It covers the two exporter
settings that must be ON, where the export lands (`tokens.json`, `tokens.rgb.json` and
`packages/tokens/src/tokens.css`), the hand-maintained parts of `tokens.css` to keep, and the
rebuild:

```bash
cd packages/tokens && pnpm build
```

### 2. Components Auto-Update
Components use CSS variables - they update automatically when tokens change.

### 3. View in Storybook
```bash
pnpm storybook
```

## 🎨 Token Architecture

All tokens ship in one file, `packages/tokens/src/tokens.css`, exported from the Figma variables:

- **Colour** - primitives, foundation (`--color-text-*`, `--color-surface-*`, `--color-border*`, `--color-interaction-*`, `--color-background`) and component tokens
- **Dark mode** - a `[data-mode="dark"]` override block in the same file, toggled with `<html data-mode="dark">`
- **Colour schemas** - `[data-theme="gift"]`, set on `<html>`
- **Layout** - spacing (`--linear-sp-linear-*`, `--fibonachi-sp-fib-*`, responsive `--spacing-layout-*`), border radius, containers
- **Typography** - families, sizes, weights, line-heights, responsive composites
- **Breakpoints** - `--breakpoint-2xs` … `--breakpoint-4xl`

Build output and package exports are listed in [`packages/tokens/README.md`](packages/tokens/README.md).

## 🧩 Creating Components

```typescript
import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';

@customElement('minis-my-component')
export class MyComponent extends LitElement {
  static styles = css`
    :host {
      display: block;
      padding: var(--spacing-layout-md);
      background: var(--color-surface-primary);
      border-radius: var(--border-radius-md);
    }
  `;

  @property() text = 'Hello';

  render() {
    return html`<div>${this.text}</div>`;
  }
}
```

## 📚 Documentation

**Live:** [slevomat.github.io/minis-design-system](https://slevomat.github.io/minis-design-system) · **GitHub:** [github.com/slevomat/minis-design-system](https://github.com/slevomat/minis-design-system)

Run locally (available at **http://localhost:6006**):
```bash
pnpm storybook
```

Build static docs:
```bash
pnpm build-storybook
```

### Docs Structure

```
docs/
├── ai-prompts/              # AI agent instructions & prompts
│   ├── index.md             # Main entry point for AI tools
│   ├── getting-started.md   # Quick start guide for AI agents
│   ├── principles.md        # Design principles (e.g. prefer active over disabled)
│   ├── components/          # Component-specific AI instructions
│   │   ├── README.md        # Components overview
│   │   └── button.md        # Button component prompt
│   ├── patterns/            # Composable UI patterns
│   │   └── README.md        # Patterns overview
│   └── templates/           # Full page layout templates
│       └── README.md        # Templates overview
└── examples/                # Working code examples
    └── simple-landing.html  # Example landing page
```

## 🤖 AI-Agent Readiness

Mini*S is designed with **AI-first documentation** - structured prompts and instruction sets that enable AI agents (Cursor, Claude Code, GitHub Copilot, etc.) to generate consistent, design-system-compliant code.

### AI Prompts Library (`docs/ai-prompts/`)

- **Principles** - System-wide design rules (e.g. [prefer active states over disabled](docs/ai-prompts/principles.md))
- **Components** - Individual UI elements with props, variants, and usage examples
- **Patterns** - Composable UI patterns combining multiple components
- **Templates** - Full page layouts and structures

### How AI Agents Use Mini*S

1. **Load context** - AI reads the relevant `.md` instruction file
2. **Understand tokens** - AI learns available design tokens and CSS variables
3. **Generate code** - AI produces code that follows Mini*S conventions
4. **Stay consistent** - All generated code uses the same token system

### Example AI Workflow

```
# In Cursor or Claude Code
"Create a login form using Mini*S components and tokens"

# AI will:
# 1. Reference docs/ai-prompts/components/
# 2. Use @minis/tokens CSS variables
# 3. Generate <minis-button> and other components
# 4. Follow established patterns
```

## 📄 License

MIT — see [LICENSE](./LICENSE). Scope notes and third-party credits are in [NOTICE](./NOTICE).

### Project scope

Mini*S is built for **Slevomat's own products and internal prototyping**. It is not a
general-purpose UI library and it is not a supported product:

- no support, SLA, or release guarantees — treat it as read-only unless you work at Slevomat;
- external contributions and feature requests are not accepted;
- APIs, tokens, and component names change whenever Slevomat's design needs change, without notice or a deprecation period.

The code is MIT-licensed, so you are free to read, fork, and reuse it — just don't
expect it to stay still or to be maintained for anyone else's use case.

### Third-party assets

| Asset | Licence | Notes |
|---|---|---|
| [Inter](https://fonts.google.com/specimen/Inter) | SIL Open Font License 1.1 | All UI typography. Loaded from Google Fonts, not bundled. |
| [Bebas Neue](https://fonts.google.com/specimen/Bebas+Neue) | SIL Open Font License 1.1 | Public fallback for the brand display face. Loaded from Google Fonts, not bundled. |
| **Kensington Compressed Bold** | Proprietary — Slevomat | **Not included in this repository and not redistributed.** |

`--typography-font-family-brand` names Kensington first, so Slevomat machines that
have the font render the real brand face; everyone else gets Bebas Neue
automatically. Nothing needs to be configured either way. To enable Kensington
locally, see [`packages/tokens/src/fonts/README.md`](./packages/tokens/src/fonts/README.md).

The MIT licence covers the code, tokens, and documentation here. It does not convey
rights to Slevomat brand assets — the Kensington typeface, the Slevomat name, logos,
and brand imagery — because a copyright licence never conveys trademark rights.
