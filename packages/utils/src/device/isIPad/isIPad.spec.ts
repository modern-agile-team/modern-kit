import { afterEach, describe, expect, it, vi } from 'vitest';
import { isIPad } from '.';

const MAC_USER_AGENT =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Safari/605.1.15';

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('isIPad', () => {
  it('userAgent에 iPad가 있으면 true를 반환해야 합니다.', () => {
    vi.stubGlobal('window', {
      navigator: {
        userAgent: 'Mozilla/5.0 (iPad; CPU OS 14_0 like Mac OS X)',
        maxTouchPoints: 5,
      },
    });

    expect(isIPad()).toBe(true);
  });

  it('Mac 과 같은 UA 라도 터치를 지원하면 iPadOS 로 보고 true를 반환해야 합니다.', () => {
    vi.stubGlobal('window', {
      navigator: { userAgent: MAC_USER_AGENT, maxTouchPoints: 5 },
    });

    expect(isIPad()).toBe(true);
  });

  it('터치를 지원하지 않는 Mac 이면 false를 반환해야 합니다.', () => {
    vi.stubGlobal('window', {
      navigator: { userAgent: MAC_USER_AGENT, maxTouchPoints: 0 },
    });

    expect(isIPad()).toBe(false);
  });

  it('iPhone 이면 false를 반환해야 합니다.', () => {
    vi.stubGlobal('window', {
      navigator: {
        userAgent: 'Mozilla/5.0 (iPhone; CPU iPhone OS 14_0 like Mac OS X)',
        maxTouchPoints: 5,
      },
    });

    expect(isIPad()).toBe(false);
  });

  it('서버 환경이라면 false를 반환해야 합니다.', () => {
    vi.stubGlobal('window', undefined);

    expect(isIPad()).toBe(false);
  });
});
