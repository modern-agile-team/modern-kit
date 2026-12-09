import { splitByLengths } from '../../string/splitByLengths';

/**
 * @description 문자열을 `lengths` 길이대로 나눈 뒤 하이픈(`-`)으로 잇습니다.
 *
 * @example
 * joinWithHyphens('01012345678', [3, 4]); // '010-1234-5678'
 */
export const joinWithHyphens = (
  value: string,
  lengths: readonly number[]
): string => splitByLengths(value, lengths).join('-');
