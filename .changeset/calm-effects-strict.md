---
'@modern-kit/react': patch
---

fix(react): StrictMode 에서 effect 훅들이 잘못 동작하던 문제 수정 - @ssi02014

- `useDidUpdateEffect`: StrictMode 에서 마운트 시 effect 가 실행되던 문제 수정
- `useConditionalEffect`: 렌더링 중 ref 를 변경하지 않도록 수정해, StrictMode 에서 조건 함수에 현재 deps 가 `prevDeps` 로 전달되어 effect 가 실행되지 않던 문제 수정 (`useDeepCompareEffect` 포함)
- `useOnceEffect`: `effectCallback` 이 반환한 cleanup 함수를 언마운트 시 호출하도록 수정
