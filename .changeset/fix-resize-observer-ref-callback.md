---
'@modern-kit/react': patch
---

fix(react): useResizeObserver 요소 관찰을 useEffect 대신 ref callback에서 처리 - @ssi02014

- 요소를 state에 담은 뒤 `useEffect`에서 관찰하던 방식을, callback ref에서 바로 관찰하도록 변경
- 요소가 연결 · 교체될 때 state 변경으로 생기던 추가 렌더링 제거
