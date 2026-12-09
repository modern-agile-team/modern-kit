import { isNumber } from '../../validator/isNumber';
import { isNumeric } from '../../validator/isNumeric';

const ERROR_MESSAGE =
  'value는 0 이상의 정수 혹은 정수로 이뤄진 문자열이어야 합니다.';

const ORDINAL_SUFFIX_BY_RULE: Record<Intl.LDMLPluralRule, string> = {
  zero: 'th',
  one: 'st',
  two: 'nd',
  few: 'rd',
  many: 'th',
  other: 'th',
};

const ordinalPluralRules = new Intl.PluralRules('en-US', { type: 'ordinal' });

/**
 * @description 주어진 `0 이상의 정수` 또는 `정수로 이뤄진 문자열`에 영어 서수 접미사(`st`, `nd`, `rd`, `th`)를 붙인 문자열을 반환하는 함수입니다.
 * 11·12·13 처럼 예외가 있는 영어 서수 규칙은 `Intl.PluralRules` 로 판단합니다.
 *
 * @param {number | string} value - 서수로 바꿀 0 이상의 정수 값
 * @returns {string} 서수 접미사가 붙은 문자열
 * @throws {Error} value 가 0 이상의 안전한 정수가 아니거나, 정수로 이뤄진 문자열이 아니면 에러를 던집니다.
 *
 * @example
 * formatOrdinal(1); // '1st'
 * formatOrdinal(2); // '2nd'
 * formatOrdinal(3); // '3rd'
 * formatOrdinal(11); // '11th'
 * formatOrdinal('22'); // '22nd'
 */
export function formatOrdinal(value: number | string): string {
  const valueToUse = isNumber(value)
    ? value
    : isNumeric(value)
      ? Number(value)
      : NaN;

  if (!Number.isSafeInteger(valueToUse) || valueToUse < 0) {
    throw new Error(ERROR_MESSAGE);
  }

  const rule = ordinalPluralRules.select(valueToUse);
  const suffix = ORDINAL_SUFFIX_BY_RULE[rule];

  return `${valueToUse}${suffix}`;
}
