import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { waitFor } from '@testing-library/react';
import { useResizeObserver } from '.';
import { screen } from '@testing-library/react';
import { renderSetup } from '../../_internal/test/renderSetup';
import {
  ResizeObserverMock,
  createMockEntry,
} from '../../_internal/test/ResizeObserverMock';

let resizeObserverInstance: ResizeObserverMock | null = null;

beforeEach(() => {
  // vitest v4부터 vi.fn() 구현이 화살표 함수면 `new`로 호출할 수 없으므로 일반 함수를 사용
  vi.stubGlobal(
    'ResizeObserver',
    vi.fn(function (callback: ResizeObserverCallback) {
      resizeObserverInstance = new ResizeObserverMock(callback);
      return resizeObserverInstance as unknown as ResizeObserver;
    })
  );
});

afterEach(() => {
  resizeObserverInstance = null;
  vi.clearAllMocks();
  vi.unstubAllGlobals();
});

const TestComponent = ({
  onResize = () => {},
  box,
}: {
  onResize?: (entry: ResizeObserverEntry) => void;
  box?: ResizeObserverBoxOptions;
} = {}) => {
  const { ref } = useResizeObserver<HTMLDivElement>({
    action: onResize,
    box,
  });
  return <div ref={ref} data-testid="test-element" />;
};

const ConditionalComponent = ({ show }: { show: boolean }) => {
  const { ref } = useResizeObserver<HTMLDivElement>({ action: () => {} });
  return show ? <div ref={ref} data-testid="test-element" /> : null;
};

const getTestElement = () => screen.getByTestId('test-element');

describe('useResizeObserver', () => {
  it('요소가 마운트되면 ResizeObserver가 등록되어야 합니다', () => {
    renderSetup(<TestComponent />);

    const element = getTestElement();
    expect(element).toBeInTheDocument();
    expect(resizeObserverInstance?.elements.has(element)).toBeTruthy();
  });

  it('크기 변경 시 action 콜백이 호출되어야 합니다', async () => {
    const onResize = vi.fn();
    renderSetup(<TestComponent onResize={onResize} />);

    const element = getTestElement();
    const mockEntry = createMockEntry(element, {
      contentRect: { width: 400, height: 300 },
    });

    resizeObserverInstance?.triggerResize([mockEntry]);

    await waitFor(() => {
      expect(onResize).toHaveBeenCalledTimes(1);
      expect(onResize).toHaveBeenCalledWith(mockEntry);
    });
  });

  it('여러 번 크기 변경 시 action 콜백이 매번 호출되어야 합니다', async () => {
    const onResize = vi.fn();
    renderSetup(<TestComponent onResize={onResize} />);

    const element = getTestElement();

    // 첫 번째 리사이즈
    const mockEntry1 = createMockEntry(element, {
      contentRect: { width: 100, height: 100 },
    });
    resizeObserverInstance?.triggerResize([mockEntry1]);

    await waitFor(() => {
      expect(onResize).toHaveBeenCalledTimes(1);
    });

    // 두 번째 리사이즈
    const mockEntry2 = createMockEntry(element, {
      contentRect: { width: 200, height: 200 },
    });
    resizeObserverInstance?.triggerResize([mockEntry2]);

    await waitFor(() => {
      expect(onResize).toHaveBeenCalledTimes(2);
    });

    // 세 번째 리사이즈
    const mockEntry3 = createMockEntry(element, {
      contentRect: { width: 300, height: 300 },
    });
    resizeObserverInstance?.triggerResize([mockEntry3]);

    await waitFor(() => {
      expect(onResize).toHaveBeenCalledTimes(3);
    });
  });

  it('언마운트 시 ResizeObserver가 해제되어야 합니다', () => {
    const { unmount } = renderSetup(<TestComponent />);

    const element = getTestElement();
    expect(resizeObserverInstance?.elements.has(element)).toBeTruthy();

    unmount();

    expect(resizeObserverInstance?.elements.has(element)).toBeFalsy();
  });

  it('나중에 렌더링된 요소도 관찰해야 합니다', () => {
    const { rerender } = renderSetup(<ConditionalComponent show={false} />);
    expect(screen.queryByTestId('test-element')).toBeNull();

    rerender(<ConditionalComponent show />);

    expect(resizeObserverInstance?.elements.has(getTestElement())).toBeTruthy();
  });

  it('box 옵션을 생략하면 content-box로 관찰해야 합니다', () => {
    renderSetup(<TestComponent />);

    expect(resizeObserverInstance?.elements.get(getTestElement())).toEqual({
      box: 'content-box',
    });
  });

  it('box 옵션이 ResizeObserver에 전달되어야 합니다', () => {
    renderSetup(<TestComponent box="border-box" />);

    expect(resizeObserverInstance?.elements.get(getTestElement())).toEqual({
      box: 'border-box',
    });
  });

  it('리렌더로 바뀐 action이 호출되어야 합니다', () => {
    const firstAction = vi.fn();
    const nextAction = vi.fn();

    const { rerender } = renderSetup(<TestComponent onResize={firstAction} />);
    rerender(<TestComponent onResize={nextAction} />);

    resizeObserverInstance?.triggerResize([
      createMockEntry(getTestElement(), {
        contentRect: { width: 100, height: 100 },
      }),
    ]);

    expect(firstAction).not.toHaveBeenCalled();
    expect(nextAction).toHaveBeenCalledOnce();
  });
});
