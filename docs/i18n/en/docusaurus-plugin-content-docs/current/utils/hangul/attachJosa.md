# attachJosa

A function that appends the fitting josa (Korean particle) to a word. If the word is an empty string, it returns an empty string without a josa.

If you only need the josa, use [pickJosa](./pickJosa). The josa is chosen by the same rules as `pickJosa`.

<br />

## Code

[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/attachJosa/index.ts)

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
| `word` | `string` | - | Word to append the josa to |
| `josa` | `JosaOption` | - | Josa pair joined with `/`, such as `'을/를'` |

<br />

## Remarks

:::caution Caution

- English words and units may be pronounced differently from these rules, so choose the josa by passing the name as read in Hangul to `pickJosa` for an accurate result.
  - `attachJosa('UNDER ARMOUR', '을/를')` → `'UNDER ARMOUR을'` (the last letter `R` is read as '알')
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
