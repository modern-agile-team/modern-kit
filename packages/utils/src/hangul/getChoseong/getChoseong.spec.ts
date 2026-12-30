import { describe, expect, it } from 'vitest';
import { getChoseong } from '.';

describe('getChoseong', () => {
  it('한글 음절을 초성으로 바꿔야 합니다', () => {
    expect(getChoseong('대한민국')).toBe('ㄷㅎㅁㄱ');
    expect(getChoseong('까빠싸짜따')).toBe('ㄲㅃㅆㅉㄸ');
    expect(getChoseong('가힣')).toBe('ㄱㅎ');
  });

  it('한글 음절이 아닌 글자는 그대로 둬야 합니다', () => {
    expect(getChoseong('아이폰 15 Pro')).toBe('ㅇㅇㅍ 15 Pro');
    expect(getChoseong('ㅋㅋ')).toBe('ㅋㅋ');
    expect(getChoseong('')).toBe('');
  });

  it('NFD 로 분해된 한글도 바꿔야 합니다', () => {
    expect(getChoseong('번개'.normalize('NFD'))).toBe('ㅂㄱ');
  });
});
