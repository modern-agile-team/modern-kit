# disassembleHangul

A function that breaks Hangul into individual jamo (consonants and vowels). Non-Hangul characters are left as they are.

Compound final consonants (`ㅄ`) and compound vowels (`ㅘ`) are split further, in the order they are typed on a keyboard. Jamo typed with a single key, such as `ㄲ` and `ㅐ`, are not split.

<br />

## Code

[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/disassembleHangul/index.ts)

<br />

## Interface

```ts title="typescript"
function disassembleHangul(str: string): string;
```

<br />

## Usage

```ts title="typescript"
import { disassembleHangul } from '@modern-kit/utils';

disassembleHangul('번개'); // 'ㅂㅓㄴㄱㅐ'
disassembleHangul('값'); // 'ㄱㅏㅂㅅ'
disassembleHangul('사과 3개'); // 'ㅅㅏㄱㅗㅏ 3ㄱㅐ'
```
