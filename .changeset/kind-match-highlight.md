---
'@modern-kit/react': minor
---

feat(react): useMatchSegments 신규 훅 · Highlight 신규 컴포넌트 추가 - @ssi02014

- `useMatchSegments`: 텍스트를 검색어와 일치하는 위치에서 잘라, 텍스트 순서대로 `{ text, match }` 조각 배열을 반환하는 훅 추가
  - 여러 검색어(배열) 지원, 긴 검색어 우선 일치, 정규식 특수문자는 글자 그대로 찾음
  - `ignoreCase`(기본 `true`) · `matchAll`(기본 `true`) · `exactMatch`(기본 `false`) 옵션 제공
  - `query` 배열을 렌더링마다 새로 만들어도 검색어가 같으면 같은 배열을 반환
- `Highlight`: 검색어와 일치하는 부분을 `<mark>`(또는 `as`로 지정한 요소)로 감싸 강조하는 컴포넌트 추가
