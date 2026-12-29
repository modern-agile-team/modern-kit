# attachJosa

단어 뒤에 어울리는 조사를 붙이는 함수입니다. 단어가 빈 문자열이면 조사 없이 빈 문자열을 반환합니다.

조사만 필요하면 [pickJosa](./pickJosa)를 사용합니다. 조사를 고르는 기준도 `pickJosa`와 같습니다.

<br />

## Code

[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/attachJosa/index.ts)

<br />

## Interface

```ts title="typescript"
type JosaOption =
  | '이/가'
  | '을/를'
  | '은/는'
  | '와/과'
  | '으로/로'
  | '으로서/로서'
  | '으로써/로써'
  | '으로부터/로부터'
  | '이나/나'
  | '이란/란'
  | '이랑/랑'
  | '이라/라'
  | '이에요/예요'
  | '아/야';

function attachJosa(word: string, josa: JosaOption): string;
```

<br />

## Parameters

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `word` | `string` | - | 조사를 붙일 단어 |
| `josa` | `JosaOption` | - | `'을/를'`처럼 `/`로 묶은 조사 쌍 |

<br />

## Remarks

:::caution 주의사항

- 영어 단어나 단위는 실제 발음과 다를 수 있으므로, `pickJosa`에 한글로 읽은 이름을 넘겨 조사를 고르면 정확합니다.
  - `attachJosa('UNDER ARMOUR', '을/를')` → `'UNDER ARMOUR을'` (마지막 글자 `R`을 '알'로 읽음)
  - `'UNDER ARMOUR' + pickJosa('언더아머', '을/를')` → `'UNDER ARMOUR를'`

:::

<br />

## Usage

```ts title="typescript"
import { attachJosa } from '@modern-kit/utils';

attachJosa('가방', '을/를'); // '가방을'
attachJosa('구두', '을/를'); // '구두를'

attachJosa('서울', '으로/로'); // '서울로'
attachJosa('부산', '으로/로'); // '부산으로'

attachJosa('아이폰 16', '이/가'); // '아이폰 16이'
attachJosa('XL', '은/는'); // 'XL은'
```
