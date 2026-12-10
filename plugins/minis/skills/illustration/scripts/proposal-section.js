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
  // The main components live in MiniS DS (page 6486:3063). Importing by key works only once MiniS DS
  // is published with them. Fallbacks: the local main component (when this is that page), then an
  // instance of that piece already in this file (e.g. pasted from MiniS DS, or the docs card). If
  // nothing works, the piece is listed in `failed` — ask the user to paste it from MiniS DS.
  let inst = null, how = '';
  try {
    const comp = await figma.importComponentByKeyAsync(key);
    inst = comp.createInstance(); how = 'imported';
  } catch (e) {
    const local = page.findAllWithCriteria({ types: ['COMPONENT'] }).find(c => c.key === key);
    if (local) { inst = local.createInstance(); how = 'local main component ' + local.id; }
    if (!inst) for (const cand of page.findAllWithCriteria({ types: ['INSTANCE'] })) {
      const mc = await cand.getMainComponentAsync();
      if (mc && mc.key === key) { inst = cand.clone(); how = 'cloned from ' + cand.id;
        if (Math.abs(inst.width - 400) > 0.5) inst.rescale(400 / inst.width); // docs cards show them smaller
        break; }
    }
    if (!inst) failed.push({ key, error: String(e) });
  }
  if (inst) {
    const mc = await inst.getMainComponentAsync();
    section.appendChild(inst);
    inst.x = x; inst.y = row.y + 500; // neighbours sit under the draft row
    inst.name = 'neighbour / ' + (mc ? mc.name : key);
    neighbours.push({ id: inst.id, how }); created.push(inst.id);
    x += 500;
  }
}
const need = Math.max(section.width, x + 100, row.x + 600);
if (section.width < need || section.height < 1100) section.resizeWithoutConstraints(need, Math.max(section.height, 1100));
return { sectionId: section.id, draftSlot: row, neighbours, failed, createdNodeIds: created };
