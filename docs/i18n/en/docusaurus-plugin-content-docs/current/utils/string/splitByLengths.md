# splitByLengths

Splits a string from the start by the lengths listed in `lengths`.

The rest after using up all lengths becomes the last piece, and no empty pieces are created. Useful for splitting values whose segments have different lengths, such as business registration numbers (`xxx-xx-xxxxx`) and phone numbers (`xxx-xxxx-xxxx`), only as far as they have been typed.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/string/splitByLengths/index.ts)

<br />

## Interface
```ts title="typescript"
function splitByLengths(value: string, lengths: readonly number[]): string[]
```

<br />

## Remarks

:::caution Caution
- Unlike `chunk`, it does not repeatedly split by the same length. Once `lengths` is used up, the rest becomes the last piece as a whole.
- It splits by UTF-16 code units, so characters made of multiple code units, such as emoji, may be split in the middle.
- Throws an error if `lengths` contains a value that is not an integer of 1 or more.
:::

<br />

## Usage
```ts title="typescript"
import { splitByLengths } from '@modern-kit/utils';

splitByLengths('01012345678', [3, 4]); // ['010', '1234', '5678']
splitByLengths('01012', [3, 4]); // ['010', '12']
splitByLengths('010', [3, 4]); // ['010']
splitByLengths('123456789', [3]); // ['123', '456789']

// join with hyphens
splitByLengths('01012345678', [3, 4]).join('-'); // '010-1234-5678'
```
