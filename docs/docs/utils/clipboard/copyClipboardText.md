# copyClipboardText

인자로 넘겨준 문자열을 `Clipboard`에 저장하는 함수입니다.

`Clipboard API`를 지원하지 않는 환경(http 등)에서는 [copyFallbackClipboardText](./copyFallbackClipboardText)로 복사합니다. 복사할 값으로 문자열을 반환하는 `Promise`도 넘길 수 있습니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/copyClipboardText/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. 기본 (실패 시 에러)
function copyClipboardText(
  value: string | Promise<string>,
  options?: { throwOnError?: true }
): Promise<string>;

// 2. throwOnError: false (실패 시 null)
function copyClipboardText(
  value: string | Promise<string>,
  options: { throwOnError?: boolean }
): Promise<string | null>;
```

<br />

## Remarks

:::caution 주의사항
- `navigator.clipboard`는 https(`localhost` 포함)에서만 제공됩니다. 이 외의 환경에서는 `textarea`와 `execCommand`로 복사하며, 이때 Promise 값은 Safari에서 실패합니다.
- 최신 Safari(iOS 웹뷰 포함)는 클릭 등 사용자 동작 후 짧은 시간(테스트 시 5초 미만) 안에 호출한 복사만 허용하며, 구버전은 `await` 한 번에도 거부합니다.
  - 안전하게 복사하려면 호출 전에 `await` 하지 말고, 비동기로 얻는 값은 Promise 그대로 넘기세요.
  - Promise 값을 기다리는 동안 다른 값을 복사하면, 대기 중인 복사는 실패합니다. (브라우저 공통)
- 실패하면 `클립보드에 복사하는데 실패했습니다. message: ...` 형식의 에러를 던지며, 원본 에러(`NotAllowedError` 등)는 `error.cause`에 담깁니다. `throwOnError: false`를 넘기면 에러 대신 `null`을 반환합니다.
:::

<br />

## Usage
### 기본 사용법
```ts title="typescript"
import { copyClipboardText } from '@modern-kit/utils';

const result = await copyClipboardText('복사 할 텍스트'); // '복사 할 텍스트'
```

<br />

### Promise 값 복사
```ts title="typescript"
import { copyClipboardText } from '@modern-kit/utils';

// ❌ 호출 전에 await 하면 Safari 에서 실패할 수 있습니다.
const url = await fetchShareUrl();
await copyClipboardText(url);

// ✅ Promise 를 그대로 넘겨주세요.
await copyClipboardText(fetchShareUrl());
```

<br />

### throwOnError
```ts title="typescript"
import { copyClipboardText } from '@modern-kit/utils';

const result = await copyClipboardText('텍스트', { throwOnError: false });

if (result === null) {
  showToast('복사에 실패했습니다.');
}
```

<br />

## References

- [Clipboard API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard)
- [Clipboard API Browser Compatibility - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard#browser_compatibility)
- [Safari clipboard bug - WebKit Bugzilla](https://bugs.webkit.org/show_bug.cgi?id=222262)
