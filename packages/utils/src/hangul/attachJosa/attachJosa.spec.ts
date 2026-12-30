import { describe, expect, it } from 'vitest';
import { attachJosa } from '.';

describe('attachJosa', () => {
  it('단어 뒤에 어울리는 조사를 붙여야 합니다', () => {
    expect(attachJosa('가방', '을/를')).toBe('가방을');
    expect(attachJosa('구두', '을/를')).toBe('구두를');
    expect(attachJosa('서울', '으로/로')).toBe('서울로');
  });

  it('단어를 바꾸지 않고 그대로 유지해야 합니다', () => {
    expect(attachJosa("'가방'", '이/가')).toBe("'가방'이");
  });

  it('빈 문자열이면 조사를 붙이지 않아야 합니다', () => {
    expect(attachJosa('', '을/를')).toBe('');
  });
});
