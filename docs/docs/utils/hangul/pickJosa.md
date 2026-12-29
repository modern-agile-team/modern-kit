# pickJosa

단어에 어울리는 조사만 골라 반환하는 함수입니다.

단어와 조사의 스타일이 다르거나, 둘 사이에 따옴표가 들어갈 때 사용합니다. 단어에 바로 붙이려면 [attachJosa](./attachJosa)를 사용합니다.

- `'으로/로'` 계열은 받침이 `ㄹ`이면 `'로'`를 고릅니다. (`'서울'` → `'로'`)
- 숫자는 마지막 자리를 읽은 소리로 고릅니다. (`'아이폰 16'` → 육 → `'을'`)
- 대문자로만 쓴 영문은 마지막 글자를 읽은 소리로 고릅니다. (`'XL'` → 엘 → `'을'`)
- 소문자가 섞인 영문과 그 밖의 문자는 받침이 없는 것으로 봅니다.
- 단어 끝의 공백·닫는 따옴표와 괄호·문장 부호·이모지는 건너뜁니다.

<br />

## Code

[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/pickJosa/index.ts)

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

// Josa<'을/를'>은 '을' | '를'입니다.
function pickJosa<T extends JosaOption>(word: string, josa: T): Josa<T>;
```

<br />

## Parameters

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `word` | `string` | - | 조사 앞에 올 단어 |
| `josa` | `JosaOption` | - | `'을/를'`처럼 `/`로 묶은 조사 쌍 |

<br />

## Remarks

:::caution 주의사항

- 영어 단어나 단위(`'2L'`)는 실제 발음과 다를 수 있으므로, 한글로 읽은 이름을 넘기면 정확합니다.

:::

<br />

## Usage

### 기본 사용법

```ts title="typescript"
import { pickJosa } from '@modern-kit/utils';

pickJosa('가방', '을/를'); // '을'
pickJosa('구두', '을/를'); // '를'
pickJosa('서울', '으로/로'); // '로'
```

<br />

### 영어 단어나 단위

```ts title="typescript"
import { pickJosa } from '@modern-kit/utils';

const brand = { nameEng: 'UNDER ARMOUR', nameKor: '언더아머' };

brand.nameEng + pickJosa(brand.nameKor, '을/를'); // 'UNDER ARMOUR를'
'2L' + pickJosa('리터', '을/를'); // '2L를'
```

<br />

### 단어와 조사의 스타일이 다를 때

```tsx title="typescript"
import { pickJosa } from '@modern-kit/utils';

<p>
  <strong>{productName}</strong>
  {pickJosa(productName, '을/를')} 삭제할까요?
</p>
```
