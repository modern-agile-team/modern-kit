import { isServer } from '../isServer';
import { isMobile } from '../isMobile';
import { isIPad } from '../isIPad';

/**
 * @description 현재 장치의 운영체제를 반환하는 함수입니다.
 *
 * Mac 과 같은 UA 를 보내는 iPadOS Safari 도 `isIPad` 로 판별해 `ios` 로 봅니다.
 *
 * @returns {'server' | 'ios' | 'android' | 'otherMobile' | 'web'} 운영체제
 * - `server`: 서버 환경
 * - `ios`: iPhone, iPad, iPod
 * - `android`: Android
 * - `otherMobile`: 그 외 모바일 장치
 * - `web`: 그 외 (데스크톱)
 *
 * @example
 * getOS(); // 'ios' | 'android' | 'otherMobile' | 'web' | 'server'
 */
export function getOS() {
  if (isServer()) {
    return 'server';
  }

  const isIos =
    !!window.navigator.userAgent.match(/ipad|iphone|ipod/i) || isIPad();
  if (isIos) {
    return 'ios';
  }

  const isAndroid = !!window.navigator.userAgent.match(/Android/i);
  if (isAndroid) {
    return 'android';
  }

  if (isMobile()) {
    return 'otherMobile';
  }

  return 'web';
}
