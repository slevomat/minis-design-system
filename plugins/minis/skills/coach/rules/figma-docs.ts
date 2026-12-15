// Design-coach rule set: Figma docs cards (keep the MiniS DS docs current).
//
// Source of truth: the figma-docs skill, "Changelog" → "Every change to Mini*S in
// Figma updates its docs card" (plugins/minis/skills/figma-docs/SKILL.md). Rule
// `text` is quoted from it; change the skill first, then this file, and bump `read`.
//
// Data only — see schema.ts. The hook runs `detect`; /minis:coach reads it all.

import { FIGMA_WRITES } from './patterns';
import type { RuleSet } from './schema';

/** The MiniS DS Figma file. */
const MINIS_DS = 'mfiAVMWkxiBRGnegjqLMNW';

export const figmaDocs = {
  id: 'figma-docs',
  title: 'Figma docs cards',
  plan: 'todo-plans/035-design-coach.md',
  sources: [
    {
      label: 'figma-docs skill: Changelog → every change updates its docs card',
      href: 'plugins/minis/skills/figma-docs/SKILL.md',
    },
  ],
  read: '2026-12-11',
  skills: [{ command: '/minis:figma-docs', when: 'updating the docs card after a change in the MiniS DS file' }],
  scope: {
    // Figma only: the code side has its own changelog rules (CLAUDE.md).
    extensions: [],
    markers: [],
    figma: [MINIS_DS],
  },
  rules: [
    {
      id: 'figma-docs/update-card',
      group: 'docs',
      text: 'Every change to Mini*S in Figma updates its docs card, in the same session',
      advice:
        'Before reporting done, update the docs card of every page this change touches (overview, usage, dev notes, a changelog row dated today) with /minis:figma-docs, even if nobody asked for docs. Skip it only for edits to the docs cards themselves.',
      skill: '/minis:figma-docs',
      detect: [{ kind: 'figma', all: [MINIS_DS, FIGMA_WRITES] }],
    },
  ],
} satisfies RuleSet;
