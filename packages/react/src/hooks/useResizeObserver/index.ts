import { useCallback, useEffect, useState } from 'react';
import { usePreservedCallback } from '../usePreservedCallback';

interface UseResizeObserverOptions {
  action: (entry: ResizeObserverEntry) => void;
  box?: ResizeObserverBoxOptions;
}

interface UseResizeObserverReturnType<T extends HTMLElement> {
  ref: React.RefCallback<T>;
}

/**
 * @description 요소의 크기가 바뀔 때마다 `action` 을 호출하는 훅입니다.
 *
 * `ResizeObserver` API를 사용하여 요소의 크기 변화를 감지합니다.
 *
 * @remarks
 * - 크기 값을 state 로 들고 있지 않아 리사이즈마다 다시 렌더링하지 않습니다.
 * - 화면에 크기를 그려야 한다면 `useElementSize` 를 사용합니다.
 *
 * @template T - 관찰하려는 타겟 요소의 타입
 * @param {UseResizeObserverOptions} options - 크기 추적 옵션
 * @param {(entry: ResizeObserverEntry) => void} options.action - 요소의 크기가 바뀔 때마다 호출되는 콜백. `ResizeObserverEntry` 를 인자로 받습니다.
 * @param {ResizeObserverBoxOptions} [options.box='content-box'] - 변화를 감지할 박스 모델. `content-box` · `border-box` · `device-pixel-content-box`
 *
 * @returns {UseResizeObserverReturnType<T>}
 * - `ref`: 크기 변화를 감지할 요소에 연결할 callback ref. 조건부로 렌더링되거나 교체된 요소도 따라갑니다.
 *
 * @example
 * ```tsx
 * const { ref } = useResizeObserver<HTMLDivElement>({
 *   action: (entry) => {
 *     console.log('resize observer entry', entry);
 *   },
 * });
 *
 * return <div ref={ref} />;
 * ```
 *
 * @example
 * ```tsx
 * const { ref } = useResizeObserver<HTMLDivElement>({
 *   action: (entry) => {
 *     console.log('resize observer entry', entry.borderBoxSize);
 *   },
 *   box: 'border-box',
 * });
 *
 * return <div ref={ref} />;
 * ```
 */
export function useResizeObserver<T extends HTMLElement>({
  action,
  box = 'content-box',
}: UseResizeObserverOptions): UseResizeObserverReturnType<T> {
  const [element, setElement] = useState<T | null>(null);

  const ref = useCallback((node: T | null) => {
    setElement(node);
  }, []);

  const preservedCallbackAction = usePreservedCallback(
    ([entry]: ResizeObserverEntry[]) => {
      if (!entry) return;

      action(entry);
    }
  );

  useEffect(() => {
    if (!element) return;

    const observer = new ResizeObserver(preservedCallbackAction);

    observer.observe(element, { box });

    return () => {
      observer.disconnect();
    };
  }, [element, preservedCallbackAction, box]);

  return { ref };
}
