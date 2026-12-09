---
'@modern-kit/react': minor
---

feat(react): useResizeObserver 인터페이스 변경 및 useElementSize 신규 훅 추가 - @ssi02014

- ⚠️ `useResizeObserver`: 인터페이스 변경
  - 인자: `useResizeObserver(action?)` → `useResizeObserver({ action, box? })` (`action` 필수)
  - 반환값: `{ ref, contentRect }` → `{ ref }`. 크기를 state 로 들고 있지 않아 리사이즈마다 다시 렌더링하지 않습니다. 크기가 필요하면 `useElementSize` 를 사용합니다.
  - `ref` 를 `RefObject` 에서 callback ref 로 변경해, 처음 렌더 이후에 나타난 요소도 관찰합니다.
  - `box` 옵션 추가 (`content-box` · `border-box` · `device-pixel-content-box`)
  - 리렌더로 바뀐 `action` 이 호출되도록 수정
- `useElementSize`: 요소의 크기(`width`, `height`)를 반환하는 신규 훅 추가
