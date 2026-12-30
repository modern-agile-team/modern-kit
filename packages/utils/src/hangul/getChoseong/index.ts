import { rHangulSyllable } from '../_internal/hangul.constants';
import { disassembleSyllable } from '../disassembleSyllable';

/**
 * @description 한글 음절을 초성으로 바꾸는 함수입니다. 공백·숫자·영문 등 나머지 글자는 그대로 둡니다.
 *
 * @param {string} str - 초성을 뽑을 문자열입니다.
 * @returns {string} 초성으로 바꾼 문자열
 *
 * @example
 * getChoseong('대한민국'); // 'ㄷㅎㅁㄱ'
 * getChoseong('아이폰 15'); // 'ㅇㅇㅍ 15'
 */
export function getChoseong(str: string): string {
  return str
    .normalize('NFC')
    .replace(
      rHangulSyllable,
      (syllable) => disassembleSyllable(syllable)?.choseong ?? syllable
    );
}
