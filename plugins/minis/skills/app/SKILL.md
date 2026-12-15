---
description: Scaffold and build an app or prototype with the Mini*S design system — Slevomat web pages, internal tools, dashboards, admin UIs, client-facing apps. Use when the user wants to create, start, or vibe-code a new app, prototype, page, or demo with Mini*S / minis- components, or asks to "make me an app for X" in this design system. Handles project scaffolding, the mandatory topbar + background rules, building the screens from the component docs, and verifying the result in a browser. Needs a shell — best in Claude Code (live preview), also in claude.ai chat with code execution (builds in a cloud sandbox, returns files and screenshots); without a shell it only explains how to get there.
---

# Build an app with Mini*S

> **Beta.** This skill works and has been tested, but its steps and options may still change between plugin releases. Tell the design-system team when something goes wrong.

## Step 0 — Check that you can run it here

This skill runs commands: `git`, `pnpm`, a dev server and a browser. It needs a shell. Look at the tools you have and pick the case:

**A. Claude Code on the user's computer** (a shell plus the Browser pane / preview tools): follow the steps as written.

**B. A shell in a cloud sandbox** (claude.ai chat with code execution, a cloud session): it works, with three differences. Say them to the user before you start:

- The project is built in the sandbox, not on their computer. They get it as a zip plus screenshots, not a live preview. A live preview needs case A.
- Step 3's `.claude/launch.json` and `preview_start` don't exist here. Run the dev server or a static server in the background and do step 5 with a headless browser (e.g. Playwright): screenshots at desktop and 390 px width and in dark mode, and the console.
- The scaffolded page loads Lit from esm.sh, which a sandbox often blocks. That is expected, not a reason to stop: for your own checks, point the browser at a local copy of the same Lit version, and leave the project files unchanged so the page works for the user. Say so in the report.

If cloning from GitHub or `pnpm install` fails for lack of network access, stop there and explain it; don't hand-write the components instead.

**C. No shell at all** (claude.ai chat without code execution, Claude Design and similar): **stop**, and don't start any of the steps below. Tell the user, in their language:

- `/minis:app` needs a shell: Claude Code on their computer (Node 20+ and pnpm), or claude.ai chat with code execution turned on.
- How to get it there: install Claude Code, sign in with their Slevomat claude.ai account, then run `claude plugin marketplace add --claudeai claudeai-slevomat-claude-marketplace` and `claude plugin install minis@claudeai-slevomat-claude-marketplace`.
- What you can do here instead: suggest which Mini*S components and tokens fit their idea, using the docs at https://github.com/slevomat/minis-design-system/tree/master/docs/ai-prompts. Don't write a fake "running" app or claim you checked anything in a browser.

Takes a request like *"an app for handling refund requests"* or *"a landing page for the summer campaign"* from nothing to a running, on-system page.

## Before anything else: two questions you must be able to answer

1. **What is being built?** — this picks the topbar variant, and it is not optional:

   | Building… | `variant` |
   |---|---|
   | A page on the **Slevomat website** (category, campaign, deal, checkout…) | `web` |
   | **Anything else** — internal tool, dashboard, admin, client-facing app, one-off prototype | `vibe-apps` + `app-name="…"` |

2. **What is it called?** — needed for `app-name` on the `vibe-apps` variant and for the project folder.

If the user's request doesn't make both clear, ask once, briefly, then proceed. Don't guess `web` — most requests that name an app are `vibe-apps`.

## Step 1 — Locate the design system

The scaffolder (`pnpm create-prototype`) lives in the Mini*S monorepo, so this skill needs a checkout of it — even when it runs from the `minis` plugin. Find one, in this order:

1. The current directory is the monorepo (`packages/create-minis/` exists) → use it.
2. A checkout the user already has — ask for the path, or look for `~/Projekty/Slevomat/minis-design-system`.
3. None → offer to clone the public repo (ask first; it's a download):

   ```bash
   git clone https://github.com/slevomat/minis-design-system.git ~/minis-design-system
   cd ~/minis-design-system && pnpm install
   ```

Needs Node 20+ and pnpm (`corepack enable` if `pnpm` is missing). In an existing checkout, `git pull` first so the components match the docs this skill sends you to.

## Step 2 — Scaffold

From the monorepo root:

```bash
pnpm build && pnpm create-prototype <target-dir>
```

`pnpm build` is required — the scaffolder copies `dist/` output for tokens, components and icons, and fails if they are missing. Pick a target directory outside the monorepo (e.g. `~/prototypy/<name>`); the command refuses to overwrite an existing folder.

The generated project contains `index.html`, its own `CLAUDE.md`, `public/vendor/` (tokens + components + icons), and a full copy of `docs/ai-prompts/`. **Read the generated `CLAUDE.md` and `docs/ai-prompts/index.md` before writing any markup** — they are the authority on the component API, not your memory.

Then:

```bash
cd <target-dir> && pnpm install
```

## Step 3 — Get it running and visible

Write `.claude/launch.json` in the new project so the dev server runs in the Browser pane (never start it with a plain Bash command):

```json
{
  "version": "0.0.1",
  "configurations": [
    { "name": "prototype", "runtimeExecutable": "pnpm", "runtimeArgs": ["dev"], "port": 5173 }
  ]
}
```

Then `preview_start` with `{name: "prototype"}`. Keep it running while you build — hot reload means you can check each screen as you add it.

## Step 4 — Build the screens

Start from the scaffolded `index.html` (it already has a topbar, navigation and sample content) and replace its body with what the user actually asked for.

**Non-negotiables — check every one before you call the page done:**

| Rule | What it means |
|---|---|
| Background | `body { background: var(--color-background); }` — never `#fff`, `white`, or a hand-picked grey. `--color-surface-primary` is for components *on top of* the page (cards, panels, the band behind the topbar). |
| Topbar | The page opens with `<minis-topbar>` on the variant decided above. Never hand-roll a header bar, never omit it. |
| Main nav | On a **Slevomat web page**, `<minis-navigation variant="main-nav">` goes directly under the topbar — mandatory, and exactly once per page. In-page switching uses `variant="tabs"`. Vibe apps may skip the main nav. |
| Tokens only | Every colour, space, radius and font comes from a `var(--…)` token. A raw hex or px value silently opts out of dark mode and the responsive scale. |
| Sizes | `xs \| sm \| md \| lg \| xl` only — never `small`/`medium`/`large`, which fail silently and fall back to the default size. (Accordion is the one exception: `default \| compact`.) |
| Page header | `<minis-page-header>` is the hero: one per page, first content element, **outside** `<minis-container>` (it is full-bleed and owns its own padding). The topbar, by contrast, goes **inside** the container. Search and filters go **only** in the `controls` slot: a search box in `layout="inspirations"`, category tags in `layout="centric"`. `layout="content-left"` has no controls — never squeeze an input into its other slots. Need search or filters → `inspirations` or `centric`. |
| Width and columns | Pick the width level by page type: `<minis-container>` (wide, 1240px) for browsing pages, `variant="medium"` (1008px) for task pages (cart, login, checkout), `variant="narrow"` (752px) for a text or form column. Main + sidebar = `<minis-sidebar-layout>` (fluid main, 320px sidebar, stacks below 1008px); `sidebar-position="left"` puts the sidebar first. In a vibe app the side is the app's own choice: these apps don't have to copy the Slevomat website's layouts. Only when the page **is** a Slevomat web page (`variant="web"`) follow production: a category listing has its filters on the left (Storybook *Page Templates → Listing*, `docs/ai-prompts/layouts/index.md`). No hand-made 12-column page grid. See `docs/ai-prompts/layouts/index.md`. |
| Borders vs separators | A border encloses (solid `--color-border-*`); a separator divides (alpha `--separator-color`). Never swap them. |
| Avoid `disabled` | Keep controls active and explain what's missing with a `<minis-alert>` or inline message, unless the action is structurally impossible. |
| Dark mode | Comes free from the tokens. Never write per-component dark CSS; `<html data-mode="dark">` is the whole integration. |

Reach for existing components before writing custom markup — check `docs/ai-prompts/components/` in the generated project. Custom CSS is for layout composition, not for rebuilding something that already exists.

## Step 5 — Verify, don't assume

Before reporting done:

- `read_console_messages` and `preview_logs` — no errors.
- `computer {action: "screenshot"}` — the page actually looks right; share it with the user.
- `resize_window` to `mobile` and reload — layout still holds. Note that `<minis-topbar>` has **no mobile variant yet** (see `docs/ai-prompts/components/topbar.md` → Known gaps); don't invent one, and say so if the bar looks cramped.
- Toggle `<html data-mode="dark">` via `javascript_tool` and screenshot — any element that stays stubbornly light is a hardcoded colour you need to replace with a token.

## When the design system itself is missing something

If the app needs a component that doesn't exist (there is no input, select, modal, table or avatar component yet), build it from tokens in the prototype's own CSS, and **tell the user it is prototype-local, not design system** — so it doesn't get mistaken for an on-system pattern later. Don't add components to the monorepo as a side effect of building an app.

## Where this skill comes from

The source is `plugins/minis/skills/app/` in the design system repo — the `minis` Claude Code plugin. Two ways to call it:

- **Anywhere** — the plugin is in the Slevomat catalog on claude.ai. In Claude Code, signed in with a Slevomat claude.ai account, install it once, then use `/minis:app`:

  ```
  claude plugin marketplace add --claudeai claudeai-slevomat-claude-marketplace
  claude plugin install minis@claudeai-slevomat-claude-marketplace
  ```

  Update with `/plugin marketplace update claudeai-slevomat-claude-marketplace`, then `/reload-plugins`.
- **Inside the design system repo** — `/minis-app` keeps working without an install (`.claude/skills/minis-app` is a symlink to the plugin folder). It is the transition name and will go once everyone is on the plugin.

Don't `cp -r` the skill into `~/.claude/skills/` any more: a copy goes stale on the first token change.
