---
'@modern-kit/react': minor
---

feat(react): useEventListener VisualViewport 지원 및 useMediaQuery/useNetwork 개선 - @ssi02014

- `useEventListener`: `VisualViewport` 를 대상으로 받는 오버로드 추가
- `useMediaQuery`: `useSyncExternalStore` 로 구독하도록 변경
  - `mediaQueryString` 이 바뀌면 새 쿼리의 결과를 반환하도록 수정
  - 렌더링마다 `matchMedia` 리스너를 다시 등록하던 문제 수정
  - 서버 렌더링·하이드레이션 중에는 `defaultValue` 를 반환
- `useNetwork`: 리렌더로 바뀐 `onlineAction` / `offlineAction` 이 호출되지 않던 문제 수정
