import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { screen, waitFor } from '@testing-library/react';
import {
  getIntersectionObserver,
  mockIntersecting,
  mockIntersectionObserverCleanup,
  mockIntersectionObserverSetup,
} from '../../_internal/test/mockIntersectionObserver';
import { renderSetup } from '../../_internal/test/renderSetup';
import { useIntersectionObserver, UseIntersectionObserverProps } from '.';

beforeEach(() => {
  mockIntersectionObserverSetup();
});

afterEach(() => {
  mockIntersectionObserverCleanup();
});

const TestComponent = ({
  elementKey = 'a',
  ...props
}: UseIntersectionObserverProps & { elementKey?: string }) => {
  const { ref, isIntersecting, hasIntersected } =
    useIntersectionObserver<HTMLDivElement>(props);

  return (
    <div
      key={elementKey}
      ref={ref}
      data-testid="target"
      data-intersecting={isIntersecting}
      data-intersected={hasIntersected}
    />
  );
};

const getTarget = () => screen.getByTestId('target');

describe('useIntersectionObserver', () => {
  describe('교차 감지', () => {
    it('요소가 들어오면 onIntersectStart에 entry를 넘기고 isIntersecting · hasIntersected를 true로 바꿔야 합니다', async () => {
      const onIntersectStart = vi.fn();
      renderSetup(<TestComponent onIntersectStart={onIntersectStart} />);

      await waitFor(() =>
        mockIntersecting({
          type: 'view',
          element: getTarget(),
          intersectionRatio: 0.8,
        })
      );

      expect(onIntersectStart).toHaveBeenCalledWith(
        expect.objectContaining({
          target: getTarget(),
          isIntersecting: true,
          intersectionRatio: 0.8,
        })
      );
      expect(getTarget()).toHaveAttribute('data-intersecting', 'true');
      expect(getTarget()).toHaveAttribute('data-intersected', 'true');
    });

    it('요소가 나가면 onIntersectEnd를 호출하고, isIntersecting만 false로 바꿔야 합니다', async () => {
      const onIntersectEnd = vi.fn();
      renderSetup(<TestComponent onIntersectEnd={onIntersectEnd} />);

      await waitFor(() =>
        mockIntersecting({ type: 'view', element: getTarget() })
      );
      await waitFor(() =>
        mockIntersecting({ type: 'hide', element: getTarget() })
      );

      expect(onIntersectEnd).toHaveBeenCalledTimes(1);
      expect(getTarget()).toHaveAttribute('data-intersecting', 'false');
      expect(getTarget()).toHaveAttribute('data-intersected', 'true');
    });

    it('들어오고 나갈 때마다 콜백을 호출해야 합니다', async () => {
      const onIntersectStart = vi.fn();
      const onIntersectEnd = vi.fn();
      renderSetup(
        <TestComponent
          onIntersectStart={onIntersectStart}
          onIntersectEnd={onIntersectEnd}
        />
      );

      for (const type of ['view', 'hide', 'view', 'hide'] as const) {
        await waitFor(() => mockIntersecting({ type, element: getTarget() }));
      }

      expect(onIntersectStart).toHaveBeenCalledTimes(2);
      expect(onIntersectEnd).toHaveBeenCalledTimes(2);
    });

    it('처음부터 화면 밖에 있으면 onIntersectEnd를 호출하지 않아야 합니다', async () => {
      const onIntersectEnd = vi.fn();
      renderSetup(<TestComponent onIntersectEnd={onIntersectEnd} />);

      await waitFor(() =>
        mockIntersecting({ type: 'hide', element: getTarget() })
      );

      expect(onIntersectEnd).not.toHaveBeenCalled();
      expect(getTarget()).toHaveAttribute('data-intersected', 'false');
    });
  });

  describe('옵션', () => {
    it('root · rootMargin · threshold로 IntersectionObserver를 만들어야 합니다', () => {
      const root = document.createElement('div');
      renderSetup(
        <TestComponent root={root} rootMargin="10px" threshold={[0, 0.5]} />
      );

      const observer = getIntersectionObserver(getTarget());

      expect(observer?.root).toBe(root);
      expect(observer?.rootMargin).toBe('10px');
      expect(observer?.thresholds).toEqual([0, 0.5]);
    });

    it('옵션이 바뀌면 바뀐 옵션으로 다시 관찰해야 합니다', () => {
      const { rerender } = renderSetup(<TestComponent threshold={0} />);

      rerender(<TestComponent threshold={0.5} />);

      expect(getIntersectionObserver(getTarget())?.thresholds).toEqual([0.5]);
    });
  });

  describe('enabled', () => {
    it('false이면 관찰하지 않아야 합니다', () => {
      renderSetup(<TestComponent enabled={false} />);

      expect(getIntersectionObserver(getTarget())).toBeUndefined();
    });

    it('바꾸면 관찰을 시작하거나 멈춰야 합니다', () => {
      const { rerender } = renderSetup(<TestComponent enabled={false} />);

      rerender(<TestComponent enabled />);
      expect(getIntersectionObserver(getTarget())).toBeDefined();

      rerender(<TestComponent enabled={false} />);
      expect(getIntersectionObserver(getTarget())).toBeUndefined();
    });

    it('다시 켰을 때 요소가 이미 보이고 있으면 onIntersectStart를 호출해야 합니다', async () => {
      const onIntersectStart = vi.fn();
      const { rerender } = renderSetup(
        <TestComponent enabled onIntersectStart={onIntersectStart} />
      );

      await waitFor(() =>
        mockIntersecting({ type: 'view', element: getTarget() })
      );
      rerender(
        <TestComponent enabled={false} onIntersectStart={onIntersectStart} />
      );
      rerender(<TestComponent enabled onIntersectStart={onIntersectStart} />);

      // 새 observer가 관찰을 시작하며 보내는 첫 교차 상태
      await waitFor(() =>
        mockIntersecting({ type: 'view', element: getTarget() })
      );

      expect(onIntersectStart).toHaveBeenCalledTimes(2);
    });
  });

  describe('calledOnce', () => {
    it('한 번 들어오고 나간 뒤에는 관찰을 멈추고 콜백을 더 호출하지 않아야 합니다', async () => {
      const onIntersectStart = vi.fn();
      const onIntersectEnd = vi.fn();
      renderSetup(
        <TestComponent
          calledOnce
          onIntersectStart={onIntersectStart}
          onIntersectEnd={onIntersectEnd}
        />
      );

      await waitFor(() =>
        mockIntersecting({ type: 'view', element: getTarget() })
      );
      await waitFor(() =>
        mockIntersecting({ type: 'hide', element: getTarget() })
      );

      expect(getIntersectionObserver(getTarget())).toBeUndefined();

      await waitFor(() =>
        mockIntersecting({ type: 'view', element: getTarget() })
      );

      expect(onIntersectStart).toHaveBeenCalledTimes(1);
      expect(onIntersectEnd).toHaveBeenCalledTimes(1);
    });
  });

  describe('관찰 대상', () => {
    it('ref를 다른 요소로 옮기면 새 요소를 관찰해야 합니다', () => {
      const { rerender } = renderSetup(<TestComponent elementKey="a" />);
      const prevTarget = getTarget();

      rerender(<TestComponent elementKey="b" />);

      expect(getIntersectionObserver(prevTarget)).toBeUndefined();
      expect(getIntersectionObserver(getTarget())).toBeDefined();
    });

    it('언마운트하면 관찰을 멈춰야 합니다', () => {
      const { unmount } = renderSetup(<TestComponent />);
      const target = getTarget();

      unmount();

      expect(getIntersectionObserver(target)).toBeUndefined();
    });
  });
});
