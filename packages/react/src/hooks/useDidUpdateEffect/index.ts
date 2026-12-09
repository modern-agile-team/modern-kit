import {
  useEffect,
  useRef,
  type DependencyList,
  type EffectCallback,
} from 'react';

/**
 * @description 최초 마운트 시에는 실행되지 않고, 의존성 배열(`deps`)의 값이 업데이트되었을 때만 effect를 실행시키는 커스텀 훅입니다.
 *
 * @param {EffectCallback} effectCallback - 실행할 effect 함수입니다. cleanup 함수를 반환할 수 있습니다.
 * @param {DependencyList} deps - effect를 다시 실행 할 의존성 배열입니다.
 *
 * @returns {void} void
 *
 * @example
 * useDidUpdateEffect(() => {
 *  console.log('deps가 변경되었습니다.');
 * }, deps);
 */
export function useDidUpdateEffect(
  effectCallback: EffectCallback,
  deps: DependencyList
): void {
  const isFirstRender = useRef(true);

  useEffect(() => {
    return () => {
      isFirstRender.current = true;
    };
  }, []);

  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }

    return effectCallback();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
