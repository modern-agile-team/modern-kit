---
'@modern-kit/react': patch
---

fix(react): useIntersectionObserver 콜백이 중복 호출되던 문제 수정 - @ssi02014

- 교차 상태가 바뀔 때만 `onIntersectStart` · `onIntersectEnd` 호출 (threshold 배열에서 비율이 바뀔 때마다 `onIntersectStart`가 다시 호출되던 문제)
- `threshold`를 값으로 비교해 인라인 배열로 넘겨도 observer를 다시 만들지 않음
- 옵션이 바뀌어 같은 요소를 다시 관찰할 때 `onIntersectStart`를 다시 호출하지 않음
- `calledOnce`로 관찰이 끝난 뒤에는 다시 관찰하지 않음
- `enabled`를 다시 켰을 때 이미 보이는 요소면 `onIntersectStart` 호출 (기존 동작 유지)
