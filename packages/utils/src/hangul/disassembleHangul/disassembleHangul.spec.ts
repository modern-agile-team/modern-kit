import { describe, expect, it } from 'vitest';
import { disassembleHangul } from '.';

describe('disassembleHangul', () => {
  it('한글을 자모로 풀어야 합니다', () => {
    expect(disassembleHangul('번개')).toBe('ㅂㅓㄴㄱㅐ');
    expect(disassembleHangul('가힣')).toBe('ㄱㅏㅎㅣㅎ');
  });

  it('겹받침과 이중 모음은 한 번 더 나눠야 합니다', () => {
    expect(disassembleHangul('값')).toBe('ㄱㅏㅂㅅ');
    expect(disassembleHangul('의자')).toBe('ㅇㅡㅣㅈㅏ');
    expect(disassembleHangul('ㄳ')).toBe('ㄱㅅ');
  });

  it('키 하나로 입력하는 자모는 나누지 않아야 합니다', () => {
    expect(disassembleHangul('깎')).toBe('ㄲㅏㄲ');
  });

  it('한글이 아닌 글자는 그대로 둬야 합니다', () => {
    expect(disassembleHangul('LG 3개')).toBe('LG 3ㄱㅐ');
  });
});
