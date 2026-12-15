import { act, renderHook } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  getCurrentChromeVersion,
  getInteractiveWidgetValue,
  getOS,
} from '@modern-kit/utils';
import { useKeyboardStatus } from '.';
import { isKeyboardTarget } from './useKeyboardStatus.utils';

vi.mock('@modern-kit/utils', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@modern-kit/utils')>()),
  getOS: vi.fn(),
  getCurrentChromeVersion: vi.fn(),
  getInteractiveWidgetValue: vi.fn(),
}));

const KEYBOARD_DOWN_HEIGHT = 800; // 키보드가 내려간 상태의 높이
const KEYBOARD_UP_HEIGHT = 500; // 키보드가 올라온 상태의 높이
const PORTRAIT_WIDTH = 390; // 세로 화면의 너비

const visualViewport = Object.assign(new EventTarget(), {
  height: KEYBOARD_DOWN_HEIGHT,
});

const resizeVisualViewport = (height: number) => {
  act(() => {
    visualViewport.height = height;
    visualViewport.dispatchEvent(new Event('resize'));
  });
};

const resizeInnerHeight = (height: number) => {
  act(() => {
    vi.stubGlobal('innerHeight', height);
    window.dispatchEvent(new Event('resize'));
  });
};

const rotate = (width: number, height: number) => {
  act(() => {
    vi.stubGlobal('innerWidth', width);
    vi.stubGlobal('innerHeight', height);
    window.dispatchEvent(new Event('resize'));
  });
};

const appendElement = (
  tag: string,
  attributes: Record<string, string> = {}
) => {
  const element = document.createElement(tag);

  Object.entries(attributes).forEach(([name, value]) =>
    element.setAttribute(name, value)
  );
  return document.body.appendChild(element);
};

const focus = (element: HTMLElement) => act(() => element.focus());
const blur = (element: HTMLElement) => act(() => element.blur());

interface TestElement {
  name: string;
  tag: string;
  attributes?: Record<string, string>;
}

const KEYBOARD_USABLE_ELEMENTS: TestElement[] = [
  { name: 'input', tag: 'input' },
  { name: 'textarea', tag: 'textarea' },
  {
    name: 'div[contenteditable="true"]',
    tag: 'div',
    attributes: { contenteditable: 'true', tabindex: '0' },
  },
  {
    name: 'div[contenteditable=""]',
    tag: 'div',
    attributes: { contenteditable: '', tabindex: '0' },
  },
];

const KEYBOARD_UNUSABLE_ELEMENTS: TestElement[] = [
  {
    name: 'input[type="radio"]',
    tag: 'input',
    attributes: { type: 'radio' },
  },
  {
    name: 'input[type="checkbox"]',
    tag: 'input',
    attributes: { type: 'checkbox' },
  },
  { name: 'button', tag: 'button' },
  { name: 'input[readonly]', tag: 'input', attributes: { readonly: '' } },
  {
    name: 'input[inputmode="none"]',
    tag: 'input',
    attributes: { inputmode: 'none' },
  },
];

beforeEach(() => {
  visualViewport.height = KEYBOARD_DOWN_HEIGHT;
  vi.stubGlobal('visualViewport', visualViewport);
  vi.stubGlobal('innerWidth', PORTRAIT_WIDTH);
  vi.stubGlobal('innerHeight', KEYBOARD_DOWN_HEIGHT);
  vi.mocked(getCurrentChromeVersion).mockReturnValue(null);
  vi.mocked(getInteractiveWidgetValue).mockReturnValue(null);
});

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  document.body.innerHTML = '';
});

describe('useKeyboardStatus', () => {
  describe('iOS 환경', () => {
    beforeEach(() => {
      vi.mocked(getOS).mockReturnValue('ios');
    });

    it('키보드가 내려가 있으면 초기 상태는 keyboardDownEnd여야 합니다', () => {
      const { result } = renderHook(() => useKeyboardStatus());

      expect(result.current).toBe('keyboardDownEnd');
    });

    it('키보드가 올라와 있으면 초기 상태는 keyboardUpEnd여야 합니다', () => {
      visualViewport.height = KEYBOARD_UP_HEIGHT;

      const { result } = renderHook(() => useKeyboardStatus());

      expect(result.current).toBe('keyboardUpEnd');
    });

    it('visualViewport 높이가 변하면 키보드 상태를 갱신해야 합니다', () => {
      const { result } = renderHook(() => useKeyboardStatus());

      resizeVisualViewport(KEYBOARD_UP_HEIGHT);
      expect(result.current).toBe('keyboardUpEnd');

      resizeVisualViewport(KEYBOARD_DOWN_HEIGHT);
      expect(result.current).toBe('keyboardDownEnd');
    });

    it('주소창처럼 150px 이하로 변하면 키보드가 올라온 것으로 보지 않아야 합니다', () => {
      const { result } = renderHook(() => useKeyboardStatus());

      resizeVisualViewport(KEYBOARD_DOWN_HEIGHT - 150);
      expect(result.current).toBe('keyboardDownEnd');

      resizeVisualViewport(KEYBOARD_DOWN_HEIGHT - 151);
      expect(result.current).toBe('keyboardUpEnd');
    });
  });

  describe('Android 환경', () => {
    beforeEach(() => {
      vi.mocked(getOS).mockReturnValue('android');
    });

    // innerHeight 로 감지하는 환경
    describe.each([
      {
        name: 'Chrome 108 미만',
        version: 107,
        widget: null,
      },
      {
        name: 'Chrome 108 이상 + resizes-content',
        version: 108,
        widget: 'resizes-content',
      },
    ] as const)('$name', ({ version, widget }) => {
      beforeEach(() => {
        vi.mocked(getCurrentChromeVersion).mockReturnValue(version);
        vi.mocked(getInteractiveWidgetValue).mockReturnValue(widget);
      });

      it('포커스가 없으면 초기 상태는 keyboardDownEnd여야 합니다', () => {
        const { result } = renderHook(() => useKeyboardStatus());

        expect(result.current).toBe('keyboardDownEnd');
      });

      it('포커스가 없을 때의 innerHeight를 기준으로 키보드 상태를 갱신해야 합니다', () => {
        const input = appendElement('input');
        const { result } = renderHook(() => useKeyboardStatus());

        focus(input);
        resizeInnerHeight(KEYBOARD_UP_HEIGHT);
        expect(result.current).toBe('keyboardUpEnd');

        blur(input);
        resizeInnerHeight(KEYBOARD_DOWN_HEIGHT);
        expect(result.current).toBe('keyboardDownEnd');
      });

      it('포커스를 유지한 채 키보드만 내려가면 keyboardDownEnd 상태가 되어야 합니다', () => {
        const input = appendElement('input');
        const { result } = renderHook(() => useKeyboardStatus());
        focus(input);
        resizeInnerHeight(KEYBOARD_UP_HEIGHT);

        resizeInnerHeight(KEYBOARD_DOWN_HEIGHT);

        expect(input).toHaveFocus();
        expect(result.current).toBe('keyboardDownEnd');
      });

      it('visualViewport 높이가 변해도 상태를 유지해야 합니다', () => {
        const { result } = renderHook(() => useKeyboardStatus());

        resizeVisualViewport(KEYBOARD_UP_HEIGHT);

        expect(result.current).toBe('keyboardDownEnd');
      });
    });

    describe('기준 높이', () => {
      it('주소창이 나타나 높이가 줄어도 더 큰 높이를 기준으로 유지해야 합니다', () => {
        const input = appendElement('input');
        const { result } = renderHook(() => useKeyboardStatus());

        resizeInnerHeight(KEYBOARD_DOWN_HEIGHT - 60);
        focus(input);
        resizeInnerHeight(KEYBOARD_DOWN_HEIGHT - 151);

        expect(result.current).toBe('keyboardUpEnd');
      });

      it('150px 이하로 줄면 키보드가 올라온 것으로 보지 않아야 합니다', () => {
        const input = appendElement('input');
        const { result } = renderHook(() => useKeyboardStatus());

        focus(input);
        resizeInnerHeight(KEYBOARD_DOWN_HEIGHT - 150);

        expect(result.current).toBe('keyboardDownEnd');
      });

      it('화면을 회전하면 기준 높이를 다시 재야 합니다', () => {
        const input = appendElement('input');
        const { result } = renderHook(() => useKeyboardStatus());

        rotate(KEYBOARD_DOWN_HEIGHT, PORTRAIT_WIDTH);
        expect(result.current).toBe('keyboardDownEnd');

        focus(input);
        resizeInnerHeight(PORTRAIT_WIDTH - 100);
        expect(result.current).toBe('keyboardDownEnd');

        resizeInnerHeight(PORTRAIT_WIDTH - 200);
        expect(result.current).toBe('keyboardUpEnd');
      });

      it('포커스가 있는 채로 회전하면 상태를 유지해야 합니다', () => {
        const input = appendElement('input');
        const { result } = renderHook(() => useKeyboardStatus());
        focus(input);
        resizeInnerHeight(KEYBOARD_UP_HEIGHT);

        rotate(KEYBOARD_DOWN_HEIGHT, PORTRAIT_WIDTH);

        expect(result.current).toBe('keyboardUpEnd');
      });

      it('포커스가 있는 채로 마운트하면 포커스가 풀린 뒤부터 높이로 감지해야 합니다', () => {
        const input = appendElement('input');
        focus(input);
        const { result } = renderHook(() => useKeyboardStatus());

        resizeInnerHeight(KEYBOARD_UP_HEIGHT);
        expect(result.current).toBe('idle');

        blur(input);
        resizeInnerHeight(KEYBOARD_DOWN_HEIGHT);
        focus(input);
        resizeInnerHeight(KEYBOARD_UP_HEIGHT);
        expect(result.current).toBe('keyboardUpEnd');
      });
    });

    // visualViewport 로 감지하는 환경
    describe.each([
      { name: 'Chrome 108 이상', widget: null },
      { name: 'Chrome 108 이상 + resizes-visual', widget: 'resizes-visual' },
    ] as const)('$name', ({ widget }) => {
      beforeEach(() => {
        vi.mocked(getCurrentChromeVersion).mockReturnValue(108);
        vi.mocked(getInteractiveWidgetValue).mockReturnValue(widget);
      });

      it('visualViewport 높이가 줄어 있으면 초기 상태는 keyboardUpEnd여야 합니다', () => {
        visualViewport.height = KEYBOARD_UP_HEIGHT;

        const { result } = renderHook(() => useKeyboardStatus());

        expect(result.current).toBe('keyboardUpEnd');
      });

      it('visualViewport 높이가 변하면 키보드 상태를 갱신해야 합니다', () => {
        const { result } = renderHook(() => useKeyboardStatus());
        expect(result.current).toBe('keyboardDownEnd');

        resizeVisualViewport(KEYBOARD_UP_HEIGHT);
        expect(result.current).toBe('keyboardUpEnd');

        resizeVisualViewport(KEYBOARD_DOWN_HEIGHT);
        expect(result.current).toBe('keyboardDownEnd');
      });

      it('window 높이가 변해도 상태를 유지해야 합니다', () => {
        const input = appendElement('input');
        const { result } = renderHook(() => useKeyboardStatus());
        focus(input);

        resizeInnerHeight(KEYBOARD_UP_HEIGHT);

        expect(result.current).toBe('keyboardUpStart');
      });
    });
  });

  describe.each([
    { os: 'ios', resize: resizeVisualViewport },
    { os: 'android', resize: resizeInnerHeight },
  ] as const)('포커스 감지 ($os)', ({ os, resize }) => {
    beforeEach(() => {
      vi.mocked(getOS).mockReturnValue(os);
    });

    describe.each(KEYBOARD_USABLE_ELEMENTS)(
      '$name 요소',
      ({ tag, attributes }) => {
        it('포커스하면 keyboardUpStart, 포커스를 해제하면 keyboardDownStart 상태가 되어야 합니다', () => {
          const element = appendElement(tag, attributes);
          const { result } = renderHook(() => useKeyboardStatus());

          focus(element);
          expect(result.current).toBe('keyboardUpStart');

          resize(KEYBOARD_UP_HEIGHT);
          expect(result.current).toBe('keyboardUpEnd');

          blur(element);
          expect(result.current).toBe('keyboardDownStart');
        });

        it('키보드가 내려가는 중에 다시 포커스하면 keyboardUpEnd 상태가 되어야 합니다', () => {
          const element = appendElement(tag, attributes);
          const { result } = renderHook(() => useKeyboardStatus());
          focus(element);
          resize(KEYBOARD_UP_HEIGHT);
          blur(element);

          focus(element);

          expect(result.current).toBe('keyboardUpEnd');
        });

        it('키보드가 올라오는 중에 포커스를 해제하면 keyboardDownEnd 상태가 되어야 합니다', () => {
          const element = appendElement(tag, attributes);
          const { result } = renderHook(() => useKeyboardStatus());
          focus(element);

          blur(element);

          expect(result.current).toBe('keyboardDownEnd');
        });
      }
    );

    it.each(KEYBOARD_UNUSABLE_ELEMENTS)(
      '키보드를 띄우지 않는 $name 요소에 포커스하면 상태를 유지해야 합니다',
      ({ tag, attributes }) => {
        const element = appendElement(tag, attributes);
        const { result } = renderHook(() => useKeyboardStatus());

        focus(element);

        expect(element).toHaveFocus();
        expect(result.current).toBe('keyboardDownEnd');
      }
    );

    it('키보드가 열린 채 화면을 벗어나면 입력 요소의 포커스를 해제해야 합니다', () => {
      const input = appendElement('input');
      const { result } = renderHook(() => useKeyboardStatus());
      focus(input);
      resize(KEYBOARD_UP_HEIGHT);

      vi.spyOn(document, 'visibilityState', 'get').mockReturnValue('hidden');
      act(() => {
        document.dispatchEvent(new Event('visibilitychange'));
      });

      expect(input).not.toHaveFocus();
      expect(result.current).toBe('keyboardDownStart');
    });

    it('이벤트 target이 Element가 아니어도 에러 없이 상태를 유지해야 합니다', () => {
      const { result } = renderHook(() => useKeyboardStatus());

      act(() => {
        document.dispatchEvent(new FocusEvent('focusin'));
        document.dispatchEvent(new FocusEvent('focusout'));
      });

      expect(result.current).toBe('keyboardDownEnd');
    });
  });

  // happy-dom 은 plaintext-only 요소를 편집 가능한 요소로 다루지 않아 선택자로 확인합니다.
  it('contenteditable="plaintext-only" 요소도 키보드 입력 요소로 봐야 합니다', () => {
    const element = appendElement('div', { contenteditable: 'plaintext-only' });

    expect(isKeyboardTarget(element)).toBe(true);
  });

  it.each(['web', 'otherMobile', 'server'] as const)(
    'iOS, Android가 아닌 환경(%s)에서는 항상 idle 상태여야 합니다',
    (os) => {
      vi.mocked(getOS).mockReturnValue(os);
      const input = appendElement('input');
      const { result } = renderHook(() => useKeyboardStatus());
      expect(result.current).toBe('idle');

      focus(input);
      resizeVisualViewport(KEYBOARD_UP_HEIGHT);
      resizeInnerHeight(KEYBOARD_UP_HEIGHT);
      blur(input);

      expect(result.current).toBe('idle');
    }
  );
});
