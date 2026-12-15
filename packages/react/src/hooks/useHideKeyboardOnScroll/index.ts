'use client';

import { useEffect } from 'react';
import { useKeyboardStatus } from '../useKeyboardStatus';
import {
  getHideableFocusedElement,
  startsInScrollableEditable,
  TOUCH_SLOP,
} from './useHideKeyboardOnScroll.utils';

interface TouchState {
  startX: number;
  startY: number;
  canHide: boolean;
}

/**
 * @description 모바일(iOS, Android)에서 키보드가 올라온 채로 화면을 위아래로 끌면 키보드를 내리는 훅입니다.
 *
 * 포커스된 입력 요소(텍스트 계열 `input`, `textarea`, `contenteditable`)를 blur 해서 내립니다.
 *
 * @remarks
 * **내리는 때**
 * - 키보드가 다 올라온 뒤(`useKeyboardStatus` 가 `keyboardUpEnd`)에만 동작합니다.
 * - 터치 시작 위치에서 처음 10px 를 넘게 움직였을 때 한 번만 방향을 정하고, 세로 이동이 가로 이동보다 작지 않으면 내립니다.
 * - scroll 이벤트가 아니라 터치 이동으로 판단하므로, 스크롤할 내용이 없는 화면이나 입력 요소 위에서 끌어도 내려갑니다.
 * - 키보드가 다 올라오기 전에 시작한 터치는 그 뒤 첫 이동 위치부터 거리를 잽니다.
 *
 * **내리지 않는 때**
 * - 처음 움직인 방향이 가로이면(캐러셀 스와이프 등) 그 터치가 끝날 때까지 내리지 않습니다.
 * - 내용이 스크롤되는 `textarea`, `contenteditable` 에서 시작한 터치로는 내리지 않습니다.
 *   - 입력 요소의 높이를 내용만큼 늘리고 바로 감싼 요소를 스크롤하는 경우도 포함합니다.
 * - 포커스된 요소나 그 조상에 `data-keep-keyboard` 속성이 있으면 내리지 않습니다.
 *
 * @returns {void}
 *
 * @example
 * // 애플리케이션 최상단에서 한 번 호출
 * const App = () => {
 *   useHideKeyboardOnScroll();
 *
 *   return <Router />;
 * };
 *
 * @example
 * // 특정 입력 요소나 영역을 제외하는 경우
 * <input data-keep-keyboard />
 *
 * <form data-keep-keyboard>
 *   <input />
 *   <textarea />
 * </form>
 */
export function useHideKeyboardOnScroll(): void {
  const keyboardStatus = useKeyboardStatus();

  useEffect(() => {
    if (keyboardStatus !== 'keyboardUpEnd') return;

    const controller = new AbortController();
    const listenerOptions = { passive: true, signal: controller.signal };
    let touch: TouchState | null = null;

    const startTouch = (event: TouchEvent, point: Touch) => {
      touch = {
        startX: point.clientX,
        startY: point.clientY,
        canHide:
          getHideableFocusedElement() !== null &&
          !startsInScrollableEditable(event.target),
      };
    };

    const handleTouchStart = (event: TouchEvent) => {
      const point = event.touches[0];

      if (point) startTouch(event, point);
    };

    const handleTouchMove = (event: TouchEvent) => {
      const point = event.touches[0];
      if (!point) return;

      if (!touch) {
        startTouch(event, point);
        return;
      }
      if (!touch.canHide) return;

      const deltaX = Math.abs(point.clientX - touch.startX);
      const deltaY = Math.abs(point.clientY - touch.startY);
      if (Math.max(deltaX, deltaY) <= TOUCH_SLOP) return;

      touch.canHide = false;
      if (deltaY >= deltaX) getHideableFocusedElement()?.blur();
    };

    const endTouch = () => {
      touch = null;
    };

    window.addEventListener('touchstart', handleTouchStart, listenerOptions);
    window.addEventListener('touchmove', handleTouchMove, listenerOptions);
    window.addEventListener('touchend', endTouch, listenerOptions);
    window.addEventListener('touchcancel', endTouch, listenerOptions);

    return () => controller.abort();
  }, [keyboardStatus]);
}
