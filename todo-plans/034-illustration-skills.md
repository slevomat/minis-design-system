---
id: 034
title: Illustrations and animation — /minis:illustration, /minis:animate and <minis-illustration>
status: draft
created: 2026-12-04
updated: 2026-12-04
owner: unassigned
---

# 034 — Illustrations and animation

## The problem

Slevomat has a set of 16 flat 2.5D illustrations (empty states, offline, password change,
onboarding, bottom sheets) with 1.8 s animations, drawn and animated by the illustration designer
(currently Jiří Klíma) with two Claude skills he wrote: `slevomat-illustration` (drawing) and
`slevomat-illustration-motion` (animation). The skills live on a Google Drive, in Czech, with
Windows-only paths and the designer's own tools; nobody else at Slevomat can use them, and nothing
stops someone from adding an illustration that doesn't match the set.

The rules are documented in the MiniS DS Figma card **Illustrations docs** (`mfiAVMWkxiBRGnegjqLMNW`,
node `6490:1026`): three versions (no background 400 × 400, centred cog 500 × 500, cog on top
400 × 457), in-app sizes 224 / 120 / 96 / 64 pt, cog colour = the `-95` tint of the object's colour,
play once (1.8 s, last frame = static), the cog never moves, Reduce Motion shows the final frame.

Nothing of it exists in code: no component, no assets, no `docs/ai-prompts` page.

## Constraints

- **New or changed illustrations are pull requests, never direct edits.** Claude draws only in a
  *Proposals* section of the illustration file, never in the library, and finishes by asking for
  review: a Figma comment tagging the illustration designer plus a GitHub issue in this repo with
  screenshots and the measurement gates. **Only the designer moves a piece into the library**
  (owner's decision 2026-12-04). Figma branching is not an option: it needs the Organization plan
  and Slevomat is on Professional.
- **The motion STYLE is fixed** (1.8 s, rigid shapes, static cog, three easing curves). The skill
  refuses to change it and says so; only the *action* of a piece changes, and the user always
  describes it — Claude never invents choreography.
- **Colours only from Mini*S tokens** (designer's rule of 2026-11-27).
- **The illustration file is the authority, not the skill text.** Node IDs drift (the library
  section `2765:1654` and the cog components `2888:1487/1494` named in the original skills no longer
  exist on 2026-12-04; the components are in frame `2414:1295` on page *AI Playground*). The skills
  look nodes up by name and treat IDs as "last seen".
- Repo content in English; the skills reply in the user's language and keep Figma layer names
  as they are (`bez pozadi`, `kolo stred`, `kolo nahore`).

## Decided (2026-12-04, owner)

| Question | Decision |
|---|---|
| One skill or two | Two: `/minis:illustration` (drawing) and `/minis:animate` (motion), as the designer split them |
| Where they work | Claude Code and claude.ai chat — anywhere the Figma tools are. `/minis:animate`'s video check needs ffmpeg: Claude Code, or chat with code execution; without a shell it stops before the check and says so |
| Language | Translated to English; Claude answers in the user's language |
| Review flow | Proposals section + Figma comment + GitHub issue; only the designer merges into the library |
| This release | Both skills, `docs/ai-prompts/illustrations.md`, and a **static** `<minis-illustration>` (16 names × 3 versions, sizes 224/120/96/64, cog colour from `--color-{blue,yellow,red,green}-95`). Motion in code comes later |
| Machine-specific parts | Windows ffmpeg path, Pastelka, the designer's `ilustrace-web` build and memory are removed or kept as designer-only notes |
| Design coach | A separate tool (Claude Code mods) that gives users recommendations, including how to use illustrations; asked of the parent session on 2026-12-04, its own plan. It points to these skills and docs, it doesn't copy them |

## Facts gathered (2026-12-04)

- Illustration file `9xKbc2sMwDZS1Tq9Thg5zu`: components in `2414:1295` (page `1741:530`):
  lightbulb `2756:1497`, map `2888:1283`, coins `2888:1496`, compass `2888:1628`, heart `2888:1712`,
  heart blue `2888:1713`, suitcase `2888:1804`, bell `2888:1805`, gift `2888:1806`, calendar
  `2888:1885`, feedback `2888:1886`, cart `2888:1887`, lock `2888:1997`, no internet `2888:1998`,
  email `3129:3056`, rate app `3238:3525`. Four carry a "— clean curves" suffix.
- Animation sections on page `794:1253` (`<Name> – animace`); designer's export frames
  `export/<key>/{bez,stred,nahore}` in section `3255:3204` (some are pre-recolour copies with helper
  layers shown — don't export from them; export from the components).
- Centred-cog offsets of the 400 × 400 drawing inside 500 × 500 (x, y): lightbulb 50,60 · map 50,42 ·
  compass 50,50 · heart / heart blue 50,62 · coins 50,50 · suitcase 50,50 · bell 47,44 · calendar 50,55 ·
  gift 50,46 · lock 58,38 · no internet 50,60 · feedback 50,58 · cart 50,39 · email 50,60 · rate app 50,58.
  Cog on top: cog 360 at x 20 (lock x 12), y 0; drawing at 0,57.
- Cog colour: yellow-95 — lightbulb, compass, coins, bell, lock, email; blue-95 — heart blue,
  suitcase, calendar, no internet, feedback, cart, rate app; red-95 — heart, gift; green-95 — map.
- The yellow `.message` on the Figma card renders in a monospace font (missing `.docs/*` style).

## Phases

- [x] **Phase 0** — Brief read, owner's decisions recorded (this plan).
- [ ] **Phase 1 — Skills.** `plugins/minis/skills/illustration/` and `…/animate/` (English, tool
      check as step 0, Beta line, PR rules, name-based lookup, helper scripts in `scripts/`),
      symlinks `.claude/skills/minis-illustration`, `minis-animate`.
- [ ] **Phase 2 — Docs.** `docs/ai-prompts/illustrations.md` (usage + motion rules); plugin README
      tables; `docs/ai-prompts/index.md`; Storybook Vibe Coding Guide → Skills; Figma READ-ME card.
- [ ] **Phase 3 — `<minis-illustration>` static.** SVGs exported from the 16 components + one cog
      path; `name`, `size`, `cog="none|centred|top"`; Reduce Motion irrelevant until motion lands;
      story, `.figma.ts`, component doc, both changelogs.
- [ ] **Phase 4 — Test** each skill once end to end (a proposal frame drawn and measured; an
      animation exported and checked on a copy).
- [ ] **Phase 5 — Release** plugin 0.2.0, tag, catalog step.
- [ ] **Phase 6 — Motion in code.** Agree an export format with the designer (Lottie or the
      designer's sampled-track JSON), then animate `<minis-illustration>` with
      `prefers-reduced-motion` → last frame.

## Open questions

1. Who besides Jiří Klíma may approve a proposal (holiday cover)?
2. Should the library move into MiniS DS (published), so the cog colour can bind to Mini*S variables
   and docs cards sit next to it?
3. Motion export format for code (phase 6): Lottie (designer exports by hand today) or sampled JSON?
4. The three conflicts the designer left open (short "arrival" versions, cog arriving first,
   colour changes via overlay) — keep as open points inside `/minis:animate` until he decides.
5. Do everyone's Slevomat accounts have edit access to the illustration file's Proposals section?
