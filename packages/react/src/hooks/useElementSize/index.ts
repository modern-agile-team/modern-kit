import { useCallback, useState } from 'react';
import { useResizeObserver } from '../useResizeObserver';

interface ElementSize {
  width: number;
  height: number;
}

interface UseElementSizeReturnType<T extends HTMLElement> {
  ref: React.RefCallback<T>;
  size: ElementSize;
}

/**
 * @description 지정된 타겟 요소의 크기 정보를 추적하고, 반환하는 커스텀 훅입니다.
 *
 * `ResizeObserver` 로 요소의 크기 변화를 감지해 `size` 를 갱신합니다.
 *
 * @remarks
 * box 옵션에 따라 `entry.contentBoxSize`, `entry.borderBoxSize`, `entry.devicePixelContentBoxSize` 중 하나를 통해 관찰 대상 요소의 크기를 반환합니다.
 * - `entry.contentBoxSize`: 관찰 대상 요소의 `콘텐츠 크기`만을 포함합니다.
 * - `entry.borderBoxSize`: 관찰 대상 요소의 `콘텐츠 크기`와 `padding`과 `border` 크기를 포함합니다. (margin 제외)
 * - `entry.devicePixelContentBoxSize`: 관찰 대상 요소의 `디바이스 픽셀 단위의 콘텐츠 크기`를 포함합니다.
 *
 * 위 값을 지원하지 않는 브라우저(Safari 의 `devicePixelContentBoxSize` 등)에서는 `entry.contentRect` 의 크기를 사용합니다.
 *
 * @template T - 관찰하려는 타겟 요소의 타입
 * @param {ResizeObserverBoxOptions} [box='content-box'] - 크기 추적 시 사용할 박스 모델입니다. `content-box` · `border-box` · `device-pixel-content-box`
 *
 * @returns {UseElementSizeReturnType<T>} 타겟 요소에 연결할 `ref`와 해당 요소의 현재 크기 정보(`size`)입니다.
 * - `ref`: 크기를 추적할 요소에 연결할 callback ref
 * - `size`: 요소의 현재 크기(`width`, `height`). 처음에는 `{ width: 0, height: 0 }` 입니다.
 *
 * @example
 * ```tsx
 * const { ref, size } = useElementSize<HTMLDivElement>('content-box');
 *
 * return <div ref={ref} />;
 * // content: 100px, border: 1px, padding: 10px
 * // => size: { width: 100, height: 100 }
 * ```
 *
 * @example
 * ```tsx
 * const { ref, size } = useElementSize<HTMLDivElement>('border-box');
 *
 * return <div ref={ref} />;
 * // content: 100px, border: 1px, padding: 10px
 * // => size: { width: 122, height: 122 }
 * ```
 */
export function useElementSize<T extends HTMLElement>(
  box: ResizeObserverBoxOptions = 'content-box'
): UseElementSizeReturnType<T> {
  const [size, setSize] = useState<ElementSize>({ width: 0, height: 0 });

  const getBoxSize = useCallback(
    (entry: ResizeObserverEntry) => {
      const boxSizeMap = {
        'border-box': entry.borderBoxSize,
        'content-box': entry.contentBoxSize,
        'device-pixel-content-box': entry.devicePixelContentBoxSize,
      };

      return boxSizeMap[box]?.[0];
    },
    [box]
  );

  const { ref } = useResizeObserver<T>({
    action: (entry) => {
      const boxSize = getBoxSize(entry);

      setSize({
        width: boxSize ? boxSize.inlineSize : entry.contentRect.width,
        height: boxSize ? boxSize.blockSize : entry.contentRect.height,
      });
    },
    box,
  });

  return { ref, size };
}
