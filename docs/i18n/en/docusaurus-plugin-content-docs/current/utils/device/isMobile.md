# isMobile

A function that checks whether the environment is a `mobile` environment.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isMobile/index.ts)

<br />

## Interface
```ts title="typescript"
function isMobile(): boolean
```

<br />

## Remarks

:::caution Caution
- iPadOS Safari (iPadOS 13+), which sends the same UA as a Mac, is also detected as an iPad by checking touch support. In this case, it returns `true`.
- Use [getDeviceType](./getDeviceType) to distinguish phones from tablets.
:::

<br />

## Usage

```ts title="typescript"
import { isMobile } from '@modern-kit/utils';

if (isMobile()) {
  /* Mobile environment is guaranteed */
}
```
