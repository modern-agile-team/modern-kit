import { isServer } from '../isServer';

/**
 * @description 현재 장치가 iPad 인지 여부를 확인하는 함수입니다.
 *
 * iPadOS 13+ Safari 는 Mac 과 같은 UA 를 보내므로, UA 가 Mac 이어도 터치를 지원하면 iPad 로 판별합니다.
 * 서버 환경에서는 항상 `false` 를 반환합니다.
 *
 * @returns {boolean} - iPad 라면 `true`, 그렇지 않다면 `false` 를 반환합니다.
 *
 * @see https://webkit.org/blog/9674/new-webkit-features-in-safari-13/
 *
 * @example
 * if (isIPad()) {
 *   console.log('iPad 입니다.');
 * }
 */
export function isIPad(): boolean {
  if (isServer()) return false;

  const { userAgent, maxTouchPoints } = window.navigator;

  return (
    /ipad/i.test(userAgent) ||
    (/macintosh/i.test(userAgent) && maxTouchPoints > 1)
  );
}
