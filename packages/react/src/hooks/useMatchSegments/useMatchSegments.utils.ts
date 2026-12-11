import { escapeRegExp, uniq, wrapInArray } from '@modern-kit/utils';

/**
 * @description 텍스트를 나눈 조각입니다.
 */
export interface MatchSegment {
  text: string;
  match: boolean;
}

export interface SplitMatchSegmentsOptions {
  ignoreCase: boolean;
  matchAll: boolean;
  exactMatch: boolean;
}

const WORD_CHAR = /[\p{L}\p{N}_]/u;

const isWholeWord = (text: string, start: number, end: number) =>
  !WORD_CHAR.test(text.charAt(start - 1)) && !WORD_CHAR.test(text.charAt(end));

/**
 * @description 검색어를 정규식 패턴 문자열로 만듭니다.
 *
 * 앞뒤 공백을 지우고 빈 검색어와 중복을 뺀 뒤, 여러 검색어가 겹치면 긴 검색어가 먼저 일치하도록 길이 역순으로 정렬합니다.
 * 정규식 특수문자는 이스케이프합니다.
 *
 * @param {string | string[] | readonly string[]} query - 찾을 검색어
 * @returns {string} 정규식 패턴 문자열. 찾을 검색어가 없으면 빈 문자열을 반환합니다.
 *
 * @example
 * createMatchPattern(['아이폰', ' S24+ ', '']); // 'S24\\+|아이폰'
 */
export function createMatchPattern(
  query: string | string[] | readonly string[]
): string {
  const queries = uniq(
    wrapInArray(query as string[])
      .map((item) => item.trim())
      .filter(Boolean)
  );

  return queries
    .sort((a, b) => b.length - a.length)
    .map(escapeRegExp)
    .join('|');
}

/**
 * @description `text`를 `pattern`과 일치하는 위치에서 잘라, 텍스트 순서대로 조각 배열을 반환합니다.
 *
 * 일치한 조각은 `match: true`, 그 사이 나머지 조각은 `match: false`입니다.
 * 조각의 `text`를 이어 붙이면 원래 텍스트가 됩니다. 빈 조각은 만들지 않고, 이어진 `match: false` 조각은 하나로 합칩니다.
 *
 * `pattern`은 `createMatchPattern`이 만든 값을 받습니다. 정규식 특수문자는 이미 이스케이프돼 있어야 합니다.
 *
 * @param {string} text - 나눌 텍스트
 * @param {string} pattern - 찾을 정규식 패턴. 빈 문자열이면 `[{ text, match: false }]`를 반환합니다.
 * @param {SplitMatchSegmentsOptions} options - 찾는 방식
 * @param {boolean} options.ignoreCase - 대소문자를 구분하지 않고 찾을지 여부
 * @param {boolean} options.matchAll - 일치하는 부분을 모두 찾을지 여부. `false`면 텍스트에서 처음 일치한 한 곳만 일치로 봅니다.
 * @param {boolean} options.exactMatch - 앞뒤에 문자·숫자가 붙어 있지 않을 때만 일치로 볼지 여부
 * @returns {MatchSegment[]} 텍스트 순서대로 나눈 조각 배열
 *
 * @example
 * splitMatchSegments('아이폰 15 프로', createMatchPattern('15'), {
 *   ignoreCase: true,
 *   matchAll: true,
 *   exactMatch: false,
 * });
 * // [{ text: '아이폰 ', match: false }, { text: '15', match: true }, { text: ' 프로', match: false }]
 */
export function splitMatchSegments(
  text: string,
  pattern: string,
  { ignoreCase, matchAll, exactMatch }: SplitMatchSegmentsOptions
): MatchSegment[] {
  if (!pattern) {
    return [{ text, match: false }];
  }

  const pieces = text.split(new RegExp(`(${pattern})`, ignoreCase ? 'i' : ''));

  const segments: MatchSegment[] = [];
  let offset = 0;
  let matchCount = 0;

  pieces.forEach((piece, index) => {
    const start = offset;
    offset += piece.length;

    if (!piece) return;

    const isCaptured = index % 2 === 1;
    const match =
      isCaptured &&
      (matchAll || matchCount === 0) &&
      (!exactMatch || isWholeWord(text, start, offset));

    if (match) {
      matchCount += 1;
      segments.push({ text: piece, match });
      return;
    }

    const last = segments[segments.length - 1];

    if (last && !last.match) {
      last.text += piece;
      return;
    }

    segments.push({ text: piece, match });
  });

  return segments;
}
