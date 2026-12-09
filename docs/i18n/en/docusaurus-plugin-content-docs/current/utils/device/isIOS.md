# isIOS

A function that checks whether the current device is an `iOS` device.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isIOS/index.ts)

<br />

## Interface
```ts title="typescript"
function isIOS(): boolean
```

<br />

## Remarks

:::caution Caution
- Returns `true` when `getOS` returns `ios`. iPadOS Safari (iPadOS 13+), which sends the same UA as a Mac, is also detected as an iPad by checking touch support.
:::

<br />

## Usage

```ts title="typescript"
import { isIOS } from '@modern-kit/utils';

if (isIOS()) {
  /* Run when the device is iOS */
}
```
