// Regex strings shared by more than one rule set (data, like the sets).

/** A use_figma script that changes the file: assignments, creation, removal, structure. */
export const FIGMA_WRITES = String.raw`\.(fills|strokes|effects|name|characters|opacity|visible|description|layoutSizing\w*|itemSpacing)\s*=[^=]|\bcreate[A-Z]\w*\(|\.(remove|appendChild|insertChild|resize|rescale|clone|detachInstance|swapComponent|setProperties|combineAsVariants|setBoundVariable|setValueForMode)\(|figma\.(group|flatten|union|subtract)\(`;
