# pickJosa

A function that returns only the josa (Korean particle) that fits a word.

Use it when the word and the josa are styled differently, or when there is a quotation mark between them. To append the josa directly to the word, use [attachJosa](./attachJosa).

- For the `'으로/로'` family, `'로'` is chosen when the final consonant is `ㄹ`. (`'서울'` → `'로'`)
- For digits, the josa is chosen by how the last digit is read in Korean. (`'아이폰 16'` → 육 → `'을'`)
- For all-uppercase Latin words, the josa is chosen by how the last letter is read in Korean. (`'XL'` → 엘 → `'을'`)
- Latin words containing lowercase letters and any other characters are treated as having no final consonant.
- Trailing whitespace, closing quotes and brackets, punctuation, and emoji are skipped.

<br />

## Code

[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/pickJosa/index.ts)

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

// Josa<'을/를'> is '을' | '를'
function pickJosa<T extends JosaOption>(word: string, josa: T): Josa<T>;
```

<br />

## Parameters

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `word` | `string` | - | Word that comes before the josa |
| `josa` | `JosaOption` | - | Josa pair joined with `/`, such as `'을/를'` |

<br />

## Remarks

:::caution Caution

- English words and units (`'2L'`) may be pronounced differently from these rules, so pass the name as read in Hangul for an accurate result.

:::

<br />

## Usage

### Basic usage

```ts title="typescript"
import { pickJosa } from '@modern-kit/utils';

pickJosa('가방', '을/를'); // '을'
pickJosa('구두', '을/를'); // '를'
pickJosa('서울', '으로/로'); // '로'
```

<br />

### English words and units

```ts title="typescript"
import { pickJosa } from '@modern-kit/utils';

const brand = { nameEng: 'UNDER ARMOUR', nameKor: '언더아머' };

brand.nameEng + pickJosa(brand.nameKor, '을/를'); // 'UNDER ARMOUR를'
'2L' + pickJosa('리터', '을/를'); // '2L를'
```

<br />

### When the word and the josa are styled differently

```tsx title="typescript"
import { pickJosa } from '@modern-kit/utils';

<p>
  <strong>{productName}</strong>
  {pickJosa(productName, '을/를')} 삭제할까요?
</p>
```
