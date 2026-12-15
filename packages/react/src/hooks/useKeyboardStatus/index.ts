import { useRef, useState } from 'react';
import { useEventListener } from '../useEventListener';
import { useOnceEffect } from '../useOnceEffect';
import { useVisibilityChange } from '../useVisibilityChange';
import {
  getKeyboardMeasureMode,
  isKeyboardTarget,
  KEYBOARD_HEIGHT_THRESHOLD,
} from './useKeyboardStatus.utils';

export type KeyboardStatus =
  | 'idle'
  | 'keyboardUpStart'
  | 'keyboardUpEnd'
  | 'keyboardDownStart'
  | 'keyboardDownEnd';

interface BaseViewport {
  width: number;
  height: number;
}

/**
 * @description 모바일(iOS, Android)에서 가상 키보드의 상태를 추적하는 훅입니다.
 *
 * 키보드가 움직이기 시작한 시점은 입력 요소의 `focusin`/`focusout` 으로, 다 움직인 시점은 화면 높이 변화로 감지합니다.
 *
 * @remarks
 * - **iOS, Android Chrome 108 이상**: `window.innerHeight` 와 `window.visualViewport` 높이의 차이로 감지합니다.
 *   - Android Chrome 에서 `interactive-widget` 값이 `resizes-content`, `overlays-content` 이면 아래 방식을 사용합니다.
 * - **그 외 Android**: 입력 요소에 포커스가 없을 때의 `window.innerHeight` 를 기준으로, 그보다 얼마나 줄었는지로 감지합니다.
 *   - 화면을 회전하면(너비가 바뀌면) 기준을 다시 잽니다.
 *   - 입력 요소에 포커스가 있는 채로 마운트하거나 회전하면 기준을 알 수 없어, 포커스가 풀릴 때까지 높이로 감지하지 않습니다.
 * - Android WebView 도 Chrome 버전과 `interactive-widget` 값으로만 구분합니다.
 *   - 키보드가 올라올 때 `window.innerHeight` 도 함께 줄어드는 WebView 에서는 `interactive-widget=resizes-content` 를 지정해야 감지할 수 있습니다.
 * - 높이 차이가 150px 보다 클 때만 키보드가 올라온 것으로 봅니다.
 * - `Start` 상태에서 반대 방향의 포커스 이벤트가 오면 바로 `End` 상태로 바꿉니다. iOS 는 키보드가 다 움직인 뒤에만 resize 이벤트를 보내, 중간에 방향이 바뀌면 `End` 를 놓치기 때문입니다.
 * - 키보드가 열린 채 화면을 벗어나면(탭 전환, 앱 전환 등) 입력 요소의 포커스를 해제합니다.
 * - 화면을 확대하면 `visualViewport` 의 높이가 줄어 키보드가 올라온 것으로 잘못 볼 수 있습니다.
 *
 * @returns {KeyboardStatus} 키보드의 현재 상태
 * - `idle`: 초기 상태 또는 iOS, Android 가 아닌 환경
 * - `keyboardUpStart`: 키보드가 올라가기 시작한 상태
 * - `keyboardUpEnd`: 키보드가 다 올라온 상태
 * - `keyboardDownStart`: 키보드가 내려가기 시작한 상태
 * - `keyboardDownEnd`: 키보드가 다 내려간 상태
 *
 * @example
 * const keyboardStatus = useKeyboardStatus();
 * const isKeyboardOpen = keyboardStatus === 'keyboardUpEnd';
 */
export function useKeyboardStatus(): KeyboardStatus {
  const [keyboardStatus, setKeyboardStatus] = useState<KeyboardStatus>('idle');
  const [measureMode] = useState(getKeyboardMeasureMode);
  const baseViewportRef = useRef<BaseViewport | null>(null);

  const isVisualViewportMode = measureMode === 'visualViewport';
  const isInnerHeightMode = measureMode === 'innerHeight';
  const enabled = measureMode !== null;

  const updateEndStatus = (keyboardHeight: number) => {
    setKeyboardStatus(
      keyboardHeight > KEYBOARD_HEIGHT_THRESHOLD
        ? 'keyboardUpEnd'
        : 'keyboardDownEnd'
    );
  };

  const measureByVisualViewport = () => {
    if (!window.visualViewport) return;

    updateEndStatus(window.innerHeight - window.visualViewport.height);
  };

  /**
   * 같은 방향에서는 더 큰 높이를 기준으로 유지합니다.
   * 주소창이 나타나 잠깐 줄어든 높이가 기준이 되지 않게 하기 위함입니다.
   */
  const measureByInnerHeight = () => {
    const { innerWidth: width, innerHeight: height } = window;
    const prevBase = baseViewportRef.current;
    const isSameOrientation = prevBase?.width === width;
    const isFocused = isKeyboardTarget(document.activeElement);

    if (isFocused && !isSameOrientation) return;

    const baseHeight = isSameOrientation
      ? Math.max(prevBase.height, height)
      : height;

    baseViewportRef.current = { width, height: baseHeight };
    updateEndStatus(isFocused ? baseHeight - height : 0);
  };

  useOnceEffect(() => {
    if (isVisualViewportMode) measureByVisualViewport();
    if (isInnerHeightMode) measureByInnerHeight();
  });

  useEventListener(
    isVisualViewportMode ? window.visualViewport : null,
    'resize',
    measureByVisualViewport
  );
  useEventListener(
    isInnerHeightMode ? window : null,
    'resize',
    measureByInnerHeight
  );

  useEventListener(enabled ? document : null, 'focusin', (event) => {
    if (!isKeyboardTarget(event.target)) return;

    setKeyboardStatus((prev) =>
      prev === 'keyboardDownStart' ? 'keyboardUpEnd' : 'keyboardUpStart'
    );
  });

  useEventListener(enabled ? document : null, 'focusout', (event) => {
    if (!isKeyboardTarget(event.target)) return;

    setKeyboardStatus((prev) =>
      prev === 'keyboardUpStart' ? 'keyboardDownEnd' : 'keyboardDownStart'
    );
  });

  useVisibilityChange({
    enabled,
    onHide: () => {
      const { activeElement } = document;

      if (isKeyboardTarget(activeElement)) activeElement.blur();
    },
  });

  return keyboardStatus;
}
