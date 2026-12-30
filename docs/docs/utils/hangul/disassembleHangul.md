# disassembleHangul

한글을 자모 단위로 풀어 쓰는 함수입니다. 한글이 아닌 글자는 그대로 둡니다.

겹받침(`ㅄ`)과 이중 모음(`ㅘ`)은 키보드로 입력하는 순서대로 한 번 더 나눕니다. 키 하나로 입력하는 `ㄲ`·`ㅐ` 등은 나누지 않습니다.

<br />

## Code

[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/disassembleHangul/index.ts)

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
