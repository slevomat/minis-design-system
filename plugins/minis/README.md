# `minis` — the Mini*S plugin for Claude Code

Every Mini*S skill as a slash command, in one install. The plugin lives in the design system repo
itself (`plugins/minis/`), so a skill and the tokens and docs it describes always change in the same
commit. It is distributed through the Slevomat plugin catalog
([`slevomat/claude-marketplace`](https://github.com/slevomat/claude-marketplace), marketplace
`slevomat-ai`), whose entry points at this folder pinned to a release tag; claude.ai syncs that
catalog for the whole organisation.

> **Beta.** Every command is beta: it works and has been tested, but its steps and options may still
> change between releases (0.x). Tell the design-system team when something goes wrong.

## Install

**claude.ai chat and Claude Design:** the plugin is in the organisation's Plugins & skills
inventory. Turn it on under Customize if an admin hasn't installed it for you by default. The
commands are built for Claude Code, though: see "Where each command works" below.

**Claude Code** (signed in with your Slevomat claude.ai account):

```bash
claude plugin marketplace add --claudeai claudeai-slevomat-claude-marketplace
claude plugin install minis@claudeai-slevomat-claude-marketplace
```

This reads the catalog through claude.ai, so you need no GitHub access. Start a new session (or run
`/reload-plugins`) and type `/minis:` to see the commands.

## Commands

| Command | Status | For | What it does | Needs |
|---|---|---|---|---|
| `/minis:app` | Beta | Anyone prototyping | Scaffolds an app or prototype on the Mini*S web components, picks the topbar variant, builds the screens from the component docs, checks the result in a browser (desktop, mobile, dark) | A checkout of this repo (the skill offers to clone it), Node 20+, pnpm |
| `/minis:figma-docs` | Beta | Design-system team | Writes and updates the documentation cards in the MiniS DS Figma file from the internal docs kit | Figma MCP, edit access to the MiniS DS file |
| `/minis:page-to-figma` | Beta | Design-system team, designers | Rebuilds a live slevomat.cz page in the MiniS DS Figma file from Mini*S library instances and bound variables (1280 / 768 / 375), with findings cards beside it: what Mini*S is missing, where it conflicts with production. `/minis:page-to-figma / skip-audit` = rebuild only. Read-only on production. Plan 031 | Claude in Chrome connected (the in-app browser can't open slevomat.cz), Figma MCP with edit access to MiniS DS |

You can also just describe the task ("build me an app for refund requests"); Claude picks the skill
from its description. Options go after the command: `/minis:app a refund-requests admin tool`, `/minis:page-to-figma /cestovani skip-audit`.

More commands join one at a time, each only once its skill works. The roster and the candidates are
in [`todo-plans/010-skill-distribution.md`](../../todo-plans/010-skill-distribution.md). Skills that
only work inside a Mini*S checkout (the coming `/minis:token-update`, `/minis:changelog`) check for
one first and stop with a message anywhere else.

## Where each command works

The catalog lists the plugin everywhere, but the commands are built for **Claude Code**. Each one
checks for its tools first; where they're missing, it says what's needed and stops.

| Command | Claude Code | claude.ai chat, code execution on | No shell (chat without code execution, Claude Design) |
|---|---|---|---|
| `/minis:app` | ✔ with a live preview | ✔ builds in a cloud sandbox and returns a zip plus desktop, mobile and dark screenshots; no live preview (tested 2026-12-04) | ✘ explains how to get set up and which components fit |
| `/minis:page-to-figma` | ✔ | ✘ needs Claude in Chrome on the live page | ✘ |
| `/minis:figma-docs` | ✔ | Only with the Figma connector on and edit access to MiniS DS; not tested yet | Same as left; not tested yet |

## Update

The plugin has its own version (`.claude-plugin/plugin.json`). The catalog entry is pinned to a
release tag and its sha, so a merge to `master` releases nothing; people get a new version only
when the catalog entry moves to the new tag. In claude.ai that reaches everyone on the next sync;
in Claude Code:

```
/plugin marketplace update claudeai-slevomat-claude-marketplace
/plugin update minis@claudeai-slevomat-claude-marketplace
/reload-plugins
```

The production (Nette) repo gets Mini*S rules as plain files instead, on its own terms (plan 010,
phase 7).

## Inside this repo: `/minis-app` and friends still work

`.claude/skills/minis-app`, `minis-figma-docs` and `minis-page-to-figma` are symlinks to the plugin's
skill folders, so `/minis-app`, `/minis-figma-docs` and `/minis-page-to-figma` keep working here without
an install. They are transition names: use the `/minis:` ones going forward. Don't copy a skill into
`~/.claude/skills/` any more; a copy goes stale on the first token change.

## Working on the plugin

- A skill is `skills/<name>/SKILL.md`. The **folder name is the command** (`skills/app` →
  `/minis:app`); leave `name:` out of the frontmatter so the symlinked project skill keeps its own
  name. Refer to bundled files as `${CLAUDE_SKILL_DIR}/…`, which works both as a plugin skill and
  through the symlink.
- Try changes without installing: `claude --plugin-dir ./plugins/minis`.
- Check the manifest: `claude plugin validate plugins/minis`.
- Release: bump `version` in `.claude-plugin/plugin.json`, add an entry to `CHANGELOG.md` and the
  Storybook Changelog, commit, then `claude plugin tag plugins/minis` creates the tag
  `minis--v<version>`. Push the commit and the tag. Then open a PR in `slevomat/claude-marketplace`
  that moves the `minis` entry's `ref` to the new tag and `sha` to its commit
  (`git rev-parse 'minis--v<version>^{commit}'`); never add `version` there. That commit is also
  what makes claude.ai re-sync.

## What doesn't ship

The plugin is text and small scripts only. The Kensington typeface is proprietary and is not in this
repo or the plugin; the Slevomat name and marks are not covered by the MIT licence (see
[`NOTICE`](../../NOTICE)).

## Versions

| Version | Date | Commands |
|---|---|---|
| 0.1.0 | 2026-11-26 | `/minis:app`, `/minis:figma-docs`, `/minis:page-to-figma` |
| 0.1.1 | 2026-11-30 | Same commands; each checks for its tools first and stops with a clear message where they're missing (claude.ai chat, Claude Design) |
| 0.1.2 | 2026-12-04 | `/minis:app` also runs in claude.ai chat with code execution (cloud sandbox: zip + screenshots, no live preview); docs table corrected |
