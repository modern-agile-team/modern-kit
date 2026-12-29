import { describe, expectTypeOf, it } from 'vitest';
import { pickJosa } from '.';

describe('pickJosa 타입 추론', () => {
  it('넘긴 조사 쌍에 해당하는 조사로 추론해야 합니다', () => {
    expectTypeOf(pickJosa('가방', '을/를')).toEqualTypeOf<'을' | '를'>();
    expectTypeOf(pickJosa('서울', '으로/로')).toEqualTypeOf<'으로' | '로'>();
  });

  it('지원하지 않는 조사 쌍은 타입 에러가 발생해야 합니다', () => {
    // @ts-expect-error 지원하지 않는 조사 쌍입니다.
    pickJosa('가방', '를/을');
  });
});
