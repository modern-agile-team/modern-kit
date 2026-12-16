// @vitest-environment happy-dom
import { afterEach, describe, expect, it, vi } from 'vitest';
import { getInteractiveWidgetValue } from '.';
import { isServer } from '../isServer';

vi.mock('../isServer', () => ({
  isServer: vi.fn(() => false),
}));

const setViewportMeta = (content: string) => {
  const meta = document.createElement('meta');
  meta.name = 'viewport';
  meta.content = content;
  document.head.appendChild(meta);
};

afterEach(() => {
  document.head.innerHTML = '';
});

describe('getInteractiveWidgetValue', () => {
  it.each(['resizes-visual', 'resizes-content', 'overlays-content'])(
    'viewport 메타 태그에 interactive-widget=%s가 있으면 그 값을 반환해야 합니다',
    (value) => {
      setViewportMeta(
        `width=device-width, initial-scale=1, interactive-widget=${value}`
      );

      expect(getInteractiveWidgetValue()).toBe(value);
    }
  );

  it('viewport 메타 태그에 interactive-widget이 없으면 null을 반환해야 합니다', () => {
    setViewportMeta('width=device-width, initial-scale=1');

    expect(getInteractiveWidgetValue()).toBeNull();
  });

  it('공백이 섞여 있어도 값을 반환해야 합니다', () => {
    setViewportMeta(
      'width=device-width,interactive-widget = overlays-content '
    );

    expect(getInteractiveWidgetValue()).toBe('overlays-content');
  });

  it('알 수 없는 값이면 null을 반환해야 합니다', () => {
    setViewportMeta('width=device-width, interactive-widget=unknown');

    expect(getInteractiveWidgetValue()).toBeNull();
  });

  it('viewport 메타 태그가 없으면 null을 반환해야 합니다', () => {
    expect(getInteractiveWidgetValue()).toBeNull();
  });

  it('서버 환경에서는 null을 반환해야 합니다', () => {
    setViewportMeta('interactive-widget=resizes-visual');
    vi.mocked(isServer).mockReturnValueOnce(true);

    expect(getInteractiveWidgetValue()).toBeNull();
  });
});
