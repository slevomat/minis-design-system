---
id: 037
title: Figma binding audit — find variants that look right but lost their tokens
status: draft
created: 2026-12-16
updated: 2026-12-16
owner: Lexislav
---

# 037 — Figma binding audit

> Asked for by the owner on 2026-12-16, after a review of Figma's article "How to prevent drift in
> your design system" (TJ Pitre, figma.com/blog, 2026-12-03) against Mini*S. The review found Mini*S
> ahead on documentation and agent context, and behind on checks. Plan 011 covers the raw-colour
> check on the code side. This plan covers the Figma side, which no plan covered.

## The problem

The article's main example is a button component set that looks correct but has lost the variable
binding on one variant: its fill is now a raw hex value with the same colour. A visual check passes.
Then the token changes, a mode switches (dark, Gift), or an agent reads the variant through the
Figma MCP and copies the raw value into code. From that point the drift spreads.

Mini*S has nothing that would catch this in the library file (MiniS DS, `mfiAVMWkxiBRGnegjqLMNW`):

- `minis-page-to-figma` audits only its own rebuild frames ("zero unbound colours, zero unstyled
  text outside instances").
- `minis-figma-docs` (`palette-refresh.js`) rebinds only palette swatches on docs cards.
- The design coach (plan 035, backlog B3 "Figma") is meant to read the text of an agent's own
  `use_figma` script. It never sees what is already in the file, nor edits made by hand in Figma.
- `pnpm tokens:check` validates the export: the variables themselves, not whether components use
  them.

So a binding lost in an earlier session, or by a manual detach, stays there until someone notices
by accident.

## Constraints

- **Read-only.** The audit only reports. Fixes are separate Figma writes, made on purpose by a
  person or an agent who reads the report.
- **Every variant, every state**, not only the default one or the visible frame. In the article's
  example the broken variant is a non-default one.
- **Run on request, never in the hook.** A whole-library walk is slow, so it doesn't fit the coach
  hook's rule of fast string checks with no network (035).
- **Rule text from one source.** The rules the audit enforces are already written in CLAUDE.md,
  `figma-docs/SKILL.md` and plan 035 backlog B3: bound variables instead of raw values, text styles
  instead of raw fonts, instances instead of detached copies. The audit quotes them and adds no new
  rules.
- **The docs kit is separate.** `docs/*` variables and `.docs/*` styles belong on docs cards only.
  A docs-kit variable inside a published component is a finding. A raw value on a docs card is not
  a finding for this audit: that is `minis-figma-docs`' job.
- **Fixes follow the docs-card rule.** Fixing a binding is a change to Mini*S in Figma, so it
  updates the component's docs card (changelog row) in the same session, per CLAUDE.md.
- **Heritage values stay as they are** (plan 001). The audit checks that a value is bound. It never
  proposes a different colour.

## What the audit checks

For each published component set, and each variant in it, recursively:

| Check | Finding when |
|---|---|
| Fills and strokes | A solid paint without `boundVariables.color` |
| Effects | A shadow colour, offset or blur that isn't bound or from an effect style |
| Corner radius, stroke weight | A non-zero value without a bound variable |
| Auto-layout padding and gap | A non-zero value without a bound variable |
| Text | Neither a text style nor bound typography variables |
| Nested instances | A frame or group named like a library component instead of an instance (detached copy), or an instance whose main component comes from outside the library |
| Overrides | An instance override that replaces a bound value with a raw one |
| Docs kit leak | A `docs/*` variable or `.docs/*` style inside a published component |
| Primitive bindings (warning) | A colour bound to a ramp primitive (`Color/blue/65`) where a semantic token exists for that role. Whether this counts is open question 2 |

The output is one row per finding: component set, variant (its property values), layer path,
property, current raw value, and the variable that probably belongs there (same resolved value in
the same mode). The last column is only a suggestion, because the article's other warning applies:
one colour can serve two roles that change independently.

## Approach

A read-only Plugin API script, `plugins/minis/skills/coach/scripts/binding-audit.js`, run through
`use_figma`. It takes a scope (one component set, a page, or the whole file) and returns JSON. The
skill turns that JSON into the report.

**Where it runs: `/minis:coach`.** "Review this Figma frame or component" is already the coach's
job, and the coach already has a tool check for the Figma tools. The audit becomes the way the coach
reviews Figma components. The coach hook, after a `use_figma` write to a component set in MiniS DS,
only adds one line suggesting the audit on that set (a `figma-code` detector, as it works today).

**Allowlist.** Intended raw values (for example a transparent fill, a 1 px stroke weight if the
owner allows it, illustration artwork) are listed in
`plugins/minis/skills/coach/rules/figma-bindings.ts` with a reason for each. They are data, as with
every other rule set.

**Baseline.** The first run on the whole library will have findings. They are recorded once, then
either fixed or allowlisted. After that, a run reports only new findings.

### Rejected

- **Visual comparison (screenshots, BackstopJS against Figma).** It passes exactly when a binding is
  lost but the value matches, which is the case this plan exists for.
- **Checking only agent writes (coach backlog B3).** Still worth doing as an early warning, but it
  misses drift that is already in the file and drift caused by manual edits.
- **Fixing bindings automatically.** A raw value can match more than one variable. Picking the wrong
  one is the role confusion the article warns about. A person confirms each fix, or a fix list
  approved in one step.
- **A new `/minis:audit` command.** One more command to learn, and the coach already reviews Figma.

## Phases

- [ ] **Phase 1 — Pilot on the button** (component set `284:5283`), as the article suggests
      ("start with one component"):
      - write `binding-audit.js` with the checks above;
      - test it first on a copy in a scratch file: break one fill binding on a non-default variant
        and detach one nested icon, and check that the audit reports both and nothing else;
      - run it on the real button set, review the findings with the owner, then fix them and update
        the button docs card.
- [ ] **Phase 2 — Rule set and coach wiring.** `rules/figma-bindings.ts` (allowlist, rule text
      with sources), `/minis:coach` runs the audit on a Figma component or page, and the hook
      suggests it after a component-set write. Tests in `tests/coach.test.ts`, then
      `claude plugin validate`.
- [ ] **Phase 3 — Whole library and baseline.** Run on every published component set. Each finding
      is fixed or allowlisted with a reason. Fixes are grouped per component, each with its docs
      card update.
- [ ] **Phase 4 — Docs and release.** Plugin README (what the coach checks in Figma),
      `docs/ai-prompts/index.md`, the Figma READ-ME card, both changelogs under "Plugin", plugin
      version bump.
- [ ] **Phase 5 — Compare with code (later).** For each component, compare the variables a variant
      binds with the custom properties its `*.styles.ts` reads (after the exporter's naming rules:
      no `default` segment, collection name removed). A mismatch means Figma and code describe the
      same state with different tokens. This is the article's step 1, "compare with the code
      component", and it needs the naming table from plan 011 / 012.
- [ ] **Phase 6 — Scheduled run (if possible).** If the REST file endpoint returns `boundVariables`
      on the Professional plan (open question 4), a scheduled job runs the same checks without the
      Figma desktop app and opens an issue for new findings.

## Related plans

- **011 Stylelint "tokens only"**: the same rule on the code side. Its question 1 (fallback policy)
  covers the hex fallbacks in component styles; evidence from 2026-12-16 is recorded there.
- **035 Design coach**: the audit is the coach's way of reviewing Figma components. Backlog B3 stays
  the write-time warning.
- **031 Production page → Figma**: its rebuild audit stays separate (rebuild frames, not the
  library), but it could use this script later.
- **013 Registry**: once it exists, a detached copy can be matched to the registry entry it should
  instantiate.

## Open questions

1. **What may stay raw?** Transparent fills, 1 px strokes, 0 values, illustration artwork, icon
   vectors (icons come from a separate library file). The owner decides the allowlist in phase 1.
2. **Primitive bindings:** is a colour bound to a ramp primitive a finding, a warning, or fine? It
   is bound, so a mode switch works, but it skips the semantic layer the article's "tokens with
   meaning" asks for.
3. **Where the baseline lives:** in the rule set (`figma-bindings.ts`, versioned with the plugin) or
   in this repo next to the reports? A plugin user outside this repo has no repo to write to.
4. **REST on Professional:** does `GET /v1/files/:key/nodes` include `boundVariables` on the
   Professional plan? The variables endpoint is probably Enterprise-only (gap G2 in plan 003), but
   node JSON may still carry the bindings. Not checked yet. Phase 6 depends on it.
5. **Figma's own checks:** does Figma now ship a built-in check for raw values or detached instances
   that works on the Professional plan? If so, the audit should use it or step aside. Not checked.
