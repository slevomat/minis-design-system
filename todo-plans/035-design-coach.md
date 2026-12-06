---
id: 035
title: Design coach — Mini*S design advice while you work, in the minis plugin
status: draft
created: 2026-12-06
updated: 2026-12-06
owner: Lexislav
---

# 035 — Design coach

> Asked for by the owner on 2026-12-04 (through the illustrations session, plan 034). **Absorbs plan
> 026** (rules hook, gap G5): the coach is the one in-session hook engine, and 026's token and
> registry rules become one of its rule sets. Rollout phase 3 ("Registry and skills") in plan 003.

## The problem

Mini*S rules live in docs (`docs/ai-prompts/`), Figma docs cards and skills. Nobody reads them at
the moment they matter: when an AI session drops a second illustration onto a screen, puts the
brand cog on a 64 px dashboard card, or loops an animation forever. CI (plans 011, 022) catches
some of it after the fact, and much of design advice (one illustration per screen, the cog next to
a Badge) is not a lint rule at all.

The coach gives that advice **while the person works**, in the session where the change is made, and
in a form the agent can act on.

## Constraints

- **Advice, never a block.** The coach explains; it doesn't refuse an edit (same reason as 026: a
  hook that blocks gets turned off). CI stays the place that blocks.
- **Quiet.** Each rule speaks at most once per file (or Figma file) per session. No message when
  nothing applies.
- **Rules come from one place.** Each rule set is one data file the coach reads; the hook and the
  `/minis:coach` skill read the same file. Its rule text is quoted from the source of truth (a
  Figma docs card, a `docs/ai-prompts/` page), with the source and the date it was read.
- **Point, don't duplicate.** The coach never re-teaches a skill. It names the rule and links the
  command that does the work (`/minis:illustration`, `/minis:animate`, later `/minis:pattern`).
- **Never writes anything.** No edits to the user's files, no Figma writes; it reads the call it
  sees and adds a note.
- **Fast.** The checks are string and attribute matches on the changed text only; no network, no
  model call in the hook.
- **Works where it can, says so where it can't.** The live hook is Claude Code only (the mods API);
  `/minis:coach` is a skill, so it works in claude.ai chat and Claude Design too.
- **Early-access API.** The mods API ("function hooks", Claude Code 2.1.3xx) may change between
  releases. If the hooks module fails to load, Claude Code skips it and the plugin's skills still
  load, so a broken coach never takes the other commands down.

## Decisions (owner, 2026-12-06)

| Question | Answer |
|---|---|
| Surfaces | **Edit hook + toast** (a note the agent reads after the tool result, a short toast for the person) and **`/minis:coach`** on request. **Side panel: later** — a todo in phase 5, not in the first release |
| When it speaks | **After file edits and after Figma writes** (`use_figma`) that touch what a rule set covers; each rule once per file per session; plus anything asked through `/minis:coach` |
| How it ships | **Inside the `minis` plugin** — one install. Hooks module in `plugins/minis/hooks/`, the skill in `plugins/minis/skills/coach/` |
| Plan 026 and 033 | **The coach absorbs 026.** One hook engine; 026's token and registry checks become the coach's `tokens` rule set (still calling 011's Stylelint config and 013's registry, never rules of its own). 033's patterns, 030's layout rules plug in as further rule sets the same way |

## Approach

### Rule sets: data, not code

`plugins/minis/skills/coach/rules/<set>.ts` — one file per rule set, a plain typed object
(`satisfies RuleSet`, the schema in `rules/schema.ts`). TypeScript rather than JSON because the hooks
module may only import `.ts`/`.js` files and the test kit has no file system; the file stays pure data
(no logic), so the skill reads it as text just as well. `rules/index.ts` lists the sets.

A rule set carries:

- `id`, `title`, `source` (Figma file + node, docs page, date read), `skills` it points to;
- `scope`: which files and which Figma calls it looks at (file extensions; a marker such as
  `<minis-illustration`; regexes on `use_figma` code);
- `rules[]`: `id`, `group`, `text` (quoted from the source), `advice` (one line: what to do
  instead), optional `skill`, and `detect` — one of a small vocabulary of detectors the engine
  interprets: `tag-count`, `attr-not-in`, `attr-combo`, `tag-inside`, `pattern`, `path`,
  `figma-code`. A rule with no `detect` is advice-only: `/minis:coach` reviews it, the hook doesn't.

A new set (tokens, patterns, layouts) is a new data file plus, at most, a new detector kind.

### The hook (Claude Code)

`plugins/minis/hooks/coach.ts`, registered in `hooks/hooks.json` (`{ "modules": [...] }`):

1. `tool.call` on `Edit`, `Write`, `MultiEdit`: run the matching sets on the new text (the edit's
   `new_string`, or the whole written file). Then `await next(e)`, and attach the findings as
   `context` on the result — what the model reads after the tool result, the user never sees — and
   show one toast ("Mini*S coach: 2 notes on empty-state.html — the agent has them").
2. `tool.call` on any `…__use_figma` tool: run the sets' `figma-code` detectors on the script.
   Writing into the illustration library file is the strongest one: the proposal rule.
3. `$.state` remembers what was said per file per session, so nothing repeats.
4. `/minis:coach` stays a skill (works outside Claude Code); the hook only mentions it.

### `/minis:coach` (skill, everywhere)

Reviews on request: a file, the current diff, a prototype folder, a Figma frame (with the Figma tools)
or a pasted snippet. Reads every rule set, including advice-only rules the hook can't detect, and
answers grouped by rule set: what's fine, what to change, which command does the work.

### Rejected

- **A separate `minis-coach` plugin** — two installs, and the rule data would have to be shared across
  plugins. The skip-on-failure behaviour makes the early-access risk acceptable inside `minis`.
- **Rules written into the hook code** — they'd drift from the skill and the docs.
- **A model call in the hook** to judge designs — slow, costly, and non-deterministic; judgement is what
  `/minis:coach` is for.
- **Blocking (`deny`)** — see Constraints.
- **Classic settings hooks (`PostToolUse` scripts)** — need a shell script per platform and can't show a
  toast or a panel; the mods API does both and ships inside the plugin.

## First rule set: illustrations

Source of truth: the Figma card **"Illustrations docs"** (MiniS DS `mfiAVMWkxiBRGnegjqLMNW`, node
`6490:1026`, read 2026-12-06), plus `docs/ai-prompts/illustrations.md` for the proposal rule, which
the card doesn't state. Detectable in code: more than one `<minis-illustration>` in a file, a `size`
outside `sm | md | lg | xl`, a cog at `sm`, an illustration inside list rows or cards, a cog next to a
Badge, recolouring / stretching (`filter`, `hue-rotate`, `object-fit`, non-uniform `width`/`height`),
looping or slow motion, motion without `prefers-reduced-motion`, a moving cog, new illustration
assets. In Figma scripts: writing into the illustration library, illustration frames sized off the
224 / 120 / 96 / 64 steps, a cog that animates, animations on a library component.

## Phases

- [x] **Phase 1 — Engine + illustrations set.** *(2026-12-06: `hooks/coach.ts`, `hooks/engine.ts`, `skills/coach/rules/`; 11 tests.)* Schema, detectors, the hooks module, the illustrations
      rule set, `claude plugin test` tests, `claude plugin validate`.
- [x] **Phase 2 — `/minis:coach` skill** reading the same data, with a tool check.
- [x] **Phase 3 — Docs.** *(2026-12-06, minis 0.3.0, including the Figma READ-ME card `6136:146`.)* Plugin README (commands, "Where each command works", how the coach behaves
      and how to turn it off), `docs/ai-prompts/index.md`, the illustrations page, the Storybook Vibe
      Coding Guide → Skills, both changelogs ("Plugin"), plugin version.
- [x] **Phase 4 — Live test** *(2026-12-06, below)* in a Claude Code session: edit a prototype with two illustrations and a cog
      at `sm`, check the note, the toast, and the once-per-file rule; a `use_figma` call on the library.
- [ ] **Phase 5 — Side panel (todo, owner 2026-12-06).** A pane listing this session's notes per file, with
      the rule, the source and the command; opened from `/minis:coach panel` or a toast.
- [ ] **Phase 6 — `tokens` rule set (was plan 026).** Hex colours, px values and fonts outside tokens; a new
      component that the registry already has. Needs 011's config runnable on one file and 013's registry;
      until then a regex-based subset with the same wording 025 settles.
- [ ] **Phase 7 — More sets:** layout (030), patterns (033) once their pages exist.

## Live test (2026-12-06, Claude Code 2.1.335, desktop app)

The plugin was loaded from `plugins/minis` into a running session (mods folder link) and used for real:

- **Write** of an offline screen with two illustrations, `size="large"`, a cog at `sm` and a 3 s infinite
  animation → one note with 7 findings, attached after the tool result. ✔
- **Edit** of the same file → no note (each rule once per file per session). ✔ Adding confetti in a later
  edit → one new note for that rule only. ✔
- **`use_figma`** (read-only, MiniS DS) → the note arrived, so the Figma path is wired. ✔
- **Two false positives found and fixed** (commit after the test, regression tests added): the cog rule
  matched from a `cog=` attribute across the HTML to an unrelated CSS `animation`; and the cog and library
  rules fired on a read-only Figma script. Now: a cog selector or an animated `<minis-illustration>` that
  has a cog; Figma rules need a script that writes.
- **Not seen by Claude:** the toast itself (the person sees it; the hook calls `$.ui.toast` once per noted
  edit, checked in the tests). The owner to confirm how it reads (question 1).
- **Older Claude Code:** the terminal CLI here is 2.1.175; its `claude plugin validate` rejects
  `hooks/hooks.json` (`{ "modules": [...] }`), and it couldn't be run headless to see whether the skills
  still load. Release validation must use a current Claude Code (README, CLAUDE.md).

## Dependencies

- **010** — the plugin and its release steps; **034** — the illustration skills the set points to.
- **026** — absorbed: its constraints and open questions carry over to phase 6.
- **011, 013, 025** — the logic and wording of the `tokens` set; **030, 033** — later sets.

## Open questions

1. **Toast or not in claude.ai/desktop?** The desktop app draws toasts; check that one per edit isn't
   too much in practice (phase 4), else only on the first note per file. *Built: one toast per edit that
   has new notes; the owner to judge it in use.*
2. **Turning it off.** A `userConfig` option (`coach: on | quiet | off`) in the plugin, or is
   uninstalling the plugin enough? Proposed: the option, default `on`.
3. **The proposal rule's source.** The Figma card doesn't state it; it lives in
   `docs/ai-prompts/illustrations.md` and the `/minis:illustration` skill. Add a line to the card so all
   rules have one source?
4. **026's open questions** (Latte parsing, production use, noise, auto-fix) move to phase 6 unchanged.
5. **Minimum Claude Code version.** The hooks module format needs a recent Claude Code (tested 2.1.335;
   2.1.175's validator rejects it). Does an old client still load the plugin's skills? Check on one, and
   say the minimum version in the plugin README.
   **Checked 2026-12-06 on 2.1.175** (`--plugin-dir plugins/minis --debug-file`): it logs
   `Failed to load hooks for minis` / `hook-load-failed`, registers no hooks, and still loads all 6 skills,
   so `/minis:*` commands work and only the live coach is missing. Not checked: whether `/plugin` shows the
   error to the user, and which version first accepts `modules`. The release itself needs a current CLI,
   because `claude plugin validate` and `tag` fail on the old one. Still open: the exact minimum version.
