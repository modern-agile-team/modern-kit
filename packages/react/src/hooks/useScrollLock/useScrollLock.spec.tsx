import { type ReactNode, useRef } from 'react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { render, renderHook } from '@testing-library/react';
import { useScrollLock, REMOVED_BODY_SCROLL_BAR_SIZE_VAR } from '.';

const SCROLLBAR_WIDTH = 15;

// happy-dom 은 개별 속성(overflow-y 등)과 축약 속성(overflow)을 연동하지 않으므로, 훅이 다루는 개별 속성으로 확인합니다.
const getOverflow = (element: HTMLElement) =>
  element.style.getPropertyValue('overflow-y');
const getOverscrollBehavior = (element: HTMLElement) =>
  element.style.getPropertyValue('overscroll-behavior-y');

beforeEach(() => {
  document.body.style.overflowY = 'auto';
  document.body.style.overscrollBehaviorY = 'auto';
  document.body.style.paddingRight = '0px';
});

afterEach(() => {
  vi.restoreAllMocks();
  document.body.removeAttribute('style');
});

describe('useScrollLock', () => {
  it('<body>를 잠그고, 언마운트하면 원래 스타일로 되돌려야 합니다.', () => {
    const { unmount } = renderHook(() => useScrollLock());

    expect(getOverflow(document.body)).toBe('hidden');
    expect(getOverscrollBehavior(document.body)).toBe('none');

    unmount();

    expect(getOverflow(document.body)).toBe('auto');
    expect(getOverscrollBehavior(document.body)).toBe('auto');
    expect(document.body.style.paddingRight).toBe('0px');
  });

  it('스크롤바 너비만큼 오른쪽 여백을 더하고 CSS 변수에 너비를 넣어야 합니다.', () => {
    vi.spyOn(window, 'innerWidth', 'get').mockReturnValue(1000);
    vi.spyOn(document.documentElement, 'clientWidth', 'get').mockReturnValue(
      1000 - SCROLLBAR_WIDTH
    );

    const { unmount } = renderHook(() => useScrollLock());

    expect(document.body.style.paddingRight).toContain(`${SCROLLBAR_WIDTH}px`);
    expect(
      document.body.style.getPropertyValue(REMOVED_BODY_SCROLL_BAR_SIZE_VAR)
    ).toBe(`${SCROLLBAR_WIDTH}px`);

    unmount();

    expect(
      document.body.style.getPropertyValue(REMOVED_BODY_SCROLL_BAR_SIZE_VAR)
    ).toBe('');
  });

  it('여러 곳에서 잠그면 마지막 잠금이 풀릴 때 원래 스타일로 되돌려야 합니다.', () => {
    const first = renderHook(() => useScrollLock());
    const second = renderHook(() => useScrollLock());

    first.unmount();
    expect(getOverflow(document.body)).toBe('hidden');

    second.unmount();
    expect(getOverflow(document.body)).toBe('auto');
  });

  it('overflow-y만 지정된 요소도 잠근 동안 막고, 해제하면 원래 값으로 되돌려야 합니다.', () => {
    function Panel() {
      const ref = useRef<HTMLDivElement>(null);
      useScrollLock({ target: ref });
      return (
        <div
          ref={ref}
          data-testid="panel"
          style={{ overflowY: 'auto', overscrollBehaviorY: 'contain' }}
        />
      );
    }

    const { getByTestId, unmount } = render(<Panel />);
    const panel = getByTestId('panel');

    expect(panel.style.getPropertyValue('overflow-x')).toBe('hidden');
    expect(panel.style.getPropertyValue('overflow-y')).toBe('hidden');
    expect(panel.style.getPropertyValue('overscroll-behavior-y')).toBe('none');

    unmount();

    expect(panel.style.getPropertyValue('overflow-x')).toBe('');
    expect(panel.style.getPropertyValue('overflow-y')).toBe('auto');
    expect(panel.style.getPropertyValue('overscroll-behavior-y')).toBe(
      'contain'
    );
  });

  it('enabled가 false면 잠그지 않고, true로 바뀌면 잠가야 합니다.', () => {
    const { rerender } = renderHook(
      ({ enabled }) => useScrollLock({ enabled }),
      {
        initialProps: { enabled: false },
      }
    );

    expect(getOverflow(document.body)).toBe('auto');

    rerender({ enabled: true });
    expect(getOverflow(document.body)).toBe('hidden');

    rerender({ enabled: false });
    expect(getOverflow(document.body)).toBe('auto');
  });

  it('target을 주면 <body> 대신 그 요소를 잠가야 합니다.', () => {
    function Panel() {
      const ref = useRef<HTMLDivElement>(null);
      useScrollLock({ target: ref });
      return <div ref={ref} data-testid="panel" />;
    }

    const { getByTestId, unmount } = render(<Panel />);
    const panel = getByTestId('panel');

    expect(getOverflow(panel)).toBe('hidden');
    expect(getOverflow(document.body)).toBe('auto');

    unmount();
    expect(getOverflow(panel)).toBe('');
  });

  it('target에 함수를 주면 다른 컴포넌트가 렌더링한 요소를 찾아 잠가야 합니다.', () => {
    function Sheet() {
      useScrollLock({
        target: () => document.querySelector<HTMLElement>('#main'),
      });
      return null;
    }

    function Layout({ children }: { children: ReactNode }) {
      return (
        <main id="main" data-testid="main">
          {children}
        </main>
      );
    }

    const { getByTestId, unmount } = render(
      <Layout>
        <Sheet />
      </Layout>
    );
    const main = getByTestId('main');

    expect(getOverflow(main)).toBe('hidden');
    expect(getOverflow(document.body)).toBe('auto');

    unmount();
    expect(getOverflow(main)).toBe('');
  });
});
