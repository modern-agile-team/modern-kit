import React from 'react';
import {
  useScrollLock,
  type UseScrollLockOptions,
} from '../../hooks/useScrollLock';

export interface ScrollLockProps extends UseScrollLockOptions {
  children?: React.ReactNode;
}

/**
 * @description 렌더링돼 있는 동안 `<body>` 또는 `target` 요소의 스크롤을 막는 컴포넌트입니다.
 *
 * `useScrollLock`을 컴포넌트로 감싼 것으로, 모달·바텀시트처럼 열려 있는 동안만 렌더링되는 UI 안에 둡니다.
 * 닫힘 애니메이션(`AnimatePresence`) 안에 두면 애니메이션이 끝나 화면에서 빠질 때까지 잠금이 유지됩니다.
 *
 * @remarks
 * - 감싸는 요소를 만들지 않고 `children`을 그대로 렌더링합니다.
 * - 잠그는 대상, 스크롤바 보정, 여러 곳에서 동시에 잠글 때의 동작은 `useScrollLock`과 같습니다.
 *
 * @param {ScrollLockProps} props - `ScrollLock` 속성입니다.
 * @param {boolean} [props.enabled=true] - 스크롤을 막을지 여부
 * @param {ScrollLockTarget} [props.target] - 잠글 요소의 ref 또는 요소를 돌려주는 함수. 없으면 `<body>`를 잠급니다.
 * @param {React.ReactNode} [props.children] - 잠금 동안 보여줄 내용
 * @returns {React.JSX.Element} `children`
 *
 * @example
 * // <body> 잠금: 열려 있는 동안만 렌더링
 * function Comp0({ open }: { open: boolean }) {
 *   return (
 *     open && (
 *       <ScrollLock>
 *         <Sheet />
 *       </ScrollLock>
 *     )
 *   );
 * }
 *
 * @example
 * // 요소 잠금: ref 전달하기1 (같은 컴포넌트 내 요소)
 * function Comp1({ open }: { open: boolean }) {
 *   const ref = useRef<HTMLDivElement>(null);
 *
 *   return (
 *     <div ref={ref} style={{ overflowY: 'auto' }}>
 *       {open && (
 *         <ScrollLock target={ref}>
 *           <Menu />
 *         </ScrollLock>
 *       )}
 *     </div>
 *   );
 * }
 *
 * @example
 * // 요소 잠금: ref 전달하기2 (다른 컴포넌트 내 요소)
 * function Comp2({ open, targetRef }: { open: boolean; targetRef: RefObject<HTMLDivElement | null> }) {
 *   return (
 *     open && (
 *       <ScrollLock target={targetRef}>
 *         <Menu />
 *       </ScrollLock>
 *     )
 *   );
 * }
 *
 * @example
 * // 요소 잠금: 선택자로 찾아 잠금
 * function Comp3({ open }: { open: boolean }) {
 *   return (
 *     open && (
 *       <ScrollLock target={() => document.querySelector<HTMLElement>('#main')}>
 *         <Menu />
 *       </ScrollLock>
 *     )
 *   );
 * }
 */
export function ScrollLock({
  enabled = true,
  target,
  children,
}: ScrollLockProps): React.JSX.Element {
  useScrollLock({ enabled, target });

  return <>{children}</>;
}
