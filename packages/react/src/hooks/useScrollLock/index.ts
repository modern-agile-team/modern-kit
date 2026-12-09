import { type RefObject } from 'react';
import { useIsomorphicLayoutEffect } from '../useIsomorphicLayoutEffect';
import { usePreservedCallback } from '../usePreservedCallback';
import { lock, unlock } from './useScrollLock.utils';

export * from './useScrollLock.constants';

/**
 * @description 잠글 요소의 ref, 또는 잠글 때 요소를 찾아 돌려주는 함수입니다.
 */
export type ScrollLockTarget =
  RefObject<HTMLElement | null> | (() => HTMLElement | null);

export interface UseScrollLockOptions {
  enabled?: boolean;
  target?: ScrollLockTarget;
}

/**
 * @description `enabled`인 동안 `<body>` 또는 `target` 요소의 스크롤을 막는 훅입니다.
 *
 * @remarks
 * **잠그는 대상**
 * - `target`을 주면 그 요소를, 없거나 렌더링돼 있지 않으면 `<body>`를 잠급니다.
 * - `target`은 ref, 또는 요소를 돌려주는 함수입니다. 함수는 잠글 때 호출하므로 `document.querySelector`처럼 DOM을 조회해도 SSR에서 안전합니다.
 * - 대상은 `enabled`가 `true`가 될 때(또는 마운트될 때) 정합니다. 잠근 동안 대상 요소가 바뀌거나 나중에 생겨도 따라가지 않습니다.
 *
 * **스크롤바 보정**
 * - 스크롤바가 사라지며 내용이 옆으로 밀리지 않도록, 스크롤바 너비만큼 대상에 오른쪽 여백을 더합니다.
 * - 잠근 동안 대상에 스크롤바 너비를 `REMOVED_BODY_SCROLL_BAR_SIZE_VAR`로 넣습니다. `position: fixed` 요소처럼 대상의 여백이 적용되지 않는 요소는 이 변수로 보정합니다.
 *
 * **넘친 스크롤**
 * - 잠근 동안 대상에 `overscroll-behavior: none`을 겁니다. 안쪽 스크롤이 끝에 닿아 넘친 스크롤로 당겨서 새로고침이나 페이지 전체 바운스가 생기지 않게 합니다.
 *
 * **한계**
 * - `overflow`만 바꾸므로 대상이 아닌 다른 스크롤 영역은 막지 않습니다.
 * - `<body>`를 잠글 때 `<html>`에 `overflow`가 지정돼 있으면 화면 스크롤이 막히지 않습니다.
 *
 * @param {UseScrollLockOptions} [options={}] - 옵션 객체입니다.
 * @param {boolean} [options.enabled=true] - 스크롤을 막을지 여부
 * @param {ScrollLockTarget} [options.target] - 잠글 요소의 ref 또는 요소를 돌려주는 함수. 없으면 `<body>`를 잠급니다.
 * @returns {void}
 *
 * @example
 * // <body> 잠금, target 없음
 * function Comp0({ open }: { open: boolean }) {
 *   useScrollLock({ enabled: open });
 *   ...
 * }
 *
 * @example
 * // 요소 잠금: ref 전달하기1 (같은 컴포넌트 내 요소)
 * function Comp1({ open }: { open: boolean }) {
 *   const ref = useRef<HTMLDivElement>(null);
 *   useScrollLock({ enabled: open, target: ref });
 *
 *   return <div ref={ref} style={{ overflowY: 'auto' }}>...</div>;
 * }
 *
 * @example
 * // 요소 잠금: ref 전달하기2 (다른 컴포넌트 내 요소)
 * function Comp2({ open, targetRef }: { open: boolean; targetRef: RefObject<HTMLDivElement | null> }) {
 *   useScrollLock({
 *     enabled: open,
 *     target: targetRef,
 *   });
 *   ...
 * }
 *
 * @example
 * // 요소 잠금: 선택자로 찾아 잠금
 * function Comp3({ open }: { open: boolean }) {
 *   useScrollLock({
 *     enabled: open,
 *     target: () => document.querySelector<HTMLElement>('#main'),
 *   });
 *   ...
 * }
 */
export function useScrollLock({
  enabled = true,
  target,
}: UseScrollLockOptions = {}): void {
  const getTarget = usePreservedCallback(() =>
    typeof target === 'function' ? target() : target?.current
  );

  useIsomorphicLayoutEffect(() => {
    if (!enabled) return;

    const element = getTarget() ?? document.body;
    lock(element);

    return () => unlock(element);
  }, [enabled, getTarget]);
}
