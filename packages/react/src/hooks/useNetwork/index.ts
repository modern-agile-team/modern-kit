import { noop } from '@modern-kit/utils';
import { useSyncExternalStore } from 'react';
import { useEventListener } from '../useEventListener';

interface UseNetworkOptions {
  onlineAction?: (event: Event) => void;
  offlineAction?: (event: Event) => void;
}

const getSnapshot = () => {
  return navigator.onLine;
};

/**
 * @see https://react.dev/reference/react/useSyncExternalStore#adding-support-for-server-rendering
 */
const getServerSnapshot = () => {
  return true;
};

const subscribe = (onStoreChange: () => void) => {
  window.addEventListener('online', onStoreChange);
  window.addEventListener('offline', onStoreChange);

  return () => {
    window.removeEventListener('online', onStoreChange);
    window.removeEventListener('offline', onStoreChange);
  };
};

/**
 * @description 브라우저의 온라인 상태를 반환하고, 온라인 · 오프라인으로 바뀔 때 실행할 콜백을 등록하는 훅입니다.
 *
 * @remarks
 * - 브라우저의 `navigator.onLine` 값을 따릅니다. `true` 여도 인터넷에 실제로 연결됐다는 보장은 없습니다. (공유기에만 연결된 경우 등)
 * - 서버 렌더링과 하이드레이션 중에는 `true` 를 반환하고, 하이드레이션이 끝나면 실제 상태로 바뀝니다.
 *
 * @see https://react.dev/reference/react/useSyncExternalStore#subscribing-to-a-browser-api
 *
 * @param {UseNetworkOptions} [options] - 상태가 바뀔 때 호출할 콜백입니다.
 * @param {(event: Event) => void} [options.onlineAction] - 온라인으로 바뀔 때 호출되는 함수입니다.
 * @param {(event: Event) => void} [options.offlineAction] - 오프라인으로 바뀔 때 호출되는 함수입니다.
 *
 * @returns {boolean} 현재 온라인 상태인지 여부입니다.
 *
 * @example
 * const isOnline = useNetwork({
 *   onlineAction: () => console.log('온라인 상태입니다!'),
 *   offlineAction: () => console.log('오프라인 상태입니다!')
 * });
 */
export function useNetwork({
  onlineAction = noop,
  offlineAction = noop,
}: UseNetworkOptions = {}): boolean {
  const isOnline = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const windowElement = typeof window !== 'undefined' ? window : null;

  useEventListener(windowElement, 'online', onlineAction);
  useEventListener(windowElement, 'offline', offlineAction);

  return isOnline;
}
