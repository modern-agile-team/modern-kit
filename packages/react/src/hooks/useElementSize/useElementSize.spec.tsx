import { describe, it, expect, beforeEach, afterEach, vi } from 'vitest';
import { renderHook, waitFor } from '@testing-library/react';
import { useElementSize } from '.';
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

const TestComponent = ({ box }: { box?: ResizeObserverBoxOptions } = {}) => {
  const { ref, size } = useElementSize<HTMLDivElement>(box);
  return (
    <div ref={ref} data-testid="test-element">
      {size.width} x {size.height}
    </div>
  );
};

const getTestElement = () => screen.getByTestId('test-element');

describe('useElementSize', () => {
  it('초기 크기는 width: 0, height: 0이어야 합니다', () => {
    const { result } = renderHook(() => useElementSize());

    expect(result.current.size).toEqual({
      width: 0,
      height: 0,
    });
  });

  it('요소가 마운트되면 ResizeObserver가 등록되어야 합니다', () => {
    renderSetup(<TestComponent />);

    const element = getTestElement();
    expect(element).toBeInTheDocument();
    expect(resizeObserverInstance?.elements.has(element)).toBeTruthy();
  });

  it('content-box 크기 변경 시 size가 업데이트되어야 합니다', async () => {
    renderSetup(<TestComponent box="content-box" />);

    const element = getTestElement();
    const mockEntry = createMockEntry(element, {
      contentBoxSize: [{ inlineSize: 300, blockSize: 200 }],
      contentRect: { width: 300, height: 200 },
    });

    resizeObserverInstance?.triggerResize([mockEntry]);

    await waitFor(() => {
      expect(getTestElement()).toHaveTextContent('300 x 200');
    });
  });

  it('border-box 크기 변경 시 size가 업데이트되어야 합니다', async () => {
    renderSetup(<TestComponent box="border-box" />);

    const element = getTestElement();
    const mockEntry = createMockEntry(element, {
      borderBoxSize: [{ inlineSize: 350, blockSize: 250 }],
      contentRect: { width: 300, height: 200 },
    });

    resizeObserverInstance?.triggerResize([mockEntry]);

    await waitFor(() => {
      expect(getTestElement()).toHaveTextContent('350 x 250');
    });
  });

  it('boxSize가 없으면 contentRect의 크기를 사용해야 합니다', async () => {
    renderSetup(<TestComponent />);

    const element = getTestElement();
    const mockEntry = {
      ...createMockEntry(element, {
        contentRect: { width: 400, height: 300 },
      }),
      contentBoxSize: undefined,
      borderBoxSize: undefined,
    } as unknown as ResizeObserverEntry;

    resizeObserverInstance?.triggerResize([mockEntry]);

    await waitFor(() => {
      expect(getTestElement()).toHaveTextContent('400 x 300');
    });
  });

  it('여러 boxSize 항목이 있으면 첫 번째 항목을 사용해야 합니다', async () => {
    renderSetup(<TestComponent box="content-box" />);

    const element = getTestElement();
    const mockEntry = createMockEntry(element, {
      contentBoxSize: [
        { inlineSize: 100, blockSize: 50 },
        { inlineSize: 200, blockSize: 150 },
      ],
      contentRect: { width: 300, height: 200 },
    });

    resizeObserverInstance?.triggerResize([mockEntry]);

    await waitFor(() => {
      expect(getTestElement()).toHaveTextContent('100 x 50');
    });
  });

  it('언마운트 시 ResizeObserver가 해제되어야 합니다', () => {
    const { unmount } = renderSetup(<TestComponent />);

    const element = getTestElement();
    expect(resizeObserverInstance?.elements.has(element)).toBeTruthy();

    unmount();

    expect(resizeObserverInstance?.elements.has(element)).toBeFalsy();
  });

  it('기본값으로 content-box를 사용해야 합니다', async () => {
    renderSetup(<TestComponent />);

    const element = getTestElement();
    const mockEntry = createMockEntry(element, {
      contentBoxSize: [{ inlineSize: 100, blockSize: 100 }],
      borderBoxSize: [{ inlineSize: 150, blockSize: 150 }],
      contentRect: { width: 100, height: 100 },
    });

    resizeObserverInstance?.triggerResize([mockEntry]);

    await waitFor(() => {
      expect(getTestElement()).toHaveTextContent('100 x 100');
    });
  });
});
