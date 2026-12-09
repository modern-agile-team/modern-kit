import { describe, it, expect, beforeEach, vi, afterEach } from 'vitest';

import { useMediaQuery } from '.';
import { act, renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';

let matchedQuery: string;
let notifyChange: () => void;

beforeEach(() => {
  matchedQuery = '(min-width: 600px)';

  vi.stubGlobal(
    'matchMedia',
    vi.fn((query: string) => ({
      matches: query === matchedQuery,
      addEventListener: (_: 'change', listener: () => void) => {
        notifyChange = listener;
      },
      removeEventListener: vi.fn(),
    }))
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

const TestComponent = ({
  initialValue = false,
}: {
  initialValue?: boolean;
}) => {
  const mediaQuery = useMediaQuery('(min-width: 600px)', initialValue);

  return <p role="paragraph">{`${mediaQuery}`}</p>;
};

describe('useMediaQuery', () => {
  it('쿼리가 일치할 때 true를 반환해야 합니다', () => {
    const { result } = renderHook(() => useMediaQuery('(min-width: 600px)'));

    expect(result.current).toBe(true);
  });

  it('쿼리가 일치하지 않을 때 false를 반환해야 합니다', () => {
    const { result } = renderHook(() => useMediaQuery('(min-width: 599px)'));

    expect(result.current).toBe(false);
  });

  it('미디어 쿼리 결과가 바뀌면 새 값을 반환해야 합니다', () => {
    const { result } = renderHook(() => useMediaQuery('(max-width: 599px)'));

    expect(result.current).toBe(false);

    matchedQuery = '(max-width: 599px)';
    act(() => notifyChange());

    expect(result.current).toBe(true);
  });

  it('미디어 쿼리 문자열이 바뀌면 새 쿼리의 결과를 반환해야 합니다', () => {
    const { result, rerender } = renderHook(
      ({ query }) => useMediaQuery(query),
      { initialProps: { query: '(min-width: 600px)' } }
    );

    expect(result.current).toBe(true);

    rerender({ query: '(min-width: 599px)' });

    expect(result.current).toBe(false);
  });

  it('defaultValue가 제공되면, 클라이언트 환경이 아닐 때 defaultValue를 반환해야 합니다', () => {
    const html = renderToString(<TestComponent initialValue={true} />);

    expect(html).toContain('true');
  });
});
