# getDeviceType

Returns the type of the current device.

It determines the actual device type regardless of browser settings (such as desktop site mode).

- `phone`: phone
- `tablet`: tablet
- `desktop`: desktop
- `server`: server environment

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/getDeviceType/index.ts)

<br />

## Interface
```ts title="typescript"
type DeviceType = 'phone' | 'tablet' | 'desktop' | 'server';

function getDeviceType(): DeviceType
```

<br />

## Remarks

:::caution Detection criteria
- Tablets are detected with [isTablet](./isTablet).
- Mobile devices that are not tablets ([isMobile](./isMobile)) are phones.
- Android devices in desktop site mode that are not detected as tablets (phones · unfolded foldables) are also phones.
:::

<br />

## Usage
```ts title="typescript"
import { getDeviceType } from '@modern-kit/utils';

const deviceType = getDeviceType(); // 'phone' | 'tablet' | 'desktop' | 'server'

if (deviceType === 'phone') {
  /* runs on phones */
}
```
