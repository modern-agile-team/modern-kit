import { afterEach, describe, expect, it, vi } from 'vitest';
import { getCurrentChromeVersion } from '.';

// node 환경에는 window 가 없으므로, 테스트마다 userAgent 를 가진 window 를 주입합니다.
const stubUserAgent = (userAgent: string) => {
  vi.stubGlobal('window', { navigator: { userAgent } });
};

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('getCurrentChromeVersion', () => {
  it('userAgent에 Chrome 버전이 있으면 메이저 버전을 반환해야 합니다', () => {
    stubUserAgent(
      'Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Mobile Safari/537.36'
    );

    expect(getCurrentChromeVersion()).toBe(110);
  });

  it('userAgent에 Chrome 버전이 없으면 null을 반환해야 합니다', () => {
    stubUserAgent(
      'Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1'
    );

    expect(getCurrentChromeVersion()).toBeNull();
  });

  it('서버 환경에서는 null을 반환해야 합니다', () => {
    vi.stubGlobal('window', undefined);

    expect(getCurrentChromeVersion()).toBeNull();
  });
});
