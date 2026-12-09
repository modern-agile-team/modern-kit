---
'@modern-kit/utils': minor
'@modern-kit/react': minor
---

feat(utils): clipboard 함수 throwOnError 옵션·Promise 값 지원 및 호환성·에러 처리 개선 - @ssi02014

- `copyClipboardText`, `copyClipboardImage`: 복사할 값으로 `Promise` 를 받을 수 있습니다. 값을 기다리지 않고 `ClipboardItem` 에 넘겨, 사용자 동작 직후의 복사만 허용하는 Safari 에서도 비동기 값을 복사합니다.
- 모든 clipboard 함수에 `throwOnError` 옵션을 추가했습니다. `false` 면 실패 시 에러 대신 `null` 을 반환합니다.
- `copyFallbackClipboardText`: 복사 후 원래 포커스를 되돌리고, iOS 에서 화면이 확대되지 않도록 숨긴 입력란의 글자 크기를 지정합니다.
- ⚠️ 실패 시 에러를 `클립보드에 복사하는데 실패했습니다. message: ...` 형식으로 감싸서 던지고, 원본 에러(`NotAllowedError` 등)는 `error.cause` 에 담습니다. `console.error` 는 더 이상 출력하지 않습니다.
- ⚠️ `copyFallbackClipboardText`: `execCommand` 가 `false` 를 반환하면 복사에 실패한 것으로 보고 에러를 던집니다. (이전에는 값을 그대로 반환)
- ⚠️ `copyClipboardImage`: `toText` 옵션과 이미지를 텍스트로 복사하던 대체 동작을 제거했습니다. `clipboard.write` 를 지원하지 않는 환경에서는 에러를 던지며, 반환 타입이 `Blob | string` 에서 `Blob` 으로 바뀝니다.
- ⚠️ `readClipboardText`, `readClipboardContents`: 브라우저가 지원하지 않으면 지원하지 않는다는 에러를 던집니다.
- ⚠️ `@modern-kit/react` `useClipboard`: `copyImage` 의 `toText` 옵션을 제거했습니다. `copyText`, `copyImage` 는 `Promise` 값도 받습니다.
