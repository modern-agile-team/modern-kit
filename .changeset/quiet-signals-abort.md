---
'@modern-kit/react': minor
---

feat(react): useAsyncEffect AbortSignal 전달 및 usePreservedState 값 변경을 같은 렌더링에 반영 - @ssi02014

- `useAsyncEffect`: effectCallback 에 `AbortSignal` 을 전달하고, deps 변경·언마운트 시 이전 effect 의 signal 을 abort 합니다. abort 된 뒤 발생한 에러는 무시합니다.
- `useAsyncEffect`: `deps` 기본값(`[]`)을 제거해 `useEffect` 와 같이 생략하면 렌더링마다 실행됩니다. 마운트 시 한 번만 실행하려면 `[]` 를 전달해야 합니다.
- `usePreservedState`: 바뀐 값을 추가 렌더링 없이 같은 렌더링에서 반환하도록 수정
