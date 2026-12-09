import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { shareContent } from '.';
import { copyClipboardText } from '../../clipboard/copyClipboardText';

vi.mock('../../clipboard/copyClipboardText', () => ({
  copyClipboardText: vi.fn(),
}));

const TITLE = '공유 제목';
const URL_ = 'https://example.com/a?b=1';
const CONTENT = '공유 본문';

describe('shareContent', () => {
  beforeEach(() => {
    vi.mocked(copyClipboardText).mockImplementation(async (value) => value);

    vi.stubGlobal('window', {});
    vi.stubGlobal('navigator', {});
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  describe('Web Share API', () => {
    const navigatorShare = vi.fn();

    beforeEach(() => {
      navigatorShare.mockResolvedValue(undefined);
      vi.stubGlobal('navigator', { share: navigatorShare });
    });

    it('canShare 로 확인한 뒤 content 를 text 로, 나머지 필드는 그대로 넘겨야 합니다.', async () => {
      const shareData = { title: TITLE, url: URL_, text: CONTENT };
      const canShare = vi.fn().mockReturnValue(true);
      vi.stubGlobal('navigator', { share: navigatorShare, canShare });

      await expect(
        shareContent({ title: TITLE, url: URL_, content: CONTENT })
      ).resolves.toBe('success');

      expect(canShare).toHaveBeenCalledWith(shareData);
      expect(navigatorShare).toHaveBeenCalledWith(shareData);
    });

    it('canShare 가 false 면 클립보드에 복사해야 합니다.', async () => {
      vi.stubGlobal('navigator', {
        share: navigatorShare,
        canShare: vi.fn().mockReturnValue(false),
      });

      await expect(shareContent({ url: URL_, content: CONTENT })).resolves.toBe(
        'copied'
      );

      expect(navigatorShare).not.toHaveBeenCalled();
      expect(copyClipboardText).toHaveBeenCalledWith(`${CONTENT} ${URL_}`);
    });

    it('사용자가 공유 시트를 닫으면 throwOnError 와 관계없이 cancelled 를 반환해야 합니다.', async () => {
      navigatorShare.mockRejectedValue(new DOMException('', 'AbortError'));

      await expect(shareContent({ url: URL_ })).resolves.toBe('cancelled');
      await expect(
        shareContent({ url: URL_, throwOnError: false })
      ).resolves.toBe('cancelled');
    });

    it('AbortError 가 아닌 에러는 던지고, throwOnError 가 false 면 failed 를 반환해야 합니다.', async () => {
      const error = new DOMException('', 'NotAllowedError');
      navigatorShare.mockRejectedValue(error);

      await expect(shareContent({ url: URL_ })).rejects.toBe(error);
      await expect(
        shareContent({ url: URL_, throwOnError: false })
      ).resolves.toBe('failed');
    });
  });

  describe('클립보드 복사', () => {
    it('navigator.share 가 없으면 클립보드에 복사해야 합니다.', async () => {
      await expect(shareContent({ url: URL_ })).resolves.toBe('copied');

      expect(copyClipboardText).toHaveBeenCalledWith(URL_);
    });

    it.each([
      { name: 'url 만', options: { url: URL_ }, expected: URL_ },
      { name: 'content 만', options: { content: CONTENT }, expected: CONTENT },
      {
        name: 'content 와 url 모두',
        options: { url: URL_, content: CONTENT },
        expected: `${CONTENT} ${URL_}`,
      },
    ])(
      '$name 있으면 $expected 를 복사해야 합니다.',
      async ({ options, expected }) => {
        await expect(shareContent({ title: TITLE, ...options })).resolves.toBe(
          'copied'
        );

        expect(copyClipboardText).toHaveBeenCalledWith(expected);
      }
    );

    it('복사에 실패하면 에러를 던지고, throwOnError 가 false 면 failed 를 반환해야 합니다.', async () => {
      const error = new Error('denied');
      vi.mocked(copyClipboardText).mockRejectedValue(error);

      await expect(shareContent({ url: URL_ })).rejects.toBe(error);
      await expect(
        shareContent({ url: URL_, throwOnError: false })
      ).resolves.toBe('failed');
    });
  });
});
