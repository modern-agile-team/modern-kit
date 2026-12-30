import {
  CHOSEONGS,
  HANGUL_START_CODE,
  JONGSEONGS,
  JUNGSEONGS,
} from '../_internal/hangul.constants';

export interface DisassembledSyllable {
  choseong: string;
  jungseong: string;
  jongseong: string;
}

/**
 * @description 완성형 한글 한 글자를 초성·중성·종성으로 나누는 함수입니다.
 *
 * 문자열 전체를 자모로 풀어 쓰려면 `disassembleHangul` 을 씁니다.
 *
 * @param {string} syllable - 나눌 한글 한 글자입니다.
 * @returns {DisassembledSyllable | undefined} 초성·중성·종성 객체. 완성형 한글 한 글자가 아니면 `undefined` 를 반환합니다.
 * - `choseong`: 초성
 * - `jungseong`: 중성
 * - `jongseong`: 종성. 받침이 없으면 빈 문자열입니다.
 *
 * @example
 * disassembleSyllable('값'); // { choseong: 'ㄱ', jungseong: 'ㅏ', jongseong: 'ㅄ' }
 * disassembleSyllable('가'); // { choseong: 'ㄱ', jungseong: 'ㅏ', jongseong: '' }
 *
 * @example
 * disassembleSyllable('ㄱ'); // undefined
 * disassembleSyllable('A'); // undefined
 * disassembleSyllable('가방'); // undefined
 */
export function disassembleSyllable(
  syllable: string
): DisassembledSyllable | undefined {
  const char = syllable.normalize('NFC');

  if (!/^[가-힣]$/.test(char)) {
    return undefined;
  }

  const offset = char.charCodeAt(0) - HANGUL_START_CODE;
  const vowelOffset = Math.floor(offset / JONGSEONGS.length);

  return {
    choseong: CHOSEONGS[Math.floor(vowelOffset / JUNGSEONGS.length)],
    jungseong: JUNGSEONGS[vowelOffset % JUNGSEONGS.length],
    jongseong: JONGSEONGS[offset % JONGSEONGS.length],
  };
}
