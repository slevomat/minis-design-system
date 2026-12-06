// Design coach (plan 035): run with `claude plugin test plugins/minis`.
// Hooks registered on `on` here sit beneath the plugin and stand for the engine.

import type { On } from 'claude-code';
import { expect, test } from 'claude-code/testing';

const GOOD = `<section class="empty">
  <minis-illustration name="no-internet" size="xl" cog="centred"></minis-illustration>
  <h2>You're offline</h2>
  <minis-button>Try again</minis-button>
</section>`;

const BAD = `<section>
  <minis-illustration name="gift" size="large" cog="centred"></minis-illustration>
  <minis-illustration name="calendar" size="sm" cog="top"></minis-illustration>
</section>
<ul><li><minis-illustration name="bell" size="sm"></minis-illustration></li></ul>
<style>.hero minis-illustration { animation: bob 3s ease infinite; } @keyframes bob { to { transform: translateY(4px) } }</style>`;

type Toasts = string[];

/** The engine beneath: every tool answers, files are read from `files`, toasts are kept. */
const engine = (on: On, files: Record<string, string>, toasts: Toasts) => {
  on('tool.call', () => ({ result: {} }));
  on('fs.read', (_$, e) => {
    const text = files[e.path];
    if (text === undefined) throw new Error(`no file ${e.path}`);
    return { value: text };
  });
  on('ui.toast', (_$, e) => {
    toasts.push(e.text);
    return { value: undefined };
  });
};

test('a clean empty state gets no note and no toast', async ($, on) => {
  const toasts: Toasts = [];
  engine(on, { '/app/empty.html': GOOD }, toasts);

  const ran = await $.tool.call({ tool: 'Write', file_path: '/app/empty.html', content: GOOD });

  expect(ran.context ?? []).toEqual([]);
  expect(toasts).toEqual([]);
});

test('broken illustration rules come back as one note and one toast', async ($, on) => {
  const toasts: Toasts = [];
  engine(on, { '/app/screen.html': BAD }, toasts);

  const ran = await $.tool.call({ tool: 'Write', file_path: '/app/screen.html', content: BAD });
  const note = (ran.context ?? []).join('\n');

  expect(note).toContain('Mini*S design coach');
  expect(note).toContain('One illustration per screen');
  expect(note).toContain('3 × <minis-illustration>');
  expect(note).toContain('size="large"');
  expect(note).toContain('No cog at 64 pt');
  expect(note).toContain('inside <li>');
  expect(note).toContain('Plays once');
  expect(note).toContain('Full animation 1.8 s');
  expect(note).toContain('Reduce Motion');
  expect(note).toContain('/minis:animate');
  expect(toasts.length).toBe(1);
  expect(toasts[0]).toContain('screen.html');
});

test('each rule speaks once per file per session', async ($, on) => {
  const toasts: Toasts = [];
  engine(on, { '/app/screen.html': BAD }, toasts);

  await $.tool.call({ tool: 'Write', file_path: '/app/screen.html', content: BAD });
  const again = await $.tool.call({
    tool: 'Edit',
    file_path: '/app/screen.html',
    old_string: 'gift',
    new_string: 'heart',
  });

  expect(again.context ?? []).toEqual([]);
  expect(toasts.length).toBe(1);
});

test('an edit is judged on the whole file, or on the edit when the file is unreadable', async ($, on) => {
  const toasts: Toasts = [];
  engine(on, {}, toasts);

  const ran = await $.tool.call({
    tool: 'Edit',
    file_path: '/app/card.html',
    old_string: 'x',
    new_string: '<minis-illustration name="coins" size="sm" cog="centred"></minis-illustration>',
  });

  expect((ran.context ?? []).join('\n')).toContain('No cog at 64 pt');
});

test('files that are not about illustrations stay quiet', async ($, on) => {
  const toasts: Toasts = [];
  const css = '.card { animation: spin 3s infinite; }';
  engine(on, { '/app/card.css': css }, toasts);

  const ran = await $.tool.call({ tool: 'Write', file_path: '/app/card.css', content: css });

  expect(ran.context ?? []).toEqual([]);
  expect(toasts).toEqual([]);
});

test('a write to the illustration library in Figma gets the proposal rule', async ($, on) => {
  const toasts: Toasts = [];
  engine(on, {}, toasts);

  const ran = await $.tool.call({
    tool: 'mcp__figma__use_figma',
    fileKey: '9xKbc2sMwDZS1Tq9Thg5zu',
    code: "const n = figma.currentPage.findOne(x => x.name === 'illu / bell'); n.fills = [];",
    description: 'recolour the bell',
  });
  const note = (ran.context ?? []).join('\n');

  expect(note).toContain('always a proposal');
  expect(note).toContain('/minis:illustration');
  expect(toasts.length).toBe(1);
});

test('a refused call gets no note', async ($, on) => {
  const toasts: Toasts = [];
  on('tool.call', () => ({ deny: 'no' }));

  const ran = await $.tool.call({ tool: 'Write', file_path: '/app/screen.html', content: BAD });

  expect(ran.deny).toBe('no');
  expect(toasts).toEqual([]);
});
