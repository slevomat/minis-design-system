import type { Meta, StoryObj } from '@storybook/web-components';
import { html } from 'lit';
import './file-upload.js';
import type { MinisFileUpload } from './file-upload.js';

const FIGMA_URL = 'https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-500';

const meta: Meta = {
  title: 'Components/File Upload',
  component: 'minis-file-upload',
  tags: ['autodocs'],
  parameters: {
    docs: {
      description: {
        component: `<p><a href="${FIGMA_URL}" target="_blank" rel="noopener noreferrer" style="display:inline-flex;align-items:center;gap:.35em;font-size:.875em;color:var(--color-text-accent-link,#006eb9);text-decoration:none;border:1px solid currentColor;border-radius:4px;padding:.2em .55em;line-height:1.4">Open in Figma ↗</a></p>
<p>Production's multiupload dropzone (reviews, gift vouchers, point-of-interest gallery) as a component: a dashed area that opens the file picker on click and takes files dragged onto it, then a thumbnail grid with a progress overlay and a remove button per file.</p>
<ul>
  <li><strong>The component never uploads.</strong> It validates <code>accept</code>, <code>max-size</code>, <code>max-files</code> and duplicates, then fires <code>files-added</code>. The app uploads and reports back with <code>setProgress(file, %)</code>, <code>setDone(file)</code>, <code>setError(file, message)</code>.</li>
  <li><strong>In a form</strong> (<code>name</code> set) it submits the files like <code>&lt;input type="file" multiple&gt;</code>, resets with the form and supports <code>required</code>.</li>
  <li>The layout follows the component's own width: 3 thumbnails per row, 4 from 408px, 6 and the tall "desktop" dropzone from 600px.</li>
</ul>`,
      },
    },
  },
  argTypes: {
    multiple: { control: 'boolean', description: 'Allow more than one file' },
    accept: { control: 'text', description: 'Accepted types, as on `<input type="file">`' },
    'max-files': { control: 'number', description: 'Maximum number of files' },
    'max-size': { control: 'number', description: 'Maximum size of one file, in bytes' },
    disabled: { control: 'boolean' },
    label: { control: 'text', description: 'Bold action text' },
    'long-label': { control: 'text', description: 'Full title from 600px; `{action}` = label' },
    'drop-label': { control: 'text', description: 'Text shown while dragging files over' },
  },
};

export default meta;
type Story = StoryObj;

// ─── Helpers ──────────────────────────────────────────────────────────────────

/** A small coloured PNG, so stories have real image thumbnails without network. */
const makeImage = (name: string, hue: number): Promise<File> => new Promise(resolve => {
  const canvas = document.createElement('canvas');
  canvas.width = 160;
  canvas.height = 160;
  const ctx = canvas.getContext('2d')!;
  const g = ctx.createLinearGradient(0, 0, 160, 160);
  g.addColorStop(0, `hsl(${hue} 70% 65%)`);
  g.addColorStop(1, `hsl(${(hue + 50) % 360} 70% 40%)`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 160, 160);
  ctx.fillStyle = 'rgb(255 255 255 / .85)';
  ctx.beginPath();
  ctx.arc(110, 50, 18, 0, Math.PI * 2);
  ctx.fill();
  ctx.beginPath();
  ctx.moveTo(0, 160);
  ctx.lineTo(60, 80);
  ctx.lineTo(110, 160);
  ctx.fill();
  canvas.toBlob(blob => resolve(new File([blob!], name, { type: 'image/png', lastModified: hue })), 'image/png');
});

/** Simulated transport: what an app does on `files-added`. */
const simulateUpload = (e: CustomEvent<{ files: File[] }>) => {
  const el = e.currentTarget as MinisFileUpload;
  e.detail.files.forEach((file, i) => {
    let progress = 0;
    window.setTimeout(() => {
      const timer = window.setInterval(() => {
        if (!el.files.includes(file)) return window.clearInterval(timer);
        progress += 7 + Math.random() * 12;
        if (file.name.includes('fail') && progress > 40) {
          window.clearInterval(timer);
          el.setError(file, `Uploading "${file.name}" failed.`);
          return;
        }
        el.setProgress(file, Math.min(progress, 99));
        if (progress >= 100) {
          window.clearInterval(timer);
          el.setDone(file);
        }
      }, 250);
    }, 600 + i * 400);
  });
};

/** Fills a component with files and fixed states once it is in the DOM. */
const seed = (id: string, build: (el: MinisFileUpload) => Promise<void>) => {
  window.setTimeout(async () => {
    const el = document.getElementById(id) as (MinisFileUpload & { _seeded?: boolean }) | null;
    if (!el || el._seeded) return;
    el._seeded = true;
    await build(el);
  });
};

const hint = html`<span slot="hint">Maximum 6 photos<br>Allowed formats: PNG, JPG, HEIC, WEBP</span>`;

// ─── Playground ───────────────────────────────────────────────────────────────

export const Playground: Story = {
  args: {
    multiple: true,
    accept: 'image/jpeg,image/png,image/heic,image/webp',
    'max-files': 6,
    'max-size': 10 * 1024 * 1024,
    disabled: false,
    label: 'Click to upload photos',
    'long-label': '{action} or drag them here with the mouse.',
    'drop-label': 'If your mouse is carrying something, let it drop it here.',
  },
  render: (args) => html`
    <minis-file-upload
      ?multiple=${args.multiple}
      accept=${args.accept}
      max-files=${args['max-files']}
      max-size=${args['max-size']}
      ?disabled=${args.disabled}
      label=${args.label}
      long-label=${args['long-label']}
      drop-label=${args['drop-label']}
      @files-added=${simulateUpload}
    >
      ${hint}
      <span slot="limit">Thank you! You have added the maximum number of photos.</span>
    </minis-file-upload>
    <p style="font: 13px/1.4 var(--typography-font-family-sans); color: var(--color-text-secondary)">
      Pick or drop images — the story simulates the upload. A file whose name contains "fail" fails at 40 %.
    </p>
  `,
};

// ─── States ───────────────────────────────────────────────────────────────────

export const Default: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-file-upload multiple accept="image/*" max-files="6" label="Click to upload photos"
      long-label="{action} or drag them here with the mouse.">
      ${hint}
    </minis-file-upload>
  `,
};

export const DragOver: Story = {
  name: 'Drag-over',
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-file-upload multiple dragging label="Click to upload photos"
      drop-label="If your mouse is carrying something, let it drop it here.">
      ${hint}
    </minis-file-upload>
  `,
};

export const Uploading: Story = {
  name: 'With files — uploading',
  parameters: { controls: { disable: true } },
  render: () => {
    seed('fu-uploading', async el => {
      const files = await Promise.all([makeImage('beach.png', 190), makeImage('hotel.png', 30), makeImage('pool.png', 210), makeImage('dinner.png', 340)]);
      el.addFiles([...files, new File(['%PDF'], 'voucher.pdf', { type: 'application/pdf' })]);
      el.setDone(files[0]);
      el.setProgress(files[1], 65);
      el.setProgress(files[2], 12);
    });
    return html`
      <minis-file-upload id="fu-uploading" multiple max-files="6" label="Click to upload photos"
        long-label="{action} or drag them here with the mouse.">
        ${hint}
      </minis-file-upload>
    `;
  },
};

export const ErrorState: Story = {
  name: 'Error',
  parameters: { controls: { disable: true } },
  render: () => {
    seed('fu-error', async el => {
      const files = await Promise.all([makeImage('beach.png', 190), makeImage('broken.png', 0)]);
      el.addFiles(files);
      el.setDone(files[0]);
      el.setError(files[1], 'Uploading "broken.png" failed.');
      el.addFiles([new File(['x'.repeat(2048)], 'notes.txt', { type: 'text/plain' })]);
    });
    return html`
      <minis-file-upload id="fu-error" multiple accept="image/*" max-files="6" label="Click to upload photos"
        long-label="{action} or drag them here with the mouse.">
        ${hint}
      </minis-file-upload>
    `;
  },
};

export const Single: Story = {
  name: 'Single file',
  parameters: { controls: { disable: true } },
  render: () => {
    seed('fu-single', async el => {
      const file = await makeImage('cover.png', 120);
      el.addFiles([file]);
      el.setDone(file);
    });
    return html`
      <div style="display: grid; gap: 24px;">
        <minis-file-upload accept="image/*" label="Upload a photo" long-label="{action} or drag it here.">
          <span slot="hint">One photo, PNG or JPG</span>
        </minis-file-upload>
        <minis-file-upload id="fu-single" accept="image/*" label="Upload a photo"></minis-file-upload>
      </div>
    `;
  },
};

export const Full: Story = {
  name: 'Limit reached',
  parameters: { controls: { disable: true } },
  render: () => {
    seed('fu-full', async el => {
      const files = await Promise.all([makeImage('a.png', 20), makeImage('b.png', 200)]);
      el.addFiles(files);
      files.forEach(f => el.setDone(f));
    });
    return html`
      <minis-file-upload id="fu-full" multiple max-files="2" label="Click to upload photos">
        <span slot="hint">Maximum 2 photos</span>
        <span slot="limit">Thank you! You have added the maximum number of photos.</span>
      </minis-file-upload>
    `;
  },
};

export const Disabled: Story = {
  parameters: { controls: { disable: true } },
  render: () => html`
    <minis-file-upload multiple disabled label="Click to upload photos">${hint}</minis-file-upload>
  `,
};

export const Narrow: Story = {
  name: 'Narrow (mobile)',
  parameters: { controls: { disable: true } },
  render: () => {
    seed('fu-narrow', async el => {
      const files = await Promise.all([makeImage('a.png', 20), makeImage('b.png', 200), makeImage('c.png', 280), makeImage('d.png', 90)]);
      el.addFiles(files);
      files.slice(0, 3).forEach(f => el.setDone(f));
      el.setProgress(files[3], 40);
    });
    return html`
      <div style="max-width: 375px;">
        <minis-file-upload id="fu-narrow" multiple max-files="6" label="Upload a photo">${hint}</minis-file-upload>
      </div>
    `;
  },
};

export const InForm: Story = {
  name: 'In a form',
  parameters: { controls: { disable: true } },
  render: () => html`
    <form
      style="display: grid; gap: 16px; font: 14px/1.4 var(--typography-font-family-sans); color: var(--color-text-primary);"
      @submit=${(e: SubmitEvent) => {
        e.preventDefault();
        const form = e.currentTarget as HTMLFormElement;
        const files = new FormData(form).getAll('photos') as File[];
        form.querySelector('output')!.textContent = `FormData "photos": ${files.map(f => `${f.name} (${f.size} B)`).join(', ') || '—'}`;
      }}
    >
      <minis-file-upload name="photos" multiple required accept="image/*" label="Click to upload photos"
        @files-added=${simulateUpload}>
        <span slot="hint">Required — submit without a file to see the browser validation.</span>
      </minis-file-upload>
      <div style="display: flex; gap: 8px;">
        <button type="submit">Submit</button>
        <button type="reset">Reset</button>
      </div>
      <output></output>
    </form>
  `,
};
