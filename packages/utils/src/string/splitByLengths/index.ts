const ERROR_MESSAGE = 'lengths는 1 이상의 정수로 이뤄져야 합니다.';

/**
 * @description 문자열을 앞에서부터 `lengths` 에 적힌 길이대로 나눕니다.
 * 길이를 다 쓰고 남은 부분은 마지막 조각이 되고, 빈 조각은 만들지 않습니다.
 *
 * 사업자번호, 전화번호처럼 구간마다 길이가 다른 값을 입력한 만큼만 나눌 때 씁니다.
 * - 사업자번호: xxx-xx-xxxxx
 * - 전화번호: xx-xxxx-xxxx, xxx-xxxx-xxxx, xxxx-xxxx-xxxx
 *
 * @remarks
 * `array/chunk` 처럼 같은 길이로 반복해 자르지 않습니다. `lengths` 를 다 쓰면 남은 부분은 통째로 마지막 조각이 됩니다.
 *
 * UTF-16 코드 유닛 단위로 자르므로 이모지처럼 여러 코드 유닛으로 된 글자는 중간에서 잘릴 수 있습니다.
 *
 * @param {string} value - 나눌 문자열
 * @param {readonly number[]} lengths - 앞에서부터 차례로 자를 조각의 길이
 * @returns {string[]} 나눈 조각 배열
 *
 * @throws {Error} `lengths` 에 1 이상의 정수가 아닌 값이 있으면 에러가 발생합니다.
 *
 * @example
 * splitByLengths('01012345678', [3, 4]); // ['010', '1234', '5678']
 * splitByLengths('01012', [3, 4]); // ['010', '12']
 * splitByLengths('010', [3, 4]); // ['010']
 *
 * @example
 * splitByLengths('01012345678', [3, 4]).join('-'); // '010-1234-5678'
 *
 * @example
 * splitByLengths('123456789', [3]); // ['123', '456789']
 */
export function splitByLengths(
  value: string,
  lengths: readonly number[]
): string[] {
  if (lengths.some((length) => !Number.isInteger(length) || length < 1)) {
    throw new Error(ERROR_MESSAGE);
  }

  const parts: string[] = [];
  let start = 0;

  for (const length of lengths) {
    if (start >= value.length) break;

    parts.push(value.slice(start, start + length));
    start += length;
  }

  if (start < value.length) parts.push(value.slice(start));

  return parts;
}
