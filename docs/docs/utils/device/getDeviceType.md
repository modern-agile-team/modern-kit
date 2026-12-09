# getDeviceType

현재 장치의 종류를 반환하는 함수입니다.

브라우저 설정(데스크톱 사이트 모드 등)과 관계없이 실제 기기 종류를 판별합니다.

- `phone`: 휴대폰
- `tablet`: 태블릿
- `desktop`: 데스크톱
- `server`: 서버 환경

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/getDeviceType/index.ts)

<br />

## Interface
```ts title="typescript"
type DeviceType = 'phone' | 'tablet' | 'desktop' | 'server';

function getDeviceType(): DeviceType
```

<br />

## Remarks

:::caution 판별 기준
- 태블릿은 [isTablet](./isTablet)으로 판별합니다.
- 태블릿이 아닌 모바일 기기([isMobile](./isMobile))는 휴대폰입니다.
- 태블릿으로 판별되지 않은 데스크톱 사이트 모드의 Android 기기(휴대폰 · 펼친 폴더블)도 휴대폰입니다.
:::

<br />

## Usage
```ts title="typescript"
import { getDeviceType } from '@modern-kit/utils';

const deviceType = getDeviceType(); // 'phone' | 'tablet' | 'desktop' | 'server'

if (deviceType === 'phone') {
  /* 휴대폰인 경우 실행 */
}
```
