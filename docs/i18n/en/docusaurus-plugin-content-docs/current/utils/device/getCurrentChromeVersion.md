# getCurrentChromeVersion

A function that gets the major version of Chrome from `userAgent`. It returns `null` if `userAgent` has no Chrome version or in a server environment.

It also returns the version in Chromium-based browsers whose `userAgent` contains `Chrome/version`, such as Edge, Samsung Internet, and Android WebView.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/getCurrentChromeVersion/index.ts)

<br />

## Interface
```ts title="typescript"
function getCurrentChromeVersion(): number | null
```

<br />

## Usage
```ts title="typescript"
import { getCurrentChromeVersion } from '@modern-kit/utils';

// Mozilla/5.0 (Linux; Android 10; K) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/110.0.0.0 Mobile Safari/537.36
getCurrentChromeVersion(); // 110
```
