import { isKeyboardTarget } from '../useKeyboardStatus/useKeyboardStatus.utils';

/** 터치 시작 위치에서 이만큼(px) 넘게 움직이면 방향을 정합니다. */
export const TOUCH_SLOP = 10;

/** 이 속성이 있는 요소나 그 안의 요소에 포커스가 있으면 스크롤해도 키보드를 내리지 않습니다. */
const KEEP_KEYBOARD_SELECTOR = '[data-keep-keyboard]';

/** 내용이 길어지면 세로로 스크롤될 수 있는 입력 요소의 선택자 */
const EDITABLE_SELECTOR = [
  'textarea',
  '[contenteditable=""]',
  '[contenteditable="true"]',
  '[contenteditable="plaintext-only"]',
].join(', ');

/**
 * @description 포커스된 요소가 스크롤할 때 키보드를 내려도 되는 입력 요소면 그 요소를 반환합니다.
 *
 * @returns {HTMLElement | null} 키보드를 내릴 입력 요소. 키보드가 올라오는 요소가 아니거나 `data-keep-keyboard` 범위 안이면 `null` 입니다.
 */
export const getHideableFocusedElement = (): HTMLElement | null => {
  const { activeElement } = document;

  if (!isKeyboardTarget(activeElement)) return null;
  if (activeElement.closest(KEEP_KEYBOARD_SELECTOR)) return null;

  return activeElement;
};

/** 요소의 내용이 세로로 스크롤되는지 확인합니다. */
const canScrollY = (element: Element): boolean => {
  const { overflowY } = getComputedStyle(element);

  return (
    (overflowY === 'auto' || overflowY === 'scroll') &&
    element.scrollHeight > element.clientHeight
  );
};

/** 스크롤 영역에서 내용이 보이는 높이. 패딩만큼만 넘쳐도 스크롤되므로 패딩을 뺍니다. */
const getVisibleContentHeight = (element: Element): number => {
  const { paddingTop, paddingBottom } = getComputedStyle(element);

  return (
    element.clientHeight -
    (parseFloat(paddingTop) || 0) -
    (parseFloat(paddingBottom) || 0)
  );
};

/** 높이를 늘린 입력 요소 대신 바로 감싼 요소가 스크롤되는지 확인합니다. */
const scrollsWrapper = (editable: Element): boolean => {
  const wrapper = editable.parentElement;

  return (
    wrapper !== null &&
    canScrollY(wrapper) &&
    editable.getBoundingClientRect().height > getVisibleContentHeight(wrapper)
  );
};

/**
 * @description 터치가 내용을 세로로 스크롤할 수 있는 입력 영역(`textarea`, `contenteditable`)에서 시작했는지 확인합니다.
 *
 * - 입력 요소 자신이 스크롤되거나, 높이를 늘린 입력 요소 대신 바로 감싼 요소가 스크롤되면 `true` 입니다.
 * - 감싼 요소의 패딩을 터치한 경우도 포함합니다.
 * - 그보다 바깥의 스크롤 영역(페이지, BottomSheet 등)은 입력 내용의 스크롤로 보지 않습니다.
 *
 * @param {EventTarget | null} target - 터치 이벤트의 `target`
 * @returns {boolean} 입력 내용을 스크롤하는 터치면 `true`
 */
export const startsInScrollableEditable = (
  target: EventTarget | null
): boolean => {
  if (!(target instanceof Element)) return false;

  const editable = target.closest(EDITABLE_SELECTOR);
  if (editable) return canScrollY(editable) || scrollsWrapper(editable);

  const childEditable = Array.from(target.children).find((child) =>
    child.matches(EDITABLE_SELECTOR)
  );
  return childEditable !== undefined && scrollsWrapper(childEditable);
};
