import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { shareFiles } from '.';

const TITLE = '공유 제목';
const URL_ = 'https://example.com/a?b=1';
const CONTENT = '공유 본문';

describe('shareFiles', () => {
  const files = [new File(['a'], 'a.txt')];
  const navigatorShare = vi.fn();

  beforeEach(() => {
    navigatorShare.mockResolvedValue(undefined);
    vi.stubGlobal('window', {});
    vi.stubGlobal('navigator', { share: navigatorShare });
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('canShare 로 확인한 뒤 content 를 text 로, 나머지 필드는 그대로 넘겨야 합니다.', async () => {
    const shareData = { title: TITLE, url: URL_, text: CONTENT, files };
    const canShare = vi.fn().mockReturnValue(true);
    vi.stubGlobal('navigator', { share: navigatorShare, canShare });

    await expect(
      shareFiles({ title: TITLE, url: URL_, content: CONTENT, files })
    ).resolves.toBe('success');

    expect(canShare).toHaveBeenCalledWith(shareData);
    expect(navigatorShare).toHaveBeenCalledWith(shareData);
  });

  it.each([
    { name: 'Web Share API 가 없으면', navigator: {} },
    {
      name: 'canShare 가 false 면',
      navigator: { share: navigatorShare, canShare: () => false },
    },
  ])(
    '$name 공유하지 않고 에러를 던지고, throwOnError 가 false 면 failed 를 반환해야 합니다.',
    async ({ navigator }) => {
      vi.stubGlobal('navigator', navigator);

      await expect(shareFiles({ files })).rejects.toThrow(
        '파일 공유를 지원하지 않는 환경입니다.'
      );
      await expect(shareFiles({ files, throwOnError: false })).resolves.toBe(
        'failed'
      );
      expect(navigatorShare).not.toHaveBeenCalled();
    }
  );

  it('사용자가 공유 시트를 닫으면 throwOnError 와 관계없이 cancelled 를 반환해야 합니다.', async () => {
    navigatorShare.mockRejectedValue(new DOMException('', 'AbortError'));

    await expect(shareFiles({ files })).resolves.toBe('cancelled');
    await expect(shareFiles({ files, throwOnError: false })).resolves.toBe(
      'cancelled'
    );
  });

  it('AbortError 가 아닌 에러는 던지고, throwOnError 가 false 면 failed 를 반환해야 합니다.', async () => {
    const error = new DOMException('', 'NotAllowedError');
    navigatorShare.mockRejectedValue(error);

    await expect(shareFiles({ files })).rejects.toBe(error);
    await expect(shareFiles({ files, throwOnError: false })).resolves.toBe(
      'failed'
    );
  });
});
