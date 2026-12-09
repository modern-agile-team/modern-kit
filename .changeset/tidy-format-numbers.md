---
'@modern-kit/utils': minor
---

fix(utils): formatNumberWithCommas/formatNumberWithUnits/formatPhoneNumber 로직 개선 및 splitByLengths 추가 - @ssi02014

- ⚠️ `formatNumberWithCommas`
  - 빈 문자열(공백만 있는 문자열 포함)은 `'0'` 대신 `''` 를 반환합니다.
  - `Infinity` / `-Infinity` 는 에러를 던집니다.
- ⚠️ `formatNumberWithUnits`
  - 먼저 반올림한 뒤 단위를 나눠, `19999.6` 이 `"1만 10,000"` 대신 `"2만"` 으로 포맷됩니다.
  - `units` 를 작은 단위부터 넘기면 결과가 틀리던 문제를 수정했습니다. (정렬 전 `units` 를 사용하던 버그)
  - 반올림한 값이 `0` 이면 `''` 대신 `'0'` 을 반환하고, 빈 문자열은 `''` 를 반환합니다.
  - `commas: false` 에서도 소수점 끝의 0 을 표시하지 않습니다.
  - `formatCurrencyKRWWithUnits` 도 같은 영향을 받습니다. (예: `0` → `'0원'`)
- ⚠️ `formatPhoneNumber`
  - 마스킹 문자(`*`)를 유지합니다. (예: `'0101234****'` → `'010-1234-****'`)
  - `050` 으로 시작하는 12자리 안심번호를 지원합니다. (`'0504-1234-5678'`)
  - 형식에 맞지 않는 길이(입력 중인 번호, `+82` 국가번호, 너무 긴 번호 등)는 하이픈 없이 숫자와 `*` 만 반환합니다.
- `splitByLengths`: 문자열을 길이별로 나누는 신규 함수 추가
