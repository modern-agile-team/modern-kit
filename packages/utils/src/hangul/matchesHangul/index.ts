import { disassembleHangul } from '../disassembleHangul';
import { getChoseong } from '../getChoseong';

function normalize(str: string): string {
  return str.normalize('NFC').replace(/\s/g, '').toLowerCase();
}

/**
 * @description 검색어가 대상 문자열에 포함되는지 확인하는 함수입니다. 초성 검색과 입력 중인 글자를 지원합니다.
 *
 * @param {string} target - 검색 대상 문자열입니다.
 * @param {string} query - 사용자가 입력한 검색어입니다.
 * @returns {boolean} 검색어 포함 여부. 검색어가 비어 있으면 `true` 입니다.
 *
 * @remarks
 * - 한글을 자음만 입력하면 대상의 초성과만 비교하고, 받침은 찾지 않습니다. (`'ㅈㅈ'` → `'자전거'`)
 *   - 숫자·영문과 섞어 쓸 수 있습니다. (`'ㅇㅇㅍ15'` → `'아이폰 15'`)
 *   - 겹자음 한 글자로 입력된 초성은 나눠서 비교합니다. (`'ㄳ'` → `'감사'`)
 * - 그 밖에는 자모로 풀어 비교하므로 입력 중인 글자도 찾습니다. (`'잦'` → `'자전거'`)
 * - 대소문자와 공백은 무시합니다.
 *
 * @example
 * matchesHangul('자전거', '전거'); // true
 * matchesHangul('자전거', 'ㅈㅈㄱ'); // true
 * matchesHangul('자전거', '잦'); // true
 * matchesHangul('자전거', '자동'); // false
 *
 * @example
 * brands.filter((brand) => matchesHangul(brand.name, keyword));
 */
export function matchesHangul(target: string, query: string): boolean {
  const normalizedTarget = normalize(target);
  const normalizedQuery = normalize(query);
  const hasVowel = /[가-힣ㅏ-ㅣ]/.test(normalizedQuery);

  return disassembleHangul(
    hasVowel ? normalizedTarget : getChoseong(normalizedTarget)
  ).includes(disassembleHangul(normalizedQuery));
}
