# shareContent

Shares text and URLs in the way that suits the environment.

It uses only the first method that applies, in the following order.

1. **Environments that can share with the Web Share API**: opens the device share sheet. It first checks with `navigator.canShare` whether the data can be shared.
2. **Otherwise (desktop, webviews without the Web Share API, `canShare` returning `false`, etc.)**: copies to the clipboard with [copyClipboardText](../clipboard/copyClipboardText).

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/share/shareContent/index.ts)

<br />

## Interface
```ts title="typescript"
type ShareContentResult = 'success' | 'copied' | 'cancelled' | 'failed';

interface ShareContentOptions extends Omit<ShareData, 'text' | 'files'> {
  content?: string;
  throwOnError?: boolean;
}

function shareContent(options: ShareContentOptions): Promise<ShareContentResult>;
```

<br />

## Parameters

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `title` | `string` | - | Share title. Used as the Web Share `title`, and ignored when copying to the clipboard. |
| `url` | `string` | - | URL to share. Used as the Web Share `url`, and copied to the clipboard as `${content} ${url}`. |
| `content` | `string` | - | Body to share. Used as the Web Share `text`, and copied to the clipboard as `${content} ${url}`. |
| `throwOnError` | `boolean` | `true` | Whether to throw an error when sharing fails. If `false`, returns `'failed'` on failure. |

<br />

## Returns

| Type | Description |
| ---- | ----------- |
| `'success'` | Shared with the Web Share API. |
| `'copied'` | Copied to the clipboard. |
| `'cancelled'` | The user closed the share sheet or there was no share target. (`AbortError`) |
| `'failed'` | Failed. (only with `throwOnError: false`) |

<br />

## Remarks

:::caution Caution
- The Web Share API can only be called right after a user action such as a click (transient activation). Call it directly in the event handler without other `await`s, or it fails with `NotAllowedError`.
- Closing the share sheet (`AbortError`) is not a failure, so it returns `'cancelled'` regardless of `throwOnError`.
- The clipboard cannot receive separate fields, so `content` and `url` are joined with a space and copied.
- Files can only be shared with the Web Share API and are not supported. Use [shareFiles](./shareFiles) to share files.
:::

<br />

## Usage
### Basic usage
```ts title="typescript"
import { shareContent } from '@modern-kit/utils';

const result = await shareContent({
  title: 'Share product',
  url: 'https://example.com',
  content: 'Check out this product',
  throwOnError: false,
});

if (result === 'copied') showToast('Copied to the clipboard.');
if (result === 'failed') showToast('Failed to share.');
```

<br />

### Copying only the URL to the clipboard
```ts title="typescript"
import { shareContent, isMobile } from '@modern-kit/utils';

// To copy only the url on desktop (clipboard), pass content conditionally.
shareContent({
  url: 'https://example.com',
  content: isMobile() ? 'Check out this product' : undefined,
});
```

<br />

## References

- [Navigator.share - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)
- [Navigator.canShare - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/canShare)
- [Transient activation - MDN](https://developer.mozilla.org/en-US/docs/Glossary/Transient_activation)
