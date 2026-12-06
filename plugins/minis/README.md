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
| `/minis:illustration` | Beta | Anyone needing an illustration; the illustration designer | Draws a new piece for the Slevomat illustration set (empty states, offline, onboarding, bottom sheets) so it matches the 16 in the library: contour, light, gloss, Mini*S token palette, size. Measures it against library neighbours and hands it in as a **proposal**: drawn in your own Figma file (design-system owners: a proposals section in MiniS DS), with a ready Figma comment and GitHub issue for the illustration designer, who alone moves it into the library. Plan 034 | Figma MCP or connector, the Slevomat Illustration library enabled in your file |
| `/minis:animate` | Beta | The illustration designer, design-system owners | Animates an illustration in Figma Motion in the fixed style (1.8 s, last frame = the static drawing, rigid shapes, static cog), on a copy, after asking you what it should do; checks it on video and hands it in as a proposal. Plan 034 | Figma MCP or connector; ffmpeg in a shell for the video check |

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
| `/minis:illustration` | ✔ | ✔ with the Figma connector on; the review issue as text unless `gh` is set up; not tested yet | ✔ with the Figma connector on (no shell needed; the issue is handed over as text); not tested yet |
| `/minis:animate` | ✔ | Builds with the Figma connector on; the video check needs ffmpeg in the sandbox; not tested yet | Builds, but stops before the video check and says so |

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

`.claude/skills/minis-app`, `minis-figma-docs`, `minis-page-to-figma`, `minis-illustration` and
`minis-animate` are symlinks to the plugin's skill folders, so `/minis-app`, `/minis-figma-docs`,
`/minis-page-to-figma`, `/minis-illustration` and `/minis-animate` keep working here without an install. They are transition names: use the `/minis:` ones going forward. Don't copy a skill into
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
  `minis--v<version>`. Push the commit and the tag. Then the catalog step below.

### Catalog step: move the pin in `slevomat/claude-marketplace`

Nobody gets a release until the `minis` entry in the Slevomat catalog points at the new tag; that
commit is also what makes claude.ai re-sync. Anyone signed in to Slevomat's Claude (which has access
to the catalog repo) can do it: push the tag first, then paste this prompt there with `<VERSION>`,
the one-line summary and the merge choice filled in.

```text
Release plugin minis <VERSION> in the GitHub repo slevomat/claude-marketplace.

Source: https://github.com/slevomat/minis-design-system.git, tag minis--v<VERSION>.

1. Look up the commit: git ls-remote https://github.com/slevomat/minis-design-system.git 'refs/tags/minis--v<VERSION>^{}'
   (if empty, try 'refs/tags/minis--v<VERSION>' for a lightweight tag).
   If the tag doesn't exist, stop and tell me. Don't guess a sha, and don't use a branch head.
   Check that the commit is on the source repo's master (git merge-base --is-ancestor <sha> origin/master
   in a clone); if it isn't, stop and tell me.
2. In .claude-plugin/marketplace.json, find the "minis" entry and change only
   source.ref → "minis--v<VERSION>" and source.sha → that commit. No "version" field, no other entries.
   Follow the repo's CLAUDE.md. If the README table shows the ref, update it to match.
   Otherwise leave the README alone.
3. Check that the JSON is valid and run `claude plugin validate .`. Show me the diff.
4. Branch chore/minis-<VERSION> off the latest main, commit "minis <VERSION>",
   push, and open a PR to main:
   Title: "minis <VERSION>"
   Body: "<ONE-LINE CHANGE SUMMARY>. Changelog: https://github.com/slevomat/minis-design-system/blob/master/CHANGELOG.md"
5. <Merge it with a merge commit once it's mergeable | Leave it open for me to merge>.
```

After the merge, check in claude.ai → Organization settings → Plugins & skills → Inventory that
`minis` shows the new version (owner role), and run `/plugin update` in Claude Code.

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
| 0.2.0 | 2026-12-06 | New: `/minis:illustration` and `/minis:animate` — illustrations and their animation as proposals the illustration designer approves (users in their own Figma file, design-system owners in MiniS DS) |
