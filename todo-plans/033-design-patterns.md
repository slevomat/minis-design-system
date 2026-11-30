---
id: 033
title: Design patterns — how to solve a common situation with Mini*S, then /minis:pattern
status: draft
created: 2026-11-30
updated: 2026-11-30
owner: unassigned
---

# 033 — Design patterns

## The problem

Mini*S documents two levels today: **components** (what element we have — `docs/ai-prompts/components/`)
and **layouts** (what a whole page looks like — `docs/ai-prompts/layouts/`, checkout and deal detail).
The level between them is missing: **how to solve a recurring situation** — show a form error, an
empty list, a discount, a destructive confirmation. `docs/ai-prompts/patterns/README.md` exists and
already says what a pattern page should contain, but lists no pattern ("More patterns coming soon…").

Without patterns every person, and every AI session, re-decides the same situations, and the
answers drift: one prototype shows an error as an `alert`, the next as a `message`, a third as red
text. Plan 003's goals ("ready decisions and patterns instead of designing from zero", "one pattern
instead of five similar ones") assume this level exists.

Recipes (plan 023) are not this: a recipe is a component carried into Latte + Stylus for production.
A pattern is a decision about *which* components, in what order, with what copy and behaviour.

## Constraints

- **Grounded, not invented.** Each pattern states how production does it today (findings from
  `/minis:page-to-figma`, plan 031, and the production audit, plan 017) and where Mini*S deliberately
  differs. A pattern copied from a generic UX article without that check doesn't ship.
- **Built only from Mini*S components and tokens.** A pattern that needs something Mini*S lacks
  records the gap instead of hand-rolling it (feeds the registry, plan 013, and contribution, plan 005).
- **Follows the existing principles** (`docs/ai-prompts/principles.md`): active over disabled,
  tokens only, borders wrap / separators divide, abbreviated sizes.
- **Czech copy follows ČSN 01 6910** (typography-czech), and the tone of slevomat.cz.
- **No dark patterns.** Urgency and scarcity patterns (countdowns, "only 3 left") must be true; EU
  consumer law (Omnibus directive, the unfair commercial practices directive, and the DSA's ban on
  dark patterns) forbids fake urgency. The pattern says what may be shown and when it must not.
- **Docs first, skill second.** A skill without written patterns would invent them.

## Approach

### 1. Pattern pages

One file per pattern in `docs/ai-prompts/patterns/`, in the shape the README already defines,
plus:

- When to use it and when not (with the neighbouring pattern to use instead).
- Which Mini*S components, variants and sizes; a copy-paste example.
- Do / don't, each with the reason.
- States: default, loading, empty, error, success where relevant.
- Accessibility (focus, announcements, contrast pairs — plan 022) and copy guidance.
- **Production today**: how slevomat.cz solves it and where it diverges (plan 031 / 017 findings).

Candidate patterns:

| Group | Pattern |
|---|---|
| Feedback | Success / error after an action; `alert` vs `message` vs inline; notifications |
| Content states | Empty state, loading, error, "nothing found" |
| Forms | Validation (when, where, wording), required vs optional, multi-step |
| Destructive actions | Confirm delete / cancel order, undo instead of confirm where possible |
| Lists | Filters and sorting, pagination vs "load more" |
| E-commerce (Slevomat) | Price and discount (original price, %, credits), urgency and scarcity (with the legal limits), cart and checkout steps, payment errors, the voucher after purchase |

### 2. `/minis:pattern` skill

Once the first patterns exist: recommend a pattern for a described situation, build it from
components, or check a prototype against it. Docs-only, so it works fully in claude.ai chat and
Claude Design. Pairs with `/minis:ask` (plan 010 candidate): `ask` answers "which component",
`pattern` answers "how do I solve this situation".

### Rejected

- **Skill first, docs later** — the skill would make patterns up and each answer would differ.
- **Generic UX pattern library copied in** — not grounded in production or Mini*S components.
- **Folding patterns into layouts** — a layout is one page type; a pattern recurs across many.

## Phases

- [ ] **Phase 0 — Pick the first four** with the owner. Proposal: content states, feedback, form
      validation, price and discount.
- [ ] **Phase 1 — Write them** with the production comparison; list the gaps they expose.
- [ ] **Phase 2 — Link them** from the component docs that take part and from `docs/ai-prompts/index.md`.
- [ ] **Phase 3 — `/minis:pattern`** in the plugin (plan 010 roster), beta.
- [ ] **Phase 4 — The rest of the candidate list**, ordered by how often production needs them.

## Open questions

1. Which four patterns first?
2. Who signs off a pattern — the owner alone, or the approval group from plan 020?
3. Do patterns get a Storybook page (a live example per pattern) or stay in `docs/ai-prompts`?
4. Urgency and scarcity: who confirms the legal limits — legal, or product?
5. Do patterns become registry items (plan 013) so usage can be counted?
