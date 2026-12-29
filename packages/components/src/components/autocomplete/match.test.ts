import { describe, expect, it } from 'vitest';
import { autocompleteLabels } from './labels.js';
import { exactMatch, fold, highlight, matches } from './match.js';

const bold = (label: string, query: string) =>
  highlight(label, query).map(({ text, match }) => (match ? `[${text}]` : text)).join('');

describe('fold', () => {
  it('drops case and Czech and Slovak diacritics', () => {
    expect(fold('Příliš žluťoučký kůň')).toBe('prilis zlutoucky kun');
    expect(fold('Ľubľana, Štúrovo, vôňa')).toBe('lublana, sturovo, vona');
  });

  it('treats composed and decomposed letters the same', () => {
    expect(fold('Plzeň'.normalize('NFD'))).toBe(fold('Plzeň'.normalize('NFC')));
  });
});

describe('matches', () => {
  it('ignores diacritics on either side', () => {
    expect(matches('Kroměříž', 'kromeriz')).toBe(true);
    expect(matches('Usti nad Labem', 'Ústí')).toBe(true);
  });

  it('needs every typed word at the start of a word', () => {
    expect(matches('Ústí nad Labem', 'lab ust')).toBe(true);
    expect(matches('Ústí nad Labem', 'ust orl')).toBe(false);
    expect(matches('Ústí nad Labem', 'abem')).toBe(false);
    expect(matches('Frýdek-Místek', 'mist')).toBe(true);
  });

  it('finds a word start behind an earlier hit inside a word', () => {
    expect(matches('Nový Vývar', 'v')).toBe(true);
    expect(matches('Oprava Pravá', 'prav')).toBe(true);
  });

  it('matches everything for an empty query', () => {
    expect(matches('Praha', '')).toBe(true);
    expect(matches('Praha', '  - ')).toBe(true);
  });

  it('takes regular expression characters literally', () => {
    expect(matches('Praha', '.*')).toBe(true); // no letters, so no words to match
    expect(matches('Praha (centrum)', '(cen')).toBe(true);
    expect(matches('Praha', 'p.*a')).toBe(false);
  });
});

describe('highlight', () => {
  it('marks the original letters, diacritics included', () => {
    expect(bold('Kroměříž', 'kromer')).toBe('[Kroměř]íž');
    expect(bold('Ústí nad Labem', 'lab ust')).toBe('[Úst]í nad [Lab]em');
  });

  it('keeps combining marks with their letter', () => {
    const label = 'Plzeň'.normalize('NFD');
    expect(bold(label, 'plzen')).toBe(`[${label}]`);
  });

  it('merges overlapping words and always gives the whole label back', () => {
    expect(bold('Praha', 'p praha')).toBe('[P][raha]');
    for (const query of ['', 'x', 'p', 'pr pra praha 1']) {
      expect(highlight('Praha 1 – Staré Město', query).map(part => part.text).join('')).toBe('Praha 1 – Staré Město');
    }
  });

  it('handles characters outside the basic plane', () => {
    expect(bold('🏔 Špindl', 'spi')).toBe('🏔 [Špi]ndl');
  });

  it('returns markup as plain text', () => {
    expect(highlight('<img src=x onerror=alert(1)>', 'img')).toEqual([
      { text: '<', match: false }, { text: 'img', match: true }, { text: ' src=x onerror=alert(1)>', match: false },
    ]);
  });
});

describe('exactMatch', () => {
  const items = [{ label: 'Praha' }, { label: 'Praha 1' }, { label: 'Byšice' }, { label: 'Bysice' }, { label: 'Lhota' }, { label: 'Lhota' }];

  it('accepts a full label regardless of case and diacritics', () => {
    expect(exactMatch(items, ' praha ')).toBe(items[0]);
    expect(exactMatch(items, 'prah')).toBeNull();
    expect(exactMatch(items, '')).toBeNull();
  });

  it('prefers the exact spelling and refuses to guess', () => {
    expect(exactMatch(items, 'Bysice')).toBe(items[3]);
    expect(exactMatch(items, 'bysice')).toBeNull();
    expect(exactMatch(items, 'Lhota')).toBeNull();
  });
});

describe('labels', () => {
  it('uses Czech and Slovak plurals', () => {
    expect([1, 2, 4, 5, 0].map(autocompleteLabels('cs').count)).toEqual(['1 návrh', '2 návrhy', '4 návrhy', '5 návrhů', '0 návrhů']);
    expect(autocompleteLabels('sk-SK').count(5)).toBe('5 návrhov');
    expect(autocompleteLabels('cs', { clear: 'Pryč' }).clear).toBe('Pryč');
  });
});
