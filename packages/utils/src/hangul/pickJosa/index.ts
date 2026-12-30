import { disassembleSyllable } from '../disassembleSyllable';
import {
  JOSA_FORMS,
  READINGS_WITH_BATCHIM,
  rTrailingSilent,
  rSpelledOut,
} from './pickJosa.constants';

export type JosaOption = keyof typeof JOSA_FORMS;

export type Josa<T extends JosaOption = JosaOption> =
  (typeof JOSA_FORMS)[T][number];

/**
 * @description 단어를 읽었을 때 마지막에 오는 글자를 구합니다. 읽는 소리를 알 수 없으면 마지막 글자를 그대로 반환합니다.
 */
function getLastSound(word: string): string {
  const target = word.normalize('NFC').replace(rTrailingSilent, '');
  const lastChar = target.slice(-1);

  return rSpelledOut.test(target)
    ? (READINGS_WITH_BATCHIM[lastChar] ?? lastChar)
    : lastChar;
}

/**
 * @description 단어에 어울리는 조사만 골라 반환하는 함수입니다.
 *
 * 단어와 조사의 스타일이 다르거나, 둘 사이에 따옴표가 들어갈 때 씁니다. 단어에 바로 붙이려면 `attachJosa` 를 씁니다.
 *
 * @template T - 조사 쌍의 타입입니다.
 *
 * @param {string} word - 조사 앞에 올 단어입니다.
 * @param {T} josa - `'을/를'` 처럼 `/` 로 묶은 조사 쌍입니다.
 * @returns {Josa<T>} 단어에 어울리는 조사
 *
 * @remarks
 * - `'으로/로'` 계열은 받침이 `ㄹ` 이면 `'로'` 를 고릅니다. (`'서울'` → `'로'`)
 * - 숫자는 마지막 자리를 읽은 소리로 고릅니다. (`'아이폰 16'` → 육 → `'을'`)
 * - 대문자로만 쓴 영문은 마지막 글자를 읽은 소리로 고릅니다. (`'XL'` → 엘 → `'을'`)
 * - 소문자가 섞인 영문과 그 밖의 문자는 받침이 없는 것으로 봅니다.
 * - 단어 끝의 공백·닫는 따옴표와 괄호·문장 부호·이모지는 건너뜁니다.
 *
 * @remarks
 * 영어 단어나 단위(`'2L'`)는 실제 발음과 다를 수 있으므로, 한글로 읽은 이름을 넘기면 정확합니다.
 *
 * @example
 * pickJosa('가방', '을/를'); // '을'
 * pickJosa('구두', '을/를'); // '를'
 * pickJosa('서울', '으로/로'); // '로'
 *
 * @example
 * // 영어 단어나 단위는 한글로 읽은 이름으로 조사를 고르면 정확합니다
 * const brand = { nameEng: 'UNDER ARMOUR', nameKor: '언더아머' };
 *
 * brand.nameEng + pickJosa(brand.nameKor, '을/를'); // 'UNDER ARMOUR를'
 * '2L' + pickJosa('리터', '을/를'); // '2L를'
 *
 * @example
 * <p>
 *   <strong>{productName}</strong>
 *   {pickJosa(productName, '을/를')} 삭제할까요?
 * </p>
 */
export function pickJosa<T extends JosaOption>(word: string, josa: T): Josa<T> {
  const [withBatchim, withoutBatchim] = JOSA_FORMS[josa];
  const jongseong = disassembleSyllable(getLastSound(word))?.jongseong ?? '';
  const isRieulException = jongseong === 'ㄹ' && josa.startsWith('으로');

  return jongseong === '' || isRieulException ? withoutBatchim : withBatchim;
}
