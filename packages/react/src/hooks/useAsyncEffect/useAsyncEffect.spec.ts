import { describe, expect, it, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useAsyncEffect } from '.';
import { asyncNoop } from '@modern-kit/utils';

describe('useAsyncEffect', () => {
  it('마운트 시 비동기 effect가 실행되어야 한다', () => {
    const effect = vi.fn(asyncNoop);

    renderHook(() => useAsyncEffect(effect));

    expect(effect).toHaveBeenCalledTimes(1);
  });

  it('의존성이 변경될 때 effect가 다시 실행되어야 한다', () => {
    const effect = vi.fn(asyncNoop);

    const { rerender } = renderHook(
      ({ deps }) => useAsyncEffect(effect, [deps]),
      {
        initialProps: {
          deps: 1,
        },
      }
    );

    expect(effect).toHaveBeenCalledTimes(1);

    rerender({ deps: 2 });

    expect(effect).toHaveBeenCalledTimes(2);
  });

  it('의존성 배열을 생략하면 렌더링마다 effect가 실행되어야 합니다', () => {
    const effect = vi.fn(asyncNoop);

    const { rerender } = renderHook(() => useAsyncEffect(effect));

    expect(effect).toHaveBeenCalledTimes(1);

    rerender();

    expect(effect).toHaveBeenCalledTimes(2);
  });

  it('빈 의존성 배열을 전달하면 마운트 시에만 effect가 실행되어야 합니다', () => {
    const effect = vi.fn(asyncNoop);

    const { rerender } = renderHook(() => useAsyncEffect(effect, []));

    rerender();

    expect(effect).toHaveBeenCalledTimes(1);
  });

  describe('AbortSignal', () => {
    it('언마운트되면 signal이 abort 되어야 합니다', () => {
      const effect = vi.fn<(signal: AbortSignal) => Promise<void>>(asyncNoop);

      const { unmount } = renderHook(() => useAsyncEffect(effect));
      const [[signal]] = effect.mock.calls;

      expect(signal.aborted).toBe(false);

      unmount();

      expect(signal.aborted).toBe(true);
    });

    it('의존성이 변경되면 이전 effect의 signal이 abort 되어야 합니다', () => {
      const effect = vi.fn<(signal: AbortSignal) => Promise<void>>(asyncNoop);

      const { rerender } = renderHook(
        ({ deps }) => useAsyncEffect(effect, [deps]),
        { initialProps: { deps: 1 } }
      );

      rerender({ deps: 2 });

      const [[prevSignal], [currentSignal]] = effect.mock.calls;
      expect(prevSignal.aborted).toBe(true);
      expect(currentSignal.aborted).toBe(false);
    });

    it('abort 된 뒤 effect에서 발생한 에러는 무시해야 합니다', async () => {
      const effect = vi.fn(async (signal: AbortSignal) => {
        await new Promise((resolve) =>
          signal.addEventListener('abort', resolve)
        );
        throw new DOMException('aborted', 'AbortError');
      });

      const { unmount } = renderHook(() => useAsyncEffect(effect));
      unmount();

      // 처리되지 않은 에러가 있으면 Vitest 가 실패로 처리합니다.
      await expect(effect.mock.results[0].value).rejects.toThrow('aborted');
    });
  });
});
