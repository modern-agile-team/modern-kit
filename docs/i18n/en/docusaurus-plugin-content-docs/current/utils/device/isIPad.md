# isIPad

Checks whether the current device is an `iPad`.

iPadOS Safari (iPadOS 13+), which sends the same UA as a Mac, is also detected as an iPad by checking touch support. Always returns `false` in a server environment.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/isIPad/index.ts)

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
  /* runs on iPad */
}
```

<br />

## References
- [New WebKit Features in Safari 13 - WebKit](https://webkit.org/blog/9674/new-webkit-features-in-safari-13/)
