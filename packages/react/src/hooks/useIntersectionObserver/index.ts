import { useCallback, useRef, useState } from 'react';
import { usePreservedCallback } from '../usePreservedCallback';
import { noop, wrapInArray } from '@modern-kit/utils';

export interface UseIntersectionObserverProps extends IntersectionObserverInit {
  onIntersectStart?: (entry: IntersectionObserverEntry) => void;
  onIntersectEnd?: (entry: IntersectionObserverEntry) => void;
  calledOnce?: boolean;
  enabled?: boolean;
}

interface UseIntersectionObserverReturnType<T extends HTMLElement> {
  ref: React.RefCallback<T>;
  isIntersecting: boolean;
  hasIntersected: boolean;
}

/**
 * @description `useIntersectionObserver` 훅은 주어진 타겟 요소가 뷰포트(viewport) 내에 들어오거나 나가는지 관찰하기 위한 Intersection Observer를 설정합니다.
 *
 * 이 훅은 요소가 교차할 때 호출할 콜백을 제공하며, 한 번만 호출되거나 반복적으로 호출되도록 설정할 수 있습니다.
 *
 * @template T - 관찰할 HTML 요소 타입, 기본적으로 `HTMLElement`를 상속합니다.
 *
 * @param {(entry: IntersectionObserverEntry) => void} params.onIntersectStart - 타겟 요소가 viewport 내에 들어갈 때 호출되는 콜백 함수입니다.
 * @param {(entry: IntersectionObserverEntry) => void} params.onIntersectEnd - 타겟 요소가 viewport에서 나갈 때 호출되는 콜백 함수입니다.
 * @param {boolean} [params.enabled=true] - Observer를 활성화할지 여부를 나타냅니다. `false`일 경우 Observer가 작동하지 않고, 다시 `true`가 되면 이미 보이는 요소도 새로 들어온 것으로 보고 `onIntersectStart`를 호출합니다.
 * @param {boolean} [params.calledOnce=false] - 요소가 교차할 때 콜백을 `한 번`만 호출할지 여부를 나타냅니다.
 * @param {Element} [params.root=null] - 교차할 때 기준이 되는 root 요소입니다. 기본값은 `null`이며 이는 viewport를 의미합니다.
 * @param {number | number[]} [params.threshold=0] - Observer가 콜백을 호출하는 임계값을 나타냅니다.
 * @param {string} [params.rootMargin='0px 0px 0px 0px'] - 루트 요소에 대한 마진을 지정합니다. 이는 뷰포트 또는 루트 요소의 경계를 확장하거나 축소하는데 사용됩니다.
 *
 * @returns {UseIntersectionObserverReturnType<T>} ref를 포함한 isIntersecting과 hasIntersected 값을 반환합니다.
 * - `ref`: 관찰할 타겟 요소에 전달할 ref
 * - `isIntersecting`: 타겟 요소가 교차하는지 여부를 나타내는 boolean 값
 * - `hasIntersected`: 타겟 요소가 최초로 교차했는지 여부를 나타내는 boolean 값
 *
 * @example
 * ```tsx
 * const { ref: targetRef, isIntersecting, hasIntersected } = useIntersectionObserver<HTMLDivElement>({
 *   onIntersectStart: () => console.log('onIntersectStart'),
 *   onIntersectEnd: () => console.log('onIntersectEnd'),
 *   calledOnce: true,
 *   enabled: true,
 *   ...intersectionObserverOptions, // root, threshold, rootMargin
 * });
 *
 * <div ref={targetRef} />
 * ```
 */
export function useIntersectionObserver<T extends HTMLElement>({
  onIntersectStart = noop,
  onIntersectEnd = noop,
  enabled = true,
  calledOnce = false,
  root = null,
  threshold = 0,
  rootMargin = '0px 0px 0px 0px',
}: UseIntersectionObserverProps = {}): UseIntersectionObserverReturnType<T> {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const [hasIntersected, setHasIntersected] = useState(false);

  const observerRef = useRef<IntersectionObserver | null>(null);
  const calledCount = useRef(0);

  // 렌더링을 기다리지 않고 직전 교차 상태와 비교하기 위해 ref로 관리합니다.
  const isIntersectingRef = useRef(false);
  const observedNodeRef = useRef<T | null>(null);

  const intersectionObserverCallback = usePreservedCallback(
    ([entry]: IntersectionObserverEntry[], observer: IntersectionObserver) => {
      if (!entry) return;

      const targetElement = entry.target as T;
      const wasIntersecting = isIntersectingRef.current;
      isIntersectingRef.current = entry.isIntersecting;
      setIsIntersecting(entry.isIntersecting);

      if (entry.isIntersecting && !wasIntersecting) {
        calledCount.current += 1;

        setHasIntersected(true);
        onIntersectStart(entry);
      } else if (!entry.isIntersecting && wasIntersecting) {
        // 최초 mount 시에 호출을 방지하고, 타겟 요소가 viewport에서 나갈 때만 호출
        calledCount.current += 1;

        onIntersectEnd(entry);
      }

      if (calledOnce && calledCount.current > 1) {
        observer.unobserve(targetElement);
      }
    }
  );

  // 렌더링마다 새로 만든 배열을 넘겨도 값이 같으면 다시 관찰하지 않도록 문자열로 비교합니다.
  const thresholdKey = wrapInArray(threshold).flat().join(',');

  const targetRef = useCallback(
    (node: T | null) => {
      // 요소나 옵션이 바뀌면 새 observer로 다시 관찰하므로 기존 관찰은 먼저 끊습니다. (메모리 누수 방지)
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
      }

      if (node == null) return;

      // 꺼 둔 동안의 교차 상태는 버립니다. 다시 켰을 때 이미 보이면 새로 들어온 것으로 봅니다.
      // (무한 스크롤에서 로딩 중 껐다가 켰을 때 다음 페이지를 다시 요청하도록)
      if (!enabled) {
        isIntersectingRef.current = false;
        return;
      }

      // calledOnce로 한 번 들어오고 나갔으면 더 관찰하지 않습니다.
      if (calledOnce && calledCount.current > 1) return;

      // 다른 요소면 교차 상태를 처음부터 봅니다. 같은 요소를 옵션만 바꿔 다시 관찰할 때는 이어서 봅니다.
      if (node !== observedNodeRef.current) {
        observedNodeRef.current = node;
        isIntersectingRef.current = false;
      }

      observerRef.current = new IntersectionObserver(
        intersectionObserverCallback,
        {
          threshold: thresholdKey.split(',').map(Number),
          root,
          rootMargin,
        }
      );
      observerRef.current.observe(node);
    },
    [
      enabled,
      calledOnce,
      thresholdKey,
      root,
      rootMargin,
      intersectionObserverCallback,
    ]
  );

  return { ref: targetRef, isIntersecting, hasIntersected };
}
