# Mini*S Design System — Claude Code Instructions

This file is loaded automatically by Claude Code and should be kept in sync with the codebase.
Detailed component docs for AI agents live in `docs/ai-prompts/`.

---

## Stack

- **Framework**: Lit Web Components (TypeScript)
- **Build**: Vite, pnpm monorepo (`pnpm` only — never npm or yarn)
- **Storybook**: v7, `@storybook/web-components`, app at `apps/storybook/`
- **Styling**: Lit `css` template literals + CSS custom properties (no Sass, no PostCSS)
- **Tokens**: `@minis/tokens` → `packages/tokens/src/tokens.css`

## Monorepo structure

```
packages/
  tokens/       @minis/tokens — all CSS custom property tokens
  icons/        @minis/icons  — SVG icon web component
  components/   @minis/components — Lit web components
apps/
  storybook/    Interactive docs (stories in apps/storybook/stories/ and packages/*/src/**/*.stories.ts)
docs/
  ai-prompts/   AI-agent instruction files per component — ALWAYS keep in sync
```

## Token naming conventions

- **Primitive pixel scale**: `--pixel-px-{n}` (e.g. `--pixel-px-22` = 22px)
- **Linear spacing**: `--linear-sp-linear-{n}` (e.g. `--linear-sp-linear-3` = 12px)
- **Fibonacci spacing**: `--fibonachi-sp-fib-{n}` (e.g. `--fibonachi-sp-fib-8` = 34px)
- **Responsive layout spacing**: `--spacing-layout-{xs|sm|md|lg|xl}` — values follow the Figma Layout modes, one CSS tier per mode named like its breakpoint (`default` < 360, `2xs` 360, `xs` 408, `sm` 600, `md` 768, `lg` 1008, `xl` 1256, `2xl`+ 1480; e.g. `--spacing-layout-sm` = 8px → 12px from 360px → 16px from 600px). Related responsive tokens: `--container-padding`, `--container-narrow-padding`, `--container-width`, `--container-medium-width`, `--container-narrow-width`, `--layout-sidebar-width` (320px).
- **Border radius**: `--border-radius-{none|sm|md|lg|xl|full}` (0 / 4 / 8 / 12 / 16 / 9999px)
- **Typography family**: `--typography-font-family-sans` (Inter, all UI), `--typography-font-family-mono` (SF Mono), `--typography-font-family-brand` (`'Kensington', 'Bebas Neue', 'Arial Narrow', sans-serif` — banner headlines only). **Kensington is Slevomat-proprietary and NOT in the repo** — Bebas Neue (Google Fonts) is the public fallback. Both faces are all-caps and single-weight, so brand text is always `text-transform: uppercase` at `--typography-brand-weight` (400) — never `--typography-weight-bold`, which synthesises a fake bold. To use the real font locally, see `packages/tokens/src/fonts/README.md`.
- **Typography size**: `--typography-size-{3xs|2xs|xs|sm|md|lg|xl|2xl|3xl|4xl|5xl}` (`sm` = 14px, `3xs` = 8px, `5xl` = 56px)
- **Typography weight**: `--typography-weight-{light|regular|medium|semibold|bold|black}`
- **Typography letter spacing**: `--typography-spacing-{n2|n1|n0_3|0|1}` (em; the name is the percentage of the font size, `n` = minus, `_` = decimal point: `n0_3` = −0.3 % = `-0.003em`). In Figma they are `Typography/spacing/-2%` … `-0,3%` (Figma forbids `.` in names) and are **not bindable**: text styles type the percentage.
- **Typography line-height**: `--typography-line-height-{90|100|110|125|130|133|138|140|143|150|157}` (value is a percentage, e.g. `138%`). Responsive composites `--typography-{heading-lg,heading-md,heading-sm,body-md,body-sm}-line-height` reference this scale and change per breakpoint. Brand composites `--typography-brand-{md,lg,xl}-{size,line-height}`: xl 32 → 40 (600px) → 56px (768px), lg 24 → 32 → 40px, md always 24px, also in the Figma Layout collection (`--typography-brand-weight` is a flat 400 and `tokens.css`-only).
- **Figma `default` has no CSS suffix**: the exporter drops every path segment named `default`, so `Color/Border/default` → `--color-border` (grey-80) and `Interaction/primary/default/surface` → `--color-interaction-primary-surface`. **`--color-border-default` does not exist** — never guess a `-default` name from Figma. See "Token exports" → exporter settings.
- **Color**: `--color-text-*`, `--color-surface-*`, `--color-border` + `--color-border-{subtle|strong|focus|invalid|valid}`, `--color-border-{focus|invalid}-glow` (the same colour at 60 %, for the 4px field glow; Figma holds it as a raw value, so change both together), `--color-separator` (alpha — black 5% light / white 35% dark, so rules read on any surface; `--separator-color` and the accordion divider both resolve to it), `--color-interaction-{variant}-{surface|accent|border}` + `-hover-` variants
- **Component tokens**: `--{component}-{variant}-{state}-{property}` (e.g. `--button-primary-hover-surface`)

> There is NO bare numeric `--spacing-{n}` scale. The only `--spacing-*` tokens are the responsive `--spacing-layout-*` set. For fixed values use `--linear-sp-linear-{n}`, `--fibonachi-sp-fib-{n}`, or `--pixel-px-{n}`.

## Vibe-coding rule (prototypes, demos, apps)

Anything generated with this design system — a prototype, a demo page, an internal tool, a full app — must:

1. Use `var(--color-background)` for the page background. Never a hardcoded colour: the token carries dark mode and the colour schemas. (`--color-surface-primary` is for components sitting on top of it, not for the page.)
2. Open with `<minis-topbar>`, variant chosen by purpose:
   - `variant="web"` — working on the **Slevomat website**
   - `variant="vibe-apps"` + `app-name="…"` — **any other app**: internal tools, dashboards, admin, client-facing apps, one-off prototypes
3. On a **Slevomat web page**, follow the topbar with `<minis-navigation variant="main-nav">`. Topbar + main nav are mandatory on every page of the site, and the main nav appears **exactly once, at the top**. In-page switching (product tabs, filters) uses `variant="tabs"`, which may repeat and never sits at the top. Vibe apps may skip the main nav.

Never hand-roll a header bar and never omit it. See `docs/ai-prompts/principles.md` → "Every prototype starts with the background token and a topbar".

To scaffold and build a whole app from scratch, use the **`minis-app` skill** (`/minis:app` from the `minis` plugin, `/minis-app` in this repo; source `plugins/minis/skills/app/SKILL.md`) — it drives `pnpm create-prototype`, the topbar-variant choice, and browser verification.

## Component conventions

- Custom element prefix: `minis-` (e.g. `<minis-button>`)
- Every component lives in `packages/components/src/components/{name}/`
  - `{name}.ts` — Lit component class + `@customElement` decorator
  - `{name}.styles.ts` — `css` tagged template, imported by the component
  - `{name}.stories.ts` — Storybook stories
- Export from `packages/components/src/index.ts`
- Every component **must** have `docs/ai-prompts/components/{name}.md` — update it whenever the component API changes

## Size naming convention

All components use **abbreviated size values matching the Figma `Size` variant names**:

| Value | Meaning              |
|-------|----------------------|
| `xs`  | Extra compact        |
| `sm`  | Compact              |
| `md`  | Default              |
| `lg`  | Spacious             |
| `xl`  | Extra spacious       |

Each component exposes only the subset it supports (e.g. `<minis-button>` = `sm | md | lg | xl`, `<minis-badge>` = `sm | md | xl`, `<minis-pill-counter>` = `xs | sm | md | lg`).

> **The rule is: whatever the Figma `Size` variant is called, the `size` attribute uses the same string.** Never invent full words (`small`, `medium`, `large`) for a component whose Figma variants are abbreviated — the value won't match and the component falls back to its default size.

**Exception — accordion**: `<minis-accordion>` / `<minis-accordion-item>` use `default | compact`, matching their Figma `Size` variant names one-to-one (owner's choice, 2026-08-06). It is the only component not on the abbreviated scale; don't copy the pattern to a new component without asking, and don't "fix" it to `md | sm` — that would break the Figma mapping.

## Todo plans (`todo-plans/`)

Long-lived plans for work we intend to do but are not doing yet — too big for a ticket, spanning
more than one release, or carrying reasoning worth preserving. Full conventions in
`todo-plans/README.md`; the essentials:

- Files are `NNN-kebab-title.md`, sequentially numbered. **Numbers are permanent** — never renumber,
  reuse, or delete (one owner-approved exception on 2026-11-13: 003–017 → 004–018, map in plan 003). A dead plan gets `status: abandoned` plus the reason.
- Frontmatter carries `id`, `title`, `status`, `created`, `updated`, `owner`.
  Status is `draft` | `ready` | `in-progress` | `done` | `abandoned`.
- Keep the index table in `todo-plans/README.md` current.
- **Plans are committed straight to `master`, never on a branch** — in their own commit, touching only
  `todo-plans/` and the "Current plans" list below, so they never conflict with feature work and
  plan numbers can't collide.

**A plan is never authorisation to act.** Finding a `ready` plan does not mean starting it — wait
for the user to ask for that plan by name or number. Writing and updating plans is ordinary work;
changing a plan's `status` is the user's call. When work lands, tick the phase boxes, bump
`updated`, and follow the normal changelog rules below for any component or token change it made.
Answers to a plan's open questions go back into the plan file, not just into the conversation.

Current plans:

- `todo-plans/001-colour-ramps-to-curve.md` — moving the heritage-anchored colour ramps onto a
  generated curve. **Heritage colours are the original Slevomat scheme and production still runs on
  them; they must keep working unchanged until production fully adopts MiniS.** Read this before
  proposing any ramp-wide colour change. Its measured constraint set covers this repo only —
  heritage usage on production may differ, so the plan needs a production developer's review before
  it can go past `draft`. Don't present its counts as the full picture.
- `todo-plans/003-minis-redefinition-overview.md` — **start here for the Mini*S redefinition**: what it
  is, the rollout phases, which plan covers which phase, what is blocked on what, and the gaps that
  have no plan yet. Keep it current when a plan is added or changes status.
- `todo-plans/004-latte-ui-skill.md` — skill for building UI from Latte recipes in the Nette repo (needs recipes + registry).
- `todo-plans/005-contribution-skill.md` — search the registry → extend and flag the gap → build new as Local (needs registry).
- `todo-plans/006-minis-app-register-local.md` — minis-app stays the sandbox; new work gets registered as Local (needs registry).
- `todo-plans/007-todo-plan-skill.md` — the todo-plan conventions as a skill usable outside this repo.
- `todo-plans/008-bug-report-skill.md` — guided bug report ending in a GitHub issue, also as `/minis:bug`.
- `todo-plans/009-token-update-skill.md` — one skill for token updates, typography first (the procedure for
  changing a size, line-height ratio, letter spacing or role): Figma export → validation scripts →
  `tokens.css` diff → build → checks → changelogs. **Built 2026-11-26** as `.claude/skills/minis-token-update/`
  plus `pnpm tokens:check` / `pnpm tokens:diff`; dry run on a real re-export done 2026-11-30 (phase 3); first real change is phase 4.
- `todo-plans/010-skill-distribution.md` — how skills and commands reach people: a **Claude Code marketplace plugin**
  carrying every Mini*S skill as a slash command (decided 2026-11-21; roster in the plan), plain files for Copilot in the
  Nette repo. Referenced by 004–009 and 031.
- `todo-plans/011-stylelint-tokens-only.md` — a shared Stylelint config enforcing "tokens only", dogfooded here, then rolled out to the Nette repo (blocked on fallback policy and canonical token names).
- `todo-plans/012-token-distribution.md` — versioned `@minis/tokens` releases with a Style Dictionary source the Nette team builds from (blocked on canonical token names, shared with 011).
- `todo-plans/013-registry.md` — `registry.json` in shadcn format with Mini*S fields in `meta`: the
  single inventory every tool checks before building new (unblocks 004–006).
- `todo-plans/014-porting-rules.md` — one-page guides (common, Latte, web components, Figma) for
  carrying tokens and recipes into each environment, and which side wins when they diverge.
- `todo-plans/015-responsive-line-height-in-figma.md` — generated `-px` line-height variables so
  Figma text styles follow Layout modes (Figma treats every bound line-height value as pixels).
  **Done 2026-11-26**; the typography procedure it led to is the `minis-token-update` skill (plan 009).
- `todo-plans/016-letter-spacing-tokens.md` — letter spacing as em tokens named by percentage
  (`--typography-spacing-n2` …). **Done 2026-11-26**; the skill part is in `minis-token-update`. One question carried: does production's Stylus compile pass with the seven old spacing names gone?
- `todo-plans/017-production-reference-audit.md` — a repeatable audit of the read-only production
  clone (`../slevomat`): component usage, primitive → semantic map, production's existing
  Stylelint/KSS/BackstopJS guardrails. Feeds 001, 011–014. Never write to the production repo.
- `todo-plans/018-changelog-sync-skill.md` — a skill that writes one change to every changelog
  (`CHANGELOG.md`, the Storybook Changelog, the Figma docs changelog cards) and reconciles drift
  between them. Part of the MiniS redefinition; reuses `minis-figma-docs` for the Figma side.
- `todo-plans/019-minis-for-vibe-coders.md` — gap G9 as a plan: one source published to Claude
  Design, the Slevomat Skill Hub, a Claude Code plugin and a hosted `tokens.css` + component bundle,
  so vibed apps link to Mini*S instead of copying it. Not for production developers (that's 010).
- `todo-plans/020-team-agreement.md` — gap G1 as a plan: the written team commitment, the named
  approval group, where Mini*S lives in the Nette repo, decisions 1–3. Comes first; gates 011–014 and 021.
- `todo-plans/021-review-and-approval.md` — gap G7 as a plan: the monthly registry review, its
  agenda, outcomes recorded in `meta.status` / `meta.decision` (plan 013), Markdown records until the registry exists.
- `todo-plans/022-accessibility-checks.md` — gap G3 as a plan: token-pair contrast script and axe over
  Storybook in CI (warning → blocking, with a baseline), an axe-in-BackstopJS proposal for production.
- `todo-plans/023-latte-recipes.md` — gap G6 as a plan: a recipe = Latte partial (`{embedTemplate}`) + Stylus
  partial with KSS + registry entry; first three proposed: button, message, tag (status info as warm-up).
- `todo-plans/024-automatic-token-export.md` — gap G2: Figma export → PR in this repo (absorbs 009), with a
  diff summary and a production-shaped artefact, so no copy of the tokens lags.
- `todo-plans/025-agents-md-and-ai-docs.md` — gap G4 / decision 4: `AGENTS.md` with the core rules for every
  tool, parts per environment, `CLAUDE.md` slimmed, component docs generated from the registry.
- `todo-plans/026-rules-hook.md` — gap G5: Claude Code hooks that explain a broken rule in session, reusing
  011's and 013's checks; shipped in the plugin. Copilot users rely on production's Stylelint. **Absorbed by 035**
  (2026-12-06): its checks become the coach's `tokens` rule set.
- `todo-plans/027-runtime-tokens.md` — gap G8: semantic tokens as CSS custom properties in production, after
  product confirms the need; maps `.brand-theme--*` to Mini*S schemas.
- `todo-plans/028-icons-to-production.md` — gap G10: one icon list (Figma, Mini*S, webfont names) and hand-over
  packs for the IcoMoon webfonts; the 51 `figma-only` icons first.
- `todo-plans/029-mobile-app-tokens.md` — gap G11 / decision 6: mobile outputs (Compose, maybe Swift) from the
  shared build with canonical names; takes over 012 phase 5.
- `todo-plans/030-layout-guides.md` — layout guides rebuilt on what production measures: three width levels, one
  main + sidebar rule, the 12-column grid optional. Facts in `docs/ai-prompts/layouts/production-reference.md`.
- `todo-plans/031-production-page-to-figma.md` — rebuild a live production page in Figma from Mini*S library
  instances and bound variables (capture in Chrome → map → build), with docs-kit frames beside it listing what Mini*S is
  missing and where it conflicts with production;
  the visual half of 017, later `/minis:page-to-figma` in the plugin (`skip-audit` = rebuild without findings).
  Read-only on production.
- `todo-plans/032-logged-in-page-layouts.md` — **nice to have, not scheduled**: check that the 030 layout rules hold
  on pages behind login (account, later checkout steps, `layout-wrapper`); code-only pass first, live measuring only
  with the owner's sign-in.
- `todo-plans/033-design-patterns.md` — the missing level between components and layouts: pattern pages in
  `docs/ai-prompts/patterns/` (feedback, content states, forms, price and discount, urgency without dark patterns…),
  each grounded in production, then `/minis:pattern` in the plugin. Docs first, skill second.
- `todo-plans/034-illustration-skills.md` — the illustration designer's drawing and motion skills as
  `/minis:illustration` and `/minis:animate` (new pieces only as proposals the designer approves: users draw in their
  own Figma file, design-system owners in a MiniS DS proposals section), a static
  `<minis-illustration>`, motion in code later.
- `todo-plans/035-design-coach.md` — the **design coach**: a hooks module in the `minis` plugin that adds Mini*S design
  advice after edits and Figma writes (a note the agent reads + a toast), plus `/minis:coach` on request; rule sets are
  data files (`plugins/minis/skills/coach/rules/`), illustrations first. **Absorbs plan 026** (its checks become the
  `tokens` set); side panel later.
- `todo-plans/036-inputs-from-production.md` — production form controls (text input, radio, upload, textarea, select,
  password, stepper, phone, datepicker, autocomplete/search) as Mini*S components, production look on Mini*S tokens, one
  child session per control; frontend only. Text input + field anatomy lands first. Contains the production inventory.
- `todo-plans/037-figma-binding-audit.md` — read-only audit of MiniS DS: every variant of every component set for unbound
  values, detached copies and docs-kit leaks (the drift a visual check misses); run through `/minis:coach`, pilot on the
  button. The Figma-side twin of 011.

## Changelog rules

Every change to components or tokens **must** be recorded in two places, in the same commit as the change:

1. **`CHANGELOG.md`** (repo root) — grouped by date (`## YYYY-MM-DD`), component sub-heading, bullet points.
2. **Storybook Changelog page** (`apps/storybook/stories/Introduction.stories.ts` → `Changelog` story) — same structure, styled HTML, newest date at the top.

**Token updates must always be logged.** Any added / renamed / removed / re-valued token (in `packages/tokens/src/tokens.css`, the foundation/light/dark files, or the Figma exports `tokens.json` / `tokens.rgb.json`) must appear in both changelog locations. Include:

- The CSS custom property name(s) affected (e.g. `--action-row-surface`).
- For new tokens: the value or what they reference (e.g. `var(--button-tertiary-surface)`).
- For changes: old value → new value.
- A "Tokens" sub-section under the relevant component, or a top-level "Tokens" sub-section when the change is foundation-wide.

## Storybook rules

- **NEVER** use `parameters: { options: { showPanel: false } }` — it persists globally to localStorage and hides the panel for all stories. Use `parameters: { controls: { disable: true } }` instead.
- **`apps/storybook/.storybook/manager.ts` MUST keep `showNav: true` and `showPanel: true`** in `addons.setConfig()`. These override any stale localStorage value that a bad deploy may have written — removing them causes the left panel to disappear on GitHub Pages for all visitors.
- Import components as side-effects: `import './button.js'`
- Use `html` tagged template from `lit`
- Icon slot: `<minis-icon slot="icon" name="…">` or `<svg slot="icon" …>`
- **Restart the dev server** after adding a new `*.stories.ts` file — the glob virtual module is built at startup.
- **The Tier toolbar tokens are generated from `tokens.json`** at build time by `apps/storybook/.storybook/tier-tokens.ts` — never hand-edit tier values in `preview.ts`. After a Figma token re-export, restart the dev server to pick up new values. The Tier dropdown only overrides *tokens*; it does not affect container-query components (page-header, card-grid) — those respond to real iframe width only.
- **The global decorator must not pad `layout: 'fullscreen'` stories** — padding shrinks container-query components below the viewport width and shifts their breakpoints (e.g. page-header showing mobile layout at the 768px tablet preset). Container-query component stories must set `layout: 'fullscreen'`.

## Figma

- File key: `mfiAVMWkxiBRGnegjqLMNW`
- Button component: node `284:5283` · Button docs/overview: node `378:4416`
- Accordion: page `4977:145` · `accordion-item` component set `4984:9556` · `accordion` list container **component set** `5136:9716` (its `Size=default` variant is the original component `4984:9557`). Both sets carry `Size` = `default | compact`. The item's divider is an unmodified `separator` instance — no colour/height override.
- Layout components (Breakpoints & Containers page `166:8121`): `container` component set `6444:148` (`Variant` = `default | medium | narrow`), `sidebar-layout` component set `6444:155` (`Layout` = `columns | stacked`, `Sidebar position` = `right | left` — left for listings). Both bound to Layout variables; the Containers diagram is frame `1970:14`.
- Page templates: page `↳ Page templates` (`6483:146`) · `page template/{listing,deal detail,cart,homepage,magazine,vibe app}` components (`6483:147`, `6483:342`, `6483:532`, `6483:689`, `6483:811`, `6483:943`), one slot per section, responsive through the Layout mode alone. Docs card `6485:7617`. See `docs/ai-prompts/layouts/index.md` → "Figma Page Templates".
- Separator: page `4977:346` · `separator` component `4987:147` (Figma only — no Lit component yet; colour is the alpha `--color-separator`, not `--color-border-subtle`)
- **Docs cards** (the cream documentation frames next to each component/foundation): use the **`minis-figma-docs` skill** (source `plugins/minis/skills/figma-docs/`, `/minis:figma-docs` from the plugin). Cards build only from the internal, never-published docs kit: `docs/*` variables (`.Helpers` collection), `.docs/*` text styles, `.link` / `.badge` / `.message` and the `Docs card — template` stack (`6119:153`) on the `.helpers` page. The docs kit is Figma-only, so changes to it don't go in `CHANGELOG.md`.
- **Every change to Mini*S in Figma updates its docs card, in the same session** — a component, variant, variable, style or page template: update the docs card of every page it touches (overview, usage, dev notes, a changelog row dated that day) before reporting done, even when nobody asked for docs. It is part of the change, not a follow-up to offer. Stated in `plugins/minis/skills/figma-docs/SKILL.md`; the design coach's `figma-docs` rule set reminds after any write to the file.
- MCP setup: `claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user`

## Figma Code Connect

Code Connect maps each Lit component to its Figma counterpart so Dev Mode shows real usage snippets.

### Every component = 3 files

| File | Purpose |
|---|---|
| `{component}.ts` | Lit Web Component |
| `{component}.stories.ts` | Storybook docs |
| `{component}.figma.ts` | Figma Code Connect mapping |

Never create a component without a `.figma.ts` file.

### `.figma.ts` template

```typescript
// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

figma.connect('FIGMA_NODE_URL', {
  props: {
    // figma.enum    → variant/type/size selectors
    // figma.boolean → disabled/loading/checked states
    // figma.string  → label/text/placeholder values
    // figma.instance → slot/icon/nested components
  },
  example: (props) => html`
    <minis-{component}
      ...mapped-attributes
    >
      ...slotted content
    </minis-{component}>
  `,
});
```

Get the Figma node URL: open Figma → Dev Mode → click the component → copy the URL from the browser address bar.

### Naming convention — Figma ↔ Code sync

| Figma Property | HTML Attribute | figma.ts mapping |
|---|---|---|
| `Variant` | `variant` | `figma.enum('Variant', {...})` |
| `Size` | `size` | `figma.enum('Size', {...})` |
| `Disabled` | `disabled` (boolean attr) | `figma.boolean('Disabled')` |
| `Label` | slot content | `figma.string('Label')` |
| `Icon` | slot or attr | `figma.instance('Icon')` |

### Publishing

```bash
# Dry-run parse (no publish)
pnpm figma:parse

# Publish to Figma Dev Mode
pnpm figma:publish
```

Scripts use `$FIGMA_ACCESS_TOKEN` from `.env.local` (never commit that file).

### Plan limitation — Dev Mode uses Storybook links instead

Slevomat is on the **Figma Professional** plan, and Code Connect requires Organization or Enterprise, so **`pnpm figma:publish` cannot succeed** (confirmed 2026-10-09). The `.figma.ts` files stay, kept ready for a possible plan upgrade: every new component still gets one, and they must keep passing `pnpm figma:parse`.

Dev Mode gets Figma **dev resources** instead: a link named `Storybook — <Component>` on each published component set, pointing to `https://slevomat.github.io/minis-design-system/?path=/docs/<story-id>`. They are managed through the REST API (`GET /v1/files/:key/dev_resources`, `POST /v1/dev_resources`) with the same `.env.local` token, which has `file_dev_resources:write`. Before adding a link, GET first: a node can't hold the same URL twice. When you add a component that has a Figma component set, add its link too. When you rename a story title, the docs id changes, so update the matching link.

## Token exports

When tokens are updated in Figma, they are exported to two JSON files at the repo root:

- **`tokens.json`** — values in `oklch()` with `var()` references (use for reading token structure, names, and relationships)
- **`tokens.rgb.json`** — fully resolved values in `#hex` / `rgba()` (use when you need the actual colour values)

These are the primary source of truth for token discovery. Alternatively, use the Figma MCP (`mcp__figma__get_variable_defs`) to query variables directly from the Figma file.

### Updating tokens: use the `minis-token-update` skill

Any change that starts in Figma — and **every typography change without exception** (size, line-height
ratio, letter spacing, a new text role) — goes through `.claude/skills/minis-token-update/`. Figma's
responsive text depends on generated `-px` variables, typed percentages and exporter rules, which is
too easy to get silently wrong by hand. The checks are scripts, so they also run without Claude:

```bash
pnpm tokens:check            # validate tokens.json + tokens.rgb.json (exit 1 = stop)
pnpm tokens:check --css      # …and tokens.css against the export, mode by mode
pnpm tokens:check --group-file typography.json   # a single-group file made for production
pnpm tokens:diff             # what changed vs HEAD: added / removed / renamed / re-valued
pnpm --filter @minis/tokens test
```

### Exporter settings (must be ON for every export)

The export comes from the in-house Figma plugin `minis-designtokens-exporter` (separate repo). Two of its settings shape every CSS name and are **OFF by default**, stored per machine in Figma `clientStorage` — an export from a fresh install renames every token:

| Setting | Must be | Effect |
|---|---|---|
| Remove collection name from variables | ON | `--color-foundation-surface-primary` → `--color-surface-primary` |
| Omit "default" from variable names | ON | drops any path segment equal to `default` (case-insensitive, whole segment only — `color-map-default` keeps it) |

After a re-export, spot-check that `--color-border`, `--color-separator` and `--color-interaction-primary-surface` still exist before committing.

### Typography in the export (exporter ≥ 1.2.1 required)

- **`typography/<role>/line-height-px`** (Layout collection) are **Figma-only**. They are generated (round(size × ratio) per Layout mode) so text styles can follow the modes, because Figma applies any bound number as px. The exporter skips them in every output, and in resolved mode it exports the role's mobile ratio as a percentage instead. Never copy a `-px` value into CSS.
- **Line-height and letter-spacing values come from the variable name**, not the stored number: `Typography/line-height/130%` → `130%`, `Typography/spacing/-0,3%` → `--typography-spacing-n0_3: -0.003em` (leading `-` → `n`, `.`/`,` → `_`; Figma forbids `.` in names, so decimals use a comma).
- Full method: `docs/ai-prompts/typography.md`.

### Figma-export naming drift (Layout collection)

Some `cssName`s in `tokens.json` differ from the names `tokens.css` and the components actually use. When reading `tokens.json`, translate:

| tokens.json `cssName` | tokens.css / components |
|---|---|
| `--typography-heading-large-*` | `--typography-heading-lg-*` |
| `--typography-heading-medium-*` | `--typography-heading-md-*` |
| `--typography-heading-small-*` | `--typography-heading-sm-*` |
| `--typography-mega-poster-size` | `--typography-heading-2xl-size` |
| `--typography-poster-size` | `--typography-heading-xl-size` |

Since the 2026-11-20 export, the brand (Kensington) composites `--typography-brand-{md,lg,xl}-{size,line-height}` (Layout collection, per mode; `md` since 2026-12-22), the `--typography-font-family-*` set (Typography collection) and `--container-bleeding-edge-padding` (Layout collection) **are in the export**, with values that match `tokens.css`. What a re-export must still not overwrite:

- **`--typography-brand-weight`** (400) — not in Figma at all; exists only in `tokens.css` (gap G14 is about this weight).
- **`--typography-font-family-brand`'s value** — the export says just `Kensington`; `tokens.css` keeps the full stack `'Kensington', 'Bebas Neue', 'Arial Narrow', sans-serif`, because Kensington is not in the repo and Bebas Neue is the public fallback. Likewise `-sans` / `-mono` stay single names, never the system-stack comment the export carries.
- **The hand-written `FONTS` comment block** at the top of `tokens.css` — the only part with a `HAND-MAINTAINED` marker.

Check these by name after every re-export.

**The `figma-only/` group (Layout collection) is never exported** (exporter ≥ 1.3.2): helpers that only make Figma layouts work, e.g. `figma-only/sidebar/width` for the page templates. `pnpm tokens:check` fails if a `--figma-only-*` token reaches an export or `tokens.css`. An export from exporter 1.3.1 would carry it, so update the plugin first. `apps/storybook/.storybook/tier-tokens.ts` maintains the same alias table for the Storybook Tier simulation; update both if the export naming changes.

## Common pitfalls

- **Borders wrap, separators divide** — a border encloses content (cards, inputs, buttons) and is always a **solid** `--color-border-*`; a separator/divider splits content inside a block (accordion rows, list items, section breaks) and is always the **alpha** `--separator-color` → `--color-separator`, so it reads on faded panels, tinted banners and photos alike. Never use a `--color-border-*` for a divider or `--separator-color` for an edge. See `docs/ai-prompts/getting-started.md` → "Borders vs. Separators".
- **No bare `--spacing-{n}` scale** — the only `--spacing-*` tokens are the responsive `--spacing-layout-*` set; a numeric `--spacing-4`-style scale does not exist.
- **Never commit font binaries** — Kensington is proprietary; `packages/tokens/src/fonts/*.woff2` is git-ignored and the `@font-face` lives in a build-generated `dist/fonts/kensington.css`, never in `tokens.css`. See `packages/tokens/src/fonts/README.md`.
- **Dark mode = `<html data-mode="dark">`** — `tokens.css` contains the `[data-mode="dark"]` override block. Never link `dist/foundation/dark.css` (deprecated legacy file, hardcoded hex, no toggle).
- **Avoid `var(--a, 1px 2px)` multi-value fallbacks** in Lit `css` templates — invalid CSS crashes the module.
- **No duplicate `@customElement` registrations** — check existing tag names before adding a new component.
- **TypeScript strict mode** (`noUnusedLocals`, `noUnusedParameters`) — unused imports/params fail the Vite build.
- **Avoid `disabled` unless interaction is structurally impossible** — prefer keeping components active and displaying a `<minis-alert>` or inline message that explains what the user must do first. Only use `disabled` when the action truly cannot be taken (e.g. a locked premium feature). See `docs/ai-prompts/principles.md`.
- **Two responsive mechanisms — don't mix them up**: page-level spacing/typography respond to the *viewport* (media-query-driven tokens in `tokens.css`); components that rearrange their own internals (page-header, card-grid) use *container queries* on their own width. New layout-switching components must use container queries with the breakpoint hardcoded from the `--breakpoint-*` scale + a comment (CSS custom properties cannot be used in `@container`/`@media` conditions). See `docs/ai-prompts/layouts/index.md` → "Two Responsive Mechanisms".
- **`100000px` in `tokens.json` means "full width" (100%)** — Figma cannot mix `%` and `px` in the same variable collection, so unbounded widths are encoded as `100000px`. Always translate to `100%` in CSS. Only actual numeric values (e.g. `752px`, `1240px`) represent real constraints.

## Claude Code plugin (`plugins/minis/`)

One plugin, `minis` (`plugins/minis/`, install docs in its README), distributed only through the Slevomat catalog `slevomat/claude-marketplace` (marketplace `slevomat-ai`, synced by claude.ai for chat, Claude Design and Claude Code): a `git-subdir` entry pointing at `plugins/minis`, pinned to a release tag + sha. **This repo is not a marketplace** — don't add `.claude-plugin/marketplace.json` back, or people get every command twice. Plan 010 has the roster and the decisions.

- **Skill sources live in `plugins/minis/skills/<name>/`**, never in `.claude/skills/`. The folder name is the command (`skills/app` → `/minis:app`): no `minis-` prefix, and **no `name:` in the frontmatter**, so the symlinked project skill keeps its own name.
- `.claude/skills/minis-app`, `minis-figma-docs`, `minis-page-to-figma`, `minis-illustration`, `minis-animate` and `minis-coach` are **symlinks** to the plugin folders (transition names `/minis-app`, `/minis-figma-docs`, `/minis-page-to-figma`, `/minis-illustration`, `/minis-animate`, `/minis-coach`). Never replace them with copies.
- **The design coach** (plan 035) is the plugin's one hooks module: `hooks/hooks.json` (`{ "modules": ["./coach.ts"] }`), `hooks/coach.ts` + `hooks/engine.ts`, state contract `types/index.d.ts`, tests `tests/coach.test.ts` (`claude plugin test plugins/minis`). Its rules are **data** in `skills/coach/rules/<set>.ts`, read by the hook and `/minis:coach`; rule text is quoted from one source (a Figma docs card, a `docs/ai-prompts/` page, or a skill's `SKILL.md` for process rules) — change the source, then the set. Advice only, never `deny`. It needs a current Claude Code: run `claude plugin validate` with one (older CLIs reject the hooks format). The root `tsconfig.json` excludes the plugin's `hooks/`, `tests/`, `types/`.
- Bundled files are referenced as `${CLAUDE_SKILL_DIR}/…` (works both as plugin and project skill). Nothing outside the plugin folder is copied on install, so a skill must not read `../` paths from its own folder; repo files are read from the user's checkout.
- Skill helper scripts live in `skills/<name>/scripts/` and are **excluded from ESLint** (`.eslintignore`): they are pasted into Figma (`use_figma`) or the browser and use globals ESLint doesn't know (`figma`, `__WIDTH__` …). Anything that is real repo code goes elsewhere.
- **Every skill starts with a tool check** ("Step 0" or a check line under the Beta line): it names the tools it needs (shell, Claude in Chrome, Figma) and stops with a how-to-get-there message when they're missing, because the Slevomat catalog also lists the plugin in claude.ai chat and Claude Design. Its frontmatter `description` says "Claude Code only" or what it needs. Keep the README's "Where each command works" table in step.
- A skill that only works in a Mini*S checkout checks for `packages/tokens` + `tokens.json` first and stops with a message elsewhere.
- **Every command is beta** (plugin 0.x): marked in the plugin README, each `SKILL.md` (a `> **Beta.**` line under the H1), README, `docs/ai-prompts/index.md`, the Storybook Skills table and the Figma READ-ME card. Dropping the label is the owner's call, done in all of those at once.
- A new command joins only once its skill works. Add it to the README's command table and the Storybook Vibe Coding Guide → Skills.
- **Release:** bump `version` in `plugins/minis/.claude-plugin/plugin.json` (Claude Code caches by version, so an unbumped change never reaches users), log it in both changelogs under "Plugin", run `claude plugin validate plugins/minis`, commit, then `claude plugin tag plugins/minis` (tag `minis--v<version>`). The owner pushes. **Pushing the tag runs the `marketplace-bump` workflow**, which moves the `minis` entry in `slevomat/claude-marketplace` to `ref` = the tag and `sha` = `git rev-parse 'minis--v<version>^{commit}'` (no `version` field there) and pushes it to the catalog's `main`; that commit is what makes claude.ai re-sync. It refuses (red job, catalog unchanged) unless the tagged commit is on `master`, the tag matches `plugin.json`, the version is newer and the diff is only `ref` + `sha`. Check the job after pushing a tag: **if it is red, nobody gets the release** — do the catalog PR by hand with the ready prompt in `plugins/minis/README.md` → "Catalog step". A merge to `master` alone releases nothing.

## AI-agent docs

Full component references with API tables, token lists, usage examples, and copy-paste prompts:

- `docs/ai-prompts/index.md` — navigation index
- `docs/ai-prompts/getting-started.md` — setup and token reference
- `docs/ai-prompts/principles.md` — design principles (e.g. prefer active over disabled)
- `docs/ai-prompts/typography.md` — type roles, tokens, Figma `-px` / typed-% rules, exporter, production mapping; self-contained, portable
- `docs/ai-prompts/illustrations.md` — the illustration set: when to use one, sizes, the brand cog, motion rules, proposals only (designer approves)
- `docs/ai-prompts/components/button.md`
- `docs/ai-prompts/components/pill-counter.md`
- `docs/ai-prompts/components/icon.md`
- `docs/ai-prompts/components/alert.md`
- `docs/ai-prompts/components/message.md`
- `docs/ai-prompts/components/navigation.md`
- `docs/ai-prompts/components/menu.md`
- `docs/ai-prompts/components/breadcrumbs.md`
- `docs/ai-prompts/components/container.md`
- `docs/ai-prompts/components/sidebar-layout.md`
- `docs/ai-prompts/components/topbar.md`
- `docs/ai-prompts/components/checkbox.md`
- `docs/ai-prompts/components/input.md` — `<minis-input>` + the shared field anatomy (`MinisFormField` base class) every later form control reuses
- `docs/ai-prompts/components/textarea.md` — `<minis-textarea>` on `MinisFormField`: auto-resize, character counter from `maxlength`
- `docs/ai-prompts/components/file-upload.md` — production's multiupload dropzone; the app uploads, the component shows progress
- `docs/ai-prompts/components/select.md` — `<minis-select>`, native select on the field anatomy; options as light-DOM `<option>` children (the phone input reuses it)
- `docs/ai-prompts/components/radio.md`
- `docs/ai-prompts/components/stepper.md` — production's dynamic counter (− number +), subclass of `MinisFormField`
- `docs/ai-prompts/components/phone-input.md` — `<minis-phone-input>`: prefix `<minis-select>` + number under one label; submits `name[prefix]` / `name[number]` like production
- `docs/ai-prompts/components/datepicker.md` — `<minis-datepicker>` (and `<minis-calendar>`): own Lit calendar, popover / full screen, typing `1. 2. 2027`, form value ISO
- `docs/ai-prompts/components/date-range.md` — `<minis-date-range>`: from–to on the same calendar, submits two ISO dates
- `docs/ai-prompts/components/password.md` — `<minis-password>`, own element on `MinisFormField`: show / hide toggle, Caps Lock hint; never puts the value in an event
- `docs/ai-prompts/components/search.md` — `<minis-search>`, the one search field (header / error page / filters merged)
- `docs/ai-prompts/components/autocomplete.md` — `<minis-autocomplete>`, combobox on `MinisFormField` (input or search look): `items` or `load`, free text unless `require-choice`; single choice only
- `docs/ai-prompts/components/action-row.md`
- `docs/ai-prompts/components/badge.md`
- `docs/ai-prompts/components/accordion.md`
- `docs/ai-prompts/components/deal-card.md` — **beta**, with `sale-label.md` and `price-label.md` (Deal Card only — never used on their own)
- `docs/ai-prompts/components/illustration.md` — **beta**, static `<minis-illustration>` (16 pieces, optional brand cog); new pieces only through `/minis:illustration` + the designer
- `docs/ai-prompts/components/promo-card.md` — **beta**, listings only (never carousels)
- `docs/ai-prompts/components/wheel-of-fortune.md` — **placeholder** until the Rive version lands; keep its API stable
