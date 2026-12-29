import { describe, expect, it } from 'vitest';
import { disassembleSyllable } from '.';

describe('disassembleSyllable', () => {
  it('한글 한 글자를 초성·중성·종성으로 나눠야 합니다', () => {
    expect(disassembleSyllable('값')).toEqual({
      choseong: 'ㄱ',
      jungseong: 'ㅏ',
      jongseong: 'ㅄ',
    });
    expect(disassembleSyllable('힣')).toEqual({
      choseong: 'ㅎ',
      jungseong: 'ㅣ',
      jongseong: 'ㅎ',
    });
  });

  it('받침이 없으면 종성이 빈 문자열이어야 합니다', () => {
    expect(disassembleSyllable('과')).toEqual({
      choseong: 'ㄱ',
      jungseong: 'ㅘ',
      jongseong: '',
    });
  });

  it('완성형 한글 한 글자가 아니면 undefined를 반환해야 합니다', () => {
    ['', 'ㄱ', 'ㅏ', 'A', '1', '가방'].forEach((value) => {
      expect(disassembleSyllable(value)).toBeUndefined();
    });
  });

  it('NFD 로 분해된 글자도 나눠야 합니다', () => {
    expect(disassembleSyllable('값'.normalize('NFD'))).toEqual(
      disassembleSyllable('값')
    );
  });
});
