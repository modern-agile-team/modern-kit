# isAndroidWebView

A function that checks whether the current environment is an `Android WebView`. It returns `false` in a server environment.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isAndroidWebView/index.ts)

<br />

## Interface
```ts title="typescript"
function isAndroidWebView(): boolean
```

<br />

## Remarks

:::caution Caution
- It relies on the `wv` token in `userAgent`, so it returns `false` if the app overrides `userAgent` and the token is missing.
:::

<br />

## Usage
```ts title="typescript"
import { isAndroidWebView } from '@modern-kit/utils';

if (isAndroidWebView()) {
  /* Run when the environment is an Android WebView */
}
```

<br />

## References
- [User-Agent Reduction on Android WebView - Android Developers Blog](https://android-developers.googleblog.com/2024/12/user-agent-reduction-on-android-webview.html)
