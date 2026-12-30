import { describe, expect, it } from 'vitest';
import { pickJosa } from '.';

describe('pickJosa', () => {
  it.each([
    ['이/가', '이', '가'],
    ['을/를', '을', '를'],
    ['은/는', '은', '는'],
    ['와/과', '과', '와'],
    ['으로/로', '으로', '로'],
    ['으로서/로서', '으로서', '로서'],
    ['으로써/로써', '으로써', '로써'],
    ['으로부터/로부터', '으로부터', '로부터'],
    ['이나/나', '이나', '나'],
    ['이란/란', '이란', '란'],
    ['이랑/랑', '이랑', '랑'],
    ['이라/라', '이라', '라'],
    ['이에요/예요', '이에요', '예요'],
    ['아/야', '아', '야'],
  ] as const)(
    '%s 는 받침이 있으면 %s, 없으면 %s 를 골라야 합니다',
    (josa, withBatchim, withoutBatchim) => {
      expect(pickJosa('가방', josa)).toBe(withBatchim);
      expect(pickJosa('구두', josa)).toBe(withoutBatchim);
    }
  );

  it('받침이 ㄹ 이면 으로/로 계열만 "로" 형태를 골라야 합니다', () => {
    expect(pickJosa('서울', '으로/로')).toBe('로');
    expect(pickJosa('서울', '으로부터/로부터')).toBe('로부터');
    expect(pickJosa('서울', '을/를')).toBe('을');
    expect(pickJosa('삶', '으로/로')).toBe('으로');
  });

  it('숫자는 마지막 자리를 읽은 소리로 골라야 합니다', () => {
    const withBatchim = [...'0123456789'].filter(
      (digit) => pickJosa(`아이폰 ${digit}`, '을/를') === '을'
    );

    expect(withBatchim).toEqual(['0', '1', '3', '6', '7', '8']);
    expect(pickJosa('8', '으로/로')).toBe('로');
    expect(pickJosa('6', '으로/로')).toBe('으로');
  });

  it('대문자로만 쓴 영문은 마지막 글자를 읽은 소리로 골라야 합니다', () => {
    expect(pickJosa('XL', '을/를')).toBe('을');
    expect(pickJosa('사이즈 XL', '으로/로')).toBe('로');
    expect(pickJosa('DM', '으로/로')).toBe('으로');
    expect(pickJosa('LG', '을/를')).toBe('를');
  });

  it('읽는 소리를 알 수 없으면 받침이 없는 것으로 봐야 합니다', () => {
    expect(pickJosa('iPhone', '을/를')).toBe('를');
    expect(pickJosa('McN', '을/를')).toBe('를');
    expect(pickJosa('50%', '을/를')).toBe('를');
    expect(pickJosa('', '을/를')).toBe('를');
  });

  it('NFD 로 분해된 한글도 받침에 맞게 골라야 합니다', () => {
    expect(pickJosa('가방'.normalize('NFD'), '을/를')).toBe('을');
    expect(pickJosa('구두'.normalize('NFD'), '을/를')).toBe('를');
  });

  it('단어 끝의 소리 내어 읽지 않는 글자는 건너뛰어야 합니다', () => {
    expect(pickJosa("'가방'", '을/를')).toBe('을');
    expect(pickJosa('[구두] ', '을/를')).toBe('를');
    ['가방!', '가방🎒', '가방❤️', '가방👍🏽', '가방🇰🇷', '가방★☆♡'].forEach(
      (word) => {
        expect(pickJosa(word, '을/를')).toBe('을');
      }
    );
  });
});
