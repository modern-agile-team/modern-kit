# formatOrdinal

주어진 `0 이상의 정수` 또는 `정수로 이뤄진 문자열`에 영어 서수 접미사(`st`, `nd`, `rd`, `th`)를 붙인 문자열을 반환하는 함수입니다.

11, 12, 13처럼 예외가 있는 영어 서수 규칙은 `Intl.PluralRules`로 판단합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatOrdinal/index.ts)

<br />

## Interface
```ts title="typescript"
function formatOrdinal(value: number | string): string
```

<br />

## Remarks

:::caution 주의사항
- 0 이상의 안전한 정수(`Number.isSafeInteger`)만 받습니다. 음수, 소수, 정수로 이뤄지지 않은 문자열은 에러를 던집니다.
:::

<br />

## Usage
```ts title="typescript"
import { formatOrdinal } from '@modern-kit/utils';

formatOrdinal(1); // '1st'
formatOrdinal(2); // '2nd'
formatOrdinal(3); // '3rd'
formatOrdinal(4); // '4th'
formatOrdinal(11); // '11th'
formatOrdinal(21); // '21st'
formatOrdinal('22'); // '22nd'
```

<br />

## References
- [Intl.PluralRules - MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/PluralRules)
