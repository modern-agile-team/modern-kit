# readClipboardContents

`Clipboard`에 저장된 텍스트를 포함한 html, 이미지 등 다양한 유형의 컨텐츠를 읽어오는 함수입니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/readClipboardContents/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. 기본 (실패 시 에러)
function readClipboardContents(options?: { throwOnError?: true }): Promise<ClipboardItems>;

// 2. throwOnError: false (실패 시 null)
function readClipboardContents(options: { throwOnError?: boolean }): Promise<ClipboardItems | null>;
```

<br />

## Remarks

:::caution 주의사항
- `navigator.clipboard`는 https(`localhost` 포함)에서만 제공됩니다. http 환경에서는 읽을 수 없습니다.
- 실패하면 `클립보드에서 데이터를 읽어오는데 실패했습니다. message: ...` 형식의 에러를 던지며, 원본 에러는 `error.cause`에 담깁니다. 브라우저가 지원하지 않으면 지원하지 않는다는 에러를 던집니다. `throwOnError: false`를 넘기면 에러 대신 `null`을 반환합니다.
:::

<br />

## Usage
### 기본 사용법
```ts title="typescript"
import { readClipboardContents } from '@modern-kit/utils';

const contents = await readClipboardContents();
```

<br />

### throwOnError
```ts title="typescript"
import { readClipboardContents } from '@modern-kit/utils';

const contents = await readClipboardContents({ throwOnError: false });

if (contents === null) {
  showToast('클립보드를 읽지 못했습니다.');
}
```

<br />

## References

- [Clipboard API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard)
- [Clipboard API Browser Compatibility - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard#browser_compatibility)
