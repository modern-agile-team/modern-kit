# disassembleSyllable

완성형 한글 한 글자를 초성·중성·종성으로 나누는 함수입니다. 완성형 한글 한 글자가 아니면 `undefined`를 반환합니다.

문자열 전체를 자모로 풀어 쓰려면 [disassembleHangul](./disassembleHangul)을 사용합니다.

<br />

## Code

[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/disassembleSyllable/index.ts)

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
| `DisassembledSyllable` | `choseong`은 초성, `jungseong`은 중성, `jongseong`은 종성입니다. 받침이 없으면 `jongseong`은 빈 문자열입니다. |
| `undefined` | 완성형 한글 한 글자가 아닌 경우입니다. |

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
