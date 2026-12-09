import { isClient } from '../../device/isClient';
import { canWebShare, webShare } from '../_internal/share.utils';

export type ShareFilesResult = 'success' | 'cancelled' | 'failed';

export interface ShareFilesOptions extends Omit<ShareData, 'text'> {
  content?: string;
  throwOnError?: boolean;
}

async function executeShare({
  title,
  url,
  content,
  files,
}: ShareFilesOptions): Promise<ShareFilesResult> {
  if (!isClient()) {
    throw new Error('shareFiles 함수는 클라이언트 환경에서만 동작합니다.');
  }

  const shareData: ShareData = { title, url, text: content, files };

  if (!canWebShare(shareData)) {
    throw new Error('파일 공유를 지원하지 않는 환경입니다.');
  }

  return webShare(shareData);
}

/**
 * @description Web Share API 로 파일을 기기 공유 시트에 띄워 공유하는 함수입니다.
 *
 * 파일은 Web Share API 로만 공유할 수 있으므로 `shareContent` 와 달리 다른 방법(클립보드)으로 대체하지 않습니다.
 * 텍스트·URL 만 공유한다면 `shareContent` 를 사용합니다.
 *
 * Web Share API 를 지원하지 않는 웹뷰, 데스크톱 등 Web Share API 가 없거나 `navigator.canShare` 가 `false` 인 환경에서는 실패합니다.
 *
 * - transient activation(클릭 등 사용자 동작 직후)이 필요하므로 이벤트 핸들러에서 다른 `await` 없이 바로 호출해야 합니다. 그렇지 않으면 `NotAllowedError` 로 실패합니다.
 * - `AbortError`(사용자가 취소했거나 공유할 대상이 없음)는 실패가 아니므로 `'cancelled'` 입니다.
 *
 * @see https://developer.mozilla.org/ko/docs/Web/API/Navigator/share
 *
 * @param {ShareFilesOptions} options - 공유할 파일과 옵션입니다.
 * @param {File[]} options.files - 공유할 파일입니다.
 * @param {string} [options.title] - 공유 제목입니다.
 * @param {string} [options.url] - 파일과 함께 공유할 URL 입니다.
 * @param {string} [options.content] - 파일과 함께 공유할 본문입니다. (Web Share `text`)
 * @param {boolean} [options.throwOnError=true] - 공유에 실패했을 때 에러를 발생시킬지 여부, false 면 실패 시 `'failed'` 를 반환합니다.
 *
 * @returns {Promise<ShareFilesResult>} 공유 결과입니다.
 * - `success` — 공유했습니다.
 * - `cancelled` — 사용자가 공유 시트를 닫았거나 공유할 대상이 없습니다.
 * - `failed` — 실패했습니다. (`throwOnError: false` 일 때만)
 *
 * @throws {Error} throwOnError 가 true 이면 공유에 실패했을 때(지원하지 않는 환경 포함) 에러를 발생시킵니다.
 *
 * @example
 * const result = await shareFiles({
 *   files: [new File([blob], 'image.png', { type: 'image/png' })],
 *   title: '이미지 공유',
 *   throwOnError: false,
 * });
 * if (result === 'failed') showToast('파일을 공유할 수 없습니다.');
 */
export async function shareFiles({
  throwOnError = true,
  ...options
}: ShareFilesOptions): Promise<ShareFilesResult> {
  try {
    return await executeShare(options);
  } catch (error) {
    if (throwOnError) throw error;
    return 'failed';
  }
}
