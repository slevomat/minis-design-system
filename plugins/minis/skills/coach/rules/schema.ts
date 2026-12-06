// The shape of a design-coach rule set (plan 035).
//
// A rule set is DATA: one file per set in this folder, read by both the coach's
// hooks module (plugins/minis/hooks/coach.ts) and the /minis:coach skill. Keep
// logic out of the set files; a new kind of check is a new `Detector` here plus
// its implementation in plugins/minis/hooks/engine.ts.
//
// Regexes are written as strings (`re`), so the files read the same as JSON and
// the skill can quote them. Flags default to 'i'.

export type Source = {
  /** What the rule text is quoted from, e.g. 'Figma: Illustrations docs card'. */
  label: string;
  /** A link: a Figma URL or a repo-relative docs path. */
  href: string;
};

export type SkillLink = {
  command: string;
  /** When to send the person there, one short phrase. */
  when: string;
};

/**
 * A check the hook can run without judgement. Code detectors read the file's
 * text (after the edit); `path` reads its path; `figma` reads a `use_figma`
 * call as `fileKey + "\n" + code`.
 */
export type Detector =
  /** More than `max` opening tags `<tag` in the file. */
  | { kind: 'tag-count'; tag: string; max: number; where?: AttrFilter }
  /** A tag whose `attr` is set to a value outside `values`. */
  | { kind: 'attr-not-in'; tag: string; attr: string; values: string[] }
  /** A tag matching every `where` filter (e.g. size=sm AND cog≠none). */
  | { kind: 'attr-match'; tag: string; where: AttrFilter[] }
  /** A tag (matching `where`) opened inside one of the `inside` elements. */
  | { kind: 'tag-inside'; tag: string; inside: string[]; where?: AttrFilter }
  /** A tag (matching `where`) with `near` (a regex) within `window` characters. */
  | { kind: 'tag-near'; tag: string; near: string; window: number; where?: AttrFilter }
  /** `re` matches the file's text (and so does `also`, when given). */
  | { kind: 'pattern'; re: string; also?: string; flags?: string }
  /** `when` matches the file's text and `missing` does not. */
  | { kind: 'absent'; when: string; missing: string; flags?: string }
  /** A number captured by `re` (group 1 = number, group 2 = 'ms' | 's') is above `maxMs`. */
  | { kind: 'duration-over'; re: string; maxMs: number; flags?: string }
  /** The file's path matches `re`. */
  | { kind: 'path'; re: string; flags?: string }
  /** Every regex in `all` matches the use_figma call (fileKey + code). */
  | { kind: 'figma'; all: string[]; flags?: string };

/**
 * `attr` compared with `in` / `notIn`. An attribute that is absent counts as
 * `missing` (its default), so `{ attr: 'cog', notIn: ['none'], missing: 'none' }`
 * means "has a cog".
 */
export type AttrFilter = {
  attr: string;
  in?: string[];
  notIn?: string[];
  missing?: string;
};

export type Rule = {
  /** Stable, kebab-case, prefixed with the set: 'illustrations/one-per-screen'. */
  id: string;
  /** A heading the rules group under: 'usage', 'motion', 'proposals'… */
  group: string;
  /** The rule, quoted from the source. Don't paraphrase: change the source first. */
  text: string;
  /** What to do instead, one line, addressed to whoever is building. */
  advice: string;
  /** Where `text` comes from when it isn't the set's first source. */
  source?: Source;
  /** The command that does the work, when there is one. */
  skill?: string;
  /**
   * How the hook spots it. Any one detector matching is a finding. A rule with
   * no detectors is advice-only: /minis:coach reviews it, the hook stays quiet.
   */
  detect?: Detector[];
};

export type RuleSet = {
  /** Kebab-case; also the folder-free name of this file. */
  id: string;
  title: string;
  /** Plan or decision that owns the set. */
  plan: string;
  /** Where the rule text is quoted from. The first one is the source of truth. */
  sources: Source[];
  /** The date the sources were last read and the rules checked against them. */
  read: string;
  skills: SkillLink[];
  /** When the set applies at all. */
  scope: {
    /** File extensions (without the dot) the code detectors run on. */
    extensions: string[];
    /** The set wakes up for a file only if one of these regexes matches its text or path. */
    markers: string[];
    /** The set wakes up for a use_figma call only if one of these matches it. */
    figma: string[];
  };
  rules: Rule[];
};
