import { pickJosa } from '../pickJosa';
import type { JosaOption } from '../pickJosa';

/**
 * @description 단어 뒤에 어울리는 조사를 붙이는 함수입니다.
 *
 * 조사만 필요하면 `pickJosa` 를 씁니다. 조사를 고르는 기준도 `pickJosa` 와 같습니다. 자세한 규칙은 `pickJosa` 를 참고하세요.
 *
 * @remarks
 * 영어 단어나 단위는 실제 발음과 다를 수 있으므로, `pickJosa` 에 한글로 읽은 이름을 넘겨 조사를 고르면 정확합니다.
 * - `attachJosa('UNDER ARMOUR', '을/를')` → `'UNDER ARMOUR을'` (마지막 글자 `R` 을 '알' 로 읽음)
 * - `'UNDER ARMOUR' + pickJosa('언더아머', '을/를')` → `'UNDER ARMOUR를'`
 *
 * @param {string} word - 조사를 붙일 단어입니다.
 * @param {JosaOption} josa - `'을/를'` 처럼 `/` 로 묶은 조사 쌍입니다.
 * @returns {string} 조사를 붙인 문자열. `word` 가 빈 문자열이면 조사 없이 빈 문자열을 반환합니다.
 *
 * @example
 * attachJosa('가방', '을/를'); // '가방을'
 * attachJosa('구두', '을/를'); // '구두를'
 *
 * @example
 * attachJosa('서울', '으로/로'); // '서울로'
 * attachJosa('부산', '으로/로'); // '부산으로'
 *
 * @example
 * attachJosa('아이폰 16', '이/가'); // '아이폰 16이'
 * attachJosa('XL', '은/는'); // 'XL은'
 */
export function attachJosa(word: string, josa: JosaOption): string {
  return word === '' ? '' : word + pickJosa(word, josa);
}
