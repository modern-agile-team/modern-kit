# disassembleSyllable

A function that splits a single complete Hangul syllable into its choseong (initial consonant), jungseong (vowel), and jongseong (final consonant). It returns `undefined` if the input is not a single complete Hangul syllable.

To break a whole string into jamo, use [disassembleHangul](./disassembleHangul).

<br />

## Code

[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/disassembleSyllable/index.ts)

<br />

## Interface

```ts title="typescript"
interface DisassembledSyllable {
  choseong: string;
  jungseong: string;
  jongseong: string;
}

function disassembleSyllable(
  syllable: string
): DisassembledSyllable | undefined;
```

<br />

## Returns

| Type | Description |
| ---- | ----------- |
| `DisassembledSyllable` | `choseong` is the initial consonant, `jungseong` is the vowel, and `jongseong` is the final consonant. `jongseong` is an empty string if there is no final consonant. |
| `undefined` | The input is not a single complete Hangul syllable. |

<br />

## Usage

```ts title="typescript"
import { disassembleSyllable } from '@modern-kit/utils';

disassembleSyllable('값'); // { choseong: 'ㄱ', jungseong: 'ㅏ', jongseong: 'ㅄ' }
disassembleSyllable('가'); // { choseong: 'ㄱ', jungseong: 'ㅏ', jongseong: '' }

disassembleSyllable('ㄱ'); // undefined
disassembleSyllable('A'); // undefined
disassembleSyllable('가방'); // undefined
```
