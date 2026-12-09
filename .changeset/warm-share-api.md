---
'@modern-kit/utils': minor
---

feat(utils): share 카테고리 및 shareContent/shareFiles 신규 함수 추가 - @ssi02014

- `shareContent`: 텍스트·URL 을 Web Share API 로 공유하고, 지원하지 않는 환경(데스크톱 등)에서는 클립보드에 복사합니다. 결과는 `'success'` · `'copied'` · `'cancelled'` · `'failed'` 입니다.
- `shareFiles`: 파일을 Web Share API 로 공유합니다. 지원하지 않는 환경에서는 실패합니다.
- 사용자가 공유 시트를 닫은 경우(`AbortError`)는 실패가 아니므로 `'cancelled'` 를 반환하고, `throwOnError: false` 면 실패 시 에러 대신 `'failed'` 를 반환합니다.
- `@modern-kit/utils/share` 서브패스로도 가져올 수 있습니다.
