import { toFiniteNumber } from '../_internal/toFiniteNumber';

/**
 * @description 주어진 `숫자` 또는 `숫자로 이뤄진 문자열`에 천 단위로 `(,)comma`를 추가한 문자열을 반환하는 함수입니다.
 *
 * - 문자열은 `Number()`로 변환한 뒤 포맷팅합니다. `Number.MAX_SAFE_INTEGER`를 넘는 값은 정밀도가 떨어집니다.
 * - 빈 문자열(공백만 있는 문자열 포함)은 빈 문자열을 반환합니다. 입력값을 그대로 포맷할 때 비어 있는 상태를 따로 처리하지 않아도 됩니다.
 * - `NaN`, `Infinity`, 숫자가 아닌 문자열은 에러를 던집니다.
 *
 * @param {number | string} value - 포맷팅할 숫자 값
 * @returns {string} 콤마가 추가된 숫자 문자열. 빈 문자열이면 빈 문자열
 *
 * @throws {Error} 주어진 값이 유한한 숫자 혹은 숫자로 이뤄진 문자열이 아닐 경우 에러 발생
 *
 * @example
 * formatNumberWithCommas(1234567.89112);
 * // '1,234,567.89112'
 *
 * formatNumberWithCommas('1234567.89112');
 * // '1,234,567.89112'
 *
 * @example
 * // 빈 문자열
 * formatNumberWithCommas('');
 * // ''
 */
export function formatNumberWithCommas(value: number | string): string {
  if (typeof value === 'string' && value.trim() === '') return '';

  const [integer = '', fraction] = String(toFiniteNumber(value)).split('.');
  const integerWithCommas = integer.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return fraction === undefined
    ? integerWithCommas
    : `${integerWithCommas}.${fraction}`;
}
