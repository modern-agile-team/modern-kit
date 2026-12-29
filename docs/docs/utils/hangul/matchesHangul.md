# matchesHangul

검색어가 대상 문자열에 포함되는지 확인하는 함수입니다. 초성 검색과 입력 중인 글자를 지원합니다.

- 한글을 자음만 입력하면 대상의 초성과만 비교하고, 받침은 찾지 않습니다. (`'ㅈㅈ'` → `'자전거'`)
  - 숫자·영문과 섞어 쓸 수 있습니다. (`'ㅇㅇㅍ15'` → `'아이폰 15'`)
  - 겹자음 한 글자로 입력된 초성은 나눠서 비교합니다. (`'ㄳ'` → `'감사'`)
- 그 밖에는 자모로 풀어 비교하므로 입력 중인 글자도 찾습니다. (`'잦'` → `'자전거'`)
- 대소문자와 공백은 무시합니다.
- 검색어가 비어 있으면 `true`를 반환합니다.

<br />

## Code

[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/hangul/matchesHangul/index.ts)

<br />

## Interface

```ts title="typescript"
function matchesHangul(target: string, query: string): boolean;
```

<br />

## Parameters

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `target` | `string` | - | 검색 대상 문자열 |
| `query` | `string` | - | 사용자가 입력한 검색어 |

<br />

## Usage

### 기본 사용법

```ts title="typescript"
import { matchesHangul } from '@modern-kit/utils';

matchesHangul('자전거', '전거'); // true
matchesHangul('자전거', 'ㅈㅈㄱ'); // true
matchesHangul('자전거', '잦'); // true
matchesHangul('자전거', '자동'); // false
```

<br />

### 목록 필터링

```ts title="typescript"
import { matchesHangul } from '@modern-kit/utils';

const brands = [{ name: '나이키 NIKE' }, { name: '아디다스' }];

brands.filter((brand) => matchesHangul(brand.name, 'ㄴㅇㅋ')); // [{ name: '나이키 NIKE' }]
```
