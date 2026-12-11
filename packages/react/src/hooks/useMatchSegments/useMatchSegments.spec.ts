import { describe, expect, it } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useMatchSegments, type UseMatchSegmentsOptions } from '.';

const segmentsOf = (options: UseMatchSegmentsOptions) =>
  renderHook(() => useMatchSegments(options)).result.current;

const matchesOf = (options: UseMatchSegmentsOptions) =>
  segmentsOf(options)
    .filter((segment) => segment.match)
    .map((segment) => segment.text);

describe('useMatchSegments', () => {
  it('텍스트를 순서대로 일치하는 조각과 일치하지 않는 조각으로 나눠야 합니다.', () => {
    expect(segmentsOf({ text: '아이폰 15 프로', query: '15' })).toEqual([
      { text: '아이폰 ', match: false },
      { text: '15', match: true },
      { text: ' 프로', match: false },
    ]);
  });

  it('조각을 이어 붙이면 원래 텍스트가 되어야 합니다.', () => {
    const text = '아이폰 [아이폰] 폰케이스, iPhone폰';
    const joined = segmentsOf({
      text,
      query: ['폰', '아이폰'],
      exactMatch: true,
    })
      .map((segment) => segment.text)
      .join('');

    expect(joined).toBe(text);
  });

  it('일치하는 부분이 없으면 텍스트 전체를 일치하지 않는 조각으로 반환해야 합니다.', () => {
    expect(segmentsOf({ text: '아이폰 15', query: '갤럭시' })).toEqual([
      { text: '아이폰 15', match: false },
    ]);
  });

  it('빈 텍스트는 빈 배열을 반환해야 합니다.', () => {
    expect(segmentsOf({ text: '', query: '폰' })).toEqual([]);
  });

  describe('메모이제이션', () => {
    it('query 배열을 새로 만들어도 내용이 같으면 같은 배열을 반환해야 합니다.', () => {
      const { result, rerender } = renderHook(
        ({ keyword }) =>
          useMatchSegments({
            text: '아이폰 15 프로',
            query: keyword.split(' '),
          }),
        { initialProps: { keyword: '아이폰 프로' } }
      );
      const first = result.current;

      rerender({ keyword: '아이폰 프로' });
      expect(result.current).toBe(first);

      rerender({ keyword: '아이폰' });
      expect(result.current).not.toBe(first);
    });

    it('text나 옵션이 바뀌면 다시 계산해야 합니다.', () => {
      const { result, rerender } = renderHook(
        ({ text, ignoreCase }) =>
          useMatchSegments({ text, query: 'iphone', ignoreCase }),
        { initialProps: { text: 'iPhone 15', ignoreCase: true } }
      );
      const first = result.current;

      rerender({ text: 'iPhone 15', ignoreCase: false });
      expect(result.current).not.toBe(first);
      expect(result.current).toEqual([{ text: 'iPhone 15', match: false }]);

      rerender({ text: 'iphone 15', ignoreCase: false });
      expect(result.current).toEqual([
        { text: 'iphone', match: true },
        { text: ' 15', match: false },
      ]);
    });
  });

  describe('query', () => {
    it('검색어가 여러 개면 모두 찾고, 긴 검색어를 먼저 찾아야 합니다.', () => {
      expect(
        matchesOf({
          text: '아이폰 15 프로',
          query: ['아이폰', '아이폰 15', '프로'],
        })
      ).toEqual(['아이폰 15', '프로']);
    });

    it('readonly 배열도 검색어로 받아야 합니다.', () => {
      const query = ['아이폰', '프로'] as const;

      expect(matchesOf({ text: '아이폰 15 프로', query })).toEqual([
        '아이폰',
        '프로',
      ]);
    });

    it('검색어 앞뒤 공백은 무시해야 합니다.', () => {
      expect(matchesOf({ text: '아이폰 15 프로', query: ' 15 ' })).toEqual([
        '15',
      ]);
    });

    it('정규식 특수문자를 글자 그대로 찾아야 합니다.', () => {
      expect(
        matchesOf({ text: '갤럭시 S24+ (256GB)', query: ['S24+', '(256GB)'] })
      ).toEqual(['S24+', '(256GB)']);
    });

    it('검색어가 비어 있거나 공백뿐이면 텍스트 전체를 일치하지 않는 조각으로 반환해야 합니다.', () => {
      expect(segmentsOf({ text: '아이폰 15', query: ['', '  '] })).toEqual([
        { text: '아이폰 15', match: false },
      ]);
    });
  });

  describe('ignoreCase', () => {
    it('기본값(true)이면 대소문자를 구분하지 않고 찾아야 합니다.', () => {
      expect(
        matchesOf({ text: 'iPhone IPHONE iphone', query: 'iphone' })
      ).toEqual(['iPhone', 'IPHONE', 'iphone']);
    });

    it('false면 대소문자가 같은 부분만 찾아야 합니다.', () => {
      expect(
        matchesOf({
          text: 'iPhone IPHONE iphone',
          query: 'iPhone',
          ignoreCase: false,
        })
      ).toEqual(['iPhone']);
    });
  });

  describe('matchAll', () => {
    it('기본값(true)이면 일치하는 부분을 모두 찾아야 합니다.', () => {
      expect(matchesOf({ text: '폰 폰 폰', query: '폰' })).toEqual([
        '폰',
        '폰',
        '폰',
      ]);
    });

    it('false면 첫 번째로 일치하는 부분만 찾고, 나머지는 하나의 조각으로 합쳐야 합니다.', () => {
      expect(
        segmentsOf({
          text: 'iPhone IPHONE iphone',
          query: 'iphone',
          matchAll: false,
        })
      ).toEqual([
        { text: 'iPhone', match: true },
        { text: ' IPHONE iphone', match: false },
      ]);
    });
  });

  describe('exactMatch', () => {
    it('기본값(false)이면 앞뒤에 다른 글자가 붙어 있어도 찾아야 합니다.', () => {
      expect(matchesOf({ text: '폰 폰케이스 아이폰', query: '폰' })).toEqual([
        '폰',
        '폰',
        '폰',
      ]);
    });

    it('true면 앞뒤에 한글·숫자·영문이 붙어 있을 때 찾지 않아야 합니다.', () => {
      expect(
        segmentsOf({
          text: '폰 폰케이스 아이폰 폰15 iPhone폰',
          query: '폰',
          exactMatch: true,
        })
      ).toEqual([
        { text: '폰', match: true },
        { text: ' 폰케이스 아이폰 폰15 iPhone폰', match: false },
      ]);
    });

    it('true면 공백·기호·텍스트의 시작과 끝은 붙어 있지 않은 것으로 봐야 합니다.', () => {
      expect(
        matchesOf({
          text: '아이폰 [아이폰] 아이폰, (아이폰)',
          query: '아이폰',
          exactMatch: true,
        })
      ).toEqual(['아이폰', '아이폰', '아이폰', '아이폰']);
    });

    it('matchAll이 false면 떨어져 있는 첫 번째만 찾아야 합니다.', () => {
      expect(
        segmentsOf({
          text: '아이폰을 아이폰 아이폰',
          query: '아이폰',
          exactMatch: true,
          matchAll: false,
        })
      ).toEqual([
        { text: '아이폰을 ', match: false },
        { text: '아이폰', match: true },
        { text: ' 아이폰', match: false },
      ]);
    });
  });
});
