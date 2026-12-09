import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { readClipboardContents } from '.';

const stubNavigator = (navigator: object) => {
  vi.stubGlobal('navigator', navigator);
  vi.stubGlobal('window', { navigator });
};

describe('readClipboardContents', () => {
  const read = vi.fn();
  const value: ClipboardItems = [];

  beforeEach(() => {
    read.mockResolvedValue(value);
    stubNavigator({ clipboard: { read } });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('클립보드 내용을 읽어 반환해야 합니다.', async () => {
    await expect(readClipboardContents()).resolves.toBe(value);
  });

  describe('throwOnError', () => {
    it('기본값이면 읽기 실패 시 에러를 던져야 합니다.', async () => {
      read.mockRejectedValue(new Error('denied'));

      await expect(readClipboardContents()).rejects.toThrow(
        '클립보드에서 데이터를 읽어오는데 실패했습니다. message: denied'
      );
    });

    it('false 이면 읽기 실패 시 null 을 반환해야 합니다.', async () => {
      read.mockRejectedValue(new Error('denied'));

      await expect(
        readClipboardContents({ throwOnError: false })
      ).resolves.toBeNull();
    });

    it.each([
      { name: 'Clipboard API', navigator: {} },
      { name: 'read 메서드', navigator: { clipboard: {} } },
    ])(
      'false 이면 $name 미지원 환경에서도 null 을 반환해야 합니다.',
      async ({ navigator }) => {
        stubNavigator(navigator);

        await expect(readClipboardContents()).rejects.toThrow(
          '브라우저가 Clipboard API의 read를 지원하지 않습니다.'
        );
        await expect(
          readClipboardContents({ throwOnError: false })
        ).resolves.toBeNull();
      }
    );
  });
});
