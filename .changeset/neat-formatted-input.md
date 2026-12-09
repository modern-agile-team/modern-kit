---
'@modern-kit/react': minor
---

feat(react): useFormattedInput 신규 훅 추가 - @ssi02014

- input 값을 포맷(쉼표, 하이픈 등)해 보여주면서 커서를 입력하던 자리에 유지하는 `useFormattedInput` 훅 추가
- 형식 문자를 지우면 지운 방향의 옆 글자를 대신 지웁니다. (예: `'1,|500'` 에서 Backspace → `'|500'`)
- controlled(`value` / `onValueChange`) · uncontrolled(`defaultValue` / `rawValue`) 모두 지원
