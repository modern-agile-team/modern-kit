# isMobile

`모바일 환경`인지 확인하는 함수입니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isMobile/index.ts)

<br />

## Interface
```ts title="typescript"
function isMobile(): boolean
```

<br />

## Remarks

:::caution 주의사항
- Mac과 같은 UA를 보내는 iPadOS Safari(iPadOS 13+)도 터치 지원 여부로 iPad로 판별합니다. 이 경우 `true`를 반환합니다.
- 휴대폰과 태블릿을 구분하려면 [getDeviceType](./getDeviceType)을 사용하세요.
:::

<br />

## Usage

```ts title="typescript"
import { isMobile } from '@modern-kit/utils';

if (isMobile()) {
  /* 모바일 환경 보장 */
}
```