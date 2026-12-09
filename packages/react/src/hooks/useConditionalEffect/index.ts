import {
  useEffect,
  useRef,
  type DependencyList,
  type EffectCallback,
} from 'react';
import { isFunction } from '@modern-kit/utils';

/**
 * @description 주어진 조건이 true일 때 effect를 실행하는 커스텀 훅입니다.
 *
 * 렌더링마다 `condition` 을 확인하고, `true` 인 렌더링에서 `effectCallback` 을 실행합니다. 반환한 cleanup 은 `useEffect` 처럼 다음 실행 전이나 언마운트 시 호출됩니다.
 *
 * `condition` 을 함수로 넘기면 이전 렌더링의 의존성 배열(`prevDeps`)과 현재 의존성 배열(`currentDeps`)을 받아 더 세밀하게 판단할 수 있습니다.
 *
 * @remarks `deps` 는 `useEffect` 의 deps 가 아니라 `condition` 함수에 넘겨주는 값입니다. 그래서 `condition` 이 `true` 면 `deps` 가 그대로여도 렌더링마다 실행됩니다.
 * `deps` 가 바뀔 때만 실행하려면 `condition` 함수에서 `prevDeps` 와 `currentDeps` 를 비교합니다.
 *
 * @template D - 의존성 리스트의 타입
 * @param {EffectCallback} effectCallback - 실행할 effect 함수입니다. cleanup 함수를 반환할 수 있습니다.
 * @param {D} deps - `condition` 함수에 전달할 의존성 리스트
 * @param {boolean | ((prevDeps: D | undefined, currentDeps: D) => boolean)} condition - effect 실행 여부를 결정하는 불리언 값 또는 함수. 첫 렌더링에서 `prevDeps` 는 `undefined` 입니다.
 * @returns {void}
 *
 * @example
 * useConditionalEffect(
 *   () => {
 *     console.log('effect');
 *   },
 *   [count],
 *   // 의존성 배열의 count가 증가할 때만 effect 실행
 *   (prevDeps, currentDeps) => prevDeps != null && prevDeps[0] < currentDeps[0]
 * );
 */
export function useConditionalEffect<D extends DependencyList>(
  effectCallback: EffectCallback,
  deps: D,
  condition: boolean | ((prevDeps: D | undefined, currentDeps: D) => boolean)
): void {
  const prevDeps = useRef<D | undefined>(undefined);
  const prevEffectKey = useRef<object>({});

  const shouldRunEffect = isFunction(condition)
    ? condition(prevDeps.current, deps)
    : condition;

  const effectKey = shouldRunEffect ? {} : prevEffectKey.current;

  useEffect(() => {
    prevDeps.current = deps;
    prevEffectKey.current = effectKey;
  });

  useEffect(
    () => {
      if (!shouldRunEffect) return;

      return effectCallback();
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [effectKey]
  );
}
