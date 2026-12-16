# isAndroidWebView

현재 환경이 `Android WebView`인지 여부를 확인하는 함수입니다. 서버 환경에서는 `false`를 반환합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isAndroidWebView/index.ts)

<br />

## Interface
```ts title="typescript"
function isAndroidWebView(): boolean
```

<br />

## Remarks

:::caution 주의사항
- `userAgent`의 `wv` 토큰으로 판별하므로, 앱에서 `userAgent`를 바꿔 토큰이 없으면 `false`를 반환합니다.
:::

<br />

## Usage
```ts title="typescript"
import { isAndroidWebView } from '@modern-kit/utils';

if (isAndroidWebView()) {
  /* Android WebView인 경우 실행 */
}
```

<br />

## References
- [User-Agent Reduction on Android WebView - Android Developers Blog](https://android-developers.googleblog.com/2024/12/user-agent-reduction-on-android-webview.html)
