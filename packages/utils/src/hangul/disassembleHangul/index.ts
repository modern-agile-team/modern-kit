import { COMPOUND_JAMOS, rHangulSyllable } from '../_internal/hangul.constants';
import { disassembleSyllable } from '../disassembleSyllable';

/**
 * @description 한글을 자모 단위로 풀어 쓰는 함수입니다. 한글이 아닌 글자는 그대로 둡니다.
 *
 * 겹받침(`ㅄ`)과 이중 모음(`ㅘ`)은 키보드로 입력하는 순서대로 한 번 더 나눕니다. 키 하나로 입력하는 `ㄲ`·`ㅐ` 등은 나누지 않습니다.
 *
 * @param {string} str - 자모로 풀 문자열입니다.
 * @returns {string} 자모로 풀어 쓴 문자열
 *
 * @example
 * disassembleHangul('번개'); // 'ㅂㅓㄴㄱㅐ'
 * disassembleHangul('값'); // 'ㄱㅏㅂㅅ'
 * disassembleHangul('사과 3개'); // 'ㅅㅏㄱㅗㅏ 3ㄱㅐ'
 */
export function disassembleHangul(str: string): string {
  return str
    .normalize('NFC')
    .replace(rHangulSyllable, (syllable) => {
      const parts = disassembleSyllable(syllable);

      return parts
        ? parts.choseong + parts.jungseong + parts.jongseong
        : syllable;
    })
    .replace(/[ㄱ-ㅣ]/g, (jamo) => COMPOUND_JAMOS[jamo] ?? jamo);
}
