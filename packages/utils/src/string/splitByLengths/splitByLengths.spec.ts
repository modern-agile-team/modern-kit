import { describe, expect, it } from 'vitest';
import { splitByLengths } from '.';

describe('splitByLengths', () => {
  it('lengths 대로 나누고 남은 부분은 마지막 조각이 되어야 합니다.', () => {
    expect(splitByLengths('01012345678', [3, 4])).toEqual([
      '010',
      '1234',
      '5678',
    ]);
  });

  it('문자열이 짧으면 빈 조각 없이 있는 만큼만 나눠야 합니다.', () => {
    expect(splitByLengths('01012', [3, 4])).toEqual(['010', '12']);
    expect(splitByLengths('010', [3, 4])).toEqual(['010']);
    expect(splitByLengths('', [3, 4])).toEqual([]);
  });

  it('lengths 가 비어 있으면 문자열 전체를 한 조각으로 반환해야 합니다.', () => {
    expect(splitByLengths('010', [])).toEqual(['010']);
  });

  it('lengths 에 1 이상의 정수가 아닌 값이 있으면 에러를 던져야 합니다.', () => {
    const message = 'lengths는 1 이상의 정수로 이뤄져야 합니다.';

    expect(() => splitByLengths('010', [0])).toThrow(message);
    expect(() => splitByLengths('010', [-1])).toThrow(message);
    expect(() => splitByLengths('010', [1.5])).toThrow(message);
  });
});
