import { renderHook } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import { usePreservedState } from '.';

describe('usePreservedState', () => {
  describe('Default Comparator Callback 사용', () => {
    it('값이 동일한 경우 동일한 상태와 참조를 유지해야 합니다.', () => {
      const originObj = { group: 'modern-agile' };
      const targetObj = { group: 'modern-agile' };

      const { result, rerender } = renderHook(
        ({ value }) => usePreservedState(value),
        {
          initialProps: { value: originObj },
        }
      );

      rerender({ value: targetObj });

      expect(result.current).toBe(originObj);
      expect(result.current).toEqual(originObj);
    });

    it('값이 변경되면 상태를 업데이트해야 합니다.', () => {
      const originObj = { group: 'modern-agile' };
      const targetObj = { group: 'frontend' };

      const { result, rerender } = renderHook(
        ({ value }) => usePreservedState(value),
        {
          initialProps: { value: originObj },
        }
      );

      rerender({ value: targetObj });

      expect(result.current).toBe(targetObj);
      expect(result.current).toEqual(targetObj);
    });
  });

  it('값이 변경되면 추가 렌더링 없이 같은 렌더링에서 변경된 값을 반환해야 합니다.', () => {
    const originObj = { group: 'modern-agile' };
    const targetObj = { group: 'frontend' };
    const renderedValues: (typeof originObj)[] = [];

    const { rerender } = renderHook(
      ({ value }) => {
        const preservedState = usePreservedState(value);
        renderedValues.push(preservedState);
        return preservedState;
      },
      {
        initialProps: { value: originObj },
      }
    );

    rerender({ value: targetObj });

    expect(renderedValues).toHaveLength(2);
    expect(renderedValues[1]).toBe(targetObj);
  });

  describe('Custom Comparator Callback 사용', () => {
    it('comparator가 true를 반환하면 상태와 참조를 유지해야 합니다.', () => {
      const comparator = (a: any, b: any) => a.group === b.group;

      const originObj = { group: 'modern-agile', title: 'origin' };
      const changedObj = { group: 'modern-agile', title: 'change' };

      const { result, rerender } = renderHook(
        ({ value }) => usePreservedState(value, comparator),
        {
          initialProps: { value: originObj },
        }
      );

      rerender({ value: changedObj });

      expect(result.current).toBe(originObj);
      expect(result.current).toEqual(originObj);
    });

    it('comparator가 false를 반환하면 상태를 업데이트해야 합니다.', () => {
      const comparator = (a: any, b: any) => a.group === b.group;

      const originObj = { group: 'modern-agile', title: 'origin' };
      const changedObj = { group: 'frontend', title: 'change' };

      const { result, rerender } = renderHook(
        ({ value }) => usePreservedState(value, comparator),
        {
          initialProps: { value: originObj },
        }
      );

      rerender({ value: changedObj });

      expect(result.current).toBe(changedObj);
      expect(result.current).toEqual(changedObj);
    });
  });
});
