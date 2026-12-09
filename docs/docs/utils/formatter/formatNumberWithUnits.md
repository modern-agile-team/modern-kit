# formatNumberWithUnits

`숫자` 혹은 `숫자로 이루어진 문자열`을 주어진 `단위` 별로 포맷팅하는 함수입니다.

- 천 단위마다 쉼표 사용 여부(`commas`)를 선택할 수 있습니다. 기본값은 `true`입니다.
- 허용 할 소수점 자리수(`decimal`)를 선택할 수 있습니다. 기본값은 `0`입니다.
- `units`의 순서는 상관없습니다. 큰 단위부터 나눕니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatNumberWithUnits/index.ts)

<br />

## Interface
```ts title="typescript"
interface Unit {
  unit: string;
  value: number;
}

interface FormatNumberWithUnitsOptions {
  units: Unit[] | readonly Unit[];
  commas?: boolean; // default: true
  decimal?: number; // default: 0
}

function formatNumberWithUnits(
  value: number | string,
  options: FormatNumberWithUnitsOptions
): string
```

<br />

## Parameters

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `value` | `number \| string` | - | 포맷팅할 숫자 또는 숫자로 이루어진 문자열 |
| `options.units` | `Unit[] \| readonly Unit[]` | - | 사용할 단위 배열. 순서는 상관없습니다. |
| `options.commas` | `boolean` | `true` | 천 단위마다 쉼표를 사용할지 여부 |
| `options.decimal` | `number` | `0` | 최대 소수점 자리수. 넘는 자리는 반올림하고, 끝의 0은 표시하지 않습니다. |

<br />

## Remarks

:::caution 주의사항
- 먼저 `decimal` 자리로 반올림한 뒤 단위를 나눕니다. 반올림으로 생긴 올림은 윗 단위로 넘어갑니다. (예: `19999.6` → `"2만"`)
- 반올림한 값이 `0`이면 `'0'`을 반환합니다.
- 빈 문자열(공백만 있는 문자열 포함)은 빈 문자열(`''`)을 반환합니다.
- `NaN`, `Infinity`, 숫자가 아닌 문자열은 에러를 던집니다.
:::

<br />

## Usage
### 기본 동작
```ts title="typescript"
import { formatNumberWithUnits } from '@modern-kit/utils';

const KRW_UNITS = [
  { unit: '조', value: 1_000_000_000_000 },
  { unit: '억', value: 100_000_000 },
  { unit: '만', value: 10_000 },
] as const;

formatNumberWithUnits(123456789, { units: KRW_UNITS });
formatNumberWithUnits('123456789', { units: KRW_UNITS });
// "1억 2,345만 6,789"

formatNumberWithUnits(-123456789, { units: KRW_UNITS });
formatNumberWithUnits('-123456789', { units: KRW_UNITS });
// "-1억 2,345만 6,789"

formatNumberWithUnits(0, { units: KRW_UNITS }); // "0"
formatNumberWithUnits('', { units: KRW_UNITS }); // ""
```

<br />

### 콤마 사용 여부
```ts title="typescript"
import { formatNumberWithUnits } from '@modern-kit/utils';

formatNumberWithUnits(123456789, { units: KRW_UNITS, commas: false });
// "1억 2345만 6789"
formatNumberWithUnits(123456789, { units: KRW_UNITS, commas: true });
// "1억 2,345만 6,789"
```

<br />

### 소수점 자리수 지정
```ts title="typescript"
import { formatNumberWithUnits } from '@modern-kit/utils';

formatNumberWithUnits(123456789.123, { units: KRW_UNITS, decimal: 2 });
// "1억 2,345만 6,789.12"
formatNumberWithUnits('-123456789.123', { units: KRW_UNITS, decimal: 2 });
// "-1억 2,345만 6,789.12"

// 반올림으로 생긴 올림은 윗 단위로 넘어갑니다.
formatNumberWithUnits(19999.6, { units: KRW_UNITS });
// "2만"
```
