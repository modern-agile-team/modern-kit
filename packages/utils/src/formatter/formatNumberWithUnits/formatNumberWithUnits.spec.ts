import { describe, it, expect } from 'vitest';
import { formatNumberWithUnits } from '.';

const KRW_UNITS = [
  { unit: '조', value: 1_000_000_000_000 },
  { unit: '억', value: 100_000_000 },
  { unit: '만', value: 10_000 },
];

describe('formatNumberWithUnits', () => {
  describe('숫자를 단위별로 올바르게 포맷팅해야 합니다', () => {
    it('숫자를 단위별로 올바르게 포맷팅해야 합니다', () => {
      expect(formatNumberWithUnits(123456789, { units: KRW_UNITS })).toBe(
        '1억 2,345만 6,789'
      );
      expect(formatNumberWithUnits('123456789', { units: KRW_UNITS })).toBe(
        '1억 2,345만 6,789'
      );
    });

    it('0을 포맷팅하면 "0"을 반환해야 합니다', () => {
      expect(formatNumberWithUnits(0, { units: KRW_UNITS })).toBe('0');
      expect(formatNumberWithUnits('0', { units: KRW_UNITS })).toBe('0');
    });
  });

  describe('음수를 올바르게 포맷팅해야 합니다', () => {
    it('음수를 올바르게 포맷팅해야 합니다', () => {
      expect(formatNumberWithUnits(-123456789, { units: KRW_UNITS })).toBe(
        '-1억 2,345만 6,789'
      );
      expect(formatNumberWithUnits('-123456789', { units: KRW_UNITS })).toBe(
        '-1억 2,345만 6,789'
      );
    });
  });

  describe('빈 문자열', () => {
    it('빈 문자열이면 빈 문자열을 반환해야 합니다', () => {
      expect(formatNumberWithUnits('', { units: KRW_UNITS })).toBe('');
      expect(formatNumberWithUnits('  ', { units: KRW_UNITS })).toBe('');
    });
  });

  describe('decimal', () => {
    it('decimal 기본값 0이면 소수점 아래를 반올림해야 합니다', () => {
      expect(formatNumberWithUnits(123456789.12, { units: KRW_UNITS })).toBe(
        '1억 2,345만 6,789'
      );
      expect(formatNumberWithUnits(6789.5, { units: KRW_UNITS })).toBe('6,790');
    });

    it('지정한 자리수까지 남겨야 합니다', () => {
      expect(
        formatNumberWithUnits(123456789.12, { units: KRW_UNITS, decimal: 2 })
      ).toBe('1억 2,345만 6,789.12');
    });

    it('끝의 0은 commas 여부와 상관없이 지워야 합니다', () => {
      expect(
        formatNumberWithUnits(6789.1, { units: KRW_UNITS, decimal: 2 })
      ).toBe('6,789.1');
      expect(
        formatNumberWithUnits(6789.1, {
          units: KRW_UNITS,
          decimal: 2,
          commas: false,
        })
      ).toBe('6789.1');
    });

    it('반올림으로 생긴 올림은 윗 단위로 넘겨야 합니다', () => {
      expect(formatNumberWithUnits(19999.6, { units: KRW_UNITS })).toBe('2만');
      expect(formatNumberWithUnits(99_999_999.5, { units: KRW_UNITS })).toBe(
        '1억'
      );
    });

    it('반올림해서 0이 된 나머지는 표시하지 않아야 합니다', () => {
      expect(
        formatNumberWithUnits(10000.004, { units: KRW_UNITS, decimal: 2 })
      ).toBe('1만');
    });
  });

  describe('commas', () => {
    it('commas 옵션을 통해 쉼표를 사용할 수 있어야 합니다.', () => {
      expect(
        formatNumberWithUnits(123456789, { units: KRW_UNITS, commas: false })
      ).toBe('1억 2345만 6789');
      expect(
        formatNumberWithUnits('123456789', { units: KRW_UNITS, commas: false })
      ).toBe('1억 2345만 6789');
    });
  });

  describe('0에 가까운 값', () => {
    it('0이면 "0"을 반환해야 합니다', () => {
      expect(formatNumberWithUnits(0, { units: KRW_UNITS })).toBe('0');
    });

    it('반올림해서 0이 되면 부호 없이 "0"을 반환해야 합니다', () => {
      expect(formatNumberWithUnits(-0.4, { units: KRW_UNITS })).toBe('0');
      expect(
        formatNumberWithUnits(0.004, { units: KRW_UNITS, decimal: 2 })
      ).toBe('0');
    });

    it('단위보다 작은 소수도 표시해야 합니다', () => {
      expect(formatNumberWithUnits(0.5, { units: KRW_UNITS, decimal: 1 })).toBe(
        '0.5'
      );
    });
  });

  describe('유한한 숫자가 아닌 경우', () => {
    it.each(['abc', NaN, Infinity])(
      '유한한 숫자가 아니면 에러를 던져야 합니다: %s',
      (value) => {
        expect(() =>
          formatNumberWithUnits(value, { units: KRW_UNITS })
        ).toThrow('value는 숫자 혹은 숫자로 이뤄진 문자열이여야 합니다.');
      }
    );
  });

  it('가장 작은 단위보다 작은 숫자를 처리해야 합니다', () => {
    expect(formatNumberWithUnits(999, { units: KRW_UNITS })).toBe('999');
    expect(formatNumberWithUnits('999', { units: KRW_UNITS })).toBe('999');
  });

  it('단위와 정확히 일치하는 숫자를 처리해야 합니다', () => {
    expect(formatNumberWithUnits(10000, { units: KRW_UNITS })).toBe('1만');
    expect(formatNumberWithUnits('10000', { units: KRW_UNITS })).toBe('1만');
  });

  it('units 순서와 상관없이 큰 단위부터 나눠야 합니다', () => {
    const reversedUnits = [...KRW_UNITS].reverse();

    expect(formatNumberWithUnits(123456789, { units: reversedUnits })).toBe(
      '1억 2,345만 6,789'
    );
    expect(formatNumberWithUnits(100000000, { units: reversedUnits })).toBe(
      '1억'
    );
  });
});
