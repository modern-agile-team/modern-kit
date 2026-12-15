import { isServer } from '../isServer';

/**
 * @description `userAgent`에서 Chrome의 메이저 버전을 가져오는 함수입니다.
 *
 * Edge, Samsung Internet, Android WebView처럼 `userAgent`에 `Chrome/버전`이 있는 Chromium 기반 브라우저에서도 그 버전을 반환합니다.
 *
 * @returns {number | null} Chrome 메이저 버전. `userAgent`에 Chrome 버전이 없거나 서버 환경이면 `null`을 반환합니다.
 *
 * @example
 * // Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Mobile Safari/537.36
 * getCurrentChromeVersion(); // 110
 */
export function getCurrentChromeVersion(): number | null {
  if (isServer()) return null;

  const version = window.navigator.userAgent.match(/Chrome\/(\d+)\./)?.[1];

  return version ? Number(version) : null;
}
