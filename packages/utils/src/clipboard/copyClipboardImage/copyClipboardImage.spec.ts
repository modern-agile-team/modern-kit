import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { copyClipboardImage } from '.';
import { convertImageToBlob } from '../../file/convertImageToBlob';

vi.mock('../../file/convertImageToBlob', () => ({
  convertImageToBlob: vi.fn(),
}));

const SRC = 'https://example.com/image.png';

const stubNavigator = (navigator: object) => {
  vi.stubGlobal('navigator', navigator);
  vi.stubGlobal('window', { navigator });
};

describe('copyClipboardImage', () => {
  const write = vi.fn();
  const blob = new Blob(['image'], { type: 'image/png' });

  beforeEach(() => {
    write.mockResolvedValue(undefined);
    vi.mocked(convertImageToBlob).mockResolvedValue(blob);
    vi.stubGlobal(
      'ClipboardItem',
      class {
        constructor(public items: Record<string, Promise<Blob>>) {}
      }
    );
    stubNavigator({ clipboard: { write } });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it.each([
    { name: '문자열', src: () => SRC },
    { name: 'Promise', src: () => Promise.resolve(SRC) },
  ])(
    '$name src 의 이미지를 PNG Blob 으로 변환해 복사하고 Blob 을 반환해야 합니다.',
    async ({ src }) => {
      await expect(copyClipboardImage(src())).resolves.toBe(blob);
      expect(convertImageToBlob).toHaveBeenCalledWith(SRC, 'png');

      const [[item]] = write.mock.calls[0];
      await expect(item.items['image/png']).resolves.toBe(blob);
    }
  );

  it.each([
    {
      name: 'Blob 변환',
      src: () => {
        vi.mocked(convertImageToBlob).mockReturnValue(new Promise(() => {}));
        return SRC;
      },
    },
    { name: 'Promise src', src: () => new Promise<string>(() => {}) },
  ])('$name 을 기다리지 않고 write 를 바로 호출해야 합니다.', ({ src }) => {
    void copyClipboardImage(src());

    expect(write).toHaveBeenCalledTimes(1);
  });

  it.each([
    { name: 'Clipboard API', navigator: {} },
    { name: 'write 메서드', navigator: { clipboard: {} } },
  ])(
    '$name 를 지원하지 않으면 에러를 던져야 합니다.',
    async ({ navigator }) => {
      stubNavigator(navigator);

      await expect(copyClipboardImage(SRC)).rejects.toThrow(
        '브라우저가 Clipboard API의 write를 지원하지 않습니다.'
      );
      expect(write).not.toHaveBeenCalled();
    }
  );

  describe('throwOnError', () => {
    const failures = [
      {
        name: 'write 가 실패',
        src: () => {
          write.mockRejectedValue(new Error('denied'));
          return SRC;
        },
        message: 'denied',
      },
      {
        name: '이미지 변환이 실패',
        src: () => {
          vi.mocked(convertImageToBlob).mockRejectedValue(
            new Error('load failed')
          );
          return SRC;
        },
        message: 'load failed',
      },
      {
        name: 'Promise src 가 실패',
        src: () => Promise.reject(new Error('api failed')),
        message: 'api failed',
      },
    ];

    it.each(failures)(
      '기본값이면 $name 했을 때 에러를 감싸서 던져야 합니다.',
      async ({ src, message }) => {
        await expect(copyClipboardImage(src())).rejects.toThrow(
          `클립보드에 복사하는데 실패했습니다. message: ${message}`
        );
      }
    );

    it.each(failures)(
      'false 이면 $name 했을 때 null 을 반환해야 합니다.',
      async ({ src }) => {
        await expect(
          copyClipboardImage(src(), { throwOnError: false })
        ).resolves.toBeNull();
      }
    );

    it('false 이면 미지원 환경에서도 null 을 반환해야 합니다.', async () => {
      stubNavigator({});

      await expect(
        copyClipboardImage(SRC, { throwOnError: false })
      ).resolves.toBeNull();
    });
  });
});
