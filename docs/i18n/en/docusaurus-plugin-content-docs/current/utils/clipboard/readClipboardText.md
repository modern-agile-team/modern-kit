# readClipboardText

Reads the text saved in the `Clipboard`.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/readClipboardText/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. default (throws on failure)
function readClipboardText(options?: { throwOnError?: true }): Promise<string>;

// 2. throwOnError: false (null on failure)
function readClipboardText(options: { throwOnError?: boolean }): Promise<string | null>;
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
import { readClipboardText } from '@modern-kit/utils';

const text = await readClipboardText();
```

<br />

### throwOnError
```ts title="typescript"
import { readClipboardText } from '@modern-kit/utils';

const text = await readClipboardText({ throwOnError: false });

if (text === null) {
  showToast('Failed to read the clipboard.');
}
```

<br />

## References

- [Clipboard API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard)
- [Clipboard API Browser Compatibility - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard#browser_compatibility)
