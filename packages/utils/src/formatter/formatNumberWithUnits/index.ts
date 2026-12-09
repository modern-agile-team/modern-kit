import { toFiniteNumber } from '../_internal/toFiniteNumber';
import { formatNumberWithCommas } from '../formatNumberWithCommas';

interface Unit {
  unit: string;
  value: number;
}

interface FormatNumberWithUnitsOptions {
  units: Unit[] | readonly Unit[];
  commas?: boolean;
  decimal?: number;
}

/**
 * @description `숫자` 혹은 `숫자로 이루어진 문자열`을 주어진 `단위` 별로 포맷팅하는 함수입니다.
 *
 * - 천 단위마다 쉼표 사용 여부(`commas`)를 선택할 수 있습니다. 기본값은 `true`입니다.
 * - 허용 할 소수점 자리수(`decimal`)를 선택할 수 있습니다. 기본값은 `0`입니다.
 * - `units`의 순서는 상관없습니다. 큰 단위부터 나눕니다.
 * - 반올림해서 0이 되면 `'0'`을 반환합니다.
 * - 빈 문자열(공백만 있는 문자열 포함)은 빈 문자열을 반환합니다.
 *
 * @param {number | string} value - 포맷팅할 숫자 또는 숫자로 이루어진 문자열
 * @param {FormatNumberWithUnitsOptions} options - 포맷팅 옵션
 * @param {Unit[] | readonly Unit[]} options.units - 사용할 단위 배열
 * @param {boolean} [options.commas=true] - 쉼표 사용 여부
 * @param {number} [options.decimal=0] - 최대 소수점 자리수. 넘는 자리는 반올림하고, 끝의 0 은 표시하지 않습니다.
 * @returns {string} 단위 별로 나눠져 포맷팅된 문자열
 *
 * @throws {Error} 주어진 숫자가 숫자 혹은 숫자로 이뤄진 문자열이 아닐 경우 에러 발생
 *
 * @example
 * const KRW_UNITS = [
 *   { unit: '억', value: 100_000_000 },
 *   { unit: '만', value: 10_000 },
 * ] as const;
 *
 * formatNumberWithUnits(123456789, { units: KRW_UNITS });
 * formatNumberWithUnits('123456789', { units: KRW_UNITS });
 * // "1억 2,345만 6,789"
 *
 * formatNumberWithUnits(-123456789, { units: KRW_UNITS });
 * formatNumberWithUnits('-123456789', { units: KRW_UNITS });
 * // "-1억 2,345만 6,789"
 *
 * @example
 * // 콤마 사용 여부
 * formatNumberWithUnits(123456789, { units: KRW_UNITS, commas: false });
 * // "1억 2345만 6789"
 * formatNumberWithUnits(123456789, { units: KRW_UNITS, commas: true });
 * // "1억 2,345만 6,789"
 *
 * @example
 * // 소수점 허용 여부
 * formatNumberWithUnits(123456789.12, { units: KRW_UNITS, decimal: 0 });
 * // "1억 2,345만 6,789"
 * formatNumberWithUnits(123456789.12, { units: KRW_UNITS, decimal: 2 });
 * // "1억 2,345만 6,789.12"
 */
export function formatNumberWithUnits(
  value: number | string,
  options: FormatNumberWithUnitsOptions
): string {
  const { units, commas = true, decimal = 0 } = options;
  if (typeof value === 'string' && value.trim() === '') return '';

  const num = toFiniteNumber(value);

  const rounded = Number(Math.abs(num).toFixed(decimal));
  if (rounded === 0) return '0';

  const format = (n: number) =>
    commas ? formatNumberWithCommas(n) : String(n);

  const sortedUnits = [...units].sort((a, b) => b.value - a.value);
  const parts: string[] = [];
  let remaining = rounded;

  for (const { unit, value: unitValue } of sortedUnits) {
    const quotient = Math.floor(remaining / unitValue);
    if (quotient <= 0) continue;

    parts.push(`${format(quotient)}${unit}`);
    remaining %= unitValue;
  }

  const rest = Number(remaining.toFixed(decimal));
  if (rest > 0) parts.push(format(rest));

  return `${num < 0 ? '-' : ''}${parts.join(' ')}`;
}
