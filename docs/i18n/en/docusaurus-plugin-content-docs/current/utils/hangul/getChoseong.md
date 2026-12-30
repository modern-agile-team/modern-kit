# getChoseong

A function that converts Hangul syllables to their choseong (initial consonants). Other characters, such as spaces, digits, and Latin letters, are left as they are.

<br />

## Code

[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/getChoseong/index.ts)

<br />

## Interface

```ts title="typescript"
function getChoseong(str: string): string;
```

<br />

## Usage

```ts title="typescript"
import { getChoseong } from '@modern-kit/utils';

getChoseong('대한민국'); // 'ㄷㅎㅁㄱ'
getChoseong('아이폰 15'); // 'ㅇㅇㅍ 15'
```
