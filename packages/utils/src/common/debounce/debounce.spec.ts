import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { debounce } from '.';

beforeEach(() => {
  vi.useFakeTimers();
});

afterEach(() => {
  vi.useRealTimers();
});

const DELAY_TIME = 50;

describe('debounce', () => {
  it('함수 호출을 디바운스해야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME);

    debouncedFunc();
    debouncedFunc();
    debouncedFunc();

    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(DELAY_TIME);

    expect(func).toHaveBeenCalledTimes(1);
  });

  it('지정된 대기 시간만큼 함수 호출을 지연시켜야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME);

    debouncedFunc();
    vi.advanceTimersByTime(DELAY_TIME / 2);
    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(DELAY_TIME / 2);
    expect(func).toHaveBeenCalledTimes(1);
  });

  it('대기 시간이 끝나기 전에 다시 호출되면 대기 시간을 리셋해야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME);

    debouncedFunc();
    vi.advanceTimersByTime(DELAY_TIME / 2);

    debouncedFunc();
    vi.advanceTimersByTime(DELAY_TIME / 2);

    debouncedFunc();
    vi.advanceTimersByTime(DELAY_TIME / 2);

    debouncedFunc();

    expect(func).not.toHaveBeenCalled();

    vi.advanceTimersByTime(DELAY_TIME);
    expect(func).toHaveBeenCalledTimes(1);
  });

  it('디바운스된 함수 호출을 취소할 수 있어야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME);

    debouncedFunc();
    debouncedFunc.cancel();
    vi.advanceTimersByTime(DELAY_TIME);

    expect(func).not.toHaveBeenCalled();
  });

  it('함수를 올바른 인자와 함께 호출해야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME);

    debouncedFunc('test', 123);

    vi.advanceTimersByTime(DELAY_TIME * 2);

    expect(func).toHaveBeenCalledTimes(1);
    expect(func).toHaveBeenCalledWith('test', 123);
  });

  it('호출이 이어져도 마지막 실행으로부터 maxWait마다 실행해야 합니다', () => {
    const func = vi.fn();
    // maxWait이 wait보다 작아도 그대로 쓴다.
    const debouncedFunc = debounce(func, DELAY_TIME, { maxWait: 25 });

    // wait보다 짧은 10ms 간격으로 100ms 동안 호출
    for (let time = 0; time < 100; time += 10) {
      debouncedFunc();
      vi.advanceTimersByTime(10);
    }

    // 25, 50, 75, 100ms
    expect(func).toHaveBeenCalledTimes(4);
  });

  it('leading과 maxWait을 함께 쓰면 첫 호출을 바로 실행하고 이후 maxWait마다 실행해야 합니다', () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME, {
      leading: true,
      maxWait: 100,
    });

    debouncedFunc();
    expect(func).toHaveBeenCalledTimes(1);

    for (let time = 0; time < 200; time += 10) {
      vi.advanceTimersByTime(10);
      debouncedFunc();
    }

    // 0, 100, 200ms
    expect(func).toHaveBeenCalledTimes(3);
  });

  it('flush하면 대기 중인 실행을 바로 실행해야 합니다', () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME);

    debouncedFunc('a');
    debouncedFunc.flush();
    expect(func).toHaveBeenCalledExactlyOnceWith('a');

    vi.advanceTimersByTime(DELAY_TIME);
    expect(func).toHaveBeenCalledTimes(1);
  });

  it('leading: true, trailing: true 일 때 처음 호출과 마지막 호출을 모두 실행해야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME, {
      leading: true,
      trailing: true,
    });

    debouncedFunc();
    expect(func).toHaveBeenCalledTimes(1);

    debouncedFunc(); // 대기 시간 내 호출, trailing: true 이므로 후행 호출
    vi.advanceTimersByTime(DELAY_TIME);

    expect(func).toHaveBeenCalledTimes(2);
  });

  it('leading: true, trailing: false 일 때 처음 호출을 실행하고 마지막 호출을 실행하지 않아야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME, {
      leading: true,
      trailing: false,
    });

    debouncedFunc();
    expect(func).toHaveBeenCalledTimes(1);

    debouncedFunc(); // 대기 시간 내 호출, trailing: false 이므로 후행 호출되지 않음
    vi.advanceTimersByTime(DELAY_TIME);

    expect(func).toHaveBeenCalledTimes(1);
  });

  it('leading: false, trailing: true 일 때 처음 호출을 실행하지 않고 마지막 호출을 실행해야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME, {
      leading: false,
      trailing: true,
    });

    debouncedFunc(); // leading: false 이므로 대기 시간 이후 후행 호출
    expect(func).toHaveBeenCalledTimes(0);

    vi.advanceTimersByTime(DELAY_TIME);

    expect(func).toHaveBeenCalledTimes(1);
  });

  it('leading: false, trailing: false 일 때 처음 호출과 마지막 호출을 모두 실행하지 않아야 한다', async () => {
    const func = vi.fn();
    const debouncedFunc = debounce(func, DELAY_TIME, {
      leading: false,
      trailing: false,
    });

    debouncedFunc();
    expect(func).toHaveBeenCalledTimes(0);

    debouncedFunc();
    vi.advanceTimersByTime(DELAY_TIME);

    expect(func).toHaveBeenCalledTimes(0);
  });

  it('signal이 abort되면 대기 중인 실행을 버리고 이후 호출도 무시해야 합니다', () => {
    const func = vi.fn();
    const controller = new AbortController();
    const debouncedFunc = debounce(func, DELAY_TIME, {
      signal: controller.signal,
    });

    debouncedFunc();
    controller.abort();
    debouncedFunc();
    vi.advanceTimersByTime(DELAY_TIME);

    expect(func).not.toHaveBeenCalled();
  });

  it('AbortSignal 이벤트 리스너가 중복으로 추가되지 않아야 한다', () => {
    const func = vi.fn();
    const controller = new AbortController();
    const signal = controller.signal;
    const addEventListenerSpy = vi.spyOn(signal, 'addEventListener');

    const debouncedFunc = debounce(func, DELAY_TIME, { signal });

    debouncedFunc();
    debouncedFunc();

    vi.advanceTimersByTime(DELAY_TIME);

    expect(func).toHaveBeenCalledTimes(1);

    const listenerCount = addEventListenerSpy.mock.calls.filter(
      ([event]) => event === 'abort'
    ).length;
    expect(listenerCount).toBe(1);

    addEventListenerSpy.mockRestore();
  });
});
