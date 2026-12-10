// IMPORTANT: import from the '/html' subpath — the package root only
// exports the React API and `{ html }` fails `tsc` (TS2614).
import figma, { html } from '@figma/code-connect/html';

// Each library piece is its own component in MiniS DS (mfiAVMWkxiBRGnegjqLMNW, page 6486:3063
// "↳ Illustrations"), the first illustration in its "<Name> – animace" section, with no variant
// properties — so one mapping per piece. The cog-on-top version is a separate frame there, not a
// component; in code it is the `cog` attribute. `email` is not in MiniS yet: it still maps to the
// designer's WIP illustration file (9xKbc2sMwDZS1Tq9Thg5zu, node 3129:3056).

figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-110239', { example: () => html`<minis-illustration name="lightbulb"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-110453', { example: () => html`<minis-illustration name="map"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-111131', { example: () => html`<minis-illustration name="coins"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-110744', { example: () => html`<minis-illustration name="compass"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-110909', { example: () => html`<minis-illustration name="heart"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-111020', { example: () => html`<minis-illustration name="heart-blue"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-111360', { example: () => html`<minis-illustration name="suitcase"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-111521', { example: () => html`<minis-illustration name="bell"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-112269', { example: () => html`<minis-illustration name="gift"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-111711', { example: () => html`<minis-illustration name="calendar"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-112879', { example: () => html`<minis-illustration name="feedback"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-113053', { example: () => html`<minis-illustration name="cart"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-112496', { example: () => html`<minis-illustration name="lock"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-112666', { example: () => html`<minis-illustration name="no-internet"></minis-illustration>` });
figma.connect('https://www.figma.com/design/9xKbc2sMwDZS1Tq9Thg5zu/Illustrations?node-id=3129-3056', { example: () => html`<minis-illustration name="email"></minis-illustration>` });
figma.connect('https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6667-113285', { example: () => html`<minis-illustration name="rate-app"></minis-illustration>` });
