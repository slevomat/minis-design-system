import { LitElement, html, nothing, type PropertyValues, type TemplateResult } from 'lit';
import { property, query, state } from 'lit/decorators.js';
import { ifDefined } from 'lit/directives/if-defined.js';
import { live } from 'lit/directives/live.js';
import '@minis/icons';
import { MinisFormField } from '../field/form-field.js';
import '../button/button.js';
import './calendar.js';
import type { DaySelectDetail, MinisCalendar } from './calendar.js';
import {
  addMonths, dayProblem, formatDate, formatWith, monthOf, parseDate, today,
  type IsoDate,
} from './date.js';
import { datepickerLabels, type DatepickerLabels } from './labels.js';

/** One text field: the only one of a datepicker, or an end of a range */
export type DateSide = 'date' | 'start' | 'end';

/** Popover from here, full-screen dialog below: --breakpoint-md, production +tablet() */
const POPOVER_QUERY = '(min-width: 768px)';

/**
 * Shared base of `<minis-datepicker>` and `<minis-date-range>`: text fields
 * people can type a date into, and one calendar that opens as a popover from
 * 768px and as a full-screen dialog below.
 *
 * The form value is always ISO; the text is Czech (`1. 2. 2027`). While the
 * text is not a date the value of that field is empty and the field is invalid.
 */
export abstract class MinisDateField extends MinisFormField {
  /** No delegatesFocus: a click on the calendar's padding would jump to the field. `focus()` goes to the field. */
  static shadowRootOptions: ShadowRootInit = { ...LitElement.shadowRootOptions, delegatesFocus: false };

  /** First and last day that can be picked: an ISO day or `today` */
  @property({ type: String }) min?: string;
  @property({ type: String }) max?: string;

  /** Days that can't be picked: `2027-02-01 2027-02-05/2027-02-09` */
  @property({ type: String, attribute: 'disabled-dates' }) disabledDates?: string;

  /** When set, only these days can be picked (same format) */
  @property({ type: String, attribute: 'only-dates' }) onlyDates?: string;

  /** Extra rule in JavaScript: return `true` for a day that can't be picked */
  @property({ attribute: false }) isDateDisabled?: (date: IsoDate) => boolean;

  /** Month and year as selects, for dates far away */
  @property({ type: Boolean, attribute: 'year-select' }) yearSelect = false;

  /** Month an empty calendar opens at, `2027-02` */
  @property({ type: String, attribute: 'initial-month' }) initialMonth?: string;

  /** `cs` (default) or `sk`: months, days and every label */
  @property({ type: String }) locale = 'cs';

  /** Overrides single texts, see `DatepickerLabels` */
  @property({ attribute: false }) labels: Partial<DatepickerLabels> = {};

  /** Heading of the full-screen view and name of the calendar (production `title`) */
  @property({ type: String, attribute: 'dialog-title' }) dialogTitle?: string;

  @query('dialog') private _dialog!: HTMLDialogElement | null;
  @query('minis-calendar') protected calendar!: MinisCalendar | null;

  @state() private _open = false;

  /** Below 768px: the field opens the full-screen view and brings up no keyboard */
  @state() private _fullScreen = false;

  /** The field the next picked day goes to */
  @state() protected picking: DateSide = 'date';

  /** What is in each field, and the day that text stands for */
  private _texts: Partial<Record<DateSide, { text: string; day: string }>> = {};

  /** Value at the last `change` event, and when the calendar opened */
  private _committed = '';
  private _beforeOpen = '';

  private _media?: MediaQueryList;

  protected abstract readonly sides: readonly DateSide[];
  protected abstract dayOf(side: DateSide): IsoDate | '';
  protected abstract setDay(side: DateSide, day: IsoDate | ''): void;
  /** First and last day one field accepts */
  protected abstract limits(side: DateSide): { min: IsoDate | null; max: IsoDate | null };
  /** Name of one field where there is more than one, else empty */
  protected abstract sideName(side: DateSide): string;
  /** Reacts to a picked day; return `true` when picking is finished. */
  protected abstract pick(day: IsoDate): boolean;
  protected abstract renderCalendar(): TemplateResult;

  protected get texts(): DatepickerLabels {
    return datepickerLabels(this.locale, this.labels);
  }


  protected inputOf(side: DateSide): HTMLInputElement | null {
    return this.renderRoot?.querySelector<HTMLInputElement>(`input[data-side="${side}"]`) ?? null;
  }

  /** The first invalid field, else the first one */
  protected get control(): HTMLInputElement | null {
    const inputs = this.sides.map(side => this.inputOf(side));
    return inputs.find(input => input && !input.validity.valid) ?? inputs[0];
  }

  /** True while the calendar is open */
  get isOpen(): boolean {
    return this._open;
  }

  focus(options?: FocusOptions) {
    this.control?.focus(options);
  }

  // ---- Lifecycle -----------------------------------------------------------

  connectedCallback() {
    super.connectedCallback();
    this._media = window.matchMedia(POPOVER_QUERY);
    this._media.addEventListener('change', this._onMediaChange);
    this._fullScreen = !this._media.matches;
    this.addEventListener('focusin', this._onFocusIn);
    this.addEventListener('focusout', this._onFocusOut);
    document.addEventListener('pointerdown', this._onDocumentPointerDown);
  }

  disconnectedCallback() {
    super.disconnectedCallback();
    this._media?.removeEventListener('change', this._onMediaChange);
    this.removeEventListener('focusin', this._onFocusIn);
    this.removeEventListener('focusout', this._onFocusOut);
    document.removeEventListener('pointerdown', this._onDocumentPointerDown);
    this._dialog?.close();
    this._open = false;
  }

  formResetCallback() {
    super.formResetCallback();
    this._texts = {}; // also drops text that never was a date
    this.requestUpdate();
  }

  protected willUpdate(changed: PropertyValues) {
    super.willUpdate(changed);
    for (const side of this.sides) {
      const day = this.dayOf(side);
      if (this._texts[side]?.day !== day) this._texts[side] = { text: formatDate(day), day };
    }
  }

  protected updated(changed: PropertyValues) {
    super.updated(changed);
    if (this._open && (this.disabled || this.readonly)) this.hidePicker();
    if (this._open && changed.has('picking')) this._place();
  }

  protected syncValidity() {
    for (const side of this.sides) this.inputOf(side)?.setCustomValidity(this._problem(side));
    super.syncValidity();
    for (const side of this.sides) {
      const input = this.inputOf(side);
      if (!input) continue;
      const fine = !this.hasAttribute('has-error') && input.validity.valid;
      input.toggleAttribute('data-valid', fine);
      input.setAttribute('aria-invalid', String(this.hasAttribute('invalid') && !fine));
    }
  }

  /** Validation message of one field; empty when it is fine */
  private _problem(side: DateSide): string {
    if (!this._texts[side]?.text.trim()) return '';
    const day = this.dayOf(side);
    if (!day) return this.texts.badFormat;
    const limits = this.limits(side);
    switch (dayProblem(day, { ...this._rules, ...limits })) {
      case 'early': return this.texts.tooEarly.replace('{date}', formatDate(limits.min ?? ''));
      case 'late': return this.texts.tooLate.replace('{date}', formatDate(limits.max ?? ''));
      case 'unavailable': return this.texts.unavailable;
      default: return '';
    }
  }

  private get _rules() {
    return { disabledDates: this.disabledDates, onlyDates: this.onlyDates, isDateDisabled: this.isDateDisabled };
  }

  // ---- Opening and closing -------------------------------------------------

  /** Opens the calendar and moves focus into it */
  showPicker(): Promise<void> {
    return this.openFor(this.sides[0], true);
  }

  protected async openFor(side: DateSide, focusCalendar: boolean): Promise<void> {
    if (this.disabled || this.readonly) return;
    this.picking = side;
    if (!this._open) {
      this._open = true;
      this._beforeOpen = this._committed = this.value;
      await this.updateComplete;
      const dialog = this._dialog;
      if (!dialog || !this._open) return;
      if (this._fullScreen) {
        dialog.showModal();
      } else {
        // The attribute instead of show(), which would take focus out of the field.
        dialog.setAttribute('open', '');
        await this.calendar?.updateComplete;
        this._place();
      }
    }
    if (focusCalendar || this._fullScreen) await this.calendar?.focusDay();
  }

  /** Closes the calendar and keeps what was picked */
  hidePicker() {
    this._close(true);
  }

  private _close(returnFocus: boolean) {
    if (!this._open) return;
    const input = this.inputOf(this.picking);
    this._open = false;
    this._dialog?.close();
    if (returnFocus) input?.focus();
    this._commit();
  }

  /** Close button and Escape of the full-screen view: back to the value from before */
  private _cancel() {
    if (this.value !== this._beforeOpen) {
      this.value = this._beforeOpen;
      this._fireInput();
    }
    this._close(true);
  }

  /** Popover only: flips up or to the right edge when there is no room, and points at the active field. */
  private _place() {
    const dialog = this._dialog;
    const wrap = dialog?.parentElement;
    if (!dialog || !wrap || this._fullScreen) return;
    const field = wrap.getBoundingClientRect();
    const { offsetWidth: width, offsetHeight: height } = dialog;
    const below = window.innerHeight - field.bottom;
    const isRight = field.left + width > document.documentElement.clientWidth && field.right >= width;
    dialog.toggleAttribute('data-above', below < height && field.top > below);
    dialog.toggleAttribute('data-right', isRight);
    const input = this.inputOf(this.picking)?.getBoundingClientRect();
    const left = isRight ? field.right - width : field.left;
    const arrow = Math.min(Math.max((input?.left ?? left) - left + 24, 24), width - 24);
    dialog.style.setProperty('--_arrow', `${arrow}px`);
  }

  // ---- Events --------------------------------------------------------------

  private _fireInput() {
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  private _commit() {
    if (this.value === this._committed) return;
    this._committed = this.value;
    this._touched = true;
    this.dispatchEvent(new Event('change', { bubbles: true }));
  }

  private _onMediaChange = (e: MediaQueryListEvent) => {
    this._close(false);
    this._fullScreen = !e.matches;
  };

  private _onDocumentPointerDown = (e: PointerEvent) => {
    if (this._open && !this._fullScreen && !e.composedPath().includes(this)) this._close(false);
  };

  // Both fire on the host only when focus crosses its edge.
  private _onFocusIn = () => {
    if (!this._open) this._committed = this.value;
  };

  private _onFocusOut = (e: FocusEvent) => {
    if (this._open && !this._fullScreen && e.relatedTarget) this._close(false);
  };

  private _onTextInput(side: DateSide, e: Event) {
    const text = (e.target as HTMLInputElement).value;
    const day = parseDate(text) ?? '';
    this._texts[side] = { text, day };
    this.setDay(side, day);
    this.requestUpdate();
  }

  private _onTextChange(side: DateSide) {
    const day = this.dayOf(side);
    if (day) this._texts[side] = { text: formatDate(day), day };
    this._touched = true;
    this.requestUpdate();
    this._commit();
  }

  private _onFieldKeydown(side: DateSide, e: KeyboardEvent) {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      void this.openFor(side, true);
    } else if (e.key === 'Tab') {
      // Someone who typed the date wants the next field, not a tour of the calendar.
      this._close(false);
    } else if (e.key === 'Enter' && !e.isComposing) {
      e.preventDefault();
      this._onTextChange(side);
      this._close(false);
      this.form?.requestSubmit(); // a shadow-root input can't do implicit submission itself
    }
  }

  private _onKeydown(e: KeyboardEvent) {
    if (e.key !== 'Escape' || !this._open || this._fullScreen) return;
    e.preventDefault();
    e.stopPropagation();
    this._close(true);
  }

  private _onDialogKeydown(e: KeyboardEvent) {
    if (e.key === 'Tab' && !this._fullScreen) this.calendar?.trapTab(e);
  }

  protected onDaySelect(e: CustomEvent<DaySelectDetail>) {
    const done = this.pick(e.detail.value);
    this._touched = true;
    this._fireInput();
    if (done && !this._fullScreen) this._close(true);
    // Moving on to the other end can change which days are available, so focus may have to move too.
    else if (this.shadowRoot?.activeElement === this.calendar) void this.updateComplete.then(() => this.calendar?.focusDay());
  }

  private _clear(side: DateSide) {
    this.setDay(side, '');
    this.picking = side;
    this._fireInput();
    void this.calendar?.focusDay();
  }

  // ---- Rendering -----------------------------------------------------------

  /** One text field with its calendar button */
  protected renderInput(side: DateSide, id: string, name?: string): TemplateResult {
    const { texts } = this;
    const day = this.dayOf(side);
    const spoken = day && formatWith(day, this.locale, { day: 'numeric', month: 'long', year: 'numeric' });
    const button = spoken ? texts.change.replace('{date}', spoken) : texts.open;
    const sideName = this.sideName(side);
    return html`
      <span class="field" ?data-active=${this._open && this.sides.length > 1 && this.picking === side}>
        <input
          id=${id}
          class="control"
          part="control"
          type="text"
          data-side=${side}
          inputmode=${this._fullScreen ? 'none' : nothing}
          autocomplete="off"
          .value=${live(this._texts[side]?.text ?? '')}
          placeholder=${ifDefined(this.placeholder)}
          ?required=${this.required}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          aria-label=${ifDefined(name)}
          aria-describedby=${this.describedBy || nothing}
          aria-busy=${this.loading ? 'true' : nothing}
          @click=${() => this.openFor(side, false)}
          @focus=${() => { if (this._open) this.picking = side; }}
          @input=${(e: Event) => this._onTextInput(side, e)}
          @change=${() => this._onTextChange(side)}
          @keydown=${(e: KeyboardEvent) => this._onFieldKeydown(side, e)}
        />
        <button
          class="open"
          part="open"
          type="button"
          aria-label=${sideName ? `${sideName}: ${button}` : button}
          aria-haspopup="dialog"
          aria-expanded=${this._open && this.picking === side ? 'true' : 'false'}
          ?disabled=${this.disabled || this.readonly}
          @click=${() => (this._open && this.picking === side ? this._close(true) : this.openFor(side, true))}
        >
          <minis-icon name="calendar" size="16"></minis-icon>
        </button>
      </span>
    `;
  }

  /** Popover and full-screen view are the same `<dialog>`, always inside `.control-wrap`. */
  protected renderDialog(): TemplateResult {
    const { texts } = this;
    const title = this.dialogTitle || this.sideName(this.picking) || texts.title;
    return html`
      <dialog
        class=${this._fullScreen ? 'full-screen' : 'popover'}
        part="dialog"
        aria-label=${title}
        @keydown=${this._onDialogKeydown}
        @cancel=${(e: Event) => { e.preventDefault(); this._cancel(); }}
      >
        ${!this._open ? nothing : html`
          ${this._fullScreen ? html`
            <div class="dialog-header">
              <minis-icon name="calendar" size="20"></minis-icon>
              <span class="dialog-title">${title}</span>
              <button class="close" type="button" aria-label=${texts.close} @click=${() => this._cancel()}>
                <minis-icon name="close" size="16"></minis-icon>
              </button>
            </div>
          ` : nothing}
          ${this.renderCalendar()}
          ${this._fullScreen ? html`
            <div class="dialog-footer">
              <div class="summary">
                ${this.sides.map((side, i) => html`
                  ${i ? html`<minis-icon class="summary-arrow" name="arrow-right" size="16"></minis-icon>` : nothing}
                  ${this._renderSummary(side)}
                `)}
              </div>
              <minis-button variant="primary" full-width @click=${() => this._close(true)}>${texts.confirm}</minis-button>
            </div>
          ` : nothing}
        `}
      </dialog>
    `;
  }

  private _renderSummary(side: DateSide): TemplateResult {
    const { texts } = this;
    const day = this.dayOf(side);
    const text = day ? formatDate(day) : texts.empty;
    const name = this.sideName(side);
    const isRange = this.sides.length > 1;
    return html`
      <span class="summary-item" ?data-active=${isRange && this.picking === side} ?data-empty=${!day}>
        ${isRange ? html`
          <button
            class="summary-day"
            type="button"
            aria-label=${`${name}: ${text}`}
            aria-pressed=${this.picking === side ? 'true' : 'false'}
            @click=${() => { this.picking = side; }}
          >${text}</button>
        ` : html`<span class="summary-day">${day ? text : ''}</span>`}
        ${day ? html`
          <button
            class="summary-clear"
            type="button"
            aria-label=${name ? `${name}: ${texts.clear}` : texts.clear}
            @click=${() => this._clear(side)}
          ><minis-icon name="close" size="12"></minis-icon></button>
        ` : nothing}
      </span>
    `;
  }

  /** Wires Escape for the fields and the calendar alike; subclasses wrap their content in it. */
  protected renderDateField(fields: TemplateResult): TemplateResult {
    return this.renderField(html`
      <span class="date-field" @keydown=${this._onKeydown}>
        ${fields}
        ${this.renderDialog()}
      </span>
    `);
  }
}

/** Production's birthday mode: up to 130 years back, nothing in the future, opens 30 years ago in January. */
export const birthdayDefaults = () => ({
  min: addMonths(today(), -130 * 12),
  max: today(),
  initialMonth: `${monthOf(addMonths(today(), -30 * 12)).slice(0, 4)}-01`,
});
