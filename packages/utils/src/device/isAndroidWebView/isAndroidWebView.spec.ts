import { afterEach, describe, expect, it, vi } from 'vitest';
import { isAndroidWebView } from '.';

// node 환경에는 window 가 없으므로, 테스트마다 userAgent 를 가진 window 를 주입합니다.
const stubUserAgent = (userAgent: string) => {
  vi.stubGlobal('window', { navigator: { userAgent } });
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('isAndroidWebView', () => {
  it('userAgent에 wv 토큰이 있으면 true를 반환해야 합니다', () => {
    stubUserAgent(
      'Mozilla/5.0 (Linux; Android 14; Pixel 8 Build/UD1A; wv) AppleWebKit/537.36 (KHTML, like Gecko) Version/4.0 Chrome/120.0.0.0 Mobile Safari/537.36'
    );

    expect(isAndroidWebView()).toBe(true);
  });

  it.each([
    {
      name: 'Android Chrome',
      userAgent:
        'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Mobile Safari/537.36',
    },
    {
      name: 'iOS WebView',
      userAgent:
        'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Mobile/15E148',
    },
  ])('$name이면 false를 반환해야 합니다', ({ userAgent }) => {
    stubUserAgent(userAgent);

    expect(isAndroidWebView()).toBe(false);
  });

  it('서버 환경에서는 false를 반환해야 합니다', () => {
    vi.stubGlobal('window', undefined);

    expect(isAndroidWebView()).toBe(false);
  });
});
