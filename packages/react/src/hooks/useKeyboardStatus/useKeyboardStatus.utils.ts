import {
  getCurrentChromeVersion,
  getInteractiveWidgetValue,
  getOS,
} from '@modern-kit/utils';

/**
 * 키보드가 올라온 것으로 볼 최소 높이 차이(px)
 *
 * 브라우저 주소창이 나타나거나 사라지며 생기는 높이 변화와 구분하기 위한 값입니다.
 */
export const KEYBOARD_HEIGHT_THRESHOLD = 150;

/** `interactive-widget` 기본값이 `resizes-visual` 로 바뀐 Chrome 버전 */
const CHROME_VERSION_WITH_DEFAULT_RESIZES_VISUAL = 108;

/** 쓸 수 없거나(`readonly`, `disabled`) 키보드를 띄우지 않는(`inputmode="none"`) 입력은 제외합니다. */
const ENABLED = ':not([readonly]):not([disabled]):not([inputmode="none"])';

/** 포커스하면 가상 키보드가 올라오는 요소의 선택자 */
const KEYBOARD_TARGET_SELECTOR = [
  'input:not([type])',
  'input[type="email"]',
  'input[type="number"]',
  'input[type="password"]',
  'input[type="search"]',
  'input[type="tel"]',
  'input[type="text"]',
  'input[type="url"]',
  'textarea',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  '[contenteditable="plaintext-only"]',
]
  .map((selector) => `${selector}${ENABLED}`)
  .join(', ');

/**
 * @description 포커스하면 가상 키보드가 올라오는 요소인지 확인합니다.
 *
 * @param {EventTarget | null} target - 확인할 대상 (이벤트의 `target`, `document.activeElement` 등)
 * @returns {boolean} 키보드가 올라오는 요소면 `true`
 */
export const isKeyboardTarget = (
  target: EventTarget | null
): target is HTMLElement =>
  target instanceof HTMLElement && target.matches(KEYBOARD_TARGET_SELECTOR);

/**
 * @description Android 에서 키보드가 올라올 때 시각적 뷰포트(visual viewport)만 줄어드는지 확인합니다.
 *
 * - Chrome 108 미만: 키보드가 올라오면 `innerHeight` 도 함께 줄어듭니다.
 * - Chrome 108 이상: `interactive-widget` 값이 없거나 `resizes-visual` 이면 `visualViewport` 만 줄어듭니다.
 *
 * @see https://developer.chrome.com/blog/viewport-resize-behavior
 */
const shouldUseVisualViewport = (): boolean => {
  const chromeVersion = getCurrentChromeVersion();

  if (chromeVersion === null) return false;
  if (chromeVersion < CHROME_VERSION_WITH_DEFAULT_RESIZES_VISUAL) return false;

  const interactiveWidget = getInteractiveWidgetValue();

  return interactiveWidget === null || interactiveWidget === 'resizes-visual';
};

export type KeyboardMeasureMode = 'visualViewport' | 'innerHeight' | null;

/**
 * @description 현재 환경에서 키보드 높이를 어떤 방식으로 잴지 고릅니다.
 *
 * @returns {KeyboardMeasureMode} 측정 방식
 * - `visualViewport`: 키보드가 시각적 뷰포트만 줄이는 환경 (iOS, Android Chrome 108 이상)
 * - `innerHeight`: 키보드가 레이아웃 뷰포트도 줄이는 환경 (그 외 Android)
 * - `null`: 키보드를 감지하지 않는 환경 (iOS, Android 가 아닌 환경, 서버)
 */
export const getKeyboardMeasureMode = (): KeyboardMeasureMode => {
  const os = getOS();

  if (os === 'ios') return 'visualViewport';
  if (os === 'android') {
    return shouldUseVisualViewport() ? 'visualViewport' : 'innerHeight';
  }
  return null;
};
