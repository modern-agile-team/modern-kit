import { useConditionalEffect } from '../useConditionalEffect';
import { isEqual } from '@modern-kit/utils';
import { type DependencyList, type EffectCallback } from 'react';

/**
 * @description 의존성 배열을 깊은 비교(deep comparison)를 통해 판단하여 effect를 실행하는 커스텀 훅입니다.
 *
 * `deps` 를 `isEqual` 로 이전 렌더링과 비교해, 내용이 바뀌었을 때만 실행합니다.
 * 렌더링마다 새로 만들어지는 객체·배열을 `deps` 로 넘겨도, 내용이 같으면 다시 실행하지 않습니다.
 *
 * @remarks 렌더링마다 깊은 비교를 하므로, 크거나 깊은 객체를 `deps` 로 넘기면 성능에 영향이 있을 수 있습니다.
 *
 * @param {EffectCallback} effectCallback - 실행할 effect 함수입니다. cleanup 함수를 반환할 수 있습니다.
 * @param {DependencyList} deps - 깊은 비교할 의존성 배열
 * @returns {void}
 *
 * @example
 * useDeepCompareEffect(() => {
 *   console.log('obj가 변경되었습니다.');
 * }, [obj]);
 */
export function useDeepCompareEffect(
  effectCallback: EffectCallback,
  deps: DependencyList
): void {
  useConditionalEffect(effectCallback, deps, (prevDeps, currentDeps) => {
    if (prevDeps === undefined) {
      return true;
    }

    return !isEqual(prevDeps, currentDeps);
  });
}
