# getInteractiveWidgetValue

A function that gets the `interactive-widget` value from the viewport meta tag. It returns `null` if the meta tag or the value is missing, if the value is not one of the three below, or in a server environment.

`interactive-widget` decides how the viewports are resized when the virtual keyboard appears.

- `resizes-visual`: Only the visual viewport shrinks.
- `resizes-content`: Both the visual viewport and the layout viewport shrink.
- `overlays-content`: Nothing is resized and the keyboard covers the content.

<br />

## Code
[🔗 View source code](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/device/getInteractiveWidgetValue/index.ts)

<br />

## Interface
```ts title="typescript"
type InteractiveWidgetValue =
  | 'resizes-visual'
  | 'resizes-content'
  | 'overlays-content';

function getInteractiveWidgetValue(): InteractiveWidgetValue | null
```

<br />

## Usage
```ts title="typescript"
import { getInteractiveWidgetValue } from '@modern-kit/utils';

// <meta name="viewport" content="width=device-width, interactive-widget=resizes-content" />
getInteractiveWidgetValue(); // 'resizes-content'
```

<br />

## References
- [interactive-widget - MDN](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/meta/name/viewport#interactive-widget)
