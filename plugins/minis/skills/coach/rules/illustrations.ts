// Design-coach rule set: illustrations (plan 035, first set).
//
// Source of truth: the Figma card "Illustrations docs" in MiniS DS
// (mfiAVMWkxiBRGnegjqLMNW, node 6490:1026). Rule `text` is quoted from it;
// change the card first, then this file, and bump `read`. Rules the card
// doesn't state carry their own `source`.
//
// Data only — see schema.ts. The hook runs `detect`; /minis:coach reads it all.

import type { RuleSet } from './schema';

const CARD = {
  label: 'Figma: Illustrations docs card (MiniS DS)',
  href: 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6490-1026',
};
const DOCS = {
  label: 'docs/ai-prompts/illustrations.md',
  href: 'docs/ai-prompts/illustrations.md',
};

const TAG = 'minis-illustration';
const HAS_COG = { attr: 'cog', notIn: ['none'], missing: 'none' };
/** A use_figma script that changes the file: assignments, creation, removal, structure. */
const WRITES = String.raw`\.(fills|strokes|effects|name|characters|opacity|visible)\s*=[^=]|\bcreate[A-Z]\w*\(|\.(remove|appendChild|insertChild|resize|rescale|clone|detachInstance|swapComponent|setProperties|combineAsVariants)\(|figma\.(group|flatten|union|subtract)\(`;
/** Any animation in the file: CSS, Web Animations API, or a motion library. */
const ANIMATES = String.raw`@keyframes|animation(-name)?\s*:|\.animate\(|lottie|rive`;

export const illustrations = {
  id: 'illustrations',
  title: 'Illustrations',
  plan: 'todo-plans/034-illustration-skills.md',
  sources: [CARD, DOCS],
  read: '2026-12-08',
  skills: [
    { command: '/minis:illustration', when: 'a new or changed illustration (always a proposal)' },
    { command: '/minis:animate', when: 'animating an illustration (on a copy, as a proposal)' },
  ],
  scope: {
    extensions: ['html', 'htm', 'ts', 'tsx', 'js', 'jsx', 'vue', 'svelte', 'astro', 'latte', 'css', 'styl', 'svg'],
    markers: [String.raw`<minis-illustration`, String.raw`minis-illustration`, String.raw`(^|/)illustrations?/`],
    figma: [String.raw`illu /`, String.raw`illustration`, String.raw`ilustrac`, String.raw`kolo nahore`, '9xKbc2sMwDZS1Tq9Thg5zu'],
  },
  rules: [
    // ── Usage ────────────────────────────────────────────────────────────────
    {
      id: 'illustrations/one-per-screen',
      group: 'usage',
      text: 'One illustration per screen, above the text and the button and never bigger than them',
      advice:
        'Keep one illustration on the screen and drop the rest; the heading and the button carry the message. If these are separate screens, split them into separate files or templates.',
      detect: [{ kind: 'tag-count', tag: TAG, max: 1 }],
    },
    {
      id: 'illustrations/sizes',
      group: 'usage',
      text: 'Size in the app: full screen 224 pt · bottom sheet with a key action 120 pt · light bottom sheet 96 pt · dashboard card 64 pt, no cog',
      advice:
        'Use size="xl" (224, full screen), "lg" (120, bottom sheet with a key action), "md" (96, light bottom sheet) or "sm" (64, dashboard card). Any other value falls back to md; --illustration-size is only for a size between the steps.',
      detect: [
        { kind: 'attr-not-in', tag: TAG, attr: 'size', values: ['sm', 'md', 'lg', 'xl'] },
        { kind: 'pattern', re: String.raw`--illustration-size\s*:` },
      ],
    },
    {
      id: 'illustrations/no-cog-small',
      group: 'usage',
      text: 'No cog at 64 pt and smaller, on colour or photo backgrounds, in rows of illustrations or next to another brand object (checkmark, Badge)',
      advice:
        'Set cog="none" here: at 64 px (size="sm"), on a coloured or photo background, in a row of illustrations, or beside a <minis-badge> / checkmark the cog competes with the other brand object.',
      detect: [
        { kind: 'attr-match', tag: TAG, where: [{ attr: 'size', in: ['sm'] }, HAS_COG] },
        { kind: 'tag-near', tag: TAG, where: HAS_COG, near: String.raw`<minis-badge`, window: 400 },
        { kind: 'tag-count', tag: TAG, where: HAS_COG, max: 1 },
      ],
    },
    {
      id: 'illustrations/cog-where',
      group: 'usage',
      text: 'Use the cog on full screens, in bottom sheets and when the illustration stands alone on white or light grey',
      advice: 'Full screens and bottom sheets get cog="top"; a dashboard card gets none.',
    },
    {
      id: 'illustrations/cog-centred-dropped',
      group: 'usage',
      text: 'Two versions of every piece: no background (400 × 400) and cog on top (400 × 457). The centred cog (500 × 500) was dropped on 2026-12-08',
      source: DOCS,
      advice:
        'Use cog="top" (or "none"). cog="centred" is deprecated: it still renders, but as the cog on top. In Figma, use the `kolo nahore` frame, never build a `kolo stred` one.',
      detect: [{ kind: 'attr-match', tag: TAG, where: [{ attr: 'cog', in: ['centred'] }] }],
    },
    {
      id: 'illustrations/not-in-lists',
      group: 'usage',
      text: "Don't put an illustration in list rows or on every card, or use several side by side as decoration",
      source: DOCS,
      advice:
        'Take the illustration out of the row or card. Lists and cards use icons (<minis-icon>); an illustration belongs to an empty state, an offline screen, onboarding or a bottom sheet.',
      detect: [
        {
          kind: 'tag-inside',
          tag: TAG,
          inside: ['li', 'tr', 'minis-action-row', 'minis-deal-card', 'minis-promo-card', 'minis-menu'],
        },
      ],
    },
    {
      id: 'illustrations/no-recolour',
      group: 'usage',
      text: 'Do not recolour, crop or stretch; use the version that fits the layout',
      advice:
        'Remove the filter / crop / non-uniform scaling. Pick the version that fits instead: no background or cog on top, at one of the four sizes.',
      detect: [
        {
          kind: 'pattern',
          re: String.raw`minis-illustration[^{}]*\{[^}]*\b(filter|hue-rotate|object-fit|clip-path|scale[XY]\(|aspect-ratio)`,
        },
        {
          kind: 'pattern',
          re: String.raw`<minis-illustration[^>]*style\s*=\s*["'][^"']*\b(filter|object-fit|clip-path|scale|height\s*:)`,
        },
      ],
    },
    {
      id: 'illustrations/tokens-only',
      group: 'usage',
      text: 'Colours come only from MiniS tokens',
      advice:
        'Set --illustration-cog-color to a token (var(--color-…-95)), and only on a background where the default tint disappears.',
      detect: [{ kind: 'pattern', re: String.raw`--illustration-cog-color\s*:\s*(#|rgb|hsl|oklch|lab|color\()` }],
    },

    // ── Motion ───────────────────────────────────────────────────────────────
    {
      id: 'illustrations/plays-once',
      group: 'motion',
      text: 'Plays once on the first view, then stays still; loops only while the app waits (offline retry)',
      advice:
        'Play the animation once (no `infinite`, iteration count 1). Loop only while the app is actually waiting, e.g. retrying the connection, and stop when it returns.',
      skill: '/minis:animate',
      detect: [
        { kind: 'pattern', re: String.raw`animation[^;{}]*\binfinite\b|animation-iteration-count\s*:\s*(infinite|[2-9])|iterations\s*:\s*(Infinity|[2-9])|\bloop\s*[:=]\s*true` },
      ],
    },
    {
      id: 'illustrations/duration',
      group: 'motion',
      text: 'Full animation 1.8 s; the last frame is the static illustration',
      advice:
        'Keep the whole animation at about 1.8 s and end on the static drawing (animation-fill-mode: forwards on a last keyframe equal to the static state).',
      skill: '/minis:animate',
      detect: [
        { kind: 'duration-over', re: String.raw`animation(?:-duration)?\s*:[^;{}]*?(\d*\.?\d+)(ms|s)\b`, maxMs: 1800 },
        { kind: 'duration-over', re: String.raw`duration\s*:\s*(\d*\.?\d+)()`, maxMs: 1800 },
      ],
    },
    {
      id: 'illustrations/cog-static',
      group: 'motion',
      text: 'The cog never moves, spins or pulses',
      advice:
        'Animate the drawing only; the cog stays exactly where it is, at full opacity, from the first frame. <minis-illustration> moves as a whole, cog included, so don\'t animate an element that has a cog: motion comes to code later, from /minis:animate.',
      skill: '/minis:animate',
      detect: [
        // A CSS rule on a cog selector (`.cog`, `.illustration-cog`…) that animates.
        { kind: 'pattern', re: String.raw`(^|[\s,>}])[.#]?[\w-]*(cog|kolo)[\w-]*\s*\{[^}]*\b(animation|transition)\s*:` },
        // The whole component animates while one of them carries a cog.
        {
          kind: 'pattern',
          re: String.raw`minis-illustration[^{}<>"]*\{[^}]*\b(animation(-name)?|transition)\s*:`,
          // Any cog value but none (the deprecated alias of `top` draws a cog too).
          also: String.raw`<minis-illustration[^>]*\bcog\s*=\s*["']?(?!none\b)[a-z]`,
        },
        // A Figma script that changes a cog while working on motion (reading is fine).
        { kind: 'figma', all: [String.raw`\b(cog|kolo)\b`, String.raw`keyframe|animation|motion|rotat`, WRITES] },
      ],
    },
    {
      id: 'illustrations/rigid-shapes',
      group: 'motion',
      text: 'Only position, scale, rotation and opacity move; shapes stay rigid',
      advice: 'Animate transform and opacity only; colours, glosses and shapes never change.',
      skill: '/minis:animate',
    },
    {
      id: 'illustrations/nothing-waits',
      group: 'motion',
      text: 'Nothing waits for the animation: the button works right away',
      advice: "Don't disable or hide the button until the animation ends; it works from the first frame.",
    },
    {
      id: 'illustrations/reduce-motion',
      group: 'motion',
      text: 'Reduce Motion: show the final frame',
      advice:
        'Add a @media (prefers-reduced-motion: reduce) rule (or check matchMedia) that skips the animation and shows the final, static frame.',
      detect: [{ kind: 'absent', when: ANIMATES, missing: String.raw`prefers-reduced-motion|reducedMotion|reduce-motion` }],
    },
    {
      id: 'illustrations/no-confetti',
      group: 'motion',
      text: 'Confetti and sparkles outside a reward moment',
      advice: 'Keep confetti and sparkles for a real reward (a won prize, a finished purchase); an empty or error state stays calm.',
      detect: [{ kind: 'pattern', re: String.raw`confetti|sparkle` }],
    },
    {
      id: 'illustrations/no-tab-animation',
      group: 'motion',
      text: 'Animating on every tab switch',
      advice: 'Play the animation on the first view of the screen only, not each time a tab or route comes back.',
    },

    // ── Proposals ────────────────────────────────────────────────────────────
    {
      id: 'illustrations/proposals-only',
      group: 'proposals',
      text: 'A new or changed illustration is always a proposal; only the illustration designer moves a piece into the library',
      source: DOCS,
      advice:
        'Draw it as a proposal with /minis:illustration (your own Figma file, or the proposals section in MiniS DS) and hand it to the illustration designer. Nothing is in the library, or in <minis-illustration>, before their approval.',
      skill: '/minis:illustration',
      detect: [
        { kind: 'path', re: String.raw`(^|/)(illustrations?|ilustrace)/.*\.(svg|png|webp|json|lottie|riv)$` },
        { kind: 'path', re: String.raw`illustration-registry\.ts$` },
        // A script that changes something in the illustration library file (reading it is fine).
        { kind: 'figma', all: ['9xKbc2sMwDZS1Tq9Thg5zu', WRITES] },
        // Recolouring or resizing a library piece (`illu / <name>`) in any file.
        { kind: 'figma', all: [String.raw`illu /`, String.raw`\.fills\s*=|\.strokes\s*=|\.resize\(|\.rescale\(`] },
      ],
    },
  ],
} satisfies RuleSet;
