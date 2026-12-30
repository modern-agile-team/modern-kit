import { describe, expect, it } from 'vitest';
import { matchesHangul } from '.';

describe('matchesHangul', () => {
  it('검색어가 포함되면 true를 반환해야 합니다', () => {
    expect(matchesHangul('자전거', '전거')).toBe(true);
    expect(matchesHangul('자전거', '자동')).toBe(false);
  });

  it('자음만 입력하면 초성과 비교해야 합니다', () => {
    expect(matchesHangul('자전거', 'ㅈㅈㄱ')).toBe(true);
    expect(matchesHangul('자전거', 'ㅈㄱ')).toBe(true);
    expect(matchesHangul('자전거', 'ㄱㅈ')).toBe(false);
    // 받침은 초성 검색에 걸리지 않습니다.
    expect(matchesHangul('자전거', 'ㄴ')).toBe(false);
  });

  it('초성을 숫자·영문과 섞어 입력해도 찾아야 합니다', () => {
    expect(matchesHangul('아이폰 15', 'ㅇㅇㅍ15')).toBe(true);
    expect(matchesHangul('아이폰 15', 'ㅇㅇㅍ16')).toBe(false);
    expect(matchesHangul('나이키 NIKE', 'ㄴㅇㅋ nike')).toBe(true);
  });

  it('NFD 로 분해된 한글도 찾아야 합니다', () => {
    expect(matchesHangul('자전거', '자전'.normalize('NFD'))).toBe(true);
    expect(matchesHangul('자전거'.normalize('NFD'), 'ㅈㅈ')).toBe(true);
  });

  it('겹받침 한 글자로 입력된 초성도 찾아야 합니다', () => {
    expect(matchesHangul('감사 쿠폰', 'ㄳ')).toBe(true);
  });

  it('입력 중인 글자도 찾아야 합니다', () => {
    ['ㅈ', '자', '잦', '자저', '자전', '자전ㄱ', '자전거'].forEach((query) => {
      expect(matchesHangul('자전거', query)).toBe(true);
    });
    expect(matchesHangul('사과', '사고')).toBe(true);
  });

  it('대소문자와 공백을 무시해야 합니다', () => {
    expect(matchesHangul('나이키 NIKE', '이키nike')).toBe(true);
    expect(matchesHangul('나이키', '나 이키')).toBe(true);
  });

  it('검색어가 비어 있으면 true를 반환해야 합니다', () => {
    expect(matchesHangul('나이키', '')).toBe(true);
    expect(matchesHangul('나이키', ' ')).toBe(true);
  });
});
