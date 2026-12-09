---
'@modern-kit/utils': minor
---

fix(utils): isEqual Date/RegExp 비교 지원 및 countBy/groupBy 결과를 프로토타입 없는 객체로 변경 - @ssi02014

- ⚠️ `isEqual`
  - `Date` 는 시각(`getTime()`)으로, `RegExp` 는 `source` · `flags` 로 비교합니다. 이전에는 서로 다른 `Date` / `RegExp` 도 항상 같다고 판단했습니다.
  - `Object.create(null)` 로 만든 객체와 일반 객체를 같은 타입으로 보고 내용을 비교합니다.
  - `isEqual` 을 쓰는 `@modern-kit/react` 의 `usePreservedState`, `useDeepCompareEffect` 도 `Date` / `RegExp` 변경을 감지합니다.
- ⚠️ `countBy`, `groupBy`
  - 결과 객체를 `Object.create(null)` 로 만들어 `toString`, `constructor`, `__proto__` 같은 키도 안전하게 집계·그룹화합니다. 이전에는 결과가 깨지거나 에러가 발생했습니다.
  - 결과 객체에서 `.hasOwnProperty()` 를 직접 호출하면 에러가 발생합니다. `Object.hasOwn(result, key)` 또는 `key in result` 를 사용하세요.
