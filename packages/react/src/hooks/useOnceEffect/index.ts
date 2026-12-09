import { type EffectCallback, useEffect } from 'react';

/**
 * @description 컴포넌트가 마운트될 때 한 번만 실행되는 훅입니다.
 *
 * `useEffect(effectCallback, [])` 와 같으며, `effectCallback` 이 함수를 반환하면 언마운트 시 cleanup 으로 호출합니다.
 *
 * @remarks 개발 환경의 `StrictMode` 에서는 React 가 effect 를 한 번 더 실행해 확인하므로 두 번 호출될 수 있습니다.
 *
 * @param {EffectCallback} effectCallback - 마운트 시 한 번 실행할 effect 함수입니다. cleanup 함수를 반환할 수 있습니다.
 * @returns {void}
 *
 * @example
 * useOnceEffect(() => {
 *   const subscription = subscribe();
 *
 *   return () => subscription.unsubscribe();
 * });
 */
export function useOnceEffect(effectCallback: EffectCallback): void {
  useEffect(() => {
    return effectCallback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
}
