# isTablet

현재 장치가 `태블릿`인지 여부를 확인하는 함수입니다.

브라우저 설정(데스크톱 사이트 모드 등)과 관계없이 실제 기기가 태블릿인지 판별합니다. 서버 환경에서는 항상 `false`를 반환합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isTablet/index.ts)

<br />

## Interface
```ts title="typescript"
function isTablet(): boolean
```

<br />

## Remarks

:::caution 판별 기준
- iPad는 [isIPad](./isIPad)로 판별합니다. (Mac과 같은 UA를 보내는 iPadOS Safari 포함)
- Android는 UA에 `Mobile`이 없으면 태블릿입니다.
- 큰 Android 태블릿은 Chrome(10인치 · RAM 8GB 이상)과 Samsung Internet(10.1인치 이상)에서 데스크톱 사이트 모드가 기본으로 켜져, Linux 데스크톱과 같은 UA(`X11; Linux x86_64`)를 보냅니다.
  - 그래서 이 UA라도 터치를 지원하고 화면 짧은 변이 600 이상이면 태블릿으로 봅니다.
- 펼친 폴더블은 태블릿으로 보지 않습니다.
  - 데스크톱 모드에서는 UA로 구분되지 않아 정사각형에 가까운 화면(긴 변 / 짧은 변 1.3 미만)을 제외합니다.
:::

<br />

## Usage
```ts title="typescript"
import { isTablet } from '@modern-kit/utils';

if (isTablet()) {
  /* 태블릿인 경우 실행 */
}
```

<br />

## References
- [Desktop mode - Chrome for Developers](https://developer.chrome.com/blog/desktop-mode)
- [Samsung Internet User Agent String Format](https://developer.samsung.com/internet/user-agent-string-format.html)
