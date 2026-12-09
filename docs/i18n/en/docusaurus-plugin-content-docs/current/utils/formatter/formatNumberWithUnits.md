# formatNumberWithUnits

Formats a `number` or `numeric string` by the given `units`.

- You can choose whether to use commas every three digits (`commas`). The default is `true`.
- You can choose the number of decimal places to allow (`decimal`). The default is `0`.
- The order of `units` does not matter. It divides from the largest unit.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatNumberWithUnits/index.ts)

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
| `value` | `number \| string` | - | The number or numeric string to format |
| `options.units` | `Unit[] \| readonly Unit[]` | - | Units to use. The order does not matter. |
| `options.commas` | `boolean` | `true` | Whether to use commas every three digits |
| `options.decimal` | `number` | `0` | Maximum number of decimal places. Extra digits are rounded, and trailing zeros are not shown. |

<br />

## Remarks

:::caution Caution
- The value is first rounded to `decimal` places, then divided into units. Carries from rounding move up to the next unit. (e.g. `19999.6` → `"2만"`)
- Returns `'0'` if the rounded value is `0`.
- An empty string (including whitespace-only strings) returns an empty string (`''`).
- `NaN`, `Infinity`, and non-numeric strings throw an error.
:::

<br />

## Usage
### Basic usage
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

### Using commas
```ts title="typescript"
import { formatNumberWithUnits } from '@modern-kit/utils';

formatNumberWithUnits(123456789, { units: KRW_UNITS, commas: false });
// "1억 2345만 6789"
formatNumberWithUnits(123456789, { units: KRW_UNITS, commas: true });
// "1억 2,345만 6,789"
```

<br />

### Decimal places
```ts title="typescript"
import { formatNumberWithUnits } from '@modern-kit/utils';

formatNumberWithUnits(123456789.123, { units: KRW_UNITS, decimal: 2 });
// "1억 2,345만 6,789.12"
formatNumberWithUnits('-123456789.123', { units: KRW_UNITS, decimal: 2 });
// "-1억 2,345만 6,789.12"

// Carries from rounding move up to the next unit.
formatNumberWithUnits(19999.6, { units: KRW_UNITS });
// "2만"
```
