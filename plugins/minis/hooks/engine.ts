// The design coach's checks (plan 035): pure functions, no `$`, so the hook
// stays thin and the tests can drive them directly. Rule sets are data in
// plugins/minis/skills/coach/rules/; this file only knows how to run a Detector.

import type { AttrFilter, Detector, Rule, RuleSet } from '../skills/coach/rules/schema';

export type Finding = {
  set: RuleSet;
  rule: Rule;
  /** What was seen, e.g. '2 × <minis-illustration>'. */
  evidence: string;
};

/** What the hook saw: a file after an edit, or a use_figma call. */
export type Subject =
  | { kind: 'file'; path: string; text: string }
  | { kind: 'figma'; fileKey: string; code: string };

const rx = (source: string, flags = 'i') => new RegExp(source, flags);

const extensionOf = (path: string) => {
  const name = path.split('/').pop() ?? '';
  const dot = name.lastIndexOf('.');
  return dot < 0 ? '' : name.slice(dot + 1).toLowerCase();
};

// ── Tags ─────────────────────────────────────────────────────────────────────

type Tag = { at: number; attrs: Record<string, string>; source: string };

/** Opening tags `<name …>` with their attributes (quoted, unquoted or bare). */
export const findTags = (text: string, name: string): Tag[] => {
  const tags: Tag[] = [];
  const open = rx(`<${name}(?=[\\s>/])([^>]*)>?`, 'gi');
  for (const match of text.matchAll(open)) {
    const attrs: Record<string, string> = {};
    const body = match[1] ?? '';
    for (const a of body.matchAll(/([:@.\w-]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'>]+)))?/g)) {
      const key = (a[1] ?? '').replace(/^[:.]/, '').toLowerCase();
      attrs[key] = a[2] ?? a[3] ?? a[4] ?? '';
    }
    tags.push({ at: match.index ?? 0, attrs, source: match[0] });
  }
  return tags;
};

const passes = (tag: Tag, filter: AttrFilter) => {
  const value = tag.attrs[filter.attr] ?? filter.missing;
  if (value === undefined) return false;
  if (filter.in && !filter.in.includes(value)) return false;
  if (filter.notIn && filter.notIn.includes(value)) return false;
  return true;
};

const matching = (text: string, name: string, where?: AttrFilter | AttrFilter[]) => {
  const filters = where === undefined ? [] : Array.isArray(where) ? where : [where];
  return findTags(text, name).filter(tag => filters.every(f => passes(tag, f)));
};

/** Is position `at` inside an open `<container>` (opened before, not closed yet)? */
const isInside = (text: string, at: number, container: string) => {
  const before = text.slice(0, at);
  const opened = [...before.matchAll(rx(`<${container}(?=[\\s>/])`, 'gi'))].length;
  const closed = [...before.matchAll(rx(`</${container}\\s*>`, 'gi'))].length;
  return opened > closed;
};

const short = (source: string) => (source.length > 80 ? `${source.slice(0, 77)}…` : source);

// ── Detectors ────────────────────────────────────────────────────────────────

/** Runs one detector; answers the evidence, or undefined when it doesn't fire. */
export const detect = (detector: Detector, subject: Subject): string | undefined => {
  if (detector.kind === 'figma') {
    if (subject.kind !== 'figma') return undefined;
    const call = `${subject.fileKey}\n${subject.code}`;
    const isHit = detector.all.every(source => rx(source, detector.flags).test(call));
    return isHit ? 'in this use_figma call' : undefined;
  }
  if (subject.kind !== 'file') return undefined;
  const { path, text } = subject;

  switch (detector.kind) {
    case 'path':
      return rx(detector.re, detector.flags).test(path) ? `file ${path}` : undefined;
    case 'tag-count': {
      const found = matching(text, detector.tag, detector.where);
      return found.length > detector.max ? `${found.length} × <${detector.tag}> in this file` : undefined;
    }
    case 'attr-not-in': {
      const bad = findTags(text, detector.tag).find(tag => {
        const value = tag.attrs[detector.attr];
        // A bound value (`size=${x}`) can't be judged here.
        return value !== undefined && !value.includes('${') && !detector.values.includes(value);
      });
      return bad ? short(bad.source) : undefined;
    }
    case 'attr-match': {
      const hit = matching(text, detector.tag, detector.where)[0];
      return hit ? short(hit.source) : undefined;
    }
    case 'tag-inside': {
      for (const tag of matching(text, detector.tag, detector.where)) {
        const container = detector.inside.find(c => isInside(text, tag.at, c));
        if (container) return `<${detector.tag}> inside <${container}>`;
      }
      return undefined;
    }
    case 'tag-near': {
      const near = rx(detector.near);
      for (const tag of matching(text, detector.tag, detector.where)) {
        const from = Math.max(0, tag.at - detector.window);
        const around = text.slice(from, tag.at + tag.source.length + detector.window);
        if (near.test(around)) return `${short(tag.source)} next to ${detector.near.replace(/\\/g, '')}`;
      }
      return undefined;
    }
    case 'pattern': {
      const m = text.match(rx(detector.re, detector.flags));
      if (!m) return undefined;
      if (detector.also !== undefined && !rx(detector.also, detector.flags).test(text)) return undefined;
      return short(m[0]);
    }
    case 'absent':
      return rx(detector.when, detector.flags).test(text) && !rx(detector.missing, detector.flags).test(text)
        ? 'animation without a reduced-motion fallback'
        : undefined;
    case 'duration-over': {
      for (const m of text.matchAll(rx(detector.re, `${detector.flags ?? 'i'}g`))) {
        const value = Number(m[1]);
        const ms = m[2] === 's' ? value * 1000 : value;
        if (Number.isFinite(ms) && ms > detector.maxMs) return short(m[0]);
      }
      return undefined;
    }
  }
};

// ── Sets ─────────────────────────────────────────────────────────────────────

/** Does the set look at this subject at all? Keeps the hook silent elsewhere. */
export const isInScope = (set: RuleSet, subject: Subject) => {
  if (subject.kind === 'figma') {
    const call = `${subject.fileKey}\n${subject.code}`;
    return set.scope.figma.some(source => rx(source).test(call));
  }
  if (!set.scope.extensions.includes(extensionOf(subject.path))) return false;
  return set.scope.markers.some(source => rx(source).test(subject.text) || rx(source).test(subject.path));
};

/** Every finding for one subject, set by set, rule by rule; one per rule. */
export const review = (sets: readonly RuleSet[], subject: Subject): Finding[] => {
  const findings: Finding[] = [];
  for (const set of sets) {
    if (!isInScope(set, subject)) continue;
    for (const rule of set.rules) {
      for (const detector of rule.detect ?? []) {
        const evidence = detect(detector, subject);
        if (evidence !== undefined) {
          findings.push({ set, rule, evidence });
          break;
        }
      }
    }
  }
  return findings;
};

// ── Wording ──────────────────────────────────────────────────────────────────

/** The note the agent reads after the tool result (the person never sees it). */
export const noteFor = (findings: readonly Finding[], where: string): string => {
  const lines = [`Mini*S design coach — ${findings.length} note${findings.length === 1 ? '' : 's'} on ${where}:`];
  let lastSet = '';
  for (const { set, rule, evidence } of findings) {
    if (set.id !== lastSet) {
      lines.push('', `${set.title} (rules quoted from ${set.sources[0]?.label ?? set.id}, read ${set.read}):`);
      lastSet = set.id;
    }
    lines.push(`• ${rule.text}. Seen: ${evidence}.`);
    lines.push(`  → ${rule.advice}${rule.skill ? ` (${rule.skill})` : ''}`);
  }
  lines.push(
    '',
    'This is advice, not a block. Fix it now if it is clearly unintended; otherwise tell the user in one line which rule you are leaving and why. /minis:coach reviews the whole thing on request.',
  );
  return lines.join('\n');
};

/** The toast the person sees: short, no rule text. */
export const toastFor = (findings: readonly Finding[], where: string) => {
  const sets = [...new Set(findings.map(f => f.set.title.toLowerCase()))].join(', ');
  return `Mini*S coach: ${findings.length} ${sets} note${findings.length === 1 ? '' : 's'} on ${where} — Claude has them`;
};

export const baseName = (path: string) => path.split('/').pop() || path;
