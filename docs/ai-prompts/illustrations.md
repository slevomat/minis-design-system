# Illustrations

The Slevomat illustration set: soft, glossy 3D-ish objects (a lightbulb, a bell, a gift…) that
accompany a screen's message — an empty state, an offline screen, a bottom sheet with a key action.
The picture only accompanies; the text and the button carry the message.

- **In code:** [`<minis-illustration>`](./components/illustration.md) (beta) — the 16 library pieces,
  static, with an optional brand cog.
- **In Figma:** MiniS DS, page `↳ Illustrations` (`6486:3063`): the library's main components (each
  the first illustration in its `<Name> – animace` section), their Figma Motion animations and the
  Illustrations docs card. Only the illustration designer (Jiří Klíma) changes the main components.
  The designer's WIP file `9xKbc2sMwDZS1Tq9Thg5zu` stays the working file; `email` is still only there.
- **New pieces and motion:** `/minis:illustration` and `/minis:animate` from the `minis` plugin —
  always as proposals the illustration designer approves (below).
- **Advice while you build:** the design coach (`/minis:coach`, plan 035) checks screens and Figma
  writes against these rules. Its copy of them is `plugins/minis/skills/coach/rules/illustrations.ts`,
  quoted from the Figma card; when a rule changes, change the card, this page and that file together.

---

## When to use one

| Where | Size | Brand cog | Motion (later) |
|---|---|---|---|
| Full screen: empty states, offline, password change, onboarding | 224 | yes | the whole animation |
| Bottom sheet with a key action | 120 | yes | arrival + 1 detail |
| Light bottom sheet (rating) | 96 | yes | arrival + 1 detail |
| Dashboard card | 64 | no | arrival only |

**Don't** put an illustration in list rows or on every card, use several side by side as decoration,
or make one bigger than the text and the button. One illustration per screen.

## The brand cog

The cog is the Slevomat brand shape above a piece. Its colour is the `-95` tint of the
object's main colour (`--color-yellow-95`, `-blue-95`, `-red-95`, `-green-95`).

- **Yes:** full screens, bottom sheets, an illustration standing alone on white or light grey.
- **No:** at 64 and smaller, on colour or photo backgrounds, in rows of illustrations, next to another
  brand object (Badge, checkmark).
- Two versions of every piece: **no background** (400 × 400) and **cog on top** (360 cog above the
  drawing, frame 400 × 457). The centred cog (500 × 500) was dropped on 2026-12-08. The cog never
  moves or pulses.

## The library (16 pieces)

lightbulb · map · compass · heart · heart-blue · coins · suitcase · bell · calendar · gift · lock ·
no-internet · feedback · cart · email · rate-app.

Reuse first. If none fits, a new piece is a proposal — never a quick drawing or a stock picture.

## Motion rules

For when animations land in code (they exist in Figma Motion today):

1. **Once.** Plays on the first view of the screen, then stands still.
2. **No loop** — except while the app is waiting (e.g. for the connection to come back).
3. **Short** — about 1.8 s; the last frame is exactly the static illustration.
4. **Nothing waits** — the button works right away.
5. **Same look** — position, scale, rotation and opacity move; colours and glosses never.
6. **Reduce Motion** — with it on, the finished picture shows straight away.

Don't: bouncing in a loop on an empty screen · confetti outside a reward moment · animating on every
tab switch · moving icons in lists and cards · a spinning or pulsing cog.

## New illustrations: proposals only

There are no Figma branches at Slevomat (Organization plan), and only design-system owners can edit
MiniS DS. So a new or changed illustration is always a **proposal**:

| Who | Where the proposal is drawn |
|---|---|
| Anyone | Their own Figma file, in a section `Illustration proposal — <name>`, next to library neighbours imported for comparison |
| Design-system owners | MiniS DS, page `↳ Illustrations`, section `Illustration proposals` |

The skill ends with a review request: a note on the canvas, a ready Figma comment for the designer, and
(with the user's consent) a GitHub issue. **Only the illustration designer (currently Jiří Klíma)
moves a piece into the library.** Nothing is "approved" or "in the library" before that. Animations
follow the same rule and are always made on a copy, never on the library component.

After approval the piece becomes a library component, and then a `<minis-illustration>` name — see
"Adding a piece" in the [component reference](./components/illustration.md).
