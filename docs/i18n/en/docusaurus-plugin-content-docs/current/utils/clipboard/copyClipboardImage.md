# copyClipboardImage

Reads an image from the given image source and saves it to the `Clipboard`.

The Clipboard API `write()` only supports `text/plain`, `text/html`, and `image/png`, so `copyClipboardImage` converts the image to `png` before saving it to the clipboard. You can also pass a `Promise` that returns a URL as the image to copy.

- [Chromium - ClipboardWriter::IsValidType](https://source.chromium.org/chromium/chromium/src/+/main:third_party/blink/renderer/modules/clipboard/clipboard_writer.cc;l=304;drc=e882b8e4a8272f65cb14c608d3d2bc4f0512aa20)

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/copyClipboardImage/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. default (throws on failure)
function copyClipboardImage(
  src: string | Promise<string>,
  options?: { throwOnError?: true }
): Promise<Blob>;

// 2. throwOnError: false (null on failure)
function copyClipboardImage(
  src: string | Promise<string>,
  options: { throwOnError?: boolean }
): Promise<Blob | null>;
```

<br />

## Remarks

:::caution Caution
- `navigator.clipboard` is only available on https (including `localhost`). It cannot copy on http or in browsers that do not support `clipboard.write`, and throws an error.
- The latest Safari (including iOS webviews) only allows copying that is called within a short time (under 5 seconds in testing) after a user action such as a click, and older versions reject even a single `await`.
  - To copy safely, do not `await` before calling; pass values obtained asynchronously as a Promise as is.
  - If another value is copied while waiting for a Promise value, the pending copy fails. (all browsers)
- On failure, it throws an error in the form `클립보드에 복사하는데 실패했습니다. message: ...`, and the original error (such as `NotAllowedError`) is available as `error.cause`. Pass `throwOnError: false` to return `null` instead of throwing.
:::

<br />

## Usage
### Basic usage
```ts title="typescript"
import { copyClipboardImage } from '@modern-kit/utils';
import img from './assets/react.png';

// image src to copy (png, jp(e)g, webp)
const result = await copyClipboardImage(img); // result: Blob
```

<br />

### Copying a Promise value
```ts title="typescript"
import { copyClipboardImage } from '@modern-kit/utils';

// ✅ Pass a URL obtained asynchronously as a Promise as is.
await copyClipboardImage(fetchImageUrl());
```

<br />

### throwOnError
```ts title="typescript"
import { copyClipboardImage } from '@modern-kit/utils';

const result = await copyClipboardImage(img, { throwOnError: false });

if (result === null) {
  showToast('Failed to copy the image.');
}
```

<br />

## References

- [Clipboard API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard)
- [Clipboard API Browser Compatibility - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard#browser_compatibility)
- [How to copy images - web.dev](https://web.dev/patterns/clipboard/copy-images)
- [Unblocking clipboard access - web.dev](https://web.dev/articles/async-clipboard)
