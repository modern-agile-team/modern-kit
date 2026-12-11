import { useMemo } from 'react';
import {
  createMatchPattern,
  splitMatchSegments,
  type SplitMatchSegmentsOptions,
  type MatchSegment,
} from './useMatchSegments.utils';

export interface UseMatchSegmentsOptions extends Partial<SplitMatchSegmentsOptions> {
  text: string;
  query: string | string[] | readonly string[];
}

/**
 * @description `text`를 `query`와 일치하는 위치에서 잘라, 텍스트 순서대로 조각 배열을 반환하는 훅입니다.
 * 일치한 조각은 `match: true`, 그 사이 나머지 조각은 `match: false`입니다.
 *
 * @remarks
 * 검색어는 다음처럼 다룹니다.
 * - 앞뒤 공백은 무시하고, 비어 있는 검색어는 찾지 않습니다.
 * - 정규식 특수문자(`(`, `+` 등)도 글자 그대로 찾습니다.
 * - 여러 개면 긴 검색어를 먼저 찾습니다.
 *
 * 빈 조각은 만들지 않고, 이어진 `match: false` 조각은 하나로 합칩니다.
 * `exactMatch`는 한글을 포함한 모든 문자·숫자·`_`를 단어 글자로 봅니다.
 *
 * `query` 배열을 렌더링마다 새로 만들어도 검색어가 같으면 다시 계산하지 않고 같은 배열을 반환합니다.
 *
 * @param {UseMatchSegmentsOptions} options - 나눌 텍스트와 검색 옵션
 * @param {string} options.text - 전체 텍스트
 * @param {string | string[] | readonly string[]} options.query - 찾을 검색어. 배열이면 각 검색어를 모두 찾습니다.
 * @param {boolean} [options.ignoreCase=true] - 대소문자를 구분하지 않고 찾을지 여부
 * @param {boolean} [options.matchAll=true] - 일치하는 부분을 모두 찾을지 여부. `false`면 텍스트에서 처음 일치한 한 곳만 일치로 봅니다.
 * @param {boolean} [options.exactMatch=false] - 앞뒤에 문자·숫자가 붙어 있지 않을 때만 일치로 볼지 여부
 * @returns {MatchSegment[]} 텍스트 순서대로 나눈 조각 배열. 각 조각은 `text`(조각 문자열)와 `match`(검색어와 일치하는지 여부)를 가지며, `text`를 이어 붙이면 원래 텍스트가 됩니다.
 *
 * @example
 * const segments = useMatchSegments({ text: '아이폰 15 프로', query: '15' });
 * // [{ text: '아이폰 ', match: false }, { text: '15', match: true }, { text: ' 프로', match: false }]
 *
 * @example
 * // 띄어쓰기로 나눈 단어를 각각 찾기
 * const segments = useMatchSegments({ text: name, query: keyword.split(' ') });
 *
 * @example
 * const ProductName = ({ name, keyword }: { name: string; keyword: string }) => {
 *   const segments = useMatchSegments({ text: name, query: keyword });
 *
 *   return (
 *     <p>
 *       {segments.map((segment, index) =>
 *         segment.match ? (
 *           <strong key={index}>{segment.text}</strong>
 *         ) : (
 *           <Fragment key={index}>{segment.text}</Fragment>
 *         )
 *       )}
 *     </p>
 *   );
 * };
 */
export function useMatchSegments({
  text,
  query,
  ignoreCase = true,
  matchAll = true,
  exactMatch = false,
}: UseMatchSegmentsOptions): MatchSegment[] {
  const pattern = createMatchPattern(query);

  return useMemo(
    () =>
      splitMatchSegments(text, pattern, { ignoreCase, matchAll, exactMatch }),
    [text, pattern, ignoreCase, matchAll, exactMatch]
  );
}

export type { MatchSegment };
