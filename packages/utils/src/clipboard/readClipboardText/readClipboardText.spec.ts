import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readClipboardText } from '.';

const stubNavigator = (navigator: object) => {
  vi.stubGlobal('navigator', navigator);
  vi.stubGlobal('window', { navigator });
};

describe('readClipboardText', () => {
  const readText = vi.fn();
  const value = 'hello';

  beforeEach(() => {
    readText.mockResolvedValue(value);
    stubNavigator({ clipboard: { readText } });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('클립보드 내용을 읽어 반환해야 합니다.', async () => {
    await expect(readClipboardText()).resolves.toBe(value);
  });

  describe('throwOnError', () => {
    it('기본값이면 읽기 실패 시 에러를 던져야 합니다.', async () => {
      readText.mockRejectedValue(new Error('denied'));

      await expect(readClipboardText()).rejects.toThrow(
        '클립보드에서 데이터를 읽어오는데 실패했습니다. message: denied'
      );
    });

    it('false 이면 읽기 실패 시 null 을 반환해야 합니다.', async () => {
      readText.mockRejectedValue(new Error('denied'));

      await expect(
        readClipboardText({ throwOnError: false })
      ).resolves.toBeNull();
    });

    it('false 이면 Clipboard API 미지원 환경에서도 null 을 반환해야 합니다.', async () => {
      stubNavigator({});

      await expect(readClipboardText()).rejects.toThrow(
        '브라우저가 Clipboard API의 readText를 지원하지 않습니다.'
      );
      await expect(
        readClipboardText({ throwOnError: false })
      ).resolves.toBeNull();
    });
  });
});
