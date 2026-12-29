/**
 * Runs one request at a time and reports only the newest one: starting another,
 * or `cancel()`, aborts the previous request and drops its answer even when the
 * task ignores the abort signal and answers later.
 */
export class LatestRequest<T> {
  private _controller: AbortController | null = null;

  /** True from `run()` until the answer, a failure or `cancel()` */
  get pending(): boolean {
    return this._controller !== null;
  }

  run(
    delay: number,
    task: (signal: AbortSignal) => Promise<T>,
    done: (result: T) => void,
    failed: (error: unknown) => void,
  ) {
    this.cancel();
    const controller = new AbortController();
    this._controller = controller;
    const settle = (report: () => void) => {
      if (this._controller !== controller) return;
      this._controller = null;
      report();
    };
    const start = async () => {
      try {
        const result = await task(controller.signal);
        settle(() => done(result));
      } catch (error) {
        settle(() => failed(error));
      }
    };
    const timer = setTimeout(() => void start(), delay);
    controller.signal.addEventListener('abort', () => clearTimeout(timer));
  }

  cancel() {
    const controller = this._controller;
    this._controller = null;
    controller?.abort();
  }
}
