import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { copyFallbackClipboardText } from '.';

// happy-dom 은 document.execCommand 를 제공하지 않으므로, 함수가 호출하는 document 레이어를 가짜 객체로 주입합니다.
const createFakeDocument = () => {
  const previousElement = { focus: vi.fn() };
  const textArea = {
    value: '',
    style: {} as Record<string, string>,
    setAttribute: vi.fn(),
    focus: vi.fn(),
    select: vi.fn(),
    setSelectionRange: vi.fn(),
  };

  return {
    previousElement,
    textArea,
    document: {
      activeElement: previousElement,
      createElement: vi.fn(() => textArea),
      body: { appendChild: vi.fn(), removeChild: vi.fn() },
      execCommand: vi.fn(() => true),
    },
  };
};

let fake: ReturnType<typeof createFakeDocument>;

beforeEach(() => {
  fake = createFakeDocument();
  vi.stubGlobal('document', fake.document);
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('copyFallbackClipboardText', () => {
  it('textarea 에 값을 넣고 execCommand 로 복사한 뒤 복사한 텍스트를 반환해야 합니다.', () => {
    expect(copyFallbackClipboardText('hello')).toBe('hello');

    expect(fake.textArea.value).toBe('hello');
    expect(fake.textArea.setSelectionRange).toHaveBeenCalledWith(0, 5);
    expect(fake.document.execCommand).toHaveBeenCalledWith('copy');
  });

  it('복사에 쓴 textarea 는 지우고, 원래 포커스를 되돌려야 합니다.', () => {
    copyFallbackClipboardText('hello');

    expect(fake.document.body.removeChild).toHaveBeenCalledWith(fake.textArea);
    expect(fake.previousElement.focus).toHaveBeenCalled();
  });

  it('iOS 에서 화면이 확대되지 않도록 textarea 글자 크기를 12pt 로 지정해야 합니다.', () => {
    copyFallbackClipboardText('hello');

    expect(fake.textArea.style.fontSize).toBe('12pt');
  });

  it('execCommand 가 false 를 반환하면 에러를 던져야 합니다.', () => {
    fake.document.execCommand.mockReturnValue(false);

    expect(() => copyFallbackClipboardText('hello')).toThrow(
      '클립보드에 복사하는데 실패했습니다. message: execCommand 가 false 를 반환했습니다.'
    );
    expect(fake.document.body.removeChild).toHaveBeenCalledWith(fake.textArea);
  });

  it('execCommand 에서 발생한 에러는 cause 에 담아 던져야 합니다.', () => {
    const error = new Error('execCommand error');
    fake.document.execCommand.mockImplementation(() => {
      throw error;
    });

    expect(() => copyFallbackClipboardText('hello')).toThrow(
      expect.objectContaining({ cause: error })
    );
  });

  it('throwOnError 가 false 이면 실패해도 에러 대신 null 을 반환해야 합니다.', () => {
    fake.document.execCommand.mockReturnValue(false);

    expect(
      copyFallbackClipboardText('hello', { throwOnError: false })
    ).toBeNull();
  });
});
