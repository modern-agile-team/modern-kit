/**
 * @description 스크롤을 잠근 동안 잠긴 요소에 넣는, 사라진 스크롤바 너비를 담은 CSS 변수 이름입니다.
 *
 * @remarks
 * - 잠그지 않았을 때는 변수가 없으므로 `var(--removed-body-scroll-bar-size, 0px)`처럼 기본값과 함께 씁니다.
 * - 잠긴 요소에 넣으므로 그 요소의 자손에서만 읽을 수 있습니다. 기본 대상인 `<body>`를 잠그면 페이지 전체에서 읽힙니다.
 *
 * @example
 * // position: fixed 요소가 스크롤바 자리만큼 넓어지지 않게 보정
 * <header style={{ paddingRight: `var(${REMOVED_BODY_SCROLL_BAR_SIZE_VAR}, 0px)` }} />
 */
export const REMOVED_BODY_SCROLL_BAR_SIZE_VAR =
  '--removed-body-scroll-bar-size';
