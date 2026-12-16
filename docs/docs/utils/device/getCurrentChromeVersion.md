# getCurrentChromeVersion

`userAgent`에서 Chrome의 메이저 버전을 가져오는 함수입니다. `userAgent`에 Chrome 버전이 없거나 서버 환경이면 `null`을 반환합니다.

Edge, Samsung Internet, Android WebView처럼 `userAgent`에 `Chrome/버전`이 있는 Chromium 기반 브라우저에서도 그 버전을 반환합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/getCurrentChromeVersion/index.ts)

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
