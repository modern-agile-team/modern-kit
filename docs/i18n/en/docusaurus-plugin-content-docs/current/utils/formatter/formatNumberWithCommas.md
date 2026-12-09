# formatNumberWithCommas

Returns a string with a `(,)comma` added every three digits to the given `number` or `numeric string`.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatNumberWithCommas/index.ts)

<br />

## Interface
```ts title="typescript"
function formatNumberWithCommas(value: number | string): string
```

<br />

## Remarks

:::caution Caution
- An empty string (including whitespace-only strings) returns an empty string (`''`). You don't need to handle the empty state separately when formatting input values as is.
- `NaN`, `Infinity`, and non-numeric strings throw an error.
- Strings are converted with `Number()` before formatting. Values beyond `Number.MAX_SAFE_INTEGER` lose precision.
:::

<br />

## Usage
```ts title="typescript"
import { formatNumberWithCommas } from '@modern-kit/utils';

// number
formatNumberWithCommas(200); // '200'
formatNumberWithCommas(3000); // '3,000'
formatNumberWithCommas(-123123123); // '-123,123,123'
formatNumberWithCommas(123456.12345); // '123,456.12345'

// numeric string
formatNumberWithCommas('200'); // '200'
formatNumberWithCommas('3000'); // '3,000'
formatNumberWithCommas('-123123123'); // '-123,123,123'
formatNumberWithCommas('123456.12345'); // '123,456.12345'

// empty string
formatNumberWithCommas(''); // ''
```
