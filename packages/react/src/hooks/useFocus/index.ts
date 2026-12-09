import { useCallback, useState } from 'react';
import { useEventListener } from '../../hooks/useEventListener';

interface UseFocusOptions {
  onFocus?: (event: FocusEvent) => void;
  onBlur?: (event: FocusEvent) => void;
}

interface UseFocusReturnType<T extends HTMLElement> {
  ref: React.RefCallback<T>;
  isFocus: boolean;
  setFocus: () => void;
}

/**
 * @description 대상 요소를 기준으로 포커스 상태를 반환하고, 포커스 상태에 따른 액션을 정의할 수 있는 커스텀 훅입니다.
 *
 * @remarks
 * - 요소가 연결될 때 이미 포커스되어 있으면(`autoFocus` 등) `isFocus` 를 `true` 로 시작합니다.
 * - 포커스 중에 요소가 DOM 에서 빠지면 `isFocus` 를 `false` 로 되돌립니다.
 *
 * @template T - HTML 엘리먼트 타입을 지정합니다.
 * @param {UseFocusOptions} [options] - 포커스 상태에 따른 콜백 함수를 포함한 선택적 속성입니다.
 * @param {(event: FocusEvent) => void} [options.onFocus] - 요소에 포커스가 들어올 때 호출되는 함수입니다.
 * @param {(event: FocusEvent) => void} [options.onBlur] - 요소에서 포커스가 빠져나갈 때 호출되는 함수입니다.
 *
 * @returns {UseFocusReturnType<T>} `ref`, `isFocus`, `setFocus`를 포함한 객체를 반환합니다.
 * - `ref`: 추적할 대상 요소에 연결할 callback ref 입니다.
 * - `isFocus`: 요소가 포커스 상태인지 여부를 나타내는 불리언 값입니다.
 * - `setFocus`: 요소에 포커스를 명시적으로 설정하는 함수입니다.
 *
 * @example
 * ```tsx
 * const { ref, isFocus, setFocus } = useFocus<HTMLInputElement>({
 *   onFocus: () => console.log("focus"),
 *   onBlur: () => console.log("blur")
 * });
 *
 * <input ref={ref} />
 * <button onClick={() => setFocus()}>focus trigger</button>
 * <div>{isFocus ? 'focus' : 'blur'}</div>
 * ```
 */
export function useFocus<T extends HTMLElement>({
  onFocus,
  onBlur,
}: UseFocusOptions = {}): UseFocusReturnType<T> {
  const [element, setElement] = useState<T | null>(null);
  const [isFocus, setIsFocus] = useState(false);

  const ref = useCallback((node: T | null) => {
    setElement(node);
    setIsFocus(node !== null && node === document.activeElement);
  }, []);

  const setFocus = useCallback(() => {
    element?.focus();
  }, [element]);

  useEventListener(element, 'focus', (event) => {
    setIsFocus(true);
    onFocus?.(event);
  });

  useEventListener(element, 'blur', (event) => {
    setIsFocus(false);
    onBlur?.(event);
  });

  return { ref, isFocus, setFocus };
}
