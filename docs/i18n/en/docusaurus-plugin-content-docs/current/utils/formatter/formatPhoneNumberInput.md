# formatPhoneNumberInput

Adds hyphens to a phone number as far as it has been typed.

`formatPhoneNumber` decides the format from the full length of a complete number, so it cannot be used while typing. This function decides the format from the prefix typed so far, so hyphens are added naturally while typing.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatPhoneNumberInput/index.ts)

<br />

## Interface
```ts title="typescript"
function formatPhoneNumberInput(value: string): string
```

<br />

## Remarks

:::caution Caution
- Keeps only digits, and drops digits beyond the maximum length for each number type.
- It splits as follows depending on the prefix.
  - `010`: `010-XXXX-XXXX`. The middle is split into 4 digits from the start, so hyphens do not move while typing.
  - `050X` safe numbers: `050X-XXXX-XXXX`
  - `02` Seoul: split as `02-XXX-XXXX` while typing, and changes to `02-XXXX-XXXX` at 10 digits.
  - Other numbers starting with `0`: split as `XXX-XXX-XXXX` while typing, and changes to `XXX-XXXX-XXXX` at 11 digits.
  - Numbers not starting with `0` (representative numbers such as `1588`): `XXXX-XXXX`
- The result for a fully typed number is the same as `formatPhoneNumber`, except that 10-digit `010` numbers are not supported.
- Masking (`*`) and country codes (`+82`) are not supported.
:::

<br />

## Usage
### Mobile numbers
```ts title="typescript"
import { formatPhoneNumberInput } from '@modern-kit/utils';

formatPhoneNumberInput('010'); // '010'
formatPhoneNumberInput('0101'); // '010-1'
formatPhoneNumberInput('01012345'); // '010-1234-5'
formatPhoneNumberInput('01012345678'); // '010-1234-5678'
```

<br />

### Area codes
```ts title="typescript"
import { formatPhoneNumberInput } from '@modern-kit/utils';

// The middle length is decided at the last digit.
formatPhoneNumberInput('0311234567'); // '031-123-4567'
formatPhoneNumberInput('03112345678'); // '031-1234-5678'

formatPhoneNumberInput('021234567'); // '02-123-4567'
formatPhoneNumberInput('0212345678'); // '02-1234-5678'
```

<br />

### Representative numbers
```ts title="typescript"
import { formatPhoneNumberInput } from '@modern-kit/utils';

formatPhoneNumberInput('1588'); // '1588'
formatPhoneNumberInput('15881234'); // '1588-1234'
```
