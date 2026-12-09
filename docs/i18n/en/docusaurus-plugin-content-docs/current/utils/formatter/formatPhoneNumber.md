# formatPhoneNumber

Formats the given `string` as a South Korean phone number.

It keeps only digits and the masking character (`*`), then inserts hyphens depending on the length and prefix.
- Seoul numbers starting with `02` (9–10 digits) are formatted as `02-XXX-XXXX` or `02-XXXX-XXXX`.
- 12-digit safe numbers starting with `050` are formatted as `0504-XXXX-XXXX`.
- 8-digit representative numbers are formatted as `XXXX-XXXX`.
- Other 10–11 digit numbers are formatted as `XXX-XXX-XXXX` or `XXX-XXXX-XXXX`.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatPhoneNumber/index.ts)

<br />

## Interface
```ts title="typescript"
function formatPhoneNumber(value: string): string
```

<br />

## Remarks

:::caution Caution
- Lengths that do not match the formats above (numbers being typed, `+82` country codes, etc.) return only digits and `*` without hyphens.
- Digits other than the area code (prefix) may be partially or fully masked with `*`.
- Use [formatPhoneNumberInput](./formatPhoneNumberInput) to format a number while it is being typed.
:::

<br />

## Usage
### Basic usage
```ts title="typescript"
import { formatPhoneNumber } from '@modern-kit/utils';

formatPhoneNumber('03112345678'); // '031-1234-5678'
formatPhoneNumber('01012345678'); // '010-1234-5678'
formatPhoneNumber('021231234'); // '02-123-1234'
formatPhoneNumber('(02)12351234'); // '02-1235-1234'
formatPhoneNumber('12334788'); // '1233-4788'
formatPhoneNumber('050412345678'); // '0504-1234-5678'
```

<br />

### Masked (*) numbers
```ts title="typescript"
import { formatPhoneNumber } from '@modern-kit/utils';

formatPhoneNumber('0101234****'); // '010-1234-****'
formatPhoneNumber('010****1234'); // '010-****-1234'
```

<br />

### Lengths that do not match
```ts title="typescript"
import { formatPhoneNumber } from '@modern-kit/utils';

formatPhoneNumber('010-12'); // '01012'
formatPhoneNumber('+82 10-1234-1234'); // '821012341234'
```

<br />

## References
- [Telephone numbers in South Korea](https://en.wikipedia.org/wiki/Telephone_numbers_in_South_Korea)
