import { afterEach, describe, expect, it, vi } from 'vitest';
import { getDeviceType } from '.';

const DESKTOP_MODE_USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getDeviceType', () => {
  it('태블릿이면 tablet 을 반환해야 합니다.', () => {
    vi.stubGlobal('window', {
      navigator: {
        userAgent:
          'Mozilla/5.0 (Linux; Android 13; SM-X700) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        maxTouchPoints: 5,
      },
    });

    expect(getDeviceType()).toBe('tablet');
  });

  it('휴대폰이면 phone 을 반환해야 합니다.', () => {
    vi.stubGlobal('window', {
      navigator: {
        userAgent:
          'Mozilla/5.0 (Linux; Android 13; SM-S911N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
        maxTouchPoints: 5,
      },
    });

    expect(getDeviceType()).toBe('phone');
  });

  it('데스크톱 사이트 모드의 휴대폰 · 펼친 폴더블이면 phone 을 반환해야 합니다.', () => {
    // [휴대폰, 펼친 폴더블]
    const SCREENS = [
      { width: 412, height: 915 },
      { width: 744, height: 860 },
    ];

    SCREENS.forEach((screen) => {
      vi.stubGlobal('window', {
        navigator: { userAgent: DESKTOP_MODE_USER_AGENT, maxTouchPoints: 5 },
        screen,
      });

      expect(getDeviceType()).toBe('phone');
    });
  });

  it('터치를 지원하지 않는 데스크톱이면 desktop 을 반환해야 합니다.', () => {
    vi.stubGlobal('window', {
      navigator: {
        userAgent:
          'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        maxTouchPoints: 0,
      },
    });

    expect(getDeviceType()).toBe('desktop');
  });

  it('서버 환경이라면 server 를 반환해야 합니다.', () => {
    vi.stubGlobal('window', undefined);

    expect(getDeviceType()).toBe('server');
  });
});
