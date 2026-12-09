# copyFallbackClipboardText

A fallback function that copies text to the clipboard in environments that do not support the `Clipboard API`.

It puts the text into a hidden `textarea`, copies it with `document.execCommand('copy')`, and restores the original focus afterwards. [copyClipboardText](./copyClipboardText) copies with this function when the `Clipboard API` is not available.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/copyFallbackClipboardText/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. default (throws on failure)
function copyFallbackClipboardText(
  value: string,
  options?: { throwOnError?: true }
): string;

// 2. throwOnError: false (null on failure)
function copyFallbackClipboardText(
  value: string,
  options: { throwOnError?: boolean }
): string | null;
```

<br />

## Remarks

:::caution Caution
- If `execCommand` returns `false`, the copy is treated as failed and an error is thrown.
- iOS zooms in when focusing an input smaller than 16px, so the hidden `textarea` font size is set to `12pt`.
- On failure, it throws an error in the form `클립보드에 복사하는데 실패했습니다. message: ...`, and the original error (such as `NotAllowedError`) is available as `error.cause`. Pass `throwOnError: false` to return `null` instead of throwing.
:::

<br />

## Usage
### Basic usage
```ts title="typescript"
import { copyFallbackClipboardText } from '@modern-kit/utils';

const result = copyFallbackClipboardText('text to copy'); // 'text to copy'
```

<br />

### throwOnError
```ts title="typescript"
import { copyFallbackClipboardText } from '@modern-kit/utils';

const result = copyFallbackClipboardText('text', { throwOnError: false });

if (result === null) {
  showToast('Failed to copy.');
}
```

<br />

## References

- [Document.execCommand - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document/execCommand)
