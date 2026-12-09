# copyFallbackClipboardText

`Clipboard API`를 지원하지 않는 환경에서 텍스트를 클립보드에 복사하는 폴백 함수입니다.

숨긴 `textarea`에 텍스트를 넣고 `document.execCommand('copy')`로 복사하며, 복사 후에는 원래 포커스를 되돌립니다. [copyClipboardText](./copyClipboardText)는 `Clipboard API`가 없으면 이 함수로 복사합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/clipboard/copyFallbackClipboardText/index.ts)

<br />

## Interface
```ts title="typescript"
// 1. 기본 (실패 시 에러)
function copyFallbackClipboardText(
  value: string,
  options?: { throwOnError?: true }
): string;

// 2. throwOnError: false (실패 시 null)
function copyFallbackClipboardText(
  value: string,
  options: { throwOnError?: boolean }
): string | null;
```

<br />

## Remarks

:::caution 주의사항
- `execCommand`가 `false`를 반환하면 복사에 실패한 것으로 보고 에러를 던집니다.
- iOS는 16px 미만 입력란에 포커스하면 화면을 확대하므로, 숨긴 `textarea`의 글자 크기를 `12pt`로 지정합니다.
- 실패하면 `클립보드에 복사하는데 실패했습니다. message: ...` 형식의 에러를 던지며, 원본 에러(`NotAllowedError` 등)는 `error.cause`에 담깁니다. `throwOnError: false`를 넘기면 에러 대신 `null`을 반환합니다.
:::

<br />

## Usage
### 기본 사용법
```ts title="typescript"
import { copyFallbackClipboardText } from '@modern-kit/utils';

const result = copyFallbackClipboardText('복사 할 텍스트'); // '복사 할 텍스트'
```

<br />

### throwOnError
```ts title="typescript"
import { copyFallbackClipboardText } from '@modern-kit/utils';

const result = copyFallbackClipboardText('텍스트', { throwOnError: false });

if (result === null) {
  showToast('복사에 실패했습니다.');
}
```

<br />

## References

- [Document.execCommand - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document/execCommand)
