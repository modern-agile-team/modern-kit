# matchesHangul

A function that checks whether a target string contains a search query. It supports choseong (initial consonant) search and partially typed syllables.

- If the Hangul in the query consists only of consonants, it is compared only with the choseong of the target, not with final consonants. (`'ㅈㅈ'` → `'자전거'`)
  - It can be mixed with digits and Latin letters. (`'ㅇㅇㅍ15'` → `'아이폰 15'`)
  - Choseong typed as a single compound consonant are split before comparing. (`'ㄳ'` → `'감사'`)
- Otherwise, both strings are compared as jamo, so partially typed syllables also match. (`'잦'` → `'자전거'`)
- Case and whitespace are ignored.
- It returns `true` if the query is empty.

<br />

## Code

[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/matchesHangul/index.ts)

<br />

## Interface

```ts title="typescript"
function matchesHangul(target: string, query: string): boolean;
```

<br />

## Parameters

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `target` | `string` | - | String to search in |
| `query` | `string` | - | Search query typed by the user |

<br />

## Usage

### Basic usage

```ts title="typescript"
import { matchesHangul } from '@modern-kit/utils';

matchesHangul('자전거', '전거'); // true
matchesHangul('자전거', 'ㅈㅈㄱ'); // true
matchesHangul('자전거', '잦'); // true
matchesHangul('자전거', '자동'); // false
```

<br />

### Filtering a list

```ts title="typescript"
import { matchesHangul } from '@modern-kit/utils';

const brands = [{ name: '나이키 NIKE' }, { name: '아디다스' }];

brands.filter((brand) => matchesHangul(brand.name, 'ㄴㅇㅋ')); // [{ name: '나이키 NIKE' }]
```
