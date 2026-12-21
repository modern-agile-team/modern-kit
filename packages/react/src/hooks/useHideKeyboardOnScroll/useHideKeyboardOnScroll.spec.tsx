import { fireEvent, renderHook, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { useHideKeyboardOnScroll } from '.';
import { useKeyboardStatus } from '../useKeyboardStatus';
import { renderSetup } from '../../_internal/test/renderSetup';
import { isKeyboardTarget } from '../useKeyboardStatus/useKeyboardStatus.utils';

vi.mock('../useKeyboardStatus', () => ({
  useKeyboardStatus: vi.fn(),
}));

const mockUseKeyboardStatus = vi.mocked(useKeyboardStatus);

// 모바일 환경에서 특정 요소에 터치했을 때를 모방하는 헬퍼 함수
const touchElementInMobile = async ({
  element,
  user,
  rerender,
}: {
  element: HTMLElement;
  user: ReturnType<typeof renderSetup>['user'];
  rerender: ReturnType<typeof renderHook>['rerender'];
}) => {
  await user.pointer([{ target: element, keys: '[TouchA]' }]);

  if (isKeyboardTarget(element)) {
    mockUseKeyboardStatus.mockReturnValue('keyboardUpEnd');
    rerender();
  }
};

// 입력 요소를 터치해 포커스하고, 키보드가 다 올라온 상태로 만듭니다.
const focusInput = async (
  ui: React.JSX.Element = <input data-testid="test-input" />
) => {
  const { user } = renderSetup(ui);
  const input = screen.getByTestId('test-input');
  const hook = renderHook(() => useHideKeyboardOnScroll());
  await touchElementInMobile({ element: input, user, rerender: hook.rerender });
  return { input, ...hook };
};

// happy-dom 은 레이아웃을 계산하지 않으므로 스크롤 판정에 쓰는 크기를 직접 정합니다.
const setScrollSize = (
  element: HTMLElement,
  size: { scrollHeight: number; clientHeight: number }
) => {
  Object.defineProperty(element, 'scrollHeight', {
    configurable: true,
    value: size.scrollHeight,
  });
  Object.defineProperty(element, 'clientHeight', {
    configurable: true,
    value: size.clientHeight,
  });
};

const setRectHeight = (element: HTMLElement, height: number) => {
  element.getBoundingClientRect = () => ({ height }) as DOMRect;
};

// 터치 이벤트의 좌표. 가로 위치를 주지 않으면 0 입니다.
const touchAt = (clientY: number, clientX = 0) => ({
  touches: [{ clientX, clientY }],
});

// `target` 에서 `startY` 로 터치를 시작해 `endY` 까지 끌고 뗍니다.
const dragFrom = (
  target: HTMLElement | Window,
  startY: number,
  endY: number
) => {
  fireEvent.touchStart(target, touchAt(startY));
  fireEvent.touchMove(target, touchAt(endY));
  fireEvent.touchEnd(target, {
    changedTouches: [{ clientX: 0, clientY: endY }],
  });
};

describe('useHideKeyboardOnScroll', () => {
  it('가로로 먼저 10px 를 넘으면 그 터치가 끝날 때까지 키보드가 내려가지 않아야 합니다', async () => {
    const { input } = await focusInput();

    // 캐러셀을 옆으로 넘기는 터치
    fireEvent.touchStart(window, touchAt(100, 100));
    fireEvent.touchMove(window, touchAt(106, 112));
    // 방향을 정한 뒤에는 세로로 움직여도 내리지 않습니다.
    fireEvent.touchMove(window, touchAt(160, 112));

    expect(input).toHaveFocus();
  });

  it('세로로 먼저 10px 를 넘으면 키보드가 내려가야 합니다', async () => {
    const { input } = await focusInput();

    fireEvent.touchStart(window, touchAt(100, 100));
    fireEvent.touchMove(window, touchAt(104, 104)); // 4px 씩, 기준 이하
    fireEvent.touchMove(window, touchAt(108, 106));
    expect(input).toHaveFocus();

    fireEvent.touchMove(window, touchAt(112, 108)); // 세로 누적 12px
    expect(input).not.toHaveFocus();
  });

  it.each([{ deltaY: 11 }, { deltaY: -11 }])(
    '시작 위치에서 세로로 10px 를 넘게($deltaY px) 움직이면 키보드가 내려가야 합니다',
    async ({ deltaY }) => {
      const { input } = await focusInput();

      fireEvent.touchStart(window, touchAt(100));
      fireEvent.touchMove(window, touchAt(100 + deltaY));

      expect(input).not.toHaveFocus();
    }
  );

  it.each([{ deltaY: 10 }, { deltaY: -10 }])(
    '빠르게 끌어도 시작 위치에서 10px 이하($deltaY px)이면 키보드가 내려가지 않아야 합니다',
    async ({ deltaY }) => {
      const { input } = await focusInput();

      fireEvent.touchStart(window, touchAt(100));
      fireEvent.touchMove(window, touchAt(100 + deltaY));

      expect(input).toHaveFocus();
    }
  );

  it('나눠서 움직여도 터치 시작 위치에서 10px 를 넘으면 키보드가 내려가야 합니다', async () => {
    const { input } = await focusInput();

    fireEvent.touchStart(window, touchAt(100));
    fireEvent.touchMove(window, touchAt(96)); // 누적 4px
    fireEvent.touchMove(window, touchAt(92)); // 누적 8px
    expect(input).toHaveFocus();

    fireEvent.touchMove(window, touchAt(88)); // 누적 12px
    expect(input).not.toHaveFocus();
  });

  it('키보드가 다 올라오기 전에 시작한 터치는 첫 이동 위치부터 거리를 재야 합니다', () => {
    renderSetup(<input data-testid="test-input" />);
    const input = screen.getByTestId('test-input');
    input.focus();

    mockUseKeyboardStatus.mockReturnValue('keyboardUpStart');
    const { rerender } = renderHook(() => useHideKeyboardOnScroll());

    // 리스너 등록 전 touchstart
    fireEvent.touchStart(window, touchAt(100));

    mockUseKeyboardStatus.mockReturnValue('keyboardUpEnd');
    rerender();

    fireEvent.touchMove(window, touchAt(80)); // 여기부터 추적
    fireEvent.touchMove(window, touchAt(76)); // 누적 4px
    fireEvent.touchMove(window, touchAt(72)); // 누적 8px
    expect(input).toHaveFocus();

    fireEvent.touchMove(window, touchAt(68)); // 누적 12px
    expect(input).not.toHaveFocus();
  });

  it('드래그로 키보드가 내려간 뒤 다시 올라오면, 이전 드래그 좌표로 거리를 재지 않아야 합니다', async () => {
    const { input, rerender } = await focusInput();

    // 드래그로 키보드가 내려가고, 손을 떼기 전에 리스너가 해제됩니다. (touchend 없음)
    fireEvent.touchStart(window, touchAt(100));
    fireEvent.touchMove(window, touchAt(80));
    expect(input).not.toHaveFocus();

    mockUseKeyboardStatus.mockReturnValue('keyboardDownStart');
    rerender();

    input.focus();
    mockUseKeyboardStatus.mockReturnValue('keyboardUpEnd');
    rerender();

    // touchstart 없이 이어지는 이동
    fireEvent.touchMove(window, touchAt(60));
    fireEvent.touchMove(window, touchAt(56)); // 누적 4px
    fireEvent.touchMove(window, touchAt(52)); // 누적 8px
    expect(input).toHaveFocus();

    fireEvent.touchMove(window, touchAt(48)); // 누적 12px
    expect(input).not.toHaveFocus();
  });

  it.each([
    { name: '키보드가 다 올라오기 전이면', status: 'keyboardUpStart' },
    { name: 'iOS, Android 가 아니면', status: 'idle' },
  ] as const)('$name 끌어도 키보드가 내려가지 않아야 합니다', ({ status }) => {
    mockUseKeyboardStatus.mockReturnValue(status);
    renderSetup(<input data-testid="test-input" />);
    const input = screen.getByTestId('test-input');
    input.focus();

    renderHook(() => useHideKeyboardOnScroll());
    dragFrom(window, 100, 140);

    expect(input).toHaveFocus();
  });

  it.each([
    {
      name: '요소',
      ui: <input data-keep-keyboard data-testid="test-input" />,
    },
    {
      name: '요소의 조상',
      ui: (
        <form data-keep-keyboard>
          <input data-testid="test-input" />
        </form>
      ),
    },
  ])(
    '$name 에 data-keep-keyboard 속성이 있으면 블러 처리되지 않아야 합니다',
    async ({ ui }) => {
      const { input } = await focusInput(ui);

      dragFrom(window, 100, 120);

      expect(input).toHaveFocus();
    }
  );

  it('컴포넌트가 언마운트될 때 터치 리스너를 제거해야 합니다', async () => {
    const { input, unmount } = await focusInput();

    unmount();
    dragFrom(window, 100, 120);

    expect(input).toHaveFocus();
  });

  it.each([
    {
      name: 'textarea',
      ui: <textarea data-testid="editable" style={{ overflowY: 'auto' }} />,
    },
    {
      name: 'contenteditable',
      ui: (
        <div
          data-testid="editable"
          contentEditable
          suppressContentEditableWarning
          style={{ overflowY: 'auto' }}
        />
      ),
    },
  ])(
    '내용이 스크롤되는 $name 안에서 시작한 터치로는 키보드가 내려가지 않아야 합니다',
    async ({ ui }) => {
      const { user } = renderSetup(ui);
      const editable = screen.getByTestId('editable');
      setScrollSize(editable, { scrollHeight: 200, clientHeight: 100 });

      const { rerender } = renderHook(() => useHideKeyboardOnScroll());
      await touchElementInMobile({ element: editable, user, rerender });
      expect(editable).toHaveFocus();

      dragFrom(editable, 0, 20);
      expect(editable).toHaveFocus();

      // 입력 영역 밖에서 시작한 드래그는 스크롤로 봅니다.
      dragFrom(window, 100, 120);
      expect(editable).not.toHaveFocus();
    }
  );

  it('내용이 스크롤되지 않는 textarea 위에서 시작한 드래그는 키보드를 내려야 합니다', async () => {
    const { user } = renderSetup(
      <textarea data-testid="editable" style={{ overflowY: 'auto' }} />
    );
    const textarea = screen.getByTestId('editable');
    setScrollSize(textarea, { scrollHeight: 100, clientHeight: 100 });

    const { rerender } = renderHook(() => useHideKeyboardOnScroll());
    await touchElementInMobile({ element: textarea, user, rerender });

    dragFrom(textarea, 0, 20);
    expect(textarea).not.toHaveFocus();
  });

  it.each([
    {
      name: '내용이 넘칠 때',
      padding: 0,
      scrollHeight: 300,
      height: 300,
      touch: 'editable',
    },
    // 패딩 24px 안쪽(76px)만 넘쳐도 감싼 요소는 스크롤됩니다.
    {
      name: '패딩만큼만 넘칠 때',
      padding: 12,
      scrollHeight: 110,
      height: 86,
      touch: 'editable',
    },
    {
      name: '감싼 요소의 패딩을 터치했을 때',
      padding: 12,
      scrollHeight: 300,
      height: 300,
      touch: 'wrapper',
    },
  ])(
    'textarea 대신 바로 감싼 요소가 스크롤되면($name) 키보드가 내려가지 않아야 합니다',
    async ({ padding, scrollHeight, height, touch }) => {
      const { user } = renderSetup(
        <div
          data-testid="wrapper"
          style={{ overflowY: 'auto', padding: `${padding}px 0` }}>
          <textarea data-testid="editable" style={{ overflowY: 'hidden' }} />
        </div>
      );
      const wrapper = screen.getByTestId('wrapper');
      const textarea = screen.getByTestId('editable');
      setScrollSize(wrapper, { scrollHeight, clientHeight: 100 });
      setRectHeight(textarea, height);

      const { rerender } = renderHook(() => useHideKeyboardOnScroll());
      await touchElementInMobile({ element: textarea, user, rerender });

      dragFrom(touch === 'wrapper' ? wrapper : textarea, 0, 20);
      expect(textarea).toHaveFocus();
    }
  );

  it.each([
    {
      name: '스크롤되는 영역 안의 짧은 textarea',
      ui: (
        <div data-testid="container" style={{ overflowY: 'auto' }}>
          <textarea data-testid="editable" style={{ overflowY: 'hidden' }} />
        </div>
      ),
      height: 50,
    },
    // 바로 감싼 요소가 아닌 바깥 스크롤 영역(페이지 · BottomSheet 등)은 입력 내용의 스크롤로 보지 않습니다.
    {
      name: '바깥 스크롤 영역 안에서 길게 늘어난 textarea',
      ui: (
        <div data-testid="container" style={{ overflowY: 'auto' }}>
          <div>
            <textarea data-testid="editable" style={{ overflowY: 'hidden' }} />
          </div>
        </div>
      ),
      height: 300,
    },
  ])(
    '$name 위에서 시작한 드래그는 키보드를 내려야 합니다',
    async ({ ui, height }) => {
      const { user } = renderSetup(ui);
      const container = screen.getByTestId('container');
      const textarea = screen.getByTestId('editable');
      setScrollSize(container, { scrollHeight: 400, clientHeight: 100 });
      setRectHeight(textarea, height);

      const { rerender } = renderHook(() => useHideKeyboardOnScroll());
      await touchElementInMobile({ element: textarea, user, rerender });

      dragFrom(textarea, 0, 20);
      expect(textarea).not.toHaveFocus();
    }
  );

  it('스크롤되는 textarea 를 품은 일반 영역(입력 사이 간격 등)에서 시작한 드래그는 키보드를 내려야 합니다', async () => {
    const { input } = await focusInput(
      <>
        <input data-testid="test-input" />
        <div data-testid="container">
          <textarea data-testid="editable" style={{ overflowY: 'auto' }} />
        </div>
      </>
    );
    setScrollSize(screen.getByTestId('editable'), {
      scrollHeight: 200,
      clientHeight: 100,
    });

    dragFrom(screen.getByTestId('container'), 0, 20);
    expect(input).not.toHaveFocus();
  });

  it('여러 번 호출하고 그중 하나가 언마운트되어도 정상 동작해야 합니다', async () => {
    const { user } = renderSetup(<input data-testid="test-input" />);
    const input = screen.getByTestId('test-input');

    const { rerender: rerender1, unmount: unmount1 } = renderHook(() =>
      useHideKeyboardOnScroll()
    );
    const { rerender: rerender2 } = renderHook(() => useHideKeyboardOnScroll());

    await touchElementInMobile({ element: input, user, rerender: rerender1 });
    rerender2();
    expect(document.activeElement).toBe(input);

    unmount1();
    dragFrom(window, 100, 120);

    // 남은 인스턴스의 리스너로 키보드가 내려가야 합니다.
    expect(input).not.toHaveFocus();
  });
});
