import { useCallback, useRef, useState } from 'react';
import { useEventListener } from '../../hooks/useEventListener';

interface UseHoverOptions {
  onEnter?: (event: PointerEvent) => void;
  onLeave?: (event: PointerEvent) => void;
  enableTouch?: boolean;
}

interface UseHoverReturnType<T extends HTMLElement> {
  ref: React.RefCallback<T>;
  isHovered: boolean;
}

/**
 * @description 요소의 hover 상태를 반환하고, hover 가 시작되거나 해제될 때 실행할 콜백을 등록하는 훅입니다.
 *
 * @remarks
 * - 터치에는 hover 가 없으므로 기본으로 마우스 · 펜 입력만 처리합니다.
 * - `enableTouch` 를 켜면 요소를 탭했을 때 hover 상태가 되고, 요소 바깥을 누르면 해제됩니다. 요소를 다시 탭해도 hover 상태를 유지합니다.
 * - 터치 스크롤로 이어진 터치는 hover 상태가 되지 않습니다.
 * - ref 요소 안쪽만 hover 영역입니다. hover 상태에서 보여 줄 내용은 ref 요소 안에 두어야 그 내용으로 옮기거나 눌러도 해제되지 않습니다.
 * - hover 중에 요소가 DOM 에서 빠지면 `isHovered` 를 `false` 로 되돌립니다. 이때 `onLeave` 는 호출하지 않습니다.
 *
 * @template T - HTML 엘리먼트 타입을 지정합니다.
 * @param {UseHoverOptions} [options] - 콜백 함수를 포함한 선택적 속성입니다.
 * @param {(event: PointerEvent) => void} [options.onEnter] - hover 상태가 될 때 호출되는 함수입니다.
 * @param {(event: PointerEvent) => void} [options.onLeave] - hover 상태가 해제될 때 호출되는 함수입니다.
 * @param {boolean} [options.enableTouch=false] - 터치 입력도 hover 로 처리할지 여부입니다.
 *
 * @returns {UseHoverReturnType<T>} `ref`와 `isHovered`를 포함한 객체를 반환합니다.
 * - `ref`: 추적할 대상 요소에 연결할 callback ref 입니다.
 * - `isHovered`: 요소가 호버 상태인지 여부를 나타내는 불리언 값입니다.
 *
 * @example
 * const { ref, isHovered } = useHover<HTMLDivElement>({
 *   onEnter: () => console.log('마우스 진입'),
 *   onLeave: () => console.log('마우스 퇴장'),
 * });
 *
 * return <div ref={ref}> {isHovered ? 'Hovered' : 'Not Hovered'} </div>;
 *
 * @example
 * // 터치로도 hover 상태가 되도록 enableTouch 를 켭니다.
 * // 링크를 ref 요소 안에 두어, 링크를 눌러도 hover 가 해제되지 않게 합니다.
 * const { ref, isHovered } = useHover<HTMLDivElement>({ enableTouch: true });
 *
 * return (
 *   <div ref={ref}>
 *     <button>도움말</button>
 *     {isHovered && <a href="/help">자세히 보기</a>}
 *   </div>
 * );
 */
export function useHover<T extends HTMLElement>({
  onEnter,
  onLeave,
  enableTouch = false,
}: UseHoverOptions = {}): UseHoverReturnType<T> {
  const [element, setElement] = useState<T | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const hoverPointerTypeRef = useRef<string | null>(null);

  const updateHovered = useCallback((pointerType: string | null) => {
    hoverPointerTypeRef.current = pointerType;
    setIsHovered(pointerType !== null);
  }, []);

  const ref = useCallback(
    (node: T | null) => {
      setElement(node);

      if (!node) updateHovered(null);
    },
    [updateHovered]
  );

  const startHover = (event: PointerEvent) => {
    if (hoverPointerTypeRef.current !== null) return;

    updateHovered(event.pointerType);
    onEnter?.(event);
  };

  const endHover = (event: PointerEvent) => {
    if (hoverPointerTypeRef.current === null) return;

    updateHovered(null);
    onLeave?.(event);
  };

  useEventListener(element, 'pointerenter', (event) => {
    if (event.pointerType !== 'touch') startHover(event);
  });

  useEventListener(element, 'pointerleave', (event) => {
    if (event.pointerType !== 'touch') endHover(event);
  });

  useEventListener(enableTouch ? element : null, 'pointerup', (event) => {
    if (event.pointerType === 'touch') startHover(event);
  });

  useEventListener(
    enableTouch && typeof document !== 'undefined' ? document : null,
    'pointerdown',
    (event) => {
      const isOutside = !element?.contains(event.target as Node);

      if (hoverPointerTypeRef.current === 'touch' && isOutside) {
        endHover(event);
      }
    }
  );

  return { ref, isHovered };
}
