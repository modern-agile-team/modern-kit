# shareFiles

Shares files by opening the device share sheet with the Web Share API.

Files can only be shared with the Web Share API, so unlike [shareContent](./shareContent), it does not fall back to another method (clipboard). Use [shareContent](./shareContent) if you only share text and URLs.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/share/shareFiles/index.ts)

<br />

## Interface
```ts title="typescript"
type ShareFilesResult = 'success' | 'cancelled' | 'failed';

interface ShareFilesOptions extends Omit<ShareData, 'text'> {
  content?: string;
  throwOnError?: boolean;
}

function shareFiles(options: ShareFilesOptions): Promise<ShareFilesResult>;
```

<br />

## Parameters

| Name | Type | Default | Description |
| ---- | ---- | ------- | ----------- |
| `files` | `File[]` | - | Files to share |
| `title` | `string` | - | Share title |
| `url` | `string` | - | URL to share with the files |
| `content` | `string` | - | Body to share with the files (Web Share `text`) |
| `throwOnError` | `boolean` | `true` | Whether to throw an error when sharing fails. If `false`, returns `'failed'` on failure. |

<br />

## Returns

| Type | Description |
| ---- | ----------- |
| `'success'` | Shared. |
| `'cancelled'` | The user closed the share sheet or there was no share target. (`AbortError`) |
| `'failed'` | Failed. (only with `throwOnError: false`) |

<br />

## Remarks

:::caution Caution
- It fails in environments without the Web Share API or where `navigator.canShare` returns `false` (desktop, webviews without the Web Share API, etc.).
- The Web Share API can only be called right after a user action such as a click (transient activation). Call it directly in the event handler without other `await`s, or it fails with `NotAllowedError`.
- Closing the share sheet (`AbortError`) is not a failure, so it returns `'cancelled'` regardless of `throwOnError`.
:::

<br />

## Usage
```ts title="typescript"
import { shareFiles } from '@modern-kit/utils';

const result = await shareFiles({
  files: [new File([blob], 'image.png', { type: 'image/png' })],
  title: 'Share image',
  throwOnError: false,
});

if (result === 'failed') showToast('Cannot share the file.');
```

<br />

## References

- [Navigator.share - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)
- [Navigator.canShare - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/canShare)
- [Transient activation - MDN](https://developer.mozilla.org/en-US/docs/Glossary/Transient_activation)
