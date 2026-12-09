/**
 * @description Android 의 데스크톱 사이트 모드인지 확인합니다.
 * Linux 데스크톱과 같은 UA 를 보내므로 터치 지원으로 구분합니다.
 */
export function isAndroidDesktopMode(): boolean {
  const { userAgent, maxTouchPoints } = window.navigator;

  return /linux x86_64/i.test(userAgent) && maxTouchPoints > 1;
}
