---
'@modern-kit/react': minor
---

feat(react): useScrollLock 개선 및 ScrollLock 컴포넌트 추가 - @ssi02014

- ⚠️ `useScrollLock`: 인터페이스 변경
  - 옵션: `{ autoLock }` → `{ enabled, target }`
  - 반환값: `{ ref, lock, unlock }` → 없음(`void`). 잠글 요소는 `target` 에 ref 또는 요소를 돌려주는 함수로 전달하고, 잠금 여부는 `enabled` 로 제어합니다.
- `useScrollLock`
  - 스크롤바가 사라지며 내용이 밀리지 않도록 스크롤바 너비만큼 오른쪽 여백을 더하고, 너비를 `REMOVED_BODY_SCROLL_BAR_SIZE_VAR` CSS 변수로 제공합니다.
  - 잠근 동안 `overscroll-behavior: none` 을 적용합니다.
  - `overflow` / `overscroll-behavior` 를 개별 속성(`-x`, `-y`)으로 저장·복구해, `overflow-y` 만 지정된 요소도 해제 시 원래 값으로 되돌립니다.
  - 같은 대상을 여러 곳에서 잠그면 마지막 잠금이 풀릴 때 원래 스타일로 되돌립니다.
- `ScrollLock`: 렌더링돼 있는 동안 스크롤을 막는 컴포넌트 추가
- `REMOVED_BODY_SCROLL_BAR_SIZE_VAR` 상수 export
