import { describe, expect, it } from 'vitest';
import { renderSetup } from '../../_internal/test/renderSetup';
import { Highlight } from '.';

describe('Highlight', () => {
  it('일치하는 부분을 className이 적용된 mark로 감싸야 합니다.', () => {
    const { container } = renderSetup(
      <Highlight text="아이폰 15 프로 15" query="15" className="mark" />
    );

    expect(container.innerHTML).toBe(
      '아이폰 <mark class="mark">15</mark> 프로 <mark class="mark">15</mark>'
    );
  });

  it('검색 옵션을 훅에 그대로 넘겨야 합니다.', () => {
    const { container } = renderSetup(
      <Highlight
        text="iPhone iphone iPhone"
        query="iPhone"
        ignoreCase={false}
        matchAll={false}
      />
    );

    expect(container.innerHTML).toBe('<mark>iPhone</mark> iphone iPhone');
  });

  it('as로 지정한 요소로 일치하는 부분을 감싸야 합니다.', () => {
    const { container } = renderSetup(
      <Highlight
        text="아이폰 15 프로"
        query="15"
        as="strong"
        className="keyword"
      />
    );

    expect(container.innerHTML).toBe(
      '아이폰 <strong class="keyword">15</strong> 프로'
    );
  });

  it('일치하는 부분이 없으면 텍스트만 렌더링해야 합니다.', () => {
    const { container } = renderSetup(
      <Highlight text="아이폰 15 프로" query="갤럭시" />
    );

    expect(container.innerHTML).toBe('아이폰 15 프로');
  });
});
