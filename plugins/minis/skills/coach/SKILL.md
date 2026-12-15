---
description: >-
  Mini*S design coach — review a screen, prototype, file, diff, Figma frame or pasted snippet against the Mini*S design rules and say what to keep, what to change and which /minis: command does the work. Rule sets: illustrations (one per screen, sizes 224 / 120 / 96 / 64, the brand cog, motion, proposals only) and Figma docs cards (a change to MiniS DS updates its docs card). Use when someone asks "is this right for Mini*S", "review my empty state / prototype / illustration", "what does Mini*S say about…", wants design advice on what they're building, or asks what a "Mini*S design coach" note meant. In Claude Code the same rules also run live after edits and Figma writes (the coach hook); this command is the full review on request. Works everywhere: reading files needs a shell or file access, Figma frames need the Figma tools; otherwise it reviews what is pasted.
argument-hint: "[file, folder, Figma URL, or what to review]"
---

# Design coach

> **Beta.** This skill works and has been tested, but its steps and options may still change between plugin releases. Tell the design-system team when something goes wrong.

> **Step 0 — check the tools.** Work out what you can read, then say it in one line before the review:
> files and diffs need file access (Claude Code, or claude.ai with code execution); a Figma frame needs
> the Figma tools (`get_metadata`, `get_screenshot`, or `use_figma` for reading); with neither (claude.ai
> chat without code execution, Claude Design) review what the user pastes or describes. Never pretend to
> have looked at something you couldn't open.

Answer in the language the user writes in. Rule text stays as quoted (English), followed by your
explanation in their language.

## The rules: one place

The rules are **data** in `${CLAUDE_SKILL_DIR}/rules/`: `index.ts` lists the rule sets, each set is one
file (`illustrations.ts` …), the shape is in `schema.ts`. Read `index.ts` and every set it lists **before
reviewing** — don't answer from memory, the sets change. Each rule has:

- `text` — the rule, quoted from the set's source (the first of `sources`; for illustrations, the
  Figma "Illustrations docs" card). Quote it, don't paraphrase it.
- `advice` — what to do instead.
- `skill` — the command that does the work, if any. Point to it; never redo what it does.
- `detect` — what the live hook looks for. You don't need it: you review with judgement, including the
  advice-only rules (no `detect`) the hook can't see. Use `detect` to explain a hook note.
- `source` on a rule — when it comes from somewhere other than the set's first source.

The live hook (Claude Code only) runs the same files after each `Edit` / `Write` and each `use_figma`
call, and adds a note headed "Mini*S design coach". When the user asks about such a note, find the rule
by its text, explain it, and say what you'd change.

## 1. Find what to review

From the argument, or ask once:

| Given | Read |
|---|---|
| A file or folder | The files (HTML, TS/TSX, Vue, Svelte, Latte, CSS/Stylus). In a folder, the pages/templates first |
| Nothing, in a repo | `git diff` and new files since the last commit; if empty, ask what to look at |
| A Figma URL or selection | `get_screenshot` + `get_metadata` of the frame; names like `illu / <name>`, cog frames, sizes, Motion |
| A pasted snippet or a description | That text |

Skip `node_modules`, `dist` and lockfiles. Read only; this skill never edits files or Figma.

## 2. Pick the rule sets

A set applies when the material touches its subject (for illustrations: `<minis-illustration>`, an
illustration image, `illu /` layers, a cog, an empty / offline / onboarding screen or bottom sheet that
could carry one; for Figma docs cards: a change to the MiniS DS file — check that the docs card of each
touched page has it). Say which sets you used and which you skipped. If none applies, say so in one line
and stop: there is nothing to coach yet. The sets so far: illustrations, figma-docs. Coming (plan 035): tokens
(was plan 026), layout (plan 030), patterns (plan 033).

## 3. Review

Go rule by rule within each set, group by the set's `group` (usage, motion, proposals). For each rule
that applies, one of:

- **✔ Fine** — say briefly why (only for rules that clearly apply; don't list every rule as fine).
- **✎ Change** — what you saw (file:line or the Figma layer), the quoted rule, what to do, the command.
- **? Can't tell** — what you'd need to see (e.g. the background colour, whether the screen is a bottom
  sheet).

Then judgement the hook can't do: is the illustration really needed, or would the text and button
alone be clearer? Is it the right size for its place (full screen 224, bottom sheet with a key action
120, light bottom sheet 96, dashboard card 64)? Would a library piece fit better than a new one?

## 4. Answer

```
Design coach — <what was reviewed>
Rule sets: illustrations (source: Figma "Illustrations docs", read <date>)

Change
• <quoted rule> — <where>: <what's there>. → <what to do> (<command>)

Fine
• …

Can't tell
• …

Next: <the one most useful step, e.g. "/minis:illustration to propose a new piece">
```

Keep it short: the changes first, at most three "fine" lines. Offer to make the code changes yourself
if you can edit files here, but don't make them until the user says so. A new or changed illustration
is never something you make: it goes through `/minis:illustration` as a proposal the illustration
designer approves (and animation through `/minis:animate`).

## When a rule seems wrong

The rules come from the sources in each set. If the user disagrees with one, or a source and a set
disagree, say so plainly and suggest telling the design-system team; never change a rule set or the
Figma card from this skill.
