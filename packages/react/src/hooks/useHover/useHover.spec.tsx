import { describe, it, expect, Mock, vi } from 'vitest';
import { useState } from 'react';
import { useHover } from '.';
import { fireEvent, screen } from '@testing-library/react';
import { renderSetup } from '../../_internal/test/renderSetup';

interface TestComponentProps {
  onEnter?: Mock;
  onLeave?: Mock;
  enableTouch?: boolean;
}

const TestComponent = ({
  onEnter,
  onLeave,
  enableTouch,
}: TestComponentProps) => {
  const [isVisible, setIsVisible] = useState(false);
  const { ref, isHovered } = useHover<HTMLDivElement>({
    onEnter,
    onLeave,
    enableTouch,
  });

  return (
    <>
      <button onClick={() => setIsVisible((prev) => !prev)}>toggle</button>
      {isVisible && (
        <div ref={ref} role="hover-target">
          Hover me
        </div>
      )}
      {isHovered && <div role="conditional-text">hovered</div>}
    </>
  );
};

const tap = (target: Element) => {
  fireEvent.pointerEnter(target, { pointerType: 'touch' });
  fireEvent.pointerDown(target, { pointerType: 'touch' });
  fireEvent.pointerUp(target, { pointerType: 'touch' });
  fireEvent.pointerLeave(target, { pointerType: 'touch' });
};

// 스크롤로 이어진 터치는 pointerup 없이 pointercancel 로 끝납니다.
const touchScroll = (target: Element) => {
  fireEvent.pointerEnter(target, { pointerType: 'touch' });
  fireEvent.pointerDown(target, { pointerType: 'touch' });
  fireEvent.pointerCancel(target, { pointerType: 'touch' });
  fireEvent.pointerLeave(target, { pointerType: 'touch' });
};

describe('useHover', () => {
  it('처음 렌더 이후에 나타난 요소의 hover/unhover 를 감지하고 콜백을 호출해야 합니다.', async () => {
    const enterMockFn = vi.fn();
    const leaveMockFn = vi.fn();

    const { user } = renderSetup(
      <TestComponent onEnter={enterMockFn} onLeave={leaveMockFn} />
    );

    await user.click(screen.getByRole('button'));
    const hoverTarget = screen.getByRole('hover-target');

    await user.hover(hoverTarget);

    expect(enterMockFn).toHaveBeenCalled();
    expect(screen.getByRole('conditional-text')).toBeInTheDocument();

    await user.unhover(hoverTarget);

    expect(leaveMockFn).toHaveBeenCalled();
    expect(screen.queryByRole('conditional-text')).not.toBeInTheDocument();
  });

  it('hover 중에 요소가 사라지면 hover 상태가 해제되어야 합니다.', async () => {
    const { user } = renderSetup(<TestComponent />);

    await user.click(screen.getByRole('button'));
    await user.hover(screen.getByRole('hover-target'));
    expect(screen.getByRole('conditional-text')).toBeInTheDocument();

    // user.click 은 포인터를 버튼으로 옮겨 pointerleave 가 먼저 발생하므로 fireEvent 로 숨깁니다.
    fireEvent.click(screen.getByRole('button'));

    expect(screen.queryByRole('conditional-text')).not.toBeInTheDocument();
  });

  it.each(['mouse', 'pen'])(
    '%s 입력은 hover 로 처리해야 합니다.',
    async (pointerType) => {
      const enterMockFn = vi.fn();
      const leaveMockFn = vi.fn();

      const { user } = renderSetup(
        <TestComponent onEnter={enterMockFn} onLeave={leaveMockFn} />
      );

      await user.click(screen.getByRole('button'));
      const hoverTarget = screen.getByRole('hover-target');

      fireEvent.pointerEnter(hoverTarget, { pointerType });

      expect(enterMockFn).toHaveBeenCalledTimes(1);
      expect(screen.getByRole('conditional-text')).toBeInTheDocument();

      fireEvent.pointerLeave(hoverTarget, { pointerType });

      expect(leaveMockFn).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('conditional-text')).not.toBeInTheDocument();
    }
  );

  it('기본값에서는 탭해도 hover 상태가 되지 않아야 합니다.', async () => {
    const enterMockFn = vi.fn();

    const { user } = renderSetup(<TestComponent onEnter={enterMockFn} />);

    await user.click(screen.getByRole('button'));
    tap(screen.getByRole('hover-target'));

    expect(enterMockFn).not.toHaveBeenCalled();
    expect(screen.queryByRole('conditional-text')).not.toBeInTheDocument();
  });

  it('hover 상태가 아닐 때 이탈 이벤트가 오면 onLeave 를 호출하지 않아야 합니다.', async () => {
    const leaveMockFn = vi.fn();

    const { user } = renderSetup(<TestComponent onLeave={leaveMockFn} />);

    await user.click(screen.getByRole('button'));
    fireEvent.pointerLeave(screen.getByRole('hover-target'), {
      pointerType: 'mouse',
    });

    expect(leaveMockFn).not.toHaveBeenCalled();
  });

  describe('enableTouch', () => {
    it('탭하면 hover 상태가 되고, 다시 탭해도 유지되어야 합니다.', async () => {
      const enterMockFn = vi.fn();
      const leaveMockFn = vi.fn();

      const { user } = renderSetup(
        <TestComponent
          onEnter={enterMockFn}
          onLeave={leaveMockFn}
          enableTouch
        />
      );

      await user.click(screen.getByRole('button'));
      const hoverTarget = screen.getByRole('hover-target');

      tap(hoverTarget);
      tap(hoverTarget);

      expect(enterMockFn).toHaveBeenCalledTimes(1);
      expect(leaveMockFn).not.toHaveBeenCalled();
      expect(screen.getByRole('conditional-text')).toBeInTheDocument();
    });

    it('요소 바깥을 누르면 hover 상태가 해제되어야 합니다.', async () => {
      const leaveMockFn = vi.fn();

      const { user } = renderSetup(
        <TestComponent onLeave={leaveMockFn} enableTouch />
      );

      await user.click(screen.getByRole('button'));
      tap(screen.getByRole('hover-target'));

      fireEvent.pointerDown(document.body, { pointerType: 'touch' });

      expect(leaveMockFn).toHaveBeenCalledTimes(1);
      expect(screen.queryByRole('conditional-text')).not.toBeInTheDocument();
    });

    it('요소 위에서 시작한 스크롤로는 hover 상태가 되지 않아야 합니다.', async () => {
      const enterMockFn = vi.fn();

      const { user } = renderSetup(
        <TestComponent onEnter={enterMockFn} enableTouch />
      );

      await user.click(screen.getByRole('button'));
      touchScroll(screen.getByRole('hover-target'));

      expect(enterMockFn).not.toHaveBeenCalled();
      expect(screen.queryByRole('conditional-text')).not.toBeInTheDocument();
    });
  });
});
