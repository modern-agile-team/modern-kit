interface DebounceOptions {
  signal?: AbortSignal;
  maxWait?: number;
  leading?: boolean;
  trailing?: boolean;
}

interface DebouncedFunction<F extends (...args: any[]) => void> {
  (...args: Parameters<F>): void;
  cancel: () => void;
  flush: () => void;
}

/**
 * @description 디바운스된 함수를 생성합니다.
 *
 * 디바운스된 함수는 마지막으로 호출된 시점으로부터 `wait` 밀리초가 경과할 때까지 제공된 함수의 실행을 지연시킵니다.
 * - 기본 설정에서는 연속 호출 시 대기 시간이 다시 시작되고, 호출이 멈추면 마지막 호출의 인자로 한 번만 실행됩니다.
 *
 * @template F - 함수의 타입입니다.
 * @param {F} func - 디바운스할 함수입니다.
 * @param {number} wait - 지연시킬 시간(밀리초)입니다.
 * @param {DebounceOptions} [options] - 옵션 객체입니다.
 * @param {number} [options.maxWait] - 최대 대기 시간(밀리초)입니다. 호출이 계속 이어져도 마지막 실행으로부터 `maxWait`이 지날 때마다 실행합니다.
 * @param {boolean} [options.leading=false] - 연속 호출의 첫 호출을 바로 실행할지 여부입니다.
 * @param {boolean} [options.trailing=true] - 호출이 멈춘 뒤 마지막 호출을 실행할지 여부입니다.
 * @param {AbortSignal} [options.signal] - abort되면 대기 중인 실행을 취소하고, 이후 호출을 무시합니다.
 *
 * @returns {DebouncedFunction<F>} `cancel`·`flush` 메서드가 포함된 새로운 디바운스된 함수를 반환합니다.
 * - `cancel`: 디바운스된 함수의 대기 중인 실행을 취소합니다.
 * - `flush`: 대기 중인 실행이 있는 경우 디바운스된 함수를 즉시 실행합니다. `trailing`이 `false`면 실행하지 않고 취소합니다.
 *
 * @example
 * const debouncedFunction = debounce(func, 1000);
 * debouncedFunction(); // 1초 후에 함수가 실행됩니다
 *
 * @example
 * // AbortSignal 사용 예시
 * const controller = new AbortController();
 * const signal = controller.signal;
 * const debouncedWithSignal = debounce(func, 1000, { signal });
 *
 * debouncedWithSignal();
 *
 * // 디바운스된 함수 호출을 취소합니다
 * controller.abort();
 */
export function debounce<F extends (...args: any[]) => void>(
  func: F,
  wait: number,
  { signal, leading = false, trailing = true, maxWait }: DebounceOptions = {}
): DebouncedFunction<F> {
  let pendingThis: unknown;
  let pendingArgs: Parameters<F> | null = null;
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  // 연속 호출이 이어지는지(wait)와 다음 강제 실행 시점(maxWait)을 판단하는 기준
  let lastCallTime: number | null = null;
  let lastInvokeTime = 0;

  // 대기 중인 호출이 있을 때만 실행하고, 실행 시각을 기록합니다.
  const invoke = (time: number) => {
    if (pendingArgs === null) return;

    const thisArg = pendingThis;
    const args = pendingArgs;
    pendingThis = undefined;
    pendingArgs = null;
    lastInvokeTime = time;
    func.apply(thisArg, args);
  };

  // 연속 호출이 끝났거나(wait 경과) maxWait에 닿았으면 실행할 때입니다.
  const shouldInvoke = (time: number) => {
    if (lastCallTime === null) return true;

    const timeSinceLastCall = time - lastCallTime;
    return (
      timeSinceLastCall >= wait ||
      timeSinceLastCall < 0 || // 시스템 시계가 뒤로 가면 새 연속 호출로 본다.
      (maxWait !== undefined && time - lastInvokeTime >= maxWait)
    );
  };

  // wait과 maxWait 중 먼저 닿는 시점까지 남은 시간
  const getRemainingWait = (time: number) => {
    const untilWait = wait - (time - (lastCallTime ?? time));
    if (maxWait === undefined) return untilWait;
    return Math.min(untilWait, maxWait - (time - lastInvokeTime));
  };

  // 타이머를 끝내는 시점(연속 호출 끝 · maxWait 도달 · flush): trailing이면 마지막 호출을 실행하고, 아니면 버립니다.
  const trailingEdge = (time: number) => {
    timeoutId = null;
    if (trailing) invoke(time);
    pendingThis = undefined;
    pendingArgs = null;
  };

  // 호출마다 타이머를 다시 걸지 않고, 타이머가 끝났을 때 남은 시간만큼 다시 겁니다.
  const onTimerEnd = () => {
    const time = Date.now();
    if (shouldInvoke(time)) {
      trailingEdge(time);
      return;
    }
    timeoutId = setTimeout(onTimerEnd, getRemainingWait(time));
  };

  // 시각까지 초기화해 다음 호출을 새 연속 호출의 첫 호출로 만듭니다.
  const cancel = () => {
    if (timeoutId !== null) clearTimeout(timeoutId);
    timeoutId = null;
    pendingThis = undefined;
    pendingArgs = null;
    lastCallTime = null;
    lastInvokeTime = 0;
  };

  // 남은 시간을 기다리지 않고 대기 중인 실행을 바로 처리합니다. 호출 시각은 그대로라 wait 안의 다음 호출은 같은 연속 호출로 봅니다.
  const flush = () => {
    if (timeoutId === null) return;
    clearTimeout(timeoutId);
    trailingEdge(Date.now());
  };

  const debounced = function (this: unknown, ...args: Parameters<F>) {
    if (signal?.aborted) return;

    const time = Date.now();
    const isInvoking = shouldInvoke(time);

    // eslint-disable-next-line @typescript-eslint/no-this-alias
    pendingThis = this;
    pendingArgs = args;
    lastCallTime = time;

    // 새 연속 호출의 첫 호출: 타이머를 걸고, leading이면 바로 실행합니다.
    if (isInvoking && timeoutId === null) {
      lastInvokeTime = time;
      timeoutId = setTimeout(onTimerEnd, getRemainingWait(time));
      if (leading) invoke(time);
      return;
    }

    // 타이머가 끝나기 전에 maxWait에 닿은 호출은 바로 실행합니다.
    if (isInvoking && timeoutId !== null && maxWait !== undefined) {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(onTimerEnd, Math.min(wait, maxWait));
      invoke(time);
      return;
    }

    // 연속 호출 중인데 타이머가 없으면(maxWait으로 실행된 직후 등) 다시 겁니다.
    if (timeoutId === null)
      timeoutId = setTimeout(onTimerEnd, getRemainingWait(time));
  };

  debounced.cancel = cancel;
  debounced.flush = flush;

  signal?.addEventListener('abort', cancel, { once: true });

  return debounced;
}
