import { vi } from 'vitest';

const instances: MockIntersectionObserver[] = [];

/**
 * @description 테스트에서 교차 상태를 직접 보내는 가짜 IntersectionObserver입니다.
 *
 * 생성 옵션과 관찰 중인 요소를 그대로 들고 있어, 어떤 옵션으로 무엇을 관찰하는지 검증할 수 있습니다.
 */
class MockIntersectionObserver implements IntersectionObserver {
  readonly root: Element | Document | null;
  readonly rootMargin: string;
  readonly scrollMargin = '0px';
  readonly thresholds: ReadonlyArray<number>;
  readonly targets = new Set<Element>();

  constructor(
    readonly callback: IntersectionObserverCallback,
    options: IntersectionObserverInit = {}
  ) {
    this.root = options.root ?? null;
    this.rootMargin = options.rootMargin ?? '0px 0px 0px 0px';
    this.thresholds = [options.threshold ?? 0].flat();
    instances.push(this);
  }

  observe(target: Element) {
    this.targets.add(target);
  }

  unobserve(target: Element) {
    this.targets.delete(target);
  }

  disconnect() {
    this.targets.clear();
  }

  takeRecords(): IntersectionObserverEntry[] {
    return [];
  }
}

/**
 * @description 전역 `IntersectionObserver`를 가짜 구현으로 바꿉니다. `afterEach`에서 `mockIntersectionObserverCleanup`으로 되돌립니다.
 */
export const mockIntersectionObserverSetup = () => {
  vi.stubGlobal('IntersectionObserver', MockIntersectionObserver);
};

/**
 * @description 전역 `IntersectionObserver`를 되돌리고 만들어진 observer 기록을 지웁니다.
 */
export const mockIntersectionObserverCleanup = () => {
  vi.unstubAllGlobals();
  instances.length = 0;
};

/**
 * @description 요소를 관찰 중인 observer를 반환합니다. 관찰 중이 아니면 `undefined`를 반환합니다.
 *
 * @example
 * expect(getIntersectionObserver(element)?.thresholds).toEqual([0.5]);
 * expect(getIntersectionObserver(element)).toBeUndefined(); // 관찰 중지
 */
export const getIntersectionObserver = (element: Element) => {
  return instances.find((observer) => observer.targets.has(element));
};

/**
 * @description 요소와 그 조상 요소 중 관찰 중인 요소의 observer에 교차 상태를 보냅니다.
 *
 * @example
 * mockIntersecting({ type: 'view', element }); // 들어옴
 * mockIntersecting({ type: 'view', element, intersectionRatio: 0.5 }); // 비율 지정
 * mockIntersecting({ type: 'hide', element }); // 나감
 */
export const mockIntersecting = ({
  type,
  element,
  intersectionRatio = type === 'view' ? 1 : 0,
}: {
  type: 'view' | 'hide';
  element: HTMLElement;
  intersectionRatio?: number;
}) => {
  const isIntersecting = type === 'view';
  let current: HTMLElement | null = element;

  while (current != null) {
    const target: HTMLElement = current;
    const observer = getIntersectionObserver(target);

    if (observer != null) {
      const boundingClientRect = target.getBoundingClientRect();

      observer.callback(
        [
          {
            target,
            isIntersecting,
            intersectionRatio,
            boundingClientRect,
            intersectionRect: isIntersecting
              ? boundingClientRect
              : new DOMRect(),
            rootBounds: null,
            time: performance.now(),
          },
        ],
        observer
      );
    }

    current = current.parentElement;
  }
};
