import { extractNumber } from '../../string/extractNumber';
import { joinWithHyphens } from '../_internal/joinWithHyphens';

/**
 * @description 입력 중인 전화번호에 입력한 만큼 하이픈을 붙이는 함수입니다.
 *
 * @remarks
 * `formatPhoneNumber`는 완성된 번호의 전체 길이로 형식을 정하므로 입력 중에는 쓸 수 없습니다.
 * 이 함수는 지금까지 입력한 앞자리로 형식을 정해, 입력하는 동안에도 하이픈이 자연스럽게 붙도록 합니다.
 *
 * - 숫자만 남기고, 번호 종류별 최대 길이를 넘는 숫자는 버립니다.
 * - `010`: `010-XXXX-XXXX`. 가운데를 처음부터 4자리로 끊어 입력 중에 하이픈이 움직이지 않습니다.
 * - `050X` 안심번호: `050X-XXXX-XXXX`
 * - `02` 서울: 입력 중에는 `02-XXX-XXXX`로 끊고, 10자리가 되면 `02-XXXX-XXXX`로 바뀝니다.
 * - 그 외 `0`으로 시작하는 번호: 입력 중에는 `XXX-XXX-XXXX`로 끊고, 11자리가 되면 `XXX-XXXX-XXXX`로 바뀝니다.
 * - `0`으로 시작하지 않는 번호(`1588` 같은 대표번호): `XXXX-XXXX`
 * - 다 입력한 번호의 결과는 `formatPhoneNumber`와 같습니다. 단, 10자리 `010` 번호는 지원하지 않습니다.
 * - 마스킹(`*`)과 국가번호(`+82`)는 지원하지 않습니다.
 *
 * @param {string} value - 입력 중인 전화번호 문자열
 * @returns {string} 입력한 만큼 하이픈을 붙인 전화번호
 *
 * @example
 * // 휴대폰 번호를 한 글자씩 입력할 때
 * formatPhoneNumberInput('010'); // '010'
 * formatPhoneNumberInput('0101'); // '010-1'
 * formatPhoneNumberInput('01012345'); // '010-1234-5'
 * formatPhoneNumberInput('01012345678'); // '010-1234-5678'
 *
 * @example
 * // 지역번호는 마지막 자리에서 가운데 길이가 정해진다
 * formatPhoneNumberInput('0311234567'); // '031-123-4567'
 * formatPhoneNumberInput('03112345678'); // '031-1234-5678'
 */
export function formatPhoneNumberInput(value: string): string {
  const digits = extractNumber(value);

  if (!digits.startsWith('0')) {
    const number = digits.slice(0, 8);
    return joinWithHyphens(number, [4, 4]);
  }

  if (digits.startsWith('02')) {
    const number = digits.slice(0, 10);
    return joinWithHyphens(number, [2, number.length === 10 ? 4 : 3]);
  }

  if (digits.startsWith('050')) {
    const number = digits.slice(0, 12);
    return joinWithHyphens(number, [4, 4]);
  }

  if (digits.startsWith('010')) {
    const number = digits.slice(0, 11);
    return joinWithHyphens(number, [3, 4]);
  }

  const number = digits.slice(0, 11);
  return joinWithHyphens(number, [3, number.length === 11 ? 4 : 3]);
}
