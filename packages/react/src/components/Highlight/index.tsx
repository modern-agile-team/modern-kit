import React, { Fragment } from 'react';
import {
  useMatchSegments,
  type UseMatchSegmentsOptions,
} from '../../hooks/useMatchSegments';

export interface HighlightProps extends UseMatchSegmentsOptions {
  as?: React.ElementType;
  className?: string;
}

/**
 * @description `text`에서 `query`와 일치하는 부분을 `<mark>`(또는 `as`로 지정한 요소)로 감싸 강조하는 컴포넌트입니다.
 *
 * 검색 결과·자동완성 목록에서 입력한 검색어를 강조할 때 씁니다.
 * 감싸는 요소 없이 텍스트와 강조 요소만 렌더링하며, 스타일은 넣지 않으므로 `className`으로 강조 요소를 꾸밉니다.
 *
 * @remarks
 * - 검색어를 찾는 방식은 `useMatchSegments`와 같습니다.
 * - `<mark>`에는 브라우저 기본 스타일(노란 배경)이 적용되므로 `className`으로 덮어씁니다. 배경 없이 글자만 강조하려면 `as="strong"`처럼 다른 요소를 지정합니다.
 * - 강조 요소에는 `className`과 `children`만 넘깁니다. 조각마다 다른 props나 마크업이 필요하면 `useMatchSegments`로 직접 그립니다.
 *
 * @param {HighlightProps} props - `Highlight` 속성입니다.
 * @param {string} props.text - 전체 텍스트
 * @param {string | string[] | readonly string[]} props.query - 강조할 검색어. 배열이면 각 검색어를 모두 강조합니다.
 * @param {boolean} [props.ignoreCase=true] - 대소문자를 구분하지 않고 찾을지 여부
 * @param {boolean} [props.matchAll=true] - 일치하는 부분을 모두 강조할지 여부
 * @param {boolean} [props.exactMatch=false] - 앞뒤에 문자·숫자가 붙어 있지 않을 때만 강조할지 여부
 * @param {React.ElementType} [props.as='mark'] - 일치한 부분을 감쌀 요소. 태그 이름 또는 `className`·`children`을 받는 컴포넌트
 * @param {string} [props.className] - 강조 요소에 적용할 className
 * @returns {React.JSX.Element} 일치하는 부분을 강조 요소로 감싼 텍스트
 *
 * @see https://developer.mozilla.org/en-US/docs/Web/HTML/Element/mark
 *
 * @example
 * // 검색어 강조
 * <p>
 *   <Highlight text="아이폰 15 프로 미개봉" query={keyword} className="mark" />
 * </p>
 *
 * @example
 * // 배경 없이 굵은 글자로 강조
 * <p>
 *   <Highlight text={product.name} query={keyword} as="strong" className="keyword" />
 * </p>
 *
 * @example
 * // 띄어쓰기로 나눈 단어를 각각 강조
 * <p>
 *   <Highlight text={product.name} query={keyword.split(' ')} />
 * </p>
 *
 * @example
 * // 첫 번째 일치만, 대소문자 구분
 * <p>
 *   <Highlight text="iPhone iPhone iphone" query="iPhone" matchAll={false} ignoreCase={false} />
 * </p>
 */
export function Highlight({
  as: Component = 'mark',
  className,
  ...options
}: HighlightProps): React.JSX.Element {
  const segments = useMatchSegments(options);

  return (
    <>
      {segments.map((segment, index) =>
        segment.match ? (
          <Component key={index} className={className}>
            {segment.text}
          </Component>
        ) : (
          <Fragment key={index}>{segment.text}</Fragment>
        )
      )}
    </>
  );
}
