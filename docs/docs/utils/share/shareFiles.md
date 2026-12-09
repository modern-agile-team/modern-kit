# shareFiles

Web Share API로 파일을 기기 공유 시트에 띄워 공유하는 함수입니다.

파일은 Web Share API로만 공유할 수 있으므로 [shareContent](./shareContent)와 달리 다른 방법(클립보드)으로 대체하지 않습니다. 텍스트·URL만 공유한다면 [shareContent](./shareContent)를 사용하세요.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/share/shareFiles/index.ts)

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
| `files` | `File[]` | - | 공유할 파일 |
| `title` | `string` | - | 공유 제목 |
| `url` | `string` | - | 파일과 함께 공유할 URL |
| `content` | `string` | - | 파일과 함께 공유할 본문 (Web Share의 `text`) |
| `throwOnError` | `boolean` | `true` | 공유에 실패했을 때 에러를 던질지 여부. `false`면 실패 시 `'failed'`를 반환합니다. |

<br />

## Returns

| Type | Description |
| ---- | ----------- |
| `'success'` | 공유했습니다. |
| `'cancelled'` | 사용자가 공유 시트를 닫았거나 공유할 대상이 없습니다. (`AbortError`) |
| `'failed'` | 실패했습니다. (`throwOnError: false`일 때만) |

<br />

## Remarks

:::caution 주의사항
- Web Share API가 없거나 `navigator.canShare`가 `false`인 환경(데스크톱, Web Share API를 지원하지 않는 웹뷰 등)에서는 실패합니다.
- Web Share API는 클릭 등 사용자 동작 직후(transient activation)에만 호출할 수 있습니다. 이벤트 핸들러에서 다른 `await` 없이 바로 호출해야 하며, 그렇지 않으면 `NotAllowedError`로 실패합니다.
- 사용자가 공유 시트를 닫은 경우(`AbortError`)는 실패가 아니므로 `throwOnError`와 관계없이 `'cancelled'`를 반환합니다.
:::

<br />

## Usage
```ts title="typescript"
import { shareFiles } from '@modern-kit/utils';

const result = await shareFiles({
  files: [new File([blob], 'image.png', { type: 'image/png' })],
  title: '이미지 공유',
  throwOnError: false,
});

if (result === 'failed') showToast('파일을 공유할 수 없습니다.');
```

<br />

## References

- [Navigator.share - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share)
- [Navigator.canShare - MDN](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/canShare)
- [Transient activation - MDN](https://developer.mozilla.org/en-US/docs/Glossary/Transient_activation)
