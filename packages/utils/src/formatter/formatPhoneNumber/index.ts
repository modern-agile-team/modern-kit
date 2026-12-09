import { joinWithHyphens } from '../_internal/joinWithHyphens';

/**
 * @description 주어진 문자열에서 전화번호를 포맷팅합니다.
 *
 * 숫자와 마스킹 문자(`*`)만 남긴 뒤 길이와 앞자리에 따라 하이픈을 넣습니다.
 * - `02`로 시작하는 서울 번호(9~10자리)는 `02-XXX-XXXX` 또는 `02-XXXX-XXXX` 형식으로 포맷됩니다.
 * - `050`으로 시작하는 12자리 안심번호는 `0504-XXXX-XXXX` 형식으로 포맷됩니다.
 * - 8자리 대표번호는 `XXXX-XXXX` 형식으로 포맷됩니다.
 * - 그 외 10~11자리 번호는 `XXX-XXX-XXXX` 또는 `XXX-XXXX-XXXX` 형식으로 포맷됩니다.
 * - 위 형식에 맞지 않는 길이(입력 중인 번호, `+82` 국가번호 등)는 하이픈 없이 숫자와 `*`만 반환합니다.
 *
 * 지역번호(앞자리)를 뺀 나머지 자리는 일부 또는 전체가 `*`로 마스킹되어 있어도 됩니다.
 *
 * @param {string} value - 포맷팅할 전화번호가 포함된 문자열입니다.
 * @returns {string} 포맷팅된 전화번호 문자열입니다.
 *
 * @example
 * // 기본 전화 번호 형식
 * formatPhoneNumber('01012341234'); // '010-1234-1234'
 * formatPhoneNumber('0311231234'); // '031-123-1234'
 * formatPhoneNumber('021231234'); // '02-123-1234'
 * formatPhoneNumber('15881234'); // '1588-1234'
 * formatPhoneNumber('050412345678'); // '0504-1234-5678'
 *
 * @example
 * // 마스킹(*) 처리된 전화 번호 형식
 * formatPhoneNumber('0101234****'); // '010-1234-****'
 * formatPhoneNumber('010****1234'); // '010-****-1234'
 *
 * @example
 * // 형식에 맞지 않는 길이는 숫자만 반환
 * formatPhoneNumber('010-12'); // '01012'
 */
export function formatPhoneNumber(value: string): string {
  const extractedNumber = value.replace(/[^\d*]/g, '');
  const numberLength = extractedNumber.length;

  if (numberLength === 8) {
    return joinWithHyphens(extractedNumber, [4]);
  }

  if (extractedNumber.startsWith('02')) {
    return numberLength === 9 || numberLength === 10
      ? joinWithHyphens(extractedNumber, [2, numberLength - 6])
      : extractedNumber;
  }

  if (extractedNumber.startsWith('050') && numberLength === 12) {
    return joinWithHyphens(extractedNumber, [4, 4]);
  }

  if (numberLength === 10 || numberLength === 11) {
    return joinWithHyphens(extractedNumber, [3, numberLength - 7]);
  }

  return extractedNumber;
}
