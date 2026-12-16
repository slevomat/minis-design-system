# File Upload

Production's multiupload dropzone as a component: a dashed area that opens the file picker on click and
takes files dragged onto it, then a thumbnail grid with a progress overlay and a remove button per file.

- Custom element: `<minis-file-upload>`
- Source: `packages/components/src/components/file-upload/`
- Storybook: *Components → File Upload*
- Figma: [`file upload` component set, node 6923:500](https://www.figma.com/design/mfiAVMWkxiBRGnegjqLMNW/MiniS-DS?node-id=6923-500) on `📁 Inputs` — see *Figma* below
- Production origin (read-only): `../slevomat/app/stylus/components/_multiupload-new.styl` (KSS `Selection.multiupload`),
  `app/js/upload/multiupload.ts`, `ui/_multiuploadJsConfig.latte`. Used for review photos, gift vouchers and the
  point-of-interest gallery. The older `_multiupload.styl` generation (admin / partner, a table of files) is **not** covered.

> **The component never uploads.** It validates, shows the files and fires events. The app owns the transport
> (XHR / fetch to its own endpoint) and reports progress back with `setProgress()`, `setDone()` and `setError()`.
> In a plain form it simply submits the files, like `<input type="file" multiple>`.

## API

| Attribute / Prop | Type    | Default | Description |
|------------------|---------|---------|-------------|
| `name`           | string  | —       | Form field name. Every file is submitted under it (set as an attribute). |
| `accept`         | string  | `""`    | Accepted types, as on `<input type="file">`: MIME (`image/png`), wildcard (`image/*`) or extension (`.pdf`). Enforced on drop too. |
| `multiple`       | boolean | `false` | Allow more than one file. Without it the grid shows one 200px square tile and the dropzone hides once a file is picked. Reflected. |
| `max-files`      | number  | ∞ (1 without `multiple`) | Maximum number of files. When reached, the dropzone greys out and the `limit` slot shows. |
| `max-size`       | number  | —       | Maximum size of one file, in **bytes** (production passes PHP's `upload_max_filesize`). |
| `disabled`       | boolean | `false` | No picking, dropping or removing. Follows `<fieldset disabled>`. Reflected. |
| `required`       | boolean | `false` | The form is invalid (`valueMissing`) until a file is added. Reflected. |
| `label`          | string  | `"Upload files"` | Bold link-coloured action text. Shown alone below 600px of component width. |
| `long-label`     | string  | `"{action} or drag them into this area."` | Full title from 600px; `{action}` is replaced by `label`. |
| `drop-label`     | string  | `"Drop the files here"` | Text shown while files are dragged over. |
| `labels`         | object (prop only) | English | Texts the component writes itself: `queued`, `done`, `error`, `remove`, `tooLarge` (`{name}`, `{max}`), `wrongType` (`{name}`, `{type}`), `limit` (`{max}`), `duplicate` (`{name}`). |
| `dragging`       | boolean | `false` | Set by the component while files are dragged over (reflected — style hook; set it yourself only for a static demo). |

Read-only: `files: File[]`, `entries: { file, status, progress, error? }[]`, `form`, `validity`, `validationMessage`.

### Methods

| Method | Description |
|--------|-------------|
| `setProgress(file, percent)` | 0–100. Shows `"{n} %"` and the bar; 100 = done. |
| `setDone(file)` | Upload finished — the overlay disappears. |
| `setError(file, message?)` | Upload failed — tile shows "Error", the message stays under the dropzone until the file is removed. |
| `addFiles(files)` | Add files programmatically, validated like a pick. |
| `removeFile(file)` | Remove a file (no `file-removed` event — that one is for the user). |
| `clear()` | Remove everything. Also runs on `form.reset()`. |
| `checkValidity()` / `reportValidity()` | As on native controls. |

### Slots

| Slot    | Description |
|---------|-------------|
| `hint`  | Additional info under the title — formats, maximum count, quality rules (production: 13px secondary text). |
| `limit` | Shown once `max-files` is reached (production: "Děkujeme! Vložili jste maximální počet fotografií."). |

### Events

| Event           | Detail | When |
|-----------------|--------|------|
| `files-added`   | `{ files: File[] }` | Accepted files were picked or dropped. **Start the upload here.** |
| `file-rejected` | `{ file, reason: 'type' \| 'size' \| 'limit' \| 'duplicate', message }` | A file was refused. The message is also shown for 5 s (as production). |
| `file-removed`  | `{ file }` | The user clicked a tile's remove button. Abort its request / delete it server-side. |
| `change`        | `{ files: File[] }` | The list changed (added or removed). The native `change` of the inner input does not escape. |

## States

| State | What shows |
|-------|------------|
| default | Dashed grey frame (SVG, 4px stroke clipped to 2px, dash 6/14), radius 8, icon + title + hint. |
| hover | Light blue tint (only on devices that hover). |
| focus (keyboard) | Frame replaced by a 3px dashed link-blue outline (`:focus-within`). |
| drag-over | 4px dashed `--color-border-focus` frame over the area, `drop-label` in heading-md bold link colour. |
| with files | Thumbnail grid: 3 per row, 4 from 408px, 6 from 600px of component width; 8px gap. Images preview, other files show a document icon + name. |
| uploading | Per tile: 60% black scrim, white bold status ("Queued" → "65 %"), 2px progress bar on white. |
| error | Tile status "Error" on the same scrim; message box under the dropzone. |
| limit reached | Dropzone greyscale + not clickable, `limit` slot shown; single-file mode hides the dropzone. |

## Tokens

The component defines no tokens of its own; every value is a semantic token (no `tokens.css` change).

| Part | Token | Production |
|------|-------|------------|
| Dashed frame | `--color-border` (grey-80 / dark grey-60) | `#cbccce` in both modes |
| Hover tint | `color-mix(--color-border-focus 5%)` | `rgba(#e6f7fc,.5)` / dark `rgba(#006eb9,.1)` |
| Focus outline | `--color-text-accent-link` (blue-45 / dark blue-65) | same |
| Drag-over frame | `--color-border-focus` (blue-65) | `#00b2e5` |
| Action text, icon, drop text | `--color-text-accent-link` | `u-text-blue` |
| Hint | `--color-text-secondary`, `--typography-size-xs` | grey-50 / grey-90, 13px |
| Tile | `--color-surface-faded`, border `--color-border-subtle`, `--border-radius-md` | grey-95, border grey-95 / dark border-subtle |
| Scrim | `--color-core-black` 60% | `rgba(#000,.6)` |
| Progress | track `--color-core-white`, step `--color-interaction-primary-surface` | white, blue-45 |
| Error box | `--color-feedback-error-light`, `--color-text-primary` | `.message.error` |
| Spacing | `--linear-sp-linear-{1,2,3,4,5,6,10}` | 4 / 8 / 10–12 / 16 / 20 / 24 / 40px |

## Differences from production (accepted, owner decision 2026-12-16: production look, Mini*S tokens)

- **Breakpoints follow the component's width, not the viewport.** Production switches at 768 / 1008px of viewport;
  the component uses container queries at 408 / 600px of its own width, so it works in a sidebar or a modal.
- **Drag-over is local.** Production darkens the whole page (`.multiupload__obfuscator`, grey-20 at 70%) and raises the
  dropzone above it; the component only shows its own drop frame. Dropping elsewhere on the page does nothing.
- **Dashed frame in dark mode** is grey-60 (`--color-border` dark), production keeps the light `#cbccce`.
- **Hover tint** is one formula for both modes (5% of blue-65), close to both production values.
- **Hint** is 12px (`--typography-size-xs`), production 13px; dark hint is grey-60, production grey-90.
- **Title gap** 8 / 12px, production 10 / 12px.
- **Non-image files** show a document icon *and the file name*; production shows only an icon.
- **Errors:** rejections vanish after 5 s as in production, but upload errors (`setError`) stay until the file is removed.
- **Duplicate detection** compares name + size + last-modified; production hashes the file content.
- **No HEIC conversion, no GDPR notice, no submit-button wiring** — the app keeps those (the GDPR `<details>` is
  ordinary page content next to the component).
- **Status texts** default to English; pass Czech through `labels` (`queued: 'Ve frontě'`, `done: 'Hotovo'`, `error: 'Chyba'`).
- **The error message box** is the component's own until the field anatomy (plan 036, session 1) defines the shared
  inline error; align it then.

## Examples

```html
<!-- Review photos (production: Rating.default.latte) -->
<minis-file-upload
  name="images"
  accept="image/jpeg,image/png,image/heic,image/webp"
  multiple
  max-files="6"
  max-size="10485760"
  label="Nahrát fotografii"
  long-label="{action} nebo je sem přetáhněte myší."
  drop-label="Pokud vaše myš něco nese, nechť to upustí zde."
>
  <span slot="hint">Maximální počet fotek: 6<br>Povolené formáty: PNG, JPG, HEIC, WEBP</span>
  <span slot="limit">Děkujeme! Vložili jste maximální počet fotografií.</span>
</minis-file-upload>
```

```js
// The app uploads; the component shows progress.
const upload = document.querySelector('minis-file-upload');
upload.labels = { queued: 'Ve frontě', done: 'Hotovo', error: 'Chyba', remove: 'Odebrat' };

upload.addEventListener('files-added', (e) => {
  for (const file of e.detail.files) {
    const xhr = new XMLHttpRequest();
    xhr.upload.onprogress = (ev) => ev.lengthComputable && upload.setProgress(file, Math.min(99, ev.loaded / ev.total * 100));
    xhr.onload = () => (xhr.status === 200 ? upload.setDone(file) : upload.setError(file, `Při nahrávání souboru "${file.name}" došlo k chybě.`));
    xhr.onerror = () => upload.setError(file, `Při nahrávání souboru "${file.name}" došlo k chybě.`);
    const body = new FormData();
    body.append('file', file, file.name);
    xhr.open('POST', '/multi-upload/upload-image');
    xhr.send(body);
  }
});
```

```html
<!-- Plain form: files are submitted with the form -->
<form method="post" enctype="multipart/form-data">
  <minis-file-upload name="attachments" multiple required label="Vložit přílohu"></minis-file-upload>
  <minis-button type="submit">Odeslat</minis-button>
</form>
```

## Accessibility

- The inner `<input type="file">` is visually hidden but focusable; the whole dropzone is its `<label>`, so Enter /
  Space open the picker and screen readers announce the title. Focus is delegated from the host.
- Each tile's remove button is labelled "Remove: {file name}"; after removal, focus moves to the next remove button
  or back to the dropzone.
- Upload status is a `role="status"` region; the bar is a `progressbar` with `aria-valuenow`. Messages are in a
  `role="alert"` region.
- Prefer active over disabled: when the limit is reached the dropzone greys out *and* the `limit` slot says why.

## Figma

`file upload` component set on `📁 Inputs` (`4192:4877`), `State` = `default | hover | drag-over | with files | uploading | error`,
text properties `Label` and `Hint` (node `6923:500`, in the section `File upload (plan 036 · session 3)`). Docs card beside it. Dev Mode carries a
`Storybook — File Upload` link. The `.figma.ts` mapping is kept valid (`pnpm figma:parse`) although Code Connect
cannot be published on the Professional plan.
