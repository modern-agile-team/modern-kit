# copyClipboardText

Saves the given string to the `Clipboard`.

In environments that do not support the `Clipboard API` (such as http), it copies with [copyFallbackClipboardText](./copyFallbackClipboardText). You can also pass a `Promise` that returns a string as the value to copy.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/copyClipboardText/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. default (throws on failure)
function copyClipboardText(
  value: string | Promise<string>,
  options?: { throwOnError?: true }
): Promise<string>;

// 2. throwOnError: false (null on failure)
function copyClipboardText(
  value: string | Promise<string>,
  options: { throwOnError?: boolean }
): Promise<string | null>;
```

<br />

## Remarks

:::caution Caution
- `navigator.clipboard` is only available on https (including `localhost`). In other environments it copies with `textarea` and `execCommand`, and Promise values fail in Safari in that case.
- The latest Safari (including iOS webviews) only allows copying that is called within a short time (under 5 seconds in testing) after a user action such as a click, and older versions reject even a single `await`.
  - To copy safely, do not `await` before calling; pass values obtained asynchronously as a Promise as is.
  - If another value is copied while waiting for a Promise value, the pending copy fails. (all browsers)
- On failure, it throws an error in the form `클립보드에 복사하는데 실패했습니다. message: ...`, and the original error (such as `NotAllowedError`) is available as `error.cause`. Pass `throwOnError: false` to return `null` instead of throwing.
:::

<br />

## Usage
### Basic usage
```ts title="typescript"
import { copyClipboardText } from '@modern-kit/utils';

const result = await copyClipboardText('text to copy'); // 'text to copy'
```

<br />

### Copying a Promise value
```ts title="typescript"
import { copyClipboardText } from '@modern-kit/utils';

// ❌ Awaiting before the call may fail in Safari.
const url = await fetchShareUrl();
await copyClipboardText(url);

// ✅ Pass the Promise as is.
await copyClipboardText(fetchShareUrl());
```

<br />

### throwOnError
```ts title="typescript"
import { copyClipboardText } from '@modern-kit/utils';

const result = await copyClipboardText('text', { throwOnError: false });

if (result === null) {
  showToast('Failed to copy.');
}
```

<br />

## References

- [Clipboard API - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard)
- [Clipboard API Browser Compatibility - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Clipboard#browser_compatibility)
- [Safari clipboard bug - WebKit Bugzilla](https://bugs.webkit.org/show_bug.cgi?id=222262)
