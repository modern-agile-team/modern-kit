import { REMOVED_BODY_SCROLL_BAR_SIZE_VAR } from './useScrollLock.constants';

const LOCKED_STYLE = {
  'overflow-x': 'hidden',
  'overflow-y': 'hidden',
  'overscroll-behavior-x': 'none',
  'overscroll-behavior-y': 'none',
} as const;

type LockedStyleProperty = keyof typeof LOCKED_STYLE;

interface LockState {
  count: number;
  originalStyle: Record<LockedStyleProperty | 'padding-right', string>;
}

const LOCKED_STYLE_PROPERTIES = Object.keys(
  LOCKED_STYLE
) as LockedStyleProperty[];

const locks = new Map<HTMLElement, LockState>();

/**
 * @description 잠그면 사라질 세로 스크롤바의 너비를 반환합니다.
 * `<body>`는 화면(뷰포트) 스크롤바를, 그 밖의 요소는 자기 스크롤바를 측정합니다.
 */
function getScrollbarWidth(target: HTMLElement): number {
  if (target === document.body) {
    return window.innerWidth - document.documentElement.clientWidth;
  }

  const { borderLeftWidth, borderRightWidth } = getComputedStyle(target);
  const borderWidth =
    (parseFloat(borderLeftWidth) || 0) + (parseFloat(borderRightWidth) || 0);

  return Math.max(target.offsetWidth - target.clientWidth - borderWidth, 0);
}

/**
 * @description 대상의 스크롤을 막습니다. 이미 잠겨 있으면 잠금 수만 늘립니다.
 *
 * `overflow`, `overscroll-behavior` 는 축약 속성이 아닌 개별 속성(`-x`, `-y`)으로 저장하고 바꿉니다.
 * 축약 속성으로 저장하면 `overflow-y` 만 지정된 요소에서 원래 값을 읽지 못하고, 되돌릴 때 `overflow-y` 까지 지워지기 때문입니다.
 *
 * @example
 * // 스크롤바 15px 인 화면에서 <body> 를 처음 잠글 때
 * lock(document.body);
 * // body.style: overflow-x/y: hidden; overscroll-behavior-x/y: none; padding-right: calc(0px + 15px); --removed-body-scroll-bar-size: 15px
 */
export function lock(target: HTMLElement): void {
  const state = locks.get(target);

  if (state) {
    state.count += 1;
    return;
  }

  const scrollbarWidth = getScrollbarWidth(target);

  const originalStyle = {
    'padding-right': target.style.paddingRight,
  } as LockState['originalStyle'];

  for (const property of LOCKED_STYLE_PROPERTIES) {
    originalStyle[property] = target.style.getPropertyValue(property);
    target.style.setProperty(property, LOCKED_STYLE[property]);
  }

  locks.set(target, { count: 1, originalStyle });

  target.style.setProperty(
    REMOVED_BODY_SCROLL_BAR_SIZE_VAR,
    `${scrollbarWidth}px`
  );

  if (scrollbarWidth > 0) {
    target.style.paddingRight = `calc(${getComputedStyle(target).paddingRight} + ${scrollbarWidth}px)`;
  }
}

/**
 * @description 잠금 수를 줄이고, 마지막 잠금이 풀리면 원래 스타일로 되돌립니다.
 *
 * @example
 * unlock(document.body);
 * // body.style: 잠그기 전 인라인 스타일로 복구
 */
export function unlock(target: HTMLElement): void {
  const state = locks.get(target);

  if (!state) return;

  state.count -= 1;

  if (state.count > 0) return;

  for (const property of LOCKED_STYLE_PROPERTIES) {
    target.style.setProperty(property, state.originalStyle[property]);
  }

  target.style.paddingRight = state.originalStyle['padding-right'];
  target.style.removeProperty(REMOVED_BODY_SCROLL_BAR_SIZE_VAR);
  locks.delete(target);
}
