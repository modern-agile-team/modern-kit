import { copyClipboardText } from '../../clipboard/copyClipboardText';
import { isClient } from '../../device/isClient';
import { canWebShare, toShareText, webShare } from '../_internal/share.utils';

export type ShareContentResult = 'success' | 'copied' | 'cancelled' | 'failed';

export interface ShareContentOptions extends Omit<ShareData, 'text' | 'files'> {
  content?: string;
  throwOnError?: boolean;
}

async function executeShare({
  title,
  url,
  content,
}: ShareContentOptions): Promise<ShareContentResult> {
  if (!isClient()) {
    throw new Error('shareContent 함수는 클라이언트 환경에서만 동작합니다.');
  }

  const shareData: ShareData = { title, url, text: content };

  if (canWebShare(shareData)) {
    return webShare(shareData);
  }

  await copyClipboardText(toShareText(content, url));
  return 'copied';
}

/**
 * @description 텍스트·URL 을 환경에 맞는 방법으로 공유하는 함수입니다.
 *
 * 아래 순서로 처음 해당하는 방법 하나만 사용합니다.
 *
 * **1. Web Share API 로 공유 가능한 환경 → 기기 공유 시트**
 * - `navigator.canShare` 로 데이터를 공유할 수 있는지 먼저 확인합니다.
 * - transient activation(클릭 등 사용자 동작 직후)이 필요하므로 이벤트 핸들러에서 다른 `await` 없이 바로 호출해야 합니다. 그렇지 않으면 `NotAllowedError` 로 실패합니다.
 * - `AbortError`(사용자가 취소했거나 공유할 대상이 없음)는 실패가 아니므로 `'cancelled'` 입니다.
 *
 * **2. 그 외(데스크톱, Web Share API 를 지원하지 않는 웹뷰, `canShare` 가 `false` 등) → 클립보드 복사**
 * - 클립보드는 필드를 나눠 넘길 수 없으므로 `content` 와 `url` 을 공백으로 합친 텍스트(`${content} ${url}`)를 복사합니다.
 *
 * @remarks
 * - 파일은 Web Share API 로만 공유할 수 있어 지원하지 않습니다. 파일 공유는 `shareFiles` 를 사용합니다.
 * - 클립보드에는 url 만 복사하고 싶다면 `content` 를 조건부로 넘깁니다.
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share
 *
 * @param {ShareContentOptions} options - 공유할 내용과 옵션입니다.
 * @param {string} [options.title] - 공유 제목입니다. Web Share 의 `title` 로 쓰이고, 클립보드 복사 시에는 무시됩니다.
 * @param {string} [options.url] - 공유할 URL 입니다. Web Share 의 `url` 로 쓰이고, 클립보드에는 `${content} ${url}` 로 복사됩니다.
 * @param {string} [options.content] - 공유할 본문입니다. Web Share 의 `text` 로 쓰이고, 클립보드에는 `${content} ${url}` 로 복사됩니다.
 * @param {boolean} [options.throwOnError=true] - 공유에 실패했을 때 에러를 발생시킬지 여부입니다. `false` 면 실패 시 `'failed'` 를 반환합니다.
 *
 * @returns {Promise<ShareContentResult>} 공유 결과입니다.
 * - `success` — Web Share API 로 공유했습니다.
 * - `copied` — 클립보드에 복사했습니다.
 * - `cancelled` — 사용자가 공유 시트를 닫았거나 공유할 대상이 없습니다.
 * - `failed` — 실패했습니다. (`throwOnError: false` 일 때만)
 *
 * @throws {Error} `throwOnError` 가 `true` 이면 공유에 실패했을 때 에러를 발생시킵니다.
 *
 * @example
 * const result = await shareContent({
 *   title: '상품 공유',
 *   url: 'https://example.com',
 *   content: '상품을 확인해 보세요',
 *   throwOnError: false,
 * });
 *
 * if (result === 'copied') showToast('클립보드에 복사했습니다.');
 * if (result === 'failed') showToast('공유에 실패했습니다.');
 *
 * @example
 * // 클립보드(데스크톱)에는 url 만 복사하려면 content 를 조건부로 넘깁니다.
 * shareContent({ url: 'https://example.com', content: isMobile() ? content : undefined });
 */
export async function shareContent({
  throwOnError = true,
  ...options
}: ShareContentOptions): Promise<ShareContentResult> {
  try {
    return await executeShare(options);
  } catch (error) {
    if (throwOnError) throw error;
    return 'failed';
  }
}
