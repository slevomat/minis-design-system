import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { LatestRequest } from './latest-request.js';

/** A server answer the test releases by hand */
function answer<T>() {
  let resolve!: (value: T) => void;
  let reject!: (error: unknown) => void;
  const promise = new Promise<T>((yes, no) => { resolve = yes; reject = no; });
  return { promise, resolve, reject };
}

describe('LatestRequest', () => {
  beforeEach(() => { vi.useFakeTimers(); });
  afterEach(() => { vi.useRealTimers(); });

  const setup = () => ({ request: new LatestRequest<string>(), done: vi.fn(), failed: vi.fn() });

  it('ignores a slow answer that arrives after a newer one', async () => {
    const { request, done, failed } = setup();
    const slow = answer<string>();
    const fast = answer<string>();
    request.run(0, () => slow.promise, done, failed);
    await vi.advanceTimersByTimeAsync(0);
    request.run(0, () => fast.promise, done, failed);
    await vi.advanceTimersByTimeAsync(0);
    fast.resolve('new');
    await vi.advanceTimersByTimeAsync(0);
    slow.resolve('old');
    await vi.advanceTimersByTimeAsync(0);
    expect(done.mock.calls).toEqual([['new']]);
    expect(failed).not.toHaveBeenCalled();
  });

  it('ignores a late failure and stays pending for the newer request', async () => {
    const { request, done, failed } = setup();
    const slow = answer<string>();
    request.run(0, () => slow.promise, done, failed);
    await vi.advanceTimersByTimeAsync(0);
    request.run(0, () => answer<string>().promise, done, failed);
    slow.reject(new Error('old'));
    await vi.advanceTimersByTimeAsync(0);
    expect(failed).not.toHaveBeenCalled();
    expect(request.pending).toBe(true);
  });

  it('waits for a pause in typing and sends one request', async () => {
    const { request, done, failed } = setup();
    const task = vi.fn(() => Promise.resolve('ok'));
    for (let i = 0; i < 5; i++) {
      request.run(500, task, done, failed);
      await vi.advanceTimersByTimeAsync(200);
    }
    expect(task).not.toHaveBeenCalled();
    await vi.advanceTimersByTimeAsync(300);
    expect(task).toHaveBeenCalledTimes(1);
    expect(done).toHaveBeenCalledWith('ok');
    expect(request.pending).toBe(false);
  });

  it('aborts the previous request', async () => {
    const { request, done, failed } = setup();
    const signals: AbortSignal[] = [];
    const task = (signal: AbortSignal) => { signals.push(signal); return answer<string>().promise; };
    request.run(0, task, done, failed);
    await vi.advanceTimersByTimeAsync(0);
    request.run(0, task, done, failed);
    await vi.advanceTimersByTimeAsync(0);
    expect(signals.map(signal => signal.aborted)).toEqual([true, false]);
  });

  it('reports nothing after cancel, before or after the request started', async () => {
    const { request, done, failed } = setup();
    const task = vi.fn(() => Promise.resolve('ok'));
    request.run(100, task, done, failed);
    request.cancel();
    await vi.advanceTimersByTimeAsync(200);
    expect(task).not.toHaveBeenCalled();

    const late = answer<string>();
    request.run(0, () => late.promise, done, failed);
    await vi.advanceTimersByTimeAsync(0);
    request.cancel();
    late.resolve('late');
    await vi.advanceTimersByTimeAsync(0);
    expect(done).not.toHaveBeenCalled();
    expect(request.pending).toBe(false);
  });

  it('reports a failure, also when the task throws right away', async () => {
    const { request, done, failed } = setup();
    request.run(0, () => { throw new Error('boom'); }, done, failed);
    await vi.advanceTimersByTimeAsync(0);
    expect(failed).toHaveBeenCalledTimes(1);
    expect(request.pending).toBe(false);
  });
});
