import { describe, it, expect } from 'vitest';
import { formatOrdinal } from '.';

const ERROR_MESSAGE =
  'value는 0 이상의 정수 혹은 정수로 이뤄진 문자열이어야 합니다.';

describe('formatOrdinal', () => {
  it('정수에 영어 서수 접미사를 붙여 반환해야 합니다.', () => {
    expect(formatOrdinal(0)).toBe('0th');
    expect(formatOrdinal(1)).toBe('1st');
    expect(formatOrdinal(2)).toBe('2nd');
    expect(formatOrdinal(3)).toBe('3rd');
    expect(formatOrdinal(4)).toBe('4th');
    expect(formatOrdinal(21)).toBe('21st');
    expect(formatOrdinal(22)).toBe('22nd');
    expect(formatOrdinal(23)).toBe('23rd');
    expect(formatOrdinal(100)).toBe('100th');
    expect(formatOrdinal(101)).toBe('101st');
    expect(formatOrdinal(102)).toBe('102nd');
    expect(formatOrdinal(103)).toBe('103rd');
    expect(formatOrdinal(104)).toBe('104th');
  });

  it('11·12·13 으로 끝나는 수에는 th 를 붙여야 합니다.', () => {
    expect(formatOrdinal(11)).toBe('11th');
    expect(formatOrdinal(12)).toBe('12th');
    expect(formatOrdinal(13)).toBe('13th');
    expect(formatOrdinal(111)).toBe('111th');
    expect(formatOrdinal(112)).toBe('112th');
  });

  it('정수로 이뤄진 문자열에도 서수 접미사를 붙여야 합니다.', () => {
    expect(formatOrdinal('1')).toBe('1st');
    expect(formatOrdinal('12')).toBe('12th');
    expect(formatOrdinal('22')).toBe('22nd');
  });

  it('음수이면 에러를 던져야 합니다.', () => {
    expect(() => formatOrdinal(-1)).toThrow(ERROR_MESSAGE);
    expect(() => formatOrdinal('-1')).toThrow(ERROR_MESSAGE);
  });

  it('정수가 아니거나 정수로 이뤄진 문자열이 아니면 에러를 던져야 합니다.', () => {
    expect(() => formatOrdinal(1.5)).toThrow(ERROR_MESSAGE);
    expect(() => formatOrdinal(NaN)).toThrow(ERROR_MESSAGE);
    expect(() => formatOrdinal(1e21)).toThrow(ERROR_MESSAGE);
    expect(() => formatOrdinal('abc')).toThrow(ERROR_MESSAGE);
    expect(() => formatOrdinal('')).toThrow(ERROR_MESSAGE);
    expect(() => formatOrdinal('  ')).toThrow(ERROR_MESSAGE);
    expect(() => formatOrdinal('1e3')).toThrow(ERROR_MESSAGE);
    expect(() => formatOrdinal('0x10')).toThrow(ERROR_MESSAGE);
  });
});
