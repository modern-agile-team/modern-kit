import { isServer } from '../isServer';

const INTERACTIVE_WIDGET_VALUES = [
  'resizes-visual',
  'resizes-content',
  'overlays-content',
] as const;

export type InteractiveWidgetValue = (typeof INTERACTIVE_WIDGET_VALUES)[number];

const isInteractiveWidgetValue = (
  value: string | undefined
): value is InteractiveWidgetValue =>
  INTERACTIVE_WIDGET_VALUES.some((widgetValue) => widgetValue === value);

/**
 * @description viewport 메타 태그에서 `interactive-widget` 값을 가져오는 함수입니다.
 *
 * `interactive-widget`은 가상 키보드가 올라올 때 화면 영역의 크기를 어떻게 바꿀지 정합니다.
 *
 * @returns {InteractiveWidgetValue | null} `interactive-widget` 값. 메타 태그나 값이 없거나, 아래 세 값이 아니거나, 서버 환경이면 `null`을 반환합니다.
 * - `resizes-visual`: 시각적 뷰포트(visual viewport)의 크기만 줄입니다.
 * - `resizes-content`: 시각적 뷰포트와 레이아웃 뷰포트의 크기를 모두 줄입니다.
 * - `overlays-content`: 크기를 바꾸지 않고 키보드가 콘텐츠를 덮습니다.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport#interactive-widget
 *
 * @example
 * // <meta name="viewport" content="width=device-width, interactive-widget=resizes-content" />
 * getInteractiveWidgetValue(); // 'resizes-content'
 */
export function getInteractiveWidgetValue(): InteractiveWidgetValue | null {
  if (isServer()) return null;

  const content = document
    .querySelector('meta[name="viewport"]')
    ?.getAttribute('content');
  if (!content) return null;

  for (const param of content.split(',')) {
    const [key, value] = param.split('=').map((part) => part.trim());

    if (key === 'interactive-widget' && isInteractiveWidgetValue(value)) {
      return value;
    }
  }

  return null;
}
