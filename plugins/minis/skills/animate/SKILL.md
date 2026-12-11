---
description: >-
  Animate a Slevomat illustration in Figma Motion in the binding motion STYLE (1.8 s, the last frame is the static illustration, rigid objects, a static brand cog, ease-out / ease-in-out / elastic only) and the in-app usage rules, as a PROPOSAL the illustration designer approves. Use when someone wants to animate an illustration, change or review its animation, make the cog versions of an animation, plan how an illustration arrives in a bottom sheet, or asks about the motion rules for illustrations. The user always says what the animation does; the skill says how things move. Works on a copy in the user's own Figma file (design-system owners: a proposals section in MiniS DS); never edits the illustration library. Drawing is /minis:illustration. Needs the Figma tools; the video check needs a shell with ffmpeg (Claude Code, or claude.ai chat with code execution).
---

# Slevomat illustrations — animation

> **Beta.** This skill works and has been tested, but its steps and options may still change between plugin releases. Tell the design-system team when something goes wrong.

> **Step 0 — check the tools.** It needs the Figma tools (`use_figma`, `get_screenshot`,
> `export_video`). Without them, **stop** and tell the user how to connect Figma: in Claude Code,
> `claude mcp add --transport http figma https://mcp.figma.com/mcp --scope user`; in claude.ai chat or
> Claude Design, turn on the Figma connector. Load `figma:figma-use` **and** `figma:figma-use-motion`
> before any `use_figma` call and pass `skillNames: "figma-use,figma-use-motion"`. The mandatory video
> check (section 7) needs a shell with `ffmpeg` and `curl`: Claude Code, or claude.ai chat with code
> execution. **Without a shell, build the animation but stop before calling it checked**: say the
> video check couldn't run, and hand the user the `export_video` link to watch.

Answer in the language the user writes in. Figma layer and frame names stay as they are
(`bez pozadi`, `kolo nahore`). Every animation has two versions: no background (400 × 400) and the
cog on top (400 × 457). There are no other versions.

Follows on from `/minis:illustration` (drawing). Times and values here were **measured on 15
animations in Figma on 2026-11-27** (14 approved including the sushi set; rate app awaits approval;
the cart has no animation) and taken from the designer's rules presentation.

> ⛔ **The STYLE is binding and doesn't change.** When anyone (the designer included) proposes to
> change the tempo, duration, rigidity, curves or the cog's behaviour, **don't do it — point out that
> it changes the STYLE.** Only a piece's *action* may change. STYLE = how things move, not what they do.

## 1. The proposal rule

There are no Figma branches at Slevomat, so an animation is a **proposal** too, and **only the
illustration designer (currently Jiří Klíma) takes it into the library.** The library's main
components and approved animations live in MiniS DS, page `↳ Illustrations` (`6486:3063`), and only
the illustration designer changes them.

- **Never animate a library component or an approved animation frame.** Work on a copy.
- **Where:** in the **user's own current Figma file** (ask for its link), in a section
  `Animation proposal — <name>`; get an instance of the piece (import it by key, clone one already in
  the file, or ask the user to paste it from MiniS DS — `/minis:illustration`'s
  `references/library.md` → Component keys), place it in a
  new top-level frame `anim / <name> / bez pozadi` (400 × 400) and **detach** it there. A
  **design-system owner** works in MiniS DS (`mfiAVMWkxiBRGnegjqLMNW`), page `↳ Illustrations`
  (`6486:3063`), section `Illustration proposals`. If a write to MiniS DS fails with a permission
  error, the user isn't an owner: use their own file.
- The approved frames in MiniS DS and the designer's WIP file (`9xKbc2sMwDZS1Tq9Thg5zu`) are
  **read-only** for this skill: read the approved frames, export them to video for reference, never
  edit them. The one exception is the illustration
  designer working on their own file at their explicit request.
- End with the review request (section 6, step 8).

## 2. The main rule: play once, then stand still

The illustration only accompanies. The text and the button matter, not the motion. Six rules:

1. **Once.** It plays on the first view of the screen, then stands still.
2. **No loop.** It loops only while the app is waiting (e.g. for the connection to come back).
3. **Short.** See section 4 and open point 1 in section 10.
4. **Nothing waits.** The button works right away; nobody waits for the animation.
5. **Same look.** Position, scale, rotation and opacity move. Colours and glosses never.
6. **Reduce Motion.** With "Reduce Motion" on, the finished picture shows straight away.

**Don't:** bouncing in a loop on an empty screen · confetti and sparkles outside a reward moment ·
animating on every tab switch · moving icons in lists and cards · a spinning or pulsing brand cog ·
an illustration bigger than the text and the button.

## 3. Where and how big

| Where | Size | What moves | Brand cog |
|---|---|---|---|
| Full screen: empty states, offline, password change, onboarding | 224 pt | the whole animation | yes |
| Bottom sheet with a key action | 120 pt | arrival + 1 detail | yes |
| Light bottom sheet (rating) | 96 pt | arrival + 1 detail | yes |
| Dashboard card | 64 pt | arrival only | no |

Cog **yes** on full screens, in bottom sheets, and when the illustration stands alone on white or
light grey. **No** at 64 pt and smaller, on colour or photo backgrounds, in rows of illustrations,
and next to another brand object (checkmark, Badge).

## 4. STYLE — the motion language

Shared by every illustration; measured on the approved frames:

| Thing | Value |
|---|---|
| **Duration** | **1.8 s** (timeline 1.8; last key ≤ 1.8) |
| **Last frame** | looks exactly like the static illustration. Visible parts end at rest; a hidden helper layer (glint, glow) may end elsewhere, and a full turn ends at −360° |
| **First frame** | calm: usually the object stands and the details still have to arrive. Approved exceptions: the suitcase rolls in from the edge, feedback pops from empty, coins start with only the bottom one. Don't start a new animation from an empty canvas without the designer's OK |
| **Start** | the first motion (anticipation) comes at **0.10–0.44 s**, most often around 0.28 s; the main action starts at **0.30–0.48 s** (lightbulb: anticipation from 0.20, jump from 0.36) |
| **End** | the action finishes at 1.25–1.8 s; fill the end with another beat or a small bounce, never a slowed-down fade-out |
| **Brand cog** | **static** in every version, no tracks |
| **Rigidity** | objects are rigid. Body squash typically 0.97–1.03; lock / phone body 0.99–1.01. No jelly, no wobbling bodies. Larger deformation only in approved actions: heart 0.94–1.14, pin 0.94–1.06, map on landing 0.88, Wi-Fi dot 0.92–1.10, gift box height 0.955 |
| **Curves** | only ease-out `(0.23, 1, 0.32, 1)`, ease-in-out `(0.77, 0, 0.175, 1)` and elastic out (amplitude 1, period 0.45). Physical motion (falling coins, bell swing, compass needle) is computed from a formula and written as dense samples |
| **What animates** | translation, rotation, scale, opacity (and `PATH_TRIM` on lines). On parts and their groups, never on the top-level frame |
| **Light and colour** | through an overlay layer whose opacity changes (lighting up, greying, turning gold). Fills and gradients never animate. The one exception in the file: the lightbulb also has stroke-colour tracks |

**Pose-to-pose rhythm:** a short anticipation against the direction of the action → a fast, snappy
ease-out action → a readable pose → follow-through and settle. Typical values:

| Motion | Values from approved animations |
|---|---|
| Anticipation | 0.10–0.18 s; 2–3 px down / rotation −3 to −5° / scale 0.97; ease-in-out |
| Jump and landing | body −8 to −19 px up, landing overshoot +2 to +4 px; light parts more (pin −38, lid −49) |
| Body tilt | ± 4–5°; bell swing −8 to +12° (damped), lid −9 to +6° |
| A part appearing ("pop") | opacity 0 → 1 in 0.06 s, scale **0.3 → 1.08 → 1**, rotation −5 to −8° → 0 |
| Strong pop (badge, stars, dots) | 0.3 → 1.18–1.28 → 1 (bubble dots 0 → 1.23 → 1) |
| Glint | four-point cream star: scale 0 → 1.15 → 0, rotation 0 → −90°, life 0.4–0.5 s |
| A row of identical parts | **0.06–0.08 s** apart (stars, dots), glints 0.05–0.10 s |
| Settle | elastic out on light parts; heavy and mechanical things (lock, slash) a smooth ease-out without oscillation |

The rigidity exceptions above belong to those approved actions. Don't generalise them.

## 5. The user decides what the animation does

> ⛔ **Never invent the action.** Before you start, **always ask the user what the animation should
> do** (designer, 2026-11-27: the user writes the animation and you always ask what it should do). The
> skill says **how** things move (rules and STYLE), not **what** they do. Don't propose a
> choreography, don't pick the object's "natural" action, and don't add parts or effects the user
> didn't ask for.

How to ask: one short question, e.g. *"What should the animation do? What moves, and how?"* You may
offer 2–3 approved animations from [references/choreographies.md](references/choreographies.md) as
inspiration ("jump like the gift, or roll in like the suitcase?"). The decision is theirs. Where the
description leaves something open (the order of parts, whether something appears or is already
visible), ask about that specifically. Before animating, restate the brief in one sentence.

Then carry out the user's description **by the rules below**. If the described action would break the
STYLE (duration, rigidity, cog, curves) or section 2, say so and ask how to proceed.

### Execution rules

**Quality and energy** (designer: a slow lift with a hold is "amateur")
- Fast phases: the main motion takes 0.08–0.16 s. Never 0.3 s of stillness in the middle of an action.
- Wind-up against the direction → swing → overshoot → springy settle for every part that moves.
- What flies, flies on a **parabola** (fast up, slows down, speeds up down), not a smooth glide.
- **A landing is an event:** the part squashes briefly (S_Y 0.90–0.94 and springs back), the ground
  bends 3–5 px and returns, one more small bounce may follow (≈ 20 % of the height).
- Several parts start **staggered** 0.03–0.06 s apart (a wave, not a march).
- Motions are **big and readable**: a part jumps 45–60 px, the lid 49 px above the box, the shackle
  opens 22°. Small 15 px hops read as indecision.
- A secondary part reacts 0.05–0.10 s late (the bell's clapper after the bell, the bow after the lid).

**Believability**
- The motion must be imaginable for the object. Food doesn't do somersaults.
- Add glints, ticks and confetti only when the user asks for them. In the approved animations, ticks
  belong to a metal click (lock), a glint to coin sheen and reward, confetti to the gift.
- Nothing may leave the frame, and nothing may reveal a "hole" under a moving part.

**Measure**
- One main action + at most one secondary beat + a small accent. More is a circus.
- When the user says "boring", add energy or a beat, not length.

**Reference:** before you start, export 2–3 approved animations to video (`export_video` → contact
sheet) to keep the tempo and size of motion. Numbers from tracks aren't enough — a skill written from
numbers alone produced a "really bad" animation.

## 6. Steps

1. **Ask what the animation should do** (section 5) and restate the brief in one sentence. Don't
   start without it.
2. **Never animate the original.** Set up the copy (section 1): instance → detach, inside a top-level
   frame `anim / <name> / bez pozadi`.
3. **Prepare the layers:** moving parts into groups, named (`bell-swing`, `badge-pop`, `lid-pop`). A
   group that rotates or scales becomes a FRAME with `clipsContent = false` and a fixed size, so the
   pivot doesn't drift. Pivot = centre of the bounding box; move it with an invisible rectangle `pivot`.
4. **The frame's rest state = the static illustration.** A part that belongs to the drawing (badge,
   stars) has rest opacity 1, even if it only appears in the animation. Helper layers that aren't in
   the drawing (glints, rays, glow, overlays) have rest opacity 0, so the frame on the canvas looks
   like the drawing.
5. **Set the timeline to 1.8 s** and write the tracks with [scripts/tracks.js](scripts/tracks.js)
   (samples every 0.02 s, linear segments, last key = rest value).
6. **Check on video** (section 7). Fix everything at once, then render again.
7. **Show the video** of every finished version and describe in one sentence what happens.
8. **Hand it in for review** — same as `/minis:illustration` section 14: a review note in the section,
   a ready Figma comment text @-mentioning the illustration designer, and a GitHub issue
   `Animation proposal: <name>` in `slevomat/minis-design-system`, assigned to the illustration designer
   with `--assignee JirkaKlima`, falling back to `--assignee michalstrnadel` (Michal Strnadel) and
   then to no assignee, as there (ask before creating it). Only after
   approval: the cog-on-top version (section 8), and the designer's own export to the web and Lottie.

## 7. Check (mandatory before showing)

`export_video` (`nodeId` = the top-level frame, `fps: 30`, `constraint: {type: 'WIDTH', value: 400}`
— both versions are 400 wide) → download → contact sheets with
[scripts/contact-sheet.sh](scripts/contact-sheet.sh) → look at them. It returns a `downloadUrl`, or a
`jobId` to poll after 10–15 s. Keep the files in a scratch folder.

```bash
curl -s -o anim.mp4 "<downloadUrl>"
bash "${CLAUDE_SKILL_DIR}/scripts/contact-sheet.sh" anim.mp4 ./sheets 0.9 0.5
```

- [ ] Timeline 1.8 s, last key ≤ 1.8.
- [ ] **The last frame = the static illustration** (`last.png` against `get_screenshot` of the
      component at the same width; no leftover glow, shift or rotation).
- [ ] The first frame is calm and readable; nothing flashes at time 0.
- [ ] The first motion comes no earlier than 0.10 s and the main action starts at 0.30–0.48 s.
- [ ] Nothing is clipped by the frame edge; no hole or foreign silhouette under a moving part.
- [ ] The cog stands still. The body doesn't wobble; deformation within section 4.
- [ ] Both versions do the same thing at the same time.
- [ ] Colours and glosses change only through an overlay.
- [ ] Step through the frames around each beat (1/30 s): no jumps, no jolts.
- [ ] The animation does exactly what the user described — nothing more, nothing missing.
- [ ] It has energy: big readable moves, parabolas, landings with a squash, no holds mid-action.
- [ ] No effects (glints, ticks, confetti) the user didn't ask for.

Without a shell, say plainly which of these you couldn't check.

## 8. The two versions

Every animation exists in two frames with **the same action and the same keys**:
`anim / <name> / bez pozadi` 400 × 400 · `… / kolo nahore` 400 × 457. No other version is
built. The cog doesn't move. Build the
no-background version and get it approved, then duplicate it into the cog-on-top frame (duplicating a
frame carries the keyframes), add the cog (copy it from a cog frame; offsets
and colours in [`/minis:illustration` → references/library.md](../illustration/references/library.md)),
and check nothing got clipped.

## 9. In context (bottom sheet)

The container arrives first, then the illustration plays: the illustration's animation starts once
the sheet has landed. In the designer's "Hodnocení" frame (`3280:7361`, work in progress, **not
approved**): dim 0–0.5 s, sheet from the bottom 0–0.6 s with `(0.3, 0.4, 0.1, 1)`, illustration
0.65–2.45 s, timeline 2.6 s. The designer wanted the sheet "smoother" — longer and softer, no jolt at
the start.

## 10. Open points — ask, don't decide

The rules presentation and the approved animations disagree on three things. Until the designer
decides, keep what's approved in Figma and ask about new work:

1. **Duration.** Presentation: "arrival 0.5–0.7 s, at most 0.8 s, reward at most 1.2 s". All 15
   animations in Figma run 1.8 s. → The full animation stays 1.8 s. Short versions ("arrival",
   "arrival + 1 detail") have no approved model yet: propose them within the presentation's limits and
   get them approved.
2. **Cog.** Presentation: "the cog arrives first, the object lands on it". In the approved frames the
   cog stands from the first frame and so, mostly, does the object. → Keep the cog static from time 0
   unless the designer says otherwise. It never spins or pulses.
3. **Colours.** Presentation: "colours and glosses never". Lightbulb (lighting up), Wi-Fi (greying)
   and rate app (stars turning gold) do change colour — through an overlay, the bulb also through
   stroke-colour tracks. → Mention any light or colour change in a new animation to the designer up
   front.

Also open: an elastic settle only for light parts and a smooth stop for mechanical ones (proposed
2026-11-25, not agreed), and what the small version of the motion looks like in a single Lottie file.

## 11. Figma Motion — facts and traps

Verified in the designer's file (last on 2026-11-27).

- **Write with the whole setter** `node.manualKeyframeTracks = {...}`.
  `applyManualKeyframeTrack('OPACITY', …)` with a string fails (the field wants a typed object).
- Fields: `TRANSLATION_X`, `TRANSLATION_Y`, `ROTATION`, `SCALE_X`, `SCALE_Y`, `SCALE_XY` (VECTOR),
  `OPACITY`, `PATH_TRIM_START`, `PATH_TRIM_END`. Stroke-colour tracks are keyed by colour index (a
  different data shape) — don't use them; change colour with an overlay.
- Sparse keys with a curve work too (that's how the lightbulb is built):
  `{ timelinePosition: 0.5, value: { type: 'FLOAT', value: -5 }, easing: { type: 'CUSTOM_CUBIC_BEZIER',
  easingFunctionCubicBezier: { x1: 0.23, y1: 1, x2: 0.32, y2: 1 } } }`. A key's curve applies to the
  segment **from the previous key to this one**. Types used: `LINEAR`, `CUSTOM_CUBIC_BEZIER`, `HOLD`
  (switching drawn poses frame by frame); older frames also have `CUSTOM_SPRING`.
- **Animate only children** of the top-level frame, never the frame itself. `export_video` wants the
  top-level frame.
- **Translation is in the parent's coordinates**, not along a rotated node's axis.
- **The pivot** of rotation and scale is the centre of the node's bounding box. Move it by adding an
  invisible rectangle (`fills = []`) to the group. A group changes its bounding box when its children
  move → turn moving groups into FRAMEs with a fixed size and `clipsContent = false`.
- **A mask** must be the lowest child of the group (index 0, `isMask = true`). `figma.group()` puts it
  on top → after grouping, `g.insertChild(0, mask)` and check by moving it. To reveal a line, the
  content stands still and only the mask moves (`TRANSLATION_X/Y`).
- **Figma doesn't animate gradients.** Lighting up and dimming = an overlay layer with the same shape
  and animated opacity.
- **Don't animate `WIDTH`** or anything that re-runs auto layout (it shifts content).
- Duplicating a frame carries the keyframes. `clone()` inside a group drops the copy on the page —
  after `insertChild`, line it up by `absoluteRenderBounds`.
- Shifting a whole choreography in time: read the tracks, add an offset to `timelinePosition`, write
  them back. **Find the smallest key time first**, so you don't add the offset twice.
- Reading state: `node.timelines` → `[{id, duration}]`; `get_screenshot` shows only the rest state.
- Paper and other flexible things can't bend in Figma Motion; use drawn poses switched with `HOLD`.
