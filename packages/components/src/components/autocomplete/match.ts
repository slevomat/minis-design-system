/** Matching and highlighting for `<minis-autocomplete>`. Case, diacritics and punctuation don't matter. */

/** A piece of a label; `match` marks what the person typed */
export interface TextPart {
  text: string;
  match: boolean;
}

/** Plain text plus, for every character of it, where it came from in the original */
interface Folded {
  text: string;
  source: number[];
}

/** Lower case without diacritics. `Kroměříž` and `kromeriz` fold to the same text. */
function foldWithSource(original: string): Folded {
  let text = '';
  const source: number[] = [];
  let index = 0;
  for (const char of original) {
    for (const plain of char.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase()) {
      text += plain;
      for (let unit = 0; unit < plain.length; unit++) source.push(index);
    }
    index += char.length;
  }
  return { text, source };
}

export function fold(text: string): string {
  return foldWithSource(text).text;
}

const isWordChar = (char: string) => /[\p{L}\p{N}]/u.test(char);

function words(query: string): string[] {
  return fold(query).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
}

/** Where `word` starts a word in already folded text, else -1 */
function wordStart(text: string, word: string): number {
  let at = text.indexOf(word);
  while (at > 0 && isWordChar(text[at - 1])) at = text.indexOf(word, at + 1);
  return at;
}

/** Production's rule: every typed word starts some word of the label. An empty query matches all. */
export function matches(label: string, query: string): boolean {
  const text = fold(label);
  return words(query).every(word => wordStart(text, word) >= 0);
}

/** Splits a label so the matched beginnings can be rendered bold, always as text and never as HTML. */
export function highlight(label: string, query: string): TextPart[] {
  const { text, source } = foldWithSource(label);
  const ranges = words(query)
    .map(word => ({ from: wordStart(text, word), length: word.length }))
    .filter(({ from }) => from >= 0)
    .map(({ from, length }) => ({ start: source[from], end: source[from + length] ?? label.length }))
    .sort((a, b) => a.start - b.start);

  const parts: TextPart[] = [];
  let done = 0;
  for (const { start, end } of ranges) {
    if (end <= done) continue;
    const from = Math.max(start, done);
    if (from > done) parts.push({ text: label.slice(done, from), match: false });
    parts.push({ text: label.slice(from, end), match: true });
    done = end;
  }
  if (done < label.length) parts.push({ text: label.slice(done), match: false });
  return parts;
}

/**
 * The one item the typed text names in full, so typing `praha` counts as choosing
 * `Praha`. An exact spelling wins; when several items fit equally, none does.
 */
export function exactMatch<T extends { label: string }>(items: readonly T[], text: string): T | null {
  const typed = text.trim();
  if (!typed) return null;
  const same = items.filter(item => item.label === typed);
  const found = same.length ? same : items.filter(item => fold(item.label) === fold(typed));
  return found.length === 1 ? found[0] : null;
}
