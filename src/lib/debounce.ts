export interface DebouncedFunction<T extends (...args: never[]) => void> {
  (...args: Parameters<T>): void;
  cancel: () => void;
  flush: () => void;
}

/**
 * Delays invoking `fn` until `delay` ms have elapsed since the last call.
 * Includes cancel/flush so stale pending work can be discarded safely.
 */
export function debounce<T extends (...args: never[]) => void>(
  fn: T,
  delay = 300
): DebouncedFunction<T> {
  let timer: ReturnType<typeof setTimeout> | undefined;
  let pendingArgs: Parameters<T> | undefined;

  const invoke = () => {
    const args = pendingArgs;
    timer = undefined;
    pendingArgs = undefined;
    if (args) fn(...args);
  };

  const debounced = ((...args: Parameters<T>) => {
    pendingArgs = args;
    if (timer !== undefined) clearTimeout(timer);
    timer = setTimeout(invoke, delay);
  }) as DebouncedFunction<T>;

  debounced.cancel = () => {
    if (timer !== undefined) clearTimeout(timer);
    timer = undefined;
    pendingArgs = undefined;
  };

  debounced.flush = () => {
    if (timer !== undefined) {
      clearTimeout(timer);
      invoke();
    }
  };

  return debounced;
}
