import { createRef } from 'react';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { render } from '@testing-library/react';
import { ScrollLock } from '.';

// happy-dom 은 개별 속성(overflow-y 등)과 축약 속성(overflow)을 연동하지 않으므로, 훅이 다루는 개별 속성으로 확인합니다.
const getOverflow = (element: HTMLElement) =>
  element.style.getPropertyValue('overflow-y');

beforeEach(() => {
  document.body.style.overflowY = 'auto';
});

afterEach(() => {
  document.body.removeAttribute('style');
});

describe('ScrollLock', () => {
  it('렌더링돼 있는 동안 <body>를 잠그고, children을 감싸지 않고 렌더링해야 합니다.', () => {
    const { container, unmount } = render(
      <ScrollLock>
        <section>내용</section>
      </ScrollLock>
    );

    expect(getOverflow(document.body)).toBe('hidden');
    expect(container.firstElementChild?.tagName).toBe('SECTION');

    unmount();

    expect(getOverflow(document.body)).toBe('auto');
  });

  it('enabled가 false면 잠그지 않아야 합니다.', () => {
    render(<ScrollLock enabled={false}>내용</ScrollLock>);

    expect(getOverflow(document.body)).toBe('auto');
  });

  it('target을 주면 <body> 대신 target 요소를 잠가야 합니다.', () => {
    const target = createRef<HTMLDivElement>();

    const { getByTestId } = render(
      <>
        <div ref={target} data-testid="target" />
        <ScrollLock target={target}>내용</ScrollLock>
      </>
    );

    expect(getOverflow(getByTestId('target'))).toBe('hidden');
    expect(getOverflow(document.body)).toBe('auto');
  });
});
