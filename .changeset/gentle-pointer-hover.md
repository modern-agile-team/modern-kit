---
'@modern-kit/react': minor
---

feat(react): useHover pointer event 로 변경 및 useFocus 개선 - @ssi02014

- ⚠️ `useHover`, `useFocus`: 반환하는 `ref` 를 `RefObject` 에서 callback ref(`RefCallback`)로 변경
  - 처음 렌더 이후에 나타난 요소도 감지합니다.
  - `ref.current` 로 요소에 접근할 수 없습니다.
- `useHover`
  - ⚠️ `mouseenter` / `mouseleave` 대신 `pointerenter` / `pointerleave` 를 사용하며, 기본으로 마우스 · 펜 입력만 hover 로 처리합니다. (`onEnter` / `onLeave` 인자 타입: `MouseEvent` → `PointerEvent`)
  - `enableTouch` 옵션 추가: 탭하면 hover 상태가 되고 요소 바깥을 누르면 해제됩니다.
  - hover 중에 요소가 DOM 에서 빠지면 `isHovered` 를 `false` 로 되돌립니다.
- `useFocus`
  - 연결될 때 이미 포커스된 요소(`autoFocus` 등)는 `isFocus` 를 `true` 로 시작합니다.
  - 포커스 중에 요소가 DOM 에서 빠지면 `isFocus` 를 `false` 로 되돌립니다.
