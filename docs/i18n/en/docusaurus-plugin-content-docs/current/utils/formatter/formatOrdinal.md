# formatOrdinal

Returns a string with an English ordinal suffix (`st`, `nd`, `rd`, `th`) appended to the given `non-negative integer` or `integer string`.

English ordinal rules with exceptions, such as 11, 12, and 13, are determined with `Intl.PluralRules`.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatOrdinal/index.ts)

<br />

## Interface
```ts title="typescript"
function formatOrdinal(value: number | string): string
```

<br />

## Remarks

:::caution Caution
- Only accepts non-negative safe integers (`Number.isSafeInteger`). Negative numbers, decimals, and strings not made of integers throw an error.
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
