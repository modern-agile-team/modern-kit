# copyClipboardImage

인자로 넘겨준 이미지 소스를 통해 이미지를 읽어 `Clipboard`에 저장하는 함수입니다.

Clipboard API의 `write()`는 `text/plain`, `text/html`, `image/png` 포맷만을 지원하므로, `copyClipboardImage`는 이미지를 `png`로 변환한 뒤 클립보드에 저장합니다. 복사할 이미지로 URL을 반환하는 `Promise`도 넘길 수 있습니다.

- [Chromium - ClipboardWriter::IsValidType](https://source.chromium.org/chromium/chromium/src/+/main:third_party/blink/renderer/modules/clipboard/clipboard_writer.cc;l=304;drc=e882b8e4a8272f65cb14c608d3d2bc4f0512aa20)

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/copyClipboardImage/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. 기본 (실패 시 에러)
function copyClipboardImage(
  src: string | Promise<string>,
  options?: { throwOnError?: true }
): Promise<Blob>;

// 2. throwOnError: false (실패 시 null)
function copyClipboardImage(
  src: string | Promise<string>,
  options: { throwOnError?: boolean }
): Promise<Blob | null>;
```

<br />

## Remarks

:::caution 주의사항
- `navigator.clipboard`는 https(`localhost` 포함)에서만 제공됩니다. http 환경이나 `clipboard.write`를 지원하지 않는 브라우저에서는 복사할 수 없으며 에러를 던집니다.
- 최신 Safari(iOS 웹뷰 포함)는 클릭 등 사용자 동작 후 짧은 시간(테스트 시 5초 미만) 안에 호출한 복사만 허용하며, 구버전은 `await` 한 번에도 거부합니다.
  - 안전하게 복사하려면 호출 전에 `await` 하지 말고, 비동기로 얻는 값은 Promise 그대로 넘기세요.
  - Promise 값을 기다리는 동안 다른 값을 복사하면, 대기 중인 복사는 실패합니다. (브라우저 공통)
- 실패하면 `클립보드에 복사하는데 실패했습니다. message: ...` 형식의 에러를 던지며, 원본 에러(`NotAllowedError` 등)는 `error.cause`에 담깁니다. `throwOnError: false`를 넘기면 에러 대신 `null`을 반환합니다.
:::

<br />

## Usage
### 기본 사용법
```ts title="typescript"
import { copyClipboardImage } from '@modern-kit/utils';
import img from './assets/react.png';

// 복사 할 이미지 src(png, jp(e)g, webp)
const result = await copyClipboardImage(img); // result: Blob
```

<br />

### Promise 값 복사
```ts title="typescript"
import { copyClipboardImage } from '@modern-kit/utils';

// ✅ 비동기로 얻는 URL 은 Promise 를 그대로 넘겨주세요.
await copyClipboardImage(fetchImageUrl());
```

<br />

### throwOnError
```ts title="typescript"
import { copyClipboardImage } from '@modern-kit/utils';

const result = await copyClipboardImage(img, { throwOnError: false });

if (result === null) {
  showToast('이미지 복사에 실패했습니다.');
}
```

<br />

## References

- [Clipboard API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard)
- [Clipboard API Browser Compatibility - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard#browser_compatibility)
- [How to copy images(ko) - web.dev](https://web.dev/patterns/clipboard/copy-images?hl=ko)
- [Unblocking clipboard access (ko) - web.dev](https://web.dev/articles/async-clipboard?hl=ko)
