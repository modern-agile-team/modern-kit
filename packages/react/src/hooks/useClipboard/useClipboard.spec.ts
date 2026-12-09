import { describe, it, expect, vi } from 'vitest';
import { act, renderHook } from '@testing-library/react';
import {
  copyClipboardImage,
  copyClipboardText,
  readClipboardContents,
  readClipboardText,
} from '@modern-kit/utils';
import { useClipboard } from '.';

vi.mock('@modern-kit/utils', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@modern-kit/utils')>()),
  copyClipboardText: vi.fn(),
  copyClipboardImage: vi.fn(),
  readClipboardText: vi.fn(),
  readClipboardContents: vi.fn(),
}));

describe('useClipboard', () => {
  describe('copyText', () => {
    it('복사에 성공하면 true 를 반환하고 copiedData 를 갱신해야 합니다.', async () => {
      vi.mocked(copyClipboardText).mockResolvedValueOnce('hello');
      const { result } = renderHook(() => useClipboard());

      let isSuccess = false;
      await act(async () => {
        isSuccess = await result.current.copyText('hello');
      });

      expect(isSuccess).toBe(true);
      expect(copyClipboardText).toHaveBeenCalledWith('hello');
      expect(result.current.copiedData).toBe('hello');
    });

    it('Promise 값을 그대로 copyClipboardText 에 넘겨야 합니다.', async () => {
      vi.mocked(copyClipboardText).mockResolvedValueOnce('hello');
      const { result } = renderHook(() => useClipboard());
      const value = Promise.resolve('hello');

      await act(async () => {
        await result.current.copyText(value);
      });

      expect(copyClipboardText).toHaveBeenCalledWith(value);
    });

    it('복사에 실패하면 false 를 반환하고 copiedData 를 null 로 바꿔야 합니다.', async () => {
      vi.mocked(copyClipboardText).mockRejectedValueOnce(new Error('error'));
      const { result } = renderHook(() => useClipboard());

      let isSuccess = true;
      await act(async () => {
        isSuccess = await result.current.copyText('hello');
      });

      expect(isSuccess).toBe(false);
      expect(result.current.copiedData).toBeNull();
    });
  });

  describe('copyImage', () => {
    it('복사에 성공하면 true 를 반환하고 copiedData 를 Blob 으로 갱신해야 합니다.', async () => {
      const blob = new Blob(['image'], { type: 'image/png' });
      vi.mocked(copyClipboardImage).mockResolvedValueOnce(blob);
      const { result } = renderHook(() => useClipboard());

      let isSuccess = false;
      await act(async () => {
        isSuccess = await result.current.copyImage('https://example.com/a.png');
      });

      expect(isSuccess).toBe(true);
      expect(copyClipboardImage).toHaveBeenCalledWith(
        'https://example.com/a.png'
      );
      expect(result.current.copiedData).toBe(blob);
    });

    it('복사에 실패하면 false 를 반환해야 합니다.', async () => {
      vi.mocked(copyClipboardImage).mockRejectedValueOnce(new Error('error'));
      const { result } = renderHook(() => useClipboard());

      let isSuccess = true;
      await act(async () => {
        isSuccess = await result.current.copyImage('https://example.com/a.png');
      });

      expect(isSuccess).toBe(false);
      expect(result.current.copiedData).toBeNull();
    });
  });

  describe('readText / readContents', () => {
    it('읽기에 성공하면 true 를 반환하고 readData 를 갱신해야 합니다.', async () => {
      vi.mocked(readClipboardText).mockResolvedValueOnce('text');
      const { result } = renderHook(() => useClipboard());

      let isSuccess = false;
      await act(async () => {
        isSuccess = await result.current.readText();
      });

      expect(isSuccess).toBe(true);
      expect(result.current.readData).toBe('text');
    });

    it('읽기에 실패하면 false 를 반환하고 readData 를 null 로 바꿔야 합니다.', async () => {
      vi.mocked(readClipboardContents).mockRejectedValueOnce(
        new Error('error')
      );
      const { result } = renderHook(() => useClipboard());

      let isSuccess = true;
      await act(async () => {
        isSuccess = await result.current.readContents();
      });

      expect(isSuccess).toBe(false);
      expect(result.current.readData).toBeNull();
    });
  });
});
