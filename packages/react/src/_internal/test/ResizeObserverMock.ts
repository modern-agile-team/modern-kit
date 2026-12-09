export class ResizeObserverMock {
  callback: ResizeObserverCallback;
  elements: Map<Element, ResizeObserverOptions | undefined>;

  constructor(callback: ResizeObserverCallback) {
    this.callback = callback;
    this.elements = new Map();
  }

  observe(target: Element, options?: ResizeObserverOptions) {
    this.elements.set(target, options);
  }

  unobserve(target: Element) {
    this.elements.delete(target);
  }

  disconnect() {
    this.elements.clear();
  }

  triggerResize(entries: ResizeObserverEntry[]) {
    this.callback(entries, this);
  }
}

export const createMockEntry = (
  target: Element,
  options: {
    contentBoxSize?: ResizeObserverSize[];
    borderBoxSize?: ResizeObserverSize[];
    devicePixelContentBoxSize?: ResizeObserverSize[];
    contentRect?: Partial<DOMRectReadOnly>;
  }
): ResizeObserverEntry => {
  return {
    target,
    ...options,
  } as ResizeObserverEntry;
};
