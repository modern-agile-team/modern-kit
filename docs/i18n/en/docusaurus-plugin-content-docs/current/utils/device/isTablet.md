# isTablet

Checks whether the current device is a `tablet`.

It determines whether the actual device is a tablet regardless of browser settings (such as desktop site mode). Always returns `false` in a server environment.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isTablet/index.ts)

<br />

## Interface
```ts title="typescript"
function isTablet(): boolean
```

<br />

## Remarks

:::caution Detection criteria
- iPads are detected with [isIPad](./isIPad). (including iPadOS Safari that sends the same UA as a Mac)
- On Android, a UA without `Mobile` is a tablet.
- Large Android tablets have desktop site mode on by default in Chrome (10 inch · 8GB RAM or more) and Samsung Internet (10.1 inch or more), and send the same UA as a Linux desktop (`X11; Linux x86_64`).
  - So even with this UA, it is treated as a tablet if it supports touch and the short side of the screen is 600 or more.
- Unfolded foldables are not treated as tablets.
  - In desktop mode they cannot be distinguished by UA, so near-square screens (long side / short side below 1.3) are excluded.
:::

<br />

## Usage
```ts title="typescript"
import { isTablet } from '@modern-kit/utils';

if (isTablet()) {
  /* runs on tablets */
}
```

<br />

## References
- [Desktop mode - Chrome for Developers](https://developer.chrome.com/blog/desktop-mode)
- [Samsung Internet User Agent String Format](https://developer.samsung.com/internet/user-agent-string-format.html)
