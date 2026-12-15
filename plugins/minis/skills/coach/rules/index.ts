// Every design-coach rule set (plan 035). Add a set: write <id>.ts beside this
// file (shape in schema.ts) and list it here. Order = the order notes appear in.

import { figmaDocs } from './figma-docs';
import { illustrations } from './illustrations';
import type { RuleSet } from './schema';

export const ruleSets: readonly RuleSet[] = [illustrations, figmaDocs];
