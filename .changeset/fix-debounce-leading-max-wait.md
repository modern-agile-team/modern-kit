---
'@modern-kit/utils': patch
'@modern-kit/react': patch
---

fix(utils): debounce leading과 maxWait을 함께 쓸 때 maxWait이 동작하지 않던 문제 수정 - @ssi02014

- `debounce`: `maxWait`을 첫 호출이 아니라 마지막 실행 기준으로 계산해, 호출이 이어지는 동안 `maxWait`마다 실행
- `debounce`: `leading`과 `maxWait`을 함께 쓰면 첫 호출을 바로 실행한 뒤 `maxWait`마다 실행
- `debounce`: `trailing`이 `false`일 때 `flush`는 실행하지 않고 대기 중인 호출을 취소
- `throttle`: `maxWait`을 `wait`과 같게 준 `debounce`로 단순화
- `useDebounce` · `useDebouncedState` · `useDebouncedInputValue`: `maxWait` 설명을 바뀐 동작에 맞게 수정
