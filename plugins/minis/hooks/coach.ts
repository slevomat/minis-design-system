// Mini*S design coach (plan 035) — the live half, Claude Code only.
//
// After an Edit / Write, or a use_figma call, it runs the rule sets in
// plugins/minis/skills/coach/rules/ on what changed and, when a rule applies,
// attaches a note the agent reads after the tool result (`context`) and shows
// the person one toast. It never blocks and never writes. Each rule speaks once
// per file (or Figma file) per session. /minis:coach is the on-request half.
//
// Early-access API (Claude Code function hooks): if this module fails to load,
// Claude Code skips it and the plugin's skills still load.

import { atom, read, update } from 'claude-code';
import type { EngineInterface, Register } from 'claude-code';

import { ruleSets } from '../skills/coach/rules/index';
import { baseName, noteFor, review, toastFor, type Finding, type Subject } from './engine';

// Change the shape tag when the stored value's form changes (see plugin-authoring → shape).
const said = atom({ plugin: 'minis', key: 'coachSaid' } as const, [], { shape: 'coach-said-1' });

/** Drops what was already said for this place this session, and records the rest. */
const unsaid = async ($: EngineInterface, place: string, findings: Finding[]) => {
  const before = new Set(await read($, said));
  const fresh = findings.filter(f => !before.has(`${place}#${f.rule.id}`));
  if (fresh.length > 0) {
    await update($, said, list => [...list, ...fresh.map(f => `${place}#${f.rule.id}`)].slice(-500));
  }
  return fresh;
};

export const register: Register = on => {
  on('tool.call', { tool: ['Edit', 'Write'] }, async ($, e, next) => {
    const ran = await next(e);
    if (ran.deny !== undefined || ran.isError) return ran;

    // The whole file after the edit, so file-wide rules (one per screen) see it all.
    let text = e.tool === 'Write' ? e.content : e.new_string;
    try {
      text = await $.fs.read(e.file_path);
    } catch {
      // Unreadable here (permissions, a test without a file system): judge the edit alone.
    }

    const subject: Subject = { kind: 'file', path: e.file_path, text };
    const fresh = await unsaid($, e.file_path, review(ruleSets, subject));
    if (fresh.length === 0) return ran;

    const where = baseName(e.file_path);
    $.ui.toast(toastFor(fresh, where));
    return { ...ran, context: [...(ran.context ?? []), noteFor(fresh, where)] };
  }).catch((_$, e, next) => next(e)); // advice only: on any failure, the call's own result stands

  on('tool.call', { tool: /(^|__)use_figma$/ }, async ($, e, next) => {
    const ran = await next(e);
    if (ran.deny !== undefined || ran.isError) return ran;

    const input = e as unknown as { fileKey?: unknown; code?: unknown };
    const fileKey = typeof input.fileKey === 'string' ? input.fileKey : '';
    const code = typeof input.code === 'string' ? input.code : '';
    if (code === '') return ran;

    const fresh = await unsaid($, `figma:${fileKey}`, review(ruleSets, { kind: 'figma', fileKey, code }));
    if (fresh.length === 0) return ran;

    const where = `Figma file ${fileKey || '(unknown)'}`;
    $.ui.toast(toastFor(fresh, 'this Figma change'));
    return { ...ran, context: [...(ran.context ?? []), noteFor(fresh, where)] };
  }).catch((_$, e, next) => next(e));
};
