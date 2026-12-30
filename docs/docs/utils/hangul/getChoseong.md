# getChoseong

한글 음절을 초성으로 바꾸는 함수입니다. 공백·숫자·영문 등 나머지 글자는 그대로 둡니다.

<br />

## Code

[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/getChoseong/index.ts)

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
