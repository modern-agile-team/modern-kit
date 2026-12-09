import { useCallback, useSyncExternalStore } from 'react';

/**
 * @description `useMediaQuery` 훅은 주어진 미디어 쿼리 문자열에 맞춰 현재 viewport가 미디어 쿼리 조건을 만족하는지 여부를 반환합니다.
 *
 * 미디어 쿼리 결과가 바뀌거나 `mediaQueryString` 이 바뀌면 새 결과를 반환합니다.
 *
 * @remarks 서버 렌더링과 하이드레이션 중에는 `defaultValue` 를 반환하고, 하이드레이션이 끝나면 실제 결과로 바뀝니다.
 *
 * @param {string} mediaQueryString - 미디어 쿼리 조건을 나타내는 문자열 (예: '(max-width: 768px)').
 * @param {boolean} [defaultValue=false] - 서버 렌더링처럼 미디어 쿼리 결과를 확인할 수 없는 경우 사용할 기본 값.
 *
 * @returns {boolean} 현재 뷰포트가 주어진 미디어 쿼리 조건을 만족하면 `true`, 만족하지 않으면 `false`를 반환합니다.
 *
 * @example
 * const isBigScreen = useMediaQuery('(min-width: 768px)');
 *
 * isBigScreen; // viewport가 768px 이상이면 true, 768px 이하면 false
 */
export function useMediaQuery(
  mediaQueryString: string,
  defaultValue?: boolean
): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mediaQueryList = window.matchMedia(mediaQueryString);
      mediaQueryList.addEventListener('change', onStoreChange);

      return () => mediaQueryList.removeEventListener('change', onStoreChange);
    },
    [mediaQueryString]
  );

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(mediaQueryString).matches,
    () => defaultValue ?? false
  );
}
