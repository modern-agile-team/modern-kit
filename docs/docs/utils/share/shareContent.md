# shareContent

텍스트·URL을 환경에 맞는 방법으로 공유하는 함수입니다.

아래 순서로 처음 해당하는 방법 하나만 사용합니다.

1. **Web Share API로 공유할 수 있는 환경**: 기기 공유 시트를 띄웁니다. `navigator.canShare`로 공유할 수 있는지 먼저 확인합니다.
2. **그 외(데스크톱, Web Share API를 지원하지 않는 웹뷰, `canShare`가 `false` 등)**: [copyClipboardText](../clipboard/copyClipboardText)로 클립보드에 복사합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/share/shareContent/index.ts)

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
| `title` | `string` | - | 공유 제목. Web Share의 `title`로 쓰이고, 클립보드 복사 시에는 무시됩니다. |
| `url` | `string` | - | 공유할 URL. Web Share의 `url`로 쓰이고, 클립보드에는 `${content} ${url}`로 복사됩니다. |
| `content` | `string` | - | 공유할 본문. Web Share의 `text`로 쓰이고, 클립보드에는 `${content} ${url}`로 복사됩니다. |
| `throwOnError` | `boolean` | `true` | 공유에 실패했을 때 에러를 던질지 여부. `false`면 실패 시 `'failed'`를 반환합니다. |

<br />

## Returns

| Type | Description |
| ---- | ----------- |
| `'success'` | Web Share API로 공유했습니다. |
| `'copied'` | 클립보드에 복사했습니다. |
| `'cancelled'` | 사용자가 공유 시트를 닫았거나 공유할 대상이 없습니다. (`AbortError`) |
| `'failed'` | 실패했습니다. (`throwOnError: false`일 때만) |

<br />

## Remarks

:::caution 주의사항
- Web Share API는 클릭 등 사용자 동작 직후(transient activation)에만 호출할 수 있습니다. 이벤트 핸들러에서 다른 `await` 없이 바로 호출해야 하며, 그렇지 않으면 `NotAllowedError`로 실패합니다.
- 사용자가 공유 시트를 닫은 경우(`AbortError`)는 실패가 아니므로 `throwOnError`와 관계없이 `'cancelled'`를 반환합니다.
- 클립보드는 필드를 나눠 넘길 수 없으므로 `content`와 `url`을 공백으로 합친 텍스트를 복사합니다.
- 파일은 Web Share API로만 공유할 수 있어 지원하지 않습니다. 파일 공유는 [shareFiles](./shareFiles)를 사용하세요.
:::

<br />

## Usage
### 기본 사용법
```ts title="typescript"
import { shareContent } from '@modern-kit/utils';

const result = await shareContent({
  title: '상품 공유',
  url: 'https://example.com',
  content: '상품을 확인해 보세요',
  throwOnError: false,
});

if (result === 'copied') showToast('클립보드에 복사했습니다.');
if (result === 'failed') showToast('공유에 실패했습니다.');
```

<br />

### 클립보드에는 URL만 복사하기
```ts title="typescript"
import { shareContent, isMobile } from '@modern-kit/utils';

// 데스크톱(클립보드 복사)에는 url 만 복사하려면 content 를 조건부로 넘깁니다.
shareContent({
  url: 'https://example.com',
  content: isMobile() ? '상품을 확인해 보세요' : undefined,
});
```

<br />

## References

- [Navigator.share - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)
- [Navigator.canShare - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/canShare)
- [Transient activation - MDN](https://developer.mozilla.org/en-US/docs/Glossary/Transient_activation)
