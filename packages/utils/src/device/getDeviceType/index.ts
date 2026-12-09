import { isAndroidDesktopMode } from '../_internal/isAndroidDesktopMode';
import { isMobile } from '../isMobile';
import { isServer } from '../isServer';
import { isTablet } from '../isTablet';

export type DeviceType = 'phone' | 'tablet' | 'desktop' | 'server';

/**
 * @description 현재 장치의 종류를 반환하는 함수입니다.
 *
 * 브라우저 설정과 관계없이 실제 기기 종류를 판별하기 위한 함수입니다.
 *
 * @remarks
 * **판별 기준**
 * - 태블릿은 `isTablet` 으로 판별합니다.
 * - 태블릿이 아닌 모바일 기기(`isMobile`)는 휴대폰입니다.
 * - `isTablet` 에서 태블릿으로 판별되지 않은 데스크톱 사이트 모드의 Android 기기(휴대폰 · 펼친 폴더블)도 휴대폰입니다.
 *
 * @returns {DeviceType} - 장치 종류입니다.
 * - `phone` — 휴대폰
 * - `tablet` — 태블릿
 * - `desktop` — 데스크톱
 * - `server` — 서버 환경
 *
 * @example
 * if (getDeviceType() === 'phone') {
 *   console.log('휴대폰입니다.');
 * }
 */
export function getDeviceType(): DeviceType {
  if (isServer()) return 'server';
  if (isTablet()) return 'tablet';
  if (isMobile() || isAndroidDesktopMode()) return 'phone';

  return 'desktop';
}
