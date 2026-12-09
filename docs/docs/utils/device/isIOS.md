# isIOS

현재 장치가 `iOS` 장치인지 여부를 확인하는 함수입니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isIOS/index.ts)

<br />

## Interface
```ts title="typescript"
function isIOS(): boolean
```

<br />

## Remarks

:::caution 주의사항
- `getOS`가 `ios`를 반환하면 `true`입니다. Mac과 같은 UA를 보내는 iPadOS Safari(iPadOS 13+)도 터치 지원 여부로 iPad로 판별합니다.
:::

<br />

## Usage

```ts title="typescript"
import { isIOS } from '@modern-kit/utils';

if (isIOS()) {
  /* iOS 장치인 경우 실행 */
}
```