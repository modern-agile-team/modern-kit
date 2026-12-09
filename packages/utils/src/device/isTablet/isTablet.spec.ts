import { afterEach, describe, expect, it, vi } from 'vitest';
import { isTablet } from '.';

afterEach(() => {
  vi.unstubAllGlobals();
});

const DESKTOP_MODE_USER_AGENT =
  'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36';

describe('isTablet', () => {
  it('태블릿이면 true를 반환해야 합니다.', () => {
    // [iPad, iPadOS(Mac 과 같은 UA), Android 태블릿]
    const NAVIGATORS = [
      {
        userAgent: 'Mozilla/5.0 (iPad; CPU OS 14_0 like Mac OS X)',
        maxTouchPoints: 5,
      },
      {
        userAgent:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
        maxTouchPoints: 5,
      },
      {
        userAgent:
          'Mozilla/5.0 (Linux; Android 13; SM-X700) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
        maxTouchPoints: 5,
      },
    ];

    NAVIGATORS.forEach((navigator) => {
      vi.stubGlobal('window', { navigator });

      expect(isTablet()).toBe(true);
    });
  });

  it('휴대폰이나 데스크톱이면 false를 반환해야 합니다.', () => {
    // [iPhone, Android 휴대폰, 터치를 지원하지 않는 Mac]
    const NAVIGATORS = [
      {
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        maxTouchPoints: 5,
      },
      {
        userAgent:
          'Mozilla/5.0 (Linux; Android 13; SM-S911N) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
        maxTouchPoints: 5,
      },
      {
        userAgent:
          'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15',
        maxTouchPoints: 0,
      },
    ];

    NAVIGATORS.forEach((navigator) => {
      vi.stubGlobal('window', { navigator });

      expect(isTablet()).toBe(false);
    });
  });

  it('데스크톱 사이트 모드라도 터치를 지원하고 화면이 크면 true를 반환해야 합니다.', () => {
    vi.stubGlobal('window', {
      navigator: { userAgent: DESKTOP_MODE_USER_AGENT, maxTouchPoints: 5 },
      screen: { width: 800, height: 1280 },
    });

    expect(isTablet()).toBe(true);
  });

  it('데스크톱 사이트 모드의 휴대폰 · 펼친 폴더블이나 터치를 지원하지 않는 Linux 면 false를 반환해야 합니다.', () => {
    // [데스크톱 사이트 모드 휴대폰, 데스크톱 사이트 모드 펼친 폴더블, Linux 데스크톱]
    const WINDOWS = [
      {
        navigator: { userAgent: DESKTOP_MODE_USER_AGENT, maxTouchPoints: 5 },
        screen: { width: 412, height: 915 },
      },
      {
        navigator: { userAgent: DESKTOP_MODE_USER_AGENT, maxTouchPoints: 5 },
        screen: { width: 744, height: 860 },
      },
      {
        navigator: { userAgent: DESKTOP_MODE_USER_AGENT, maxTouchPoints: 0 },
        screen: { width: 1920, height: 1080 },
      },
    ];

    WINDOWS.forEach((window) => {
      vi.stubGlobal('window', window);

      expect(isTablet()).toBe(false);
    });
  });

  it('서버 환경이라면 false를 반환해야 합니다.', () => {
    vi.stubGlobal('window', undefined);

    expect(isTablet()).toBe(false);
  });
});
