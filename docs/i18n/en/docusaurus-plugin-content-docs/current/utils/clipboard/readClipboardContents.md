# readClipboardContents

Reads various types of content saved in the `Clipboard`, including text, html, and images.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/readClipboardContents/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. default (throws on failure)
function readClipboardContents(options?: { throwOnError?: true }): Promise<ClipboardItems>;

// 2. throwOnError: false (null on failure)
function readClipboardContents(options: { throwOnError?: boolean }): Promise<ClipboardItems | null>;
```

<br />

## Remarks

:::caution Caution
- `navigator.clipboard` is only available on https (including `localhost`). It cannot read on http.
- On failure, it throws an error in the form `클립보드에서 데이터를 읽어오는데 실패했습니다. message: ...`, and the original error is available as `error.cause`. If the browser does not support it, it throws an unsupported error. Pass `throwOnError: false` to return `null` instead of throwing.
:::

<br />

## Usage
### Basic usage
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
  showToast('Failed to read the clipboard.');
}
```

<br />

## References

- [Clipboard API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard)
- [Clipboard API Browser Compatibility - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard#browser_compatibility)
