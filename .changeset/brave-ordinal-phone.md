---
'@modern-kit/utils': minor
---

feat(utils): formatOrdinal/formatPhoneNumberInput 신규 함수 추가 - @ssi02014

- `formatOrdinal`: 0 이상의 정수에 영어 서수 접미사(`st`, `nd`, `rd`, `th`)를 붙입니다. (예: `1` → `'1st'`, `11` → `'11th'`)
- `formatPhoneNumberInput`: 입력 중인 전화번호에 입력한 만큼 하이픈을 붙입니다. (예: `'0101'` → `'010-1'`)
