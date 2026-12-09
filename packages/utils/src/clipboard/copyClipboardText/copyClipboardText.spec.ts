import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { copyClipboardText } from '.';
import { copyFallbackClipboardText } from '../copyFallbackClipboardText';

vi.mock('../copyFallbackClipboardText', () => ({
  copyFallbackClipboardText: vi.fn(),
}));

const stubNavigator = (navigator: object) => {
  vi.stubGlobal('navigator', navigator);
  vi.stubGlobal('window', { navigator });
};

describe('copyClipboardText', () => {
  const writeText = vi.fn();
  // 브라우저처럼 ClipboardItem 의 Promise 가 끝날 때까지 기다립니다.
  const write = vi.fn(async ([item]) => {
    await item.items['text/plain'];
  });

  beforeEach(() => {
    writeText.mockResolvedValue(undefined);
    vi.stubGlobal(
      'ClipboardItem',
      class {
        constructor(public items: Record<string, Promise<Blob>>) {}
      }
    );
    stubNavigator({ clipboard: { writeText, write } });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('문자열은 writeText 로 복사하고 복사한 텍스트를 반환해야 합니다.', async () => {
    await expect(copyClipboardText('hello')).resolves.toBe('hello');
    expect(writeText).toHaveBeenCalledWith('hello');
    expect(write).not.toHaveBeenCalled();
  });

  it('Promise 는 기다리지 않고 write 를 바로 호출해야 합니다.', () => {
    void copyClipboardText(new Promise<string>(() => {}));

    expect(write).toHaveBeenCalledTimes(1);
    expect(writeText).not.toHaveBeenCalled();
  });

  it('Promise 의 결과를 text/plain Blob 으로 복사하고 텍스트를 반환해야 합니다.', async () => {
    await expect(copyClipboardText(Promise.resolve('hello'))).resolves.toBe(
      'hello'
    );

    const [[item]] = write.mock.calls[0];
    const blob: Blob = await item.items['text/plain'];
    expect(blob.type).toBe('text/plain');
    await expect(blob.text()).resolves.toBe('hello');
  });

  it('Promise 이고 write 를 지원하지 않으면 값을 기다린 뒤 writeText 로 복사해야 합니다.', async () => {
    stubNavigator({ clipboard: { writeText } });

    await expect(copyClipboardText(Promise.resolve('hello'))).resolves.toBe(
      'hello'
    );
    expect(writeText).toHaveBeenCalledWith('hello');
  });

  it.each([
    { name: '문자열', value: () => 'hello' },
    { name: 'Promise', value: () => Promise.resolve('hello') },
  ])(
    'Clipboard API 를 지원하지 않으면 $name 값을 fallback 으로 복사해야 합니다.',
    async ({ value }) => {
      stubNavigator({});
      vi.mocked(copyFallbackClipboardText).mockReturnValue('hello');

      await expect(copyClipboardText(value())).resolves.toBe('hello');
      expect(copyFallbackClipboardText).toHaveBeenCalledWith('hello');
    }
  );

  describe('throwOnError', () => {
    const failures = [
      {
        name: 'writeText 가 실패',
        value: () => {
          writeText.mockRejectedValue(new Error('denied'));
          return 'hello';
        },
        message: 'denied',
      },
      {
        name: 'Promise 가 실패',
        value: () => Promise.reject(new Error('api failed')),
        message: 'api failed',
      },
      {
        name: 'fallback 에서 Promise 가 실패',
        value: () => {
          stubNavigator({});
          return Promise.reject(new Error('api failed'));
        },
        message: 'api failed',
      },
    ];

    it.each(failures)(
      '기본값이면 $name 했을 때 에러를 감싸서 던져야 합니다.',
      async ({ value, message }) => {
        await expect(copyClipboardText(value())).rejects.toThrow(
          `클립보드에 복사하는데 실패했습니다. message: ${message}`
        );
      }
    );

    it.each(failures)(
      'false 이면 $name 했을 때 null 을 반환해야 합니다.',
      async ({ value }) => {
        await expect(
          copyClipboardText(value(), { throwOnError: false })
        ).resolves.toBeNull();
      }
    );

    it('false 여도 성공하면 복사한 텍스트를 반환해야 합니다.', async () => {
      await expect(
        copyClipboardText('hello', { throwOnError: false })
      ).resolves.toBe('hello');
    });

    it('fallback 에서 발생한 에러는 다시 감싸지 않고 그대로 던져야 합니다.', async () => {
      stubNavigator({});
      const error = new Error(
        '클립보드에 복사하는데 실패했습니다. message: fallback error'
      );
      vi.mocked(copyFallbackClipboardText).mockImplementation(() => {
        throw error;
      });

      await expect(copyClipboardText('hello')).rejects.toBe(error);
    });

    it('fallback 으로 복사할 때 Promise 값이 실패하면 감싸서 던져야 합니다.', async () => {
      stubNavigator({});
      const error = new Error('value error');

      await expect(
        copyClipboardText(Promise.reject(error))
      ).rejects.toMatchObject({
        message: '클립보드에 복사하는데 실패했습니다. message: value error',
        cause: error,
      });
      expect(copyFallbackClipboardText).not.toHaveBeenCalled();
    });
  });
});
