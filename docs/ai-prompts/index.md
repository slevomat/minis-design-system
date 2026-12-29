# Mini*S Design System - AI Prompt Library

Complete guide for using Mini*S with AI code generation tools (Cursor, Claude Code, etc.).

## Quick Navigation

### 🔤 Foundations
- [Illustrations](./illustrations.md) - The Slevomat illustration set: when to use one, sizes, the brand cog, motion rules, `<minis-illustration>`; new pieces only as approved proposals
- [Typography](./typography.md) - Type roles with their sizes, line heights and letter spacing per breakpoint; CSS tokens; how Figma, the token exporter and production (Nette/Stylus) represent them; how to change typography

### 📦 Components
Individual UI elements with props and variants.

- [Alert](./components/alert.md) - Contextual feedback: notice, success, error, warning
- [Button](./components/button.md) - Primary actions, variants, sizes, icon support, counter pill
- [Icon](./components/icon.md) - SVG icons via `<minis-icon>`, currentColor theming, a11y
- [Message](./components/message.md) - Notification card with visual, title, description and close button
- [Pill Counter](./components/pill-counter.md) - Numeric badge used in buttons and standalone
- [Navigation](./components/navigation.md) - Main site nav or in-page tab switcher; scrolls on narrow widths, collapses overflow into a menu on wide ones
- [Menu](./components/menu.md) - Dropdown panel behind a labelled trigger; powers the navigation overflow
- [Breadcrumbs](./components/breadcrumbs.md) - Trail to the current page with an optional trailing action (save toggle); scrolls on one line below desktop
- [Tag](./components/tag.md) - Compact pill label: static, clickable (with toggle), or dismissible
- [Card Grid](./components/card-grid.md) - Responsive grid layouts: navigation (featured), navigation-small (uniform), photogallery (asymmetric)
- [Container](./components/container.md) - Responsive layout wrapper, three width levels: default 1240px, medium 1008px, narrow 752px
- [Sidebar Layout](./components/sidebar-layout.md) - Main column + fixed 320px right sidebar, stacks below 1008px (container query)
- [Topbar](./components/topbar.md) - The bar at the top of any Slevomat web page or vibe-coded app; `web` (logo, search, actions) + `vibe-apps` (logo + app name only) variants
- [Checkbox](./components/checkbox.md) - Binary selection input with checked / unchecked states and hover
- [Input](./components/input.md) - Text field (text, email, tel, url, number, search, date, time) with the shared field anatomy: label, description, inline error; production skin, sizes md / lg
- [Textarea](./components/textarea.md) - Multi-line text field on the shared field anatomy: production skin, `autoresize`, character counter from `maxlength`
- [File Upload](./components/file-upload.md) - Production's multiupload dropzone: click / drag-drop, thumbnail grid with per-file progress set by the app, form-associated; never uploads itself
- [Select](./components/select.md) - Native select with the shared field anatomy: options as `<option>` children, `placeholder` ("Vyberte"), production skin, native OS arrow, sizes md / lg
- [Radio](./components/radio.md) - Single choice from a short list: `<minis-radio-group>` + `<minis-radio>`, production look, optional settings-list variant
- [Stepper](./components/stepper.md) - Production's dynamic counter (− number +): min / max with grey at-limit buttons and a max hint, count text ("2 ks"), stacked or one-line
- [Phone Input](./components/phone-input.md) - Country prefix + number under one label, as the checkout: submits `name[prefix]` and `name[number]`, splits a pasted +420… number
- [Datepicker](./components/datepicker.md) - One date, typed or picked: popover or full-screen calendar, `min` / `max`, unavailable days, `birthday`; the form gets ISO. Also `<minis-calendar>`
- [Date Range](./components/date-range.md) - From–to dates: two fields, one calendar with a range preview, submits `start-name` and `end-name`
- [Password](./components/password.md) - Password field with a show / hide toggle and a Caps Lock hint; `autocomplete` current-password / new-password, Enter submits, the value is never in an event
- [Search](./components/search.md) - One search field for production's three: magnifier, clear button (Escape), optional submit (`submit-label`) firing `search`, hidden-but-read label
- [Autocomplete](./components/autocomplete.md) - Text field that suggests as you type, input or search look: `items` or a `load` function (delay, late answers, failure with retry handled), free text by default, `require-choice` submits the item's ID; single choice only
- [Action Row](./components/action-row.md) - Interactive list row for vertical menus and filters (label · icon · checkbox + optional counter)
- [Tile](./components/tile.md) - Vertical icon-based navigation tile for primary shortcuts, typically arranged in a grid
- [Badge](./components/badge.md) - Decorative scalloped seal badge with a white checkmark; six `color` values (brand, yellow, summer, pink, green, blue)
- [Page Header](./components/page-header.md) - Hero banner; first content element under the topbar + navigation; 6 brand themes; layouts `inspirations` (search controls), `content-left` (no controls) and `centric` (no photo, category tags)
- [Wheel of Fortune](./components/wheel-of-fortune.md) - Kolotoč game wheel, `default | broken | black-friday` × `cz | sk`; **placeholder** until the Rive animation lands — the API is the contract
- [Accordion](./components/accordion.md) - Expand/collapse list for FAQ sections; bold heading + blue chevron, optional exclusive (`single`) mode
- [Deal Card](./components/deal-card.md) - **Beta.** One deal in a listing (`usage="list"`, density by container query) or a carousel (`usage="carousel"`); composes the sale and price labels
- [Illustration](./components/illustration.md) - **Beta.** Static Slevomat illustration (16 pieces), `size` sm 64 · md 96 · lg 120 · xl 224, optional brand `cog="top"` (cog above, 400 × 457); decorative unless `label` is set
- [Promo Card](./components/promo-card.md) - **Beta.** Campaign banner in a listing row next to Deal Cards (listings only, never carousels); `theme` sets the badge colour
- [Sale Label](./components/sale-label.md) - **Beta, Deal Card only.** Orange discount / urgency label, optional outlined `detail` segment
- [Price Label](./components/price-label.md) - **Beta, Deal Card only.** Blue price label: price, struck original price, stay segment (`stay-short` in carousels)

[→ All Components](./components/README.md)

### 🤖 Skills

Packaged multi-step routines your AI assistant loads on demand. They come as the **`minis` plugin** from the Slevomat catalog on claude.ai — on in claude.ai chat and Claude Design via Plugins & skills, in Claude Code via `claude plugin marketplace add --claudeai claudeai-slevomat-claude-marketplace`, then `claude plugin install minis@claudeai-slevomat-claude-marketplace`. The commands are built for Claude Code; `/minis:app` also runs in claude.ai chat with code execution (in a cloud sandbox, returning files), and without a shell each command explains what's needed and stops; see `plugins/minis/README.md`.

- **`minis-app`** (beta) — scaffold and build a whole app or prototype end to end (project setup → topbar variant → screens → browser verification). `/minis:app` from the plugin; `/minis-app` inside this repo. Source: `plugins/minis/skills/app/`.
- **`minis-figma-docs`** (beta) — for the design-system team: write and update the documentation cards in the Mini*S Figma file from the internal docs kit. Figma only; it never writes these code docs. `/minis:figma-docs` from the plugin; `/minis-figma-docs` inside this repo. Source: `plugins/minis/skills/figma-docs/`.
- **`minis-page-to-figma`** (beta) — for the design-system team: rebuild a live slevomat.cz page in the Mini*S Figma file from Mini*S components and variables, with cards beside it listing what Mini*S is missing and where it conflicts with production (`skip-audit` = rebuild only). Needs Claude in Chrome and the Figma MCP; read-only on production. `/minis:page-to-figma` from the plugin; `/minis-page-to-figma` inside this repo. Source: `plugins/minis/skills/page-to-figma/`.
- **`minis-illustration`** (beta) — draw a new piece for the Slevomat illustration set so it matches the library, measured against its neighbours, and hand it in as a proposal the illustration designer approves (users draw in their own Figma file, design-system owners in a MiniS DS proposals section). Needs the Figma tools. `/minis:illustration` from the plugin; `/minis-illustration` inside this repo. Source: `plugins/minis/skills/illustration/`. Usage rules: [Illustrations](./illustrations.md).
- **`minis-animate`** (beta) — animate an illustration in Figma Motion in the fixed style (1.8 s, last frame = static), on a copy, after asking what it should do; checked on video (needs ffmpeg). `/minis:animate` from the plugin; `/minis-animate` inside this repo. Source: `plugins/minis/skills/animate/`.
- **`minis-coach`** (beta) — the **design coach**: Mini*S design advice while you work. In Claude Code a hook checks each edit and each Figma write against the rule sets and, when a rule applies, gives Claude a short note (the rule, quoted from its source, and the fix) and you a toast — advice, never a block, each rule once per file per session. `/minis:coach` reviews a screen, file, diff, Figma frame or snippet on request, anywhere. Rule sets are data in `plugins/minis/skills/coach/rules/` (illustrations, from the Figma Illustrations docs card; figma-docs: a change to MiniS DS updates its docs card); tokens (was plan 026), layout and patterns come later (plan 035). `/minis:coach` from the plugin; `/minis-coach` inside this repo.
- **`minis-token-update`** (beta) — for the design-system team: the procedure for turning a Figma token export into repo changes (validate with `pnpm tokens:check`, diff with `pnpm tokens:diff`, `tokens.css` merge, build, both changelogs, production note). Required for every typography change. Lives at `.claude/skills/minis-token-update/`.
- **`slevomat-design-principles`** — review a feature or screenshot against the 7 Slevomat design principles. Not part of this repo.

### 💡 Principles
Design decisions and rules for how to use components correctly.

- [Every prototype starts with the background token and a topbar](./principles.md#every-prototype-starts-with-the-background-token-and-a-topbar) — `var(--color-background)` for the page, `<minis-topbar>` at the top: `web` on the Slevomat website, `vibe-apps` for any other app
- [Prefer active states over disabled](./principles.md#prefer-active-states-over-disabled) — keep components interactive and show contextual guidance instead of silently disabling them
- [Style with tokens, never hardcoded values](./principles.md#style-with-tokens-never-hardcoded-values) — tokens carry dark mode and responsive scaling; raw hex/px silently opts out
- [Dark mode comes free](./principles.md#dark-mode-comes-free--if-you-follow-the-token-rule) — `<html data-mode="dark">` is the entire integration; never write per-component dark CSS
- [Use abbreviated size values only](./principles.md#use-abbreviated-size-values-only) — `sm`/`md`/`lg`, never `small`/`medium`/`large` (invalid values silently fall back)
- [Respect the two responsive mechanisms](./principles.md#respect-the-two-responsive-mechanisms) — viewport tokens for page spacing, container queries for component layout
- [Brand font is for banner headlines only](./principles.md#brand-font-is-for-banner-headlines-only) — Kensington (Bebas Neue fallback, not distributed) for hero moments; Inter for everything else. Always uppercase, always weight 400.

[→ All Principles](./principles.md)

### 🧩 Patterns
Composable UI patterns combining multiple components.

- None documented yet — see [Patterns overview](./patterns/README.md)

### 📐 Layouts
Full page layout instructions for AI agents to vibe-code responsive pages.

- [Layout System Overview](./layouts/index.md) - Breakpoint tiers, spacing tokens, grid system, page structure
- [Deal Detail](./layouts/deal-detail.md) - Hotel/experience detail: photo gallery, tabs, aside + main split
- [Checkout (Košík)](./layouts/checkout.md) - Single-column checkout flow: narrow container, stacked cards, step tabs
- [Production Reference](./layouts/production-reference.md) - How slevomat.cz builds layouts (measured 2026-11-13): containers, reading column, main + sidebar splits, compared with Mini*S

[→ All Layouts](./layouts/)

### 📄 Templates
Full page layouts and structures.

- None documented yet — use the [Layouts](./layouts/index.md) guides in the meantime

## How to Use with AI

This folder is a **self-contained context pack** — it works in any AI coding tool
without CLAUDE.md or repository access. Load files in this order:

1. **Always**: this file (`index.md`) + [`getting-started.md`](./getting-started.md) + [`principles.md`](./principles.md)
   — setup, token reference, and the rules that keep generated code on-system.
   For anything involving text styles, also [`typography.md`](./typography.md).
2. **Per task**: the `components/*.md` file for each component you're using.
3. **For full pages**: the relevant `layouts/*.md` guide (breakpoint tiers, grid, page structure).

### Claude Code (this repository)

Nothing to load — `CLAUDE.md` wires the conventions in automatically and points here.
For deep dives, reference files directly in your prompt:

```
Look at docs/ai-prompts/components/page-header.md and build a campaign
page section using <minis-page-header theme="yellow"> with a CTA button.
```

### Claude Code (a different project consuming @minis/components)

Copy this folder into the project (e.g. `docs/minis/`) and add one line to that
project's `CLAUDE.md`:

```
Mini*S Design System reference: docs/minis/index.md — read getting-started.md
and principles.md before generating any UI; per-component docs in components/.
```

### Cursor

Create `.cursor/rules/minis.mdc` (or add to your rules) with the same pointer as
above, or `@`-mention the files per chat:

```
@docs/ai-prompts/getting-started.md @docs/ai-prompts/components/button.md
Create a product card with a cta-buy button and a favourite toggle tag.
```

### claude.ai / ChatGPT / other chat tools

Attach or paste `getting-started.md` + `principles.md` + the component files you
need, then prompt normally. Every component doc ends with a **copy-paste AI
prompt** you can use as a starting point.

### Example prompts that work with these docs

```
"Build the Deal Detail page from docs/ai-prompts/layouts/deal-detail.md
 with a yellow page header and a photo gallery."

"Create a horizontal category navigation following
 docs/ai-prompts/components/navigation.md, with 'Extra slevy' active."
```

## Design Token Usage

All components/patterns/templates use Mini*S tokens:

```html
<!-- Load tokens first (contains light AND dark values) -->
<link rel="stylesheet" href="node_modules/@minis/tokens/dist/tokens.css">

<!-- Then use components -->
<script type="module">
  import '@minis/components';
</script>
```

### Dark mode

Dark mode is toggled with a single attribute — **do not** load a separate stylesheet:

```html
<html data-mode="dark">
```

`tokens.css` contains a `[data-mode="dark"]` block that overrides all semantic color
tokens (`--color-text-*`, `--color-border-*`, `--color-interaction-*`, `--color-background`, …).
Components consume only semantic tokens, so they switch automatically — no component-level
work needed. Remove the attribute (or set `data-mode="light"`) to return to light mode.

> ⚠️ `dist/foundation/dark.css` is a deprecated legacy file with hardcoded hex values and
> no toggle mechanism. Never link it — it permanently forces stale dark colors.

## Development Workflow

1. **Select** component/layout from this index
2. **Open** the relevant .md file
3. **Copy** the AI prompt or code example
4. **Paste** into your AI tool
5. **Customize** the generated code as needed

---

**Last updated:** 2026-07-17
