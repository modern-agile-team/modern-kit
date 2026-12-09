# isIPad

현재 장치가 `iPad`인지 여부를 확인하는 함수입니다.

Mac과 같은 UA를 보내는 iPadOS Safari(iPadOS 13+)도 터치 지원 여부로 iPad로 판별합니다. 서버 환경에서는 항상 `false`를 반환합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isIPad/index.ts)

<br />

## Interface
```ts title="typescript"
function isIPad(): boolean
```

<br />

## Usage
```ts title="typescript"
import { isIPad } from '@modern-kit/utils';

if (isIPad()) {
  /* iPad 인 경우 실행 */
}
```

<br />

## References
- [New WebKit Features in Safari 13 - WebKit](https://webkit.org/blog/9674/new-webkit-features-in-safari-13/)
