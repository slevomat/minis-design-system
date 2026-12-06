// Create (or reuse) the proposal section and import library neighbours beside it — paste into use_figma.
// Replace: __PAGE_ID__ (target page), __SECTION_NAME__ ("Illustration proposal — <name>" in a user's file,
// "Illustration proposals" in MiniS DS), __KEYS__ (array of 2–3 component keys from references/library.md).
// Neighbours are placed as instances, so the library components themselves are never touched.
const page = await figma.getNodeByIdAsync('__PAGE_ID__');
await figma.setCurrentPageAsync(page);
const NAME = '__SECTION_NAME__';
const KEYS = __KEYS__;
let section = page.children.find(n => n.type === 'SECTION' && n.name === NAME);
const created = [];
if (!section) {
  const right = page.children.reduce((m, n) => Math.max(m, n.x + n.width), 0);
  section = figma.createSection();
  section.name = NAME;
  section.x = right + 200; section.y = 0;
  section.resizeWithoutConstraints(2000, 1000);
  created.push(section.id);
}
// Next free slot in the section: drafts go in a row, 100 px apart.
const used = section.children.reduce((m, n) => Math.max(m, n.x + n.width), 0);
const row = { x: used ? used + 100 : 100, y: 100 };
const neighbours = [];
const failed = [];
let x = row.x;
for (const key of KEYS) {
  try {
    const comp = await figma.importComponentByKeyAsync(key);
    const inst = comp.createInstance();
    section.appendChild(inst);
    inst.x = x; inst.y = row.y + 500; // neighbours sit under the draft row
    inst.name = 'neighbour / ' + comp.name;
    neighbours.push(inst.id); created.push(inst.id);
    x += 500;
  } catch (e) {
    failed.push({ key, error: String(e) });
  }
}
const need = Math.max(section.width, x + 100, row.x + 600);
if (section.width < need || section.height < 1100) section.resizeWithoutConstraints(need, Math.max(section.height, 1100));
return { sectionId: section.id, draftSlot: row, neighbours, failed, createdNodeIds: created };
