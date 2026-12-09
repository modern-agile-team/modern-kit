# splitByLengths

문자열을 앞에서부터 `lengths`에 적힌 길이대로 나누는 함수입니다.

길이를 다 쓰고 남은 부분은 마지막 조각이 되고, 빈 조각은 만들지 않습니다. 사업자번호(`xxx-xx-xxxxx`), 전화번호(`xxx-xxxx-xxxx`)처럼 구간마다 길이가 다른 값을 입력한 만큼만 나눌 때 유용합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/string/splitByLengths/index.ts)

<br />

## Interface
```ts title="typescript"
function splitByLengths(value: string, lengths: readonly number[]): string[]
```

<br />

## Remarks

:::caution 주의사항
- `chunk`처럼 같은 길이로 반복해 자르지 않습니다. `lengths`를 다 쓰면 남은 부분은 통째로 마지막 조각이 됩니다.
- UTF-16 코드 유닛 단위로 자르므로 이모지처럼 여러 코드 유닛으로 된 글자는 중간에서 잘릴 수 있습니다.
- `lengths`에 1 이상의 정수가 아닌 값이 있으면 에러를 던집니다.
:::

<br />

## Usage
```ts title="typescript"
import { splitByLengths } from '@modern-kit/utils';

splitByLengths('01012345678', [3, 4]); // ['010', '1234', '5678']
splitByLengths('01012', [3, 4]); // ['010', '12']
splitByLengths('010', [3, 4]); // ['010']
splitByLengths('123456789', [3]); // ['123', '456789']

// 하이픈으로 잇기
splitByLengths('01012345678', [3, 4]).join('-'); // '010-1234-5678'
```
