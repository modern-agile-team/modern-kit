import { DependencyList, useEffect } from 'react';

/**
 * @description 비동기 함수를 `useEffect`와 함께 사용하기 위한 커스텀 훅입니다.
 *
 * effectCallback 에는 `AbortSignal` 이 전달되며, `deps` 가 바뀌거나 언마운트되면 이전 effect 의 `signal` 이 abort 됩니다.
 * `fetch` 등에 넘겨 진행 중인 요청을 취소하거나, `signal.aborted` 를 확인해 늦게 끝난 결과를 버릴 수 있습니다.
 *
 * @remarks abort 된 뒤 effectCallback 에서 발생한 에러(`AbortError` 등)는 무시합니다.
 *
 * @param {(signal: AbortSignal) => Promise<void>} effectCallback - 실행할 비동기 함수입니다.
 * @param {DependencyList} [deps] - effect를 다시 실행 할 의존성 배열입니다. `useEffect` 와 같이 생략하면 렌더링마다 실행됩니다.
 *
 * @returns {void}
 *
 * @example
 * useAsyncEffect(async (signal) => {
 *   const res = await fetch(url, { signal });
 *   if (signal.aborted) return;
 *   setData(await res.json());
 * }, [url]);
 */
export function useAsyncEffect(
  effectCallback: (signal: AbortSignal) => Promise<void>,
  deps?: DependencyList
): void {
  useEffect(() => {
    const controller = new AbortController();

    effectCallback(controller.signal).catch((error: unknown) => {
      if (!controller.signal.aborted) throw error;
    });

    return () => controller.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
