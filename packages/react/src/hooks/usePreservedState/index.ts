import { useRef } from 'react';
import { isEqual } from '@modern-kit/utils';

/**
 * @description `usePreservedState`는 주어진 값과 `비교 함수(comparator)`를 사용하여 상태를 보존하는 커스텀 훅입니다.
 *
 * 이 훅은 주어진 값이 변경될 때마다 `비교 함수(comparator)`를 통해 이전 상태와 새로운 값을 비교하여,
 * 값이 다르다고 판단될 때에만 상태를 업데이트합니다. 이를 통해 불필요한 상태 업데이트를 방지할 수 있습니다.
 *
 * 바뀐 값은 추가 렌더링 없이 같은 렌더링에서 바로 반환됩니다.
 *
 * @template T - 상태로 보존할 값의 타입.
 * @param {T} value - 보존하고자 하는 값. 변경될 때마다 `비교 함수(comparator)`를 통해 이전 상태와 비교됩니다.
 * @param {(source: T, target: T) => boolean} [comparator=isEqual] - 상태 비교를 위한 함수. 기본값은 `@modern-kit/utils` 의 `isEqual` 입니다.
 * @returns {T} 보존된 상태 값을 반환합니다.
 *
 * @example
 * // default comparator
 * const preservedState = usePreservedState({
 *   group: 'modern-kit',
 * });
 *
 * @example
 * // custom comparator
 * const preservedState = usePreservedState({
 *   group: 'modern-kit',
 * }, (a, b) => a.group === b.group);
 */
export function usePreservedState<T>(
  value: T,
  comparator: (source: T, target: T) => boolean = isEqual
): T {
  const preservedState = useRef(value);

  if (!comparator(preservedState.current, value)) {
    preservedState.current = value;
  }

  return preservedState.current;
}
