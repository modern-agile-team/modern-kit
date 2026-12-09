# isEqual

인자로 주어진 두 값을 `깊은 비교`해서 같은지 다른지 여부를 반환해주는 함수입니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/validator/isEqual/index.ts)

## Benchmark
- `hz`: 초당 작업 수
- `mean`: 평균 응답 시간(ms)

|이름|hz|mean|성능|
|------|---|---|---|
|modern-kit/isEqual|9,128,265.02|0.0001|`fastest`|
|lodash/isEqual|6,979,847.18|0.0001|`slowest`|

- **modern-kit/isEqual**
  - `1.31x` faster than lodash/isEqual

<br />

## Interface
```ts title="typescript"
const isEqual: (source: any, target: any) => boolean
```

<br />

## Remarks

:::caution 주의사항
- `Date`는 시각(`getTime()`)으로, `RegExp`는 `source`와 `flags`로 비교합니다.
- `Object.create(null)`로 만든 객체와 일반 객체(`{}`)는 같은 타입으로 보고 내용을 비교합니다.
- 생성자가 다른 객체(클래스 인스턴스와 일반 객체 등)는 내용이 같아도 `false`를 반환합니다.
:::

<br />

## Usage
```ts title="typescript"
import { isEqual } from '@modern-kit/utils';

const isEqual1 = isEqual(1, 1); // true
const isEqual2 = isEqual({ a: 1}, { a: 1}); // true
const isEqual3 = isEqual([1, 2, 3], [1, 2, 3]); // true

const isEqual4 = isEqual("1", "2"); // false
const isEqual5 = isEqual({ a: 1}, { a: 2}); // false
const isEqual6 = isEqual([1, 2, 3], [1, "2", 3]); // false
```

<br />

### Date / RegExp
```ts title="typescript"
import { isEqual } from '@modern-kit/utils';

isEqual(new Date('2024-01-01'), new Date('2024-01-01')); // true
isEqual(new Date('2024-01-01'), new Date('2024-01-02')); // false

isEqual(/abc/g, /abc/g); // true
isEqual(/abc/g, /abc/i); // false
```
