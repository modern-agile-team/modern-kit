import { isServer } from '../isServer';

/**
 * @description 현재 환경이 Android WebView인지 여부를 확인하는 함수입니다.
 *
 * `userAgent`의 `wv` 토큰으로 판별하므로, 앱에서 `userAgent`를 바꿔 토큰이 없으면 `false`를 반환합니다.
 *
 * @returns {boolean} Android WebView라면 `true`, 그렇지 않거나 서버 환경이면 `false`를 반환합니다.
 *
 * @see https://android-developers.googleblog.com/2024/12/user-agent-reduction-on-android-webview.html
 *
 * @example
 * if (isAndroidWebView()) {
 *   console.log('Android WebView에서 실행 중입니다.');
 * }
 */
export function isAndroidWebView(): boolean {
  if (isServer()) return false;

  return /; wv\)/.test(window.navigator.userAgent);
}
