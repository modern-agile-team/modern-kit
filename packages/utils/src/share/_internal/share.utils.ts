/**
 * @description Web Share API 로 `data` 를 공유합니다.
 * `AbortError`(사용자가 취소했거나 공유할 대상이 없음)는 실패가 아니므로 `'cancelled'` 를 반환합니다.
 */
export const webShare = async (
  data: ShareData
): Promise<'success' | 'cancelled'> => {
  try {
    await navigator.share(data);
    return 'success';
  } catch (error: unknown) {
    if (error instanceof DOMException && error.name === 'AbortError') {
      return 'cancelled';
    }

    throw error;
  }
};

/**
 * @description Web Share API 로 `data` 를 공유할 수 있으면 `true` 를 반환합니다.
 * `navigator.canShare` 는 `navigator.share` 보다 늦게 추가되어, 없으면 공유할 수 있다고 봅니다.
 */
export const canWebShare = (data: ShareData): boolean => {
  if (typeof navigator.share !== 'function') return false;
  if (typeof navigator.canShare !== 'function') return true;

  return navigator.canShare(data);
};

/**
 * @description 클립보드처럼 필드를 나눠 넘길 수 없는 곳에 쓸 텍스트를 만듭니다. `content` 와 `url` 을 공백으로 합칩니다.
 *
 * @example
 * toShareText('상품을 확인해 보세요', 'https://example.com'); // '상품을 확인해 보세요 https://example.com'
 */
export const toShareText = (content?: string, url?: string): string =>
  [content, url].filter(Boolean).join(' ');
