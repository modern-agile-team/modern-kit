# @modern-kit/react

## 3.3.0

### Minor Changes

- [#1175](https://github.com/modern-agile-team/modern-kit/pull/1175) [`226e67d`](https://github.com/modern-agile-team/modern-kit/commit/226e67df342f4e056331a65e8ef6e9c16aa11e87) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useHideKeyboardOnScroll 신규 훅 추가 - @ssi02014

  - `useHideKeyboardOnScroll`: 키보드가 올라온 채로 화면을 위아래로 끌면 키보드를 내리는 훅 추가
    - `data-keep-keyboard` 속성이 있는 요소나 영역은 제외

- [#1175](https://github.com/modern-agile-team/modern-kit/pull/1175) [`226e67d`](https://github.com/modern-agile-team/modern-kit/commit/226e67df342f4e056331a65e8ef6e9c16aa11e87) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useKeyboardStatus 신규 훅 추가 - @ssi02014

  - `useKeyboardStatus`: 모바일(iOS, Android)에서 가상 키보드가 올라오고 내려가는 상태를 추적하는 훅 추가

### Patch Changes

- [#1173](https://github.com/modern-agile-team/modern-kit/pull/1173) [`a2836f1`](https://github.com/modern-agile-team/modern-kit/commit/a2836f1f962d00205ddf941e54db19bdd38512a9) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): debounce leading과 maxWait을 함께 쓸 때 maxWait이 동작하지 않던 문제 수정 - @ssi02014

  - `debounce`: `maxWait`을 첫 호출이 아니라 마지막 실행 기준으로 계산해, 호출이 이어지는 동안 `maxWait`마다 실행
  - `debounce`: `leading`과 `maxWait`을 함께 쓰면 첫 호출을 바로 실행한 뒤 `maxWait`마다 실행
  - `debounce`: `trailing`이 `false`일 때 `flush`는 실행하지 않고 대기 중인 호출을 취소
  - `throttle`: `maxWait`을 `wait`과 같게 준 `debounce`로 단순화
  - `useDebounce` · `useDebouncedState` · `useDebouncedInputValue`: `maxWait` 설명을 바뀐 동작에 맞게 수정

- [#1171](https://github.com/modern-agile-team/modern-kit/pull/1171) [`e3c446f`](https://github.com/modern-agile-team/modern-kit/commit/e3c446f44ca60a00220b95302250f7ef019c94f3) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useIntersectionObserver 콜백이 중복 호출되던 문제 수정 - @ssi02014

  - 교차 상태가 바뀔 때만 `onIntersectStart` · `onIntersectEnd` 호출 (threshold 배열에서 비율이 바뀔 때마다 `onIntersectStart`가 다시 호출되던 문제)
  - `threshold`를 값으로 비교해 인라인 배열로 넘겨도 observer를 다시 만들지 않음
  - 옵션이 바뀌어 같은 요소를 다시 관찰할 때 `onIntersectStart`를 다시 호출하지 않음
  - `calledOnce`로 관찰이 끝난 뒤에는 다시 관찰하지 않음
  - `enabled`를 다시 켰을 때 이미 보이는 요소면 `onIntersectStart` 호출 (기존 동작 유지)

- [#1172](https://github.com/modern-agile-team/modern-kit/pull/1172) [`e34e39b`](https://github.com/modern-agile-team/modern-kit/commit/e34e39b2757001b641b383dad7d0e87d2277b7bb) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useResizeObserver 요소 관찰을 useEffect 대신 ref callback에서 처리 - @ssi02014

  - 요소를 state에 담은 뒤 `useEffect`에서 관찰하던 방식을, callback ref에서 바로 관찰하도록 변경
  - 요소가 연결 · 교체될 때 state 변경으로 생기던 추가 렌더링 제거

- Updated dependencies [[`654bc24`](https://github.com/modern-agile-team/modern-kit/commit/654bc241ccd27fe8939e288fb8b269b3cc61aab4), [`65a1e38`](https://github.com/modern-agile-team/modern-kit/commit/65a1e38469a9d4e536c462a30e42ed990e38fcf3), [`a2836f1`](https://github.com/modern-agile-team/modern-kit/commit/a2836f1f962d00205ddf941e54db19bdd38512a9)]:
  - @modern-kit/utils@3.6.0

## 3.2.0

### Minor Changes

- [#1138](https://github.com/modern-agile-team/modern-kit/pull/1138) [`e292dd2`](https://github.com/modern-agile-team/modern-kit/commit/e292dd22731b3bb7f70c404f2c8e1cb4d04696cd) Thanks [@ssi02014](https://github.com/ssi02014)! - feat: StorageManager/useLocalStorage/useSessionStorage throwOnError 옵션 추가 및 스토리지 훅 공통화 - @ssi02014

- [#1153](https://github.com/modern-agile-team/modern-kit/pull/1153) [`04bff94`](https://github.com/modern-agile-team/modern-kit/commit/04bff948ba7d9a13cff4b6cb7d6bfc2258a68f83) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useEventListener VisualViewport 지원 및 useMediaQuery/useNetwork 개선 - @ssi02014

  - `useEventListener`: `VisualViewport` 를 대상으로 받는 오버로드 추가
  - `useMediaQuery`: `useSyncExternalStore` 로 구독하도록 변경
    - `mediaQueryString` 이 바뀌면 새 쿼리의 결과를 반환하도록 수정
    - 렌더링마다 `matchMedia` 리스너를 다시 등록하던 문제 수정
    - 서버 렌더링·하이드레이션 중에는 `defaultValue` 를 반환
  - `useNetwork`: 리렌더로 바뀐 `onlineAction` / `offlineAction` 이 호출되지 않던 문제 수정

- [#1162](https://github.com/modern-agile-team/modern-kit/pull/1162) [`53cdc8b`](https://github.com/modern-agile-team/modern-kit/commit/53cdc8bf5a845b2a4e01ce6e1d13ccb73f0f37a8) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): clipboard 함수 throwOnError 옵션·Promise 값 지원 및 호환성·에러 처리 개선 - @ssi02014

  - `copyClipboardText`, `copyClipboardImage`: 복사할 값으로 `Promise` 를 받을 수 있습니다. 값을 기다리지 않고 `ClipboardItem` 에 넘겨, 사용자 동작 직후의 복사만 허용하는 Safari 에서도 비동기 값을 복사합니다.
  - 모든 clipboard 함수에 `throwOnError` 옵션을 추가했습니다. `false` 면 실패 시 에러 대신 `null` 을 반환합니다.
  - `copyFallbackClipboardText`: 복사 후 원래 포커스를 되돌리고, iOS 에서 화면이 확대되지 않도록 숨긴 입력란의 글자 크기를 지정합니다.
  - ⚠️ 실패 시 에러를 `클립보드에 복사하는데 실패했습니다. message: ...` 형식으로 감싸서 던지고, 원본 에러(`NotAllowedError` 등)는 `error.cause` 에 담습니다. `console.error` 는 더 이상 출력하지 않습니다.
  - ⚠️ `copyFallbackClipboardText`: `execCommand` 가 `false` 를 반환하면 복사에 실패한 것으로 보고 에러를 던집니다. (이전에는 값을 그대로 반환)
  - ⚠️ `copyClipboardImage`: `toText` 옵션과 이미지를 텍스트로 복사하던 대체 동작을 제거했습니다. `clipboard.write` 를 지원하지 않는 환경에서는 에러를 던지며, 반환 타입이 `Blob | string` 에서 `Blob` 으로 바뀝니다.
  - ⚠️ `readClipboardText`, `readClipboardContents`: 브라우저가 지원하지 않으면 지원하지 않는다는 에러를 던집니다.
  - ⚠️ `@modern-kit/react` `useClipboard`: `copyImage` 의 `toText` 옵션을 제거했습니다. `copyText`, `copyImage` 는 `Promise` 값도 받습니다.

- [#1135](https://github.com/modern-agile-team/modern-kit/pull/1135) [`de3440a`](https://github.com/modern-agile-team/modern-kit/commit/de3440a30052626f1aa982754e2337147a6170b2) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useTimer 신규 훅 추가 - @ssi02014

- [#1137](https://github.com/modern-agile-team/modern-kit/pull/1137) [`1ad6be0`](https://github.com/modern-agile-team/modern-kit/commit/1ad6be0a5f8013e1e5a3ad52f5a439a4abaf8dcd) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useCountdown 훅 추가 - @ssi02014

- [#1154](https://github.com/modern-agile-team/modern-kit/pull/1154) [`b7cdee9`](https://github.com/modern-agile-team/modern-kit/commit/b7cdee93f11febfe61909edf8efc2554a7a3ca1a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useHover pointer event 로 변경 및 useFocus 개선 - @ssi02014

  - ⚠️ `useHover`, `useFocus`: 반환하는 `ref` 를 `RefObject` 에서 callback ref(`RefCallback`)로 변경
    - 처음 렌더 이후에 나타난 요소도 감지합니다.
    - `ref.current` 로 요소에 접근할 수 없습니다.
  - `useHover`
    - ⚠️ `mouseenter` / `mouseleave` 대신 `pointerenter` / `pointerleave` 를 사용하며, 기본으로 마우스 · 펜 입력만 hover 로 처리합니다. (`onEnter` / `onLeave` 인자 타입: `MouseEvent` → `PointerEvent`)
    - `enableTouch` 옵션 추가: 탭하면 hover 상태가 되고 요소 바깥을 누르면 해제됩니다.
    - hover 중에 요소가 DOM 에서 빠지면 `isHovered` 를 `false` 로 되돌립니다.
  - `useFocus`
    - 연결될 때 이미 포커스된 요소(`autoFocus` 등)는 `isFocus` 를 `true` 로 시작합니다.
    - 포커스 중에 요소가 DOM 에서 빠지면 `isFocus` 를 `false` 로 되돌립니다.

- [#1166](https://github.com/modern-agile-team/modern-kit/pull/1166) [`d36f027`](https://github.com/modern-agile-team/modern-kit/commit/d36f0279bd4d129f4cc9c7b6410accca52053817) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useMatchSegments 신규 훅 · Highlight 신규 컴포넌트 추가 - @ssi02014

  - `useMatchSegments`: 텍스트를 검색어와 일치하는 위치에서 잘라, 텍스트 순서대로 `{ text, match }` 조각 배열을 반환하는 훅 추가
    - 여러 검색어(배열) 지원, 긴 검색어 우선 일치, 정규식 특수문자는 글자 그대로 찾음
    - `ignoreCase`(기본 `true`) · `matchAll`(기본 `true`) · `exactMatch`(기본 `false`) 옵션 제공
    - `query` 배열을 렌더링마다 새로 만들어도 검색어가 같으면 같은 배열을 반환
  - `Highlight`: 검색어와 일치하는 부분을 `<mark>`(또는 `as`로 지정한 요소)로 감싸 강조하는 컴포넌트 추가

- [#1157](https://github.com/modern-agile-team/modern-kit/pull/1157) [`90c78bc`](https://github.com/modern-agile-team/modern-kit/commit/90c78bcc8705ac12889a1866f52f5088efa13754) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useFormattedInput 신규 훅 추가 - @ssi02014

  - input 값을 포맷(쉼표, 하이픈 등)해 보여주면서 커서를 입력하던 자리에 유지하는 `useFormattedInput` 훅 추가
  - 형식 문자를 지우면 지운 방향의 옆 글자를 대신 지웁니다. (예: `'1,|500'` 에서 Backspace → `'|500'`)
  - controlled(`value` / `onValueChange`) · uncontrolled(`defaultValue` / `rawValue`) 모두 지원

- [#1152](https://github.com/modern-agile-team/modern-kit/pull/1152) [`6a2ca8b`](https://github.com/modern-agile-team/modern-kit/commit/6a2ca8b935dee1cd59b46ae03d0e5c1c2cc15ad0) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useAsyncEffect AbortSignal 전달 및 usePreservedState 값 변경을 같은 렌더링에 반영 - @ssi02014

  - `useAsyncEffect`: effectCallback 에 `AbortSignal` 을 전달하고, deps 변경·언마운트 시 이전 effect 의 signal 을 abort 합니다. abort 된 뒤 발생한 에러는 무시합니다.
  - `useAsyncEffect`: `deps` 기본값(`[]`)을 제거해 `useEffect` 와 같이 생략하면 렌더링마다 실행됩니다. 마운트 시 한 번만 실행하려면 `[]` 를 전달해야 합니다.
  - `usePreservedState`: 바뀐 값을 추가 렌더링 없이 같은 렌더링에서 반환하도록 수정

- [#1156](https://github.com/modern-agile-team/modern-kit/pull/1156) [`d4e6252`](https://github.com/modern-agile-team/modern-kit/commit/d4e6252ab27da88e55f5b05d62235cf472f628c4) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useScrollLock 개선 및 ScrollLock 컴포넌트 추가 - @ssi02014

  - ⚠️ `useScrollLock`: 인터페이스 변경
    - 옵션: `{ autoLock }` → `{ enabled, target }`
    - 반환값: `{ ref, lock, unlock }` → 없음(`void`). 잠글 요소는 `target` 에 ref 또는 요소를 돌려주는 함수로 전달하고, 잠금 여부는 `enabled` 로 제어합니다.
  - `useScrollLock`
    - 스크롤바가 사라지며 내용이 밀리지 않도록 스크롤바 너비만큼 오른쪽 여백을 더하고, 너비를 `REMOVED_BODY_SCROLL_BAR_SIZE_VAR` CSS 변수로 제공합니다.
    - 잠근 동안 `overscroll-behavior: none` 을 적용합니다.
    - `overflow` / `overscroll-behavior` 를 개별 속성(`-x`, `-y`)으로 저장·복구해, `overflow-y` 만 지정된 요소도 해제 시 원래 값으로 되돌립니다.
    - 같은 대상을 여러 곳에서 잠그면 마지막 잠금이 풀릴 때 원래 스타일로 되돌립니다.
  - `ScrollLock`: 렌더링돼 있는 동안 스크롤을 막는 컴포넌트 추가
  - `REMOVED_BODY_SCROLL_BAR_SIZE_VAR` 상수 export

- [#1155](https://github.com/modern-agile-team/modern-kit/pull/1155) [`693aa9a`](https://github.com/modern-agile-team/modern-kit/commit/693aa9a5a4a42b5020b535530fc266d3792071fd) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useResizeObserver 인터페이스 변경 및 useElementSize 신규 훅 추가 - @ssi02014

  - ⚠️ `useResizeObserver`: 인터페이스 변경
    - 인자: `useResizeObserver(action?)` → `useResizeObserver({ action, box? })` (`action` 필수)
    - 반환값: `{ ref, contentRect }` → `{ ref }`. 크기를 state 로 들고 있지 않아 리사이즈마다 다시 렌더링하지 않습니다. 크기가 필요하면 `useElementSize` 를 사용합니다.
    - `ref` 를 `RefObject` 에서 callback ref 로 변경해, 처음 렌더 이후에 나타난 요소도 관찰합니다.
    - `box` 옵션 추가 (`content-box` · `border-box` · `device-pixel-content-box`)
    - 리렌더로 바뀐 `action` 이 호출되도록 수정
  - `useElementSize`: 요소의 크기(`width`, `height`)를 반환하는 신규 훅 추가

### Patch Changes

- [#1151](https://github.com/modern-agile-team/modern-kit/pull/1151) [`c408211`](https://github.com/modern-agile-team/modern-kit/commit/c4082118ead859a8cfdab9b5e36a138d02baa9e3) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): StrictMode 에서 effect 훅들이 잘못 동작하던 문제 수정 - @ssi02014

  - `useDidUpdateEffect`: StrictMode 에서 마운트 시 effect 가 실행되던 문제 수정
  - `useConditionalEffect`: 렌더링 중 ref 를 변경하지 않도록 수정해, StrictMode 에서 조건 함수에 현재 deps 가 `prevDeps` 로 전달되어 effect 가 실행되지 않던 문제 수정 (`useDeepCompareEffect` 포함)
  - `useOnceEffect`: `effectCallback` 이 반환한 cleanup 함수를 언마운트 시 호출하도록 수정

- Updated dependencies [[`c660aeb`](https://github.com/modern-agile-team/modern-kit/commit/c660aeb9ed28a30bda034930cc0bf8198813ca7d), [`e292dd2`](https://github.com/modern-agile-team/modern-kit/commit/e292dd22731b3bb7f70c404f2c8e1cb4d04696cd), [`53cdc8b`](https://github.com/modern-agile-team/modern-kit/commit/53cdc8bf5a845b2a4e01ce6e1d13ccb73f0f37a8), [`888d502`](https://github.com/modern-agile-team/modern-kit/commit/888d5025e45ef0af9c5038233894db1170afe987), [`f1a4ac9`](https://github.com/modern-agile-team/modern-kit/commit/f1a4ac9847a56d3d9c28c903dd613aa21b122547), [`5eddd32`](https://github.com/modern-agile-team/modern-kit/commit/5eddd32525e67b979c50935f74a082da7c4198c8), [`b4f9902`](https://github.com/modern-agile-team/modern-kit/commit/b4f9902310e01beb45ec79d191fff2fded298118)]:
  - @modern-kit/utils@3.5.0

## 3.1.1

### Patch Changes

- [#1122](https://github.com/modern-agile-team/modern-kit/pull/1122) [`533e73d`](https://github.com/modern-agile-team/modern-kit/commit/533e73d87d3570d77e69a4b7548fac5b09b7c280) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: yarn catalog 적용 - @ssi02014
- Updated dependencies [[`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`533e73d`](https://github.com/modern-agile-team/modern-kit/commit/533e73d87d3570d77e69a4b7548fac5b09b7c280), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b), [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b)]:
  - @modern-kit/utils@3.4.0

## 3.1.0

### Minor Changes

- [#1087](https://github.com/modern-agile-team/modern-kit/pull/1087) [`7f0b2ea`](https://github.com/modern-agile-team/modern-kit/commit/7f0b2eab8fb8bae3fc1790002f08c2f57355ed0b) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: rolldown 적용 - @ssi02014

### Patch Changes

- Updated dependencies [[`7f0b2ea`](https://github.com/modern-agile-team/modern-kit/commit/7f0b2eab8fb8bae3fc1790002f08c2f57355ed0b)]:
  - @modern-kit/utils@3.2.0

## 3.0.1

### Patch Changes

- [#1072](https://github.com/modern-agile-team/modern-kit/pull/1072) [`3aa58d6`](https://github.com/modern-agile-team/modern-kit/commit/3aa58d652eca6dfec10d0146f9c9d9e25d4bf490) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useBlockMultipleAsyncCalls 로직 개선 - @ssi02014

- Updated dependencies [[`3aa58d6`](https://github.com/modern-agile-team/modern-kit/commit/3aa58d652eca6dfec10d0146f9c9d9e25d4bf490)]:
  - @modern-kit/utils@3.1.0

## 3.0.0

### Major Changes

- [#1068](https://github.com/modern-agile-team/modern-kit/pull/1068) [`8c44ed1`](https://github.com/modern-agile-team/modern-kit/commit/8c44ed1932d16aeee8d4dfc38670d7ce60198421) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useBlockMultipleAsyncCalls 로직 개선 - @ssi02014

### Patch Changes

- Updated dependencies [[`8c44ed1`](https://github.com/modern-agile-team/modern-kit/commit/8c44ed1932d16aeee8d4dfc38670d7ce60198421)]:
  - @modern-kit/utils@3.0.0

## 2.9.1

### Patch Changes

- [#1056](https://github.com/modern-agile-team/modern-kit/pull/1056) [`ad32ae4`](https://github.com/modern-agile-team/modern-kit/commit/ad32ae452da53f612fa41355a4ac9935b86967f6) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useBlockMultipleAsyncCalls 로직 개선 - @ssi02014

- Updated dependencies [[`ad32ae4`](https://github.com/modern-agile-team/modern-kit/commit/ad32ae452da53f612fa41355a4ac9935b86967f6)]:
  - @modern-kit/utils@2.8.0

## 2.9.0

### Minor Changes

- [#1027](https://github.com/modern-agile-team/modern-kit/pull/1027) [`4976c32`](https://github.com/modern-agile-team/modern-kit/commit/4976c32569c64a90846c21e7ff0f719189a6dd36) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): usePreventBrowserScrollRestoration 신규 훅 추가 - @ssi02014

- [#1027](https://github.com/modern-agile-team/modern-kit/pull/1027) [`4976c32`](https://github.com/modern-agile-team/modern-kit/commit/4976c32569c64a90846c21e7ff0f719189a6dd36) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useScrollRestoration 신규 훅 추가 - @rhehfl

- [#1040](https://github.com/modern-agile-team/modern-kit/pull/1040) [`568617e`](https://github.com/modern-agile-team/modern-kit/commit/568617e1e56328e171ec3d11f10de4fed3d598c5) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useGeolocation 신규 훅 추가 - @ssi02014

## 2.8.0

### Minor Changes

- [#1003](https://github.com/modern-agile-team/modern-kit/pull/1003) [`8741be1`](https://github.com/modern-agile-team/modern-kit/commit/8741be15942d5bc03bedc1524f491ecf92f133ea) Thanks [@ssi02014](https://github.com/ssi02014)! - feact(react): useDeepCompareEffect 신규 훅 추가 - @ssi02014

- [#983](https://github.com/modern-agile-team/modern-kit/pull/983) [`006fbeb`](https://github.com/modern-agile-team/modern-kit/commit/006fbeb62500378c6f244e4c098b4708437f91a3) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useWindowSize hydration 이슈 및 코드 개선 - @ssi02014

- [#978](https://github.com/modern-agile-team/modern-kit/pull/978) [`ef0682c`](https://github.com/modern-agile-team/modern-kit/commit/ef0682cb597ee7103d061d6e5a11375617b2f3f6) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useDidUpdate -> useDidUpdateEffect 네이밍 변경 - @ssi02014

- [#983](https://github.com/modern-agile-team/modern-kit/pull/983) [`006fbeb`](https://github.com/modern-agile-team/modern-kit/commit/006fbeb62500378c6f244e4c098b4708437f91a3) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): 과도한 추상화 훅 제거 - @ssi02014

- [#1003](https://github.com/modern-agile-team/modern-kit/pull/1003) [`8741be1`](https://github.com/modern-agile-team/modern-kit/commit/8741be15942d5bc03bedc1524f491ecf92f133ea) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useOnceEffect 신규 훅 추가 - @ssi02014

- [#1003](https://github.com/modern-agile-team/modern-kit/pull/1003) [`8741be1`](https://github.com/modern-agile-team/modern-kit/commit/8741be15942d5bc03bedc1524f491ecf92f133ea) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useConditionalEffect 신규 훅 추가 - @ssi02014

## 2.7.1

### Patch Changes

- [#973](https://github.com/modern-agile-team/modern-kit/pull/973) [`3073d3a`](https://github.com/modern-agile-team/modern-kit/commit/3073d3a597519c71929191504e2988f8715cad54) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useHistoryState 개편 - @ssi02014

## 2.7.0

### Minor Changes

- [#966](https://github.com/modern-agile-team/modern-kit/pull/966) [`40861f6`](https://github.com/modern-agile-team/modern-kit/commit/40861f6da24964a1afc2c4996229a8d88d8d759c) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useIdle 신규 훅 추가 - @ssi02014

### Patch Changes

- [#965](https://github.com/modern-agile-team/modern-kit/pull/965) [`3561cf3`](https://github.com/modern-agile-team/modern-kit/commit/3561cf3f503e06e6add94ab5e68906ab2c5363f0) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useStepState storageManager 위치 변경 - @ssi02014

- Updated dependencies [[`8ef2d9a`](https://github.com/modern-agile-team/modern-kit/commit/8ef2d9ab349ea5ce7f26fc1468e3d74eaf145a30), [`8ef2d9a`](https://github.com/modern-agile-team/modern-kit/commit/8ef2d9ab349ea5ce7f26fc1468e3d74eaf145a30), [`8ef2d9a`](https://github.com/modern-agile-team/modern-kit/commit/8ef2d9ab349ea5ce7f26fc1468e3d74eaf145a30), [`8ef2d9a`](https://github.com/modern-agile-team/modern-kit/commit/8ef2d9ab349ea5ce7f26fc1468e3d74eaf145a30), [`1ba6e57`](https://github.com/modern-agile-team/modern-kit/commit/1ba6e5732ab621f4c52a19e1030b14d93c3d139d)]:
  - @modern-kit/utils@2.7.0

## 2.6.1

### Patch Changes

- [#951](https://github.com/modern-agile-team/modern-kit/pull/951) [`7491591`](https://github.com/modern-agile-team/modern-kit/commit/7491591b3a08847e5c16001dbdafec43a2475334) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useControllableState 타입 수정 - @ssi02014

## 2.6.0

### Minor Changes

- [#934](https://github.com/modern-agile-team/modern-kit/pull/934) [`4cb35f3`](https://github.com/modern-agile-team/modern-kit/commit/4cb35f3d7a328f70129893f1c0fb9e5c58835d03) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useSafeContext 신규 훅 추가 - @ssi02014

- [#945](https://github.com/modern-agile-team/modern-kit/pull/945) [`258f019`](https://github.com/modern-agile-team/modern-kit/commit/258f0198a1fe69e7f1214161fb758e8e3b844bcc) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useInputState validate 옵션 추가 - @ssi02014

- [#950](https://github.com/modern-agile-team/modern-kit/pull/950) [`a8f09b7`](https://github.com/modern-agile-team/modern-kit/commit/a8f09b7bcc3126bd4a0c0fd8b9d609faa8843d74) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useControllableState 신규 훅 추가 - @ssi02014

### Patch Changes

- Updated dependencies [[`03b4c9d`](https://github.com/modern-agile-team/modern-kit/commit/03b4c9d8869b35c41aa020b67042cff41f026979), [`c703587`](https://github.com/modern-agile-team/modern-kit/commit/c703587ee3b71d93a073371bdb8121fe0a38fd6a), [`794515b`](https://github.com/modern-agile-team/modern-kit/commit/794515ba521f04f79e99756b566ee427756f9eac)]:
  - @modern-kit/utils@2.6.0

## 2.5.1

### Patch Changes

- Updated dependencies [[`9da0e09`](https://github.com/modern-agile-team/modern-kit/commit/9da0e090149256ab7975cd1b404f790073102b22), [`9da0e09`](https://github.com/modern-agile-team/modern-kit/commit/9da0e090149256ab7975cd1b404f790073102b22), [`9da0e09`](https://github.com/modern-agile-team/modern-kit/commit/9da0e090149256ab7975cd1b404f790073102b22), [`9da0e09`](https://github.com/modern-agile-team/modern-kit/commit/9da0e090149256ab7975cd1b404f790073102b22), [`bc9261e`](https://github.com/modern-agile-team/modern-kit/commit/bc9261ef6e83bc25b2d035f0ae80cf2e3b0e43f3), [`bc9261e`](https://github.com/modern-agile-team/modern-kit/commit/bc9261ef6e83bc25b2d035f0ae80cf2e3b0e43f3)]:
  - @modern-kit/utils@2.5.0

## 2.5.0

### Minor Changes

- [#912](https://github.com/modern-agile-team/modern-kit/pull/912) [`5be6084`](https://github.com/modern-agile-team/modern-kit/commit/5be6084e26d6cbc0c37d0937ff8d9b462b9d4cd1) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useVisibilityChange enabled 옵션 추가 - @ssi02014

- [#915](https://github.com/modern-agile-team/modern-kit/pull/915) [`98623e0`](https://github.com/modern-agile-team/modern-kit/commit/98623e01f4afbc401577df4512b1aa2a2dc62a72) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useLocalStorage visibilityChange 옵션 추가 - @ssi02014

- [#903](https://github.com/modern-agile-team/modern-kit/pull/903) [`132f2df`](https://github.com/modern-agile-team/modern-kit/commit/132f2df6e474a209087b49f24b05b3fe54309dd2) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): lodash 제거 및 debounce/throttle @modern-kit/utils 에서 사용 - @ssi02014

### Patch Changes

- [#899](https://github.com/modern-agile-team/modern-kit/pull/899) [`2130768`](https://github.com/modern-agile-team/modern-kit/commit/21307681a51bfdf1ed25daf2c8e9ca117fe0138c) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: useStateWithHistory 커스텀 훅 의존성 배열 수정 - @ssi02014

- [#911](https://github.com/modern-agile-team/modern-kit/pull/911) [`72a31f1`](https://github.com/modern-agile-team/modern-kit/commit/72a31f12a3feecb259bac0d6d0d9d50d28135619) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): debounce 관련 훅 타입 및 주석 개선 - @ssi02014

- [#903](https://github.com/modern-agile-team/modern-kit/pull/903) [`132f2df`](https://github.com/modern-agile-team/modern-kit/commit/132f2df6e474a209087b49f24b05b3fe54309dd2) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: useStateWithHistory 의존성 배열 값 수정 - @ssi02014

- Updated dependencies [[`132f2df`](https://github.com/modern-agile-team/modern-kit/commit/132f2df6e474a209087b49f24b05b3fe54309dd2)]:
  - @modern-kit/utils@2.4.0

## 2.4.0

### Minor Changes

- [#871](https://github.com/modern-agile-team/modern-kit/pull/871) [`ac1fbbb`](https://github.com/modern-agile-team/modern-kit/commit/ac1fbbba1c41a0445a420bc48776f1aeac06b3cc) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): mergeEventHandlers 추가 - @ssi02014

- [#874](https://github.com/modern-agile-team/modern-kit/pull/874) [`b1c142a`](https://github.com/modern-agile-team/modern-kit/commit/b1c142a76dc184e69dca5e3af97e02461c35f24a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useManualTimeout 신규 훅 추가 - @ssi02014

## 2.3.0

### Minor Changes

- [#865](https://github.com/modern-agile-team/modern-kit/pull/865) [`f896963`](https://github.com/modern-agile-team/modern-kit/commit/f896963f7f1c19a7efc40289e0ba73353e481210) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useStateWithHistory 신규 훅 추가 - @ssi02014

- [#864](https://github.com/modern-agile-team/modern-kit/pull/864) [`897fb9f`](https://github.com/modern-agile-team/modern-kit/commit/897fb9ff8a86c9f02264bbe69339de98f03b1ba8) Thanks [@ssi02014](https://github.com/ssi02014)! - feat: add script to replace workspace versions - @ssi02014

### Patch Changes

- Updated dependencies [[`c88d511`](https://github.com/modern-agile-team/modern-kit/commit/c88d5116961e468b887ef3569eb796fd588f732e)]:
  - @modern-kit/utils@2.3.1

## 2.2.3

### Patch Changes

- [#856](https://github.com/modern-agile-team/modern-kit/pull/856) [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useDebounce 버그 수정 - @ssi02014

- Updated dependencies [[`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20), [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20), [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20), [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20), [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20)]:
  - @modern-kit/utils@2.3.0

## 2.2.2

### Patch Changes

- [#849](https://github.com/modern-agile-team/modern-kit/pull/849) [`c577c26`](https://github.com/modern-agile-team/modern-kit/commit/c577c267905023a19e1a7d7421d90288f2701c6d) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useDebouncedInputValue initialValue 옵션 추가 및 onClear 함수 추가 - @ssi02014

## 2.2.1

### Patch Changes

- [#845](https://github.com/modern-agile-team/modern-kit/pull/845) [`9c979b8`](https://github.com/modern-agile-team/modern-kit/commit/9c979b8c6a2a853789fa8145f868f545fb7182ba) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useDebouncedInputValue 옵션 개선 - @ssi02014

- [#845](https://github.com/modern-agile-team/modern-kit/pull/845) [`9c979b8`](https://github.com/modern-agile-team/modern-kit/commit/9c979b8c6a2a853789fa8145f868f545fb7182ba) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useDebouncedInputValue initialValue prop 추가 및 onClear 함수 추가 - @ssi02014

## 2.2.0

### Minor Changes

- [#808](https://github.com/modern-agile-team/modern-kit/pull/808) [`1181db8`](https://github.com/modern-agile-team/modern-kit/commit/1181db88c9642582bfa26427738ca14d4bb79e00) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useIsClient 신규 후 추가 - @ssi02014

- [#836](https://github.com/modern-agile-team/modern-kit/pull/836) [`08ca2a8`](https://github.com/modern-agile-team/modern-kit/commit/08ca2a88ce7b37365c1993224cc96005acfdd89d) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useScrollEvent 훅 추가 - @ssi02014

- [#801](https://github.com/modern-agile-team/modern-kit/pull/801) [`24cd332`](https://github.com/modern-agile-team/modern-kit/commit/24cd332c4f029754c5d0bd7bd70475d992a81b38) Thanks [@rhehfl](https://github.com/rhehfl)! - feat(react): useCallbackOnce 신규 훅 추가 - @rhehfl

- [#810](https://github.com/modern-agile-team/modern-kit/pull/810) [`519804c`](https://github.com/modern-agile-team/modern-kit/commit/519804cbacd84367051341508da087fae4ec5621) Thanks [@zzzRYT](https://github.com/zzzRYT)! - feat(react): useInputState 신규 훅 추가 - @zzzRYT

### Patch Changes

- Updated dependencies [[`f990cc2`](https://github.com/modern-agile-team/modern-kit/commit/f990cc209c74701e6ec17f187efd3986c71029af), [`6ef1107`](https://github.com/modern-agile-team/modern-kit/commit/6ef1107dc96b046f1f20ab11bd45850d3427fa6a), [`f263b20`](https://github.com/modern-agile-team/modern-kit/commit/f263b207b3153b1961ee6ede81a183c14523f3d7), [`a758f05`](https://github.com/modern-agile-team/modern-kit/commit/a758f05505faebc1a5309a7a751600092821bdaa), [`f263b20`](https://github.com/modern-agile-team/modern-kit/commit/f263b207b3153b1961ee6ede81a183c14523f3d7)]:
  - @modern-kit/utils@2.2.0

## 2.1.0

### Minor Changes

- [#716](https://github.com/modern-agile-team/modern-kit/pull/716) [`1718064`](https://github.com/modern-agile-team/modern-kit/commit/1718064cc42618bc02338128e61f5dbdaa3eceb0) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): Delay 컴포넌트 추가 - @ssi02014

- [#738](https://github.com/modern-agile-team/modern-kit/pull/738) [`3cb3572`](https://github.com/modern-agile-team/modern-kit/commit/3cb35727b679ba8528a4e4e559583c83d088b2e8) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useArrayState 신규 훅 추가 - @ssi02014

- [#792](https://github.com/modern-agile-team/modern-kit/pull/792) [`cded639`](https://github.com/modern-agile-team/modern-kit/commit/cded639827fe4cfce22b62ea0319e308bc407e92) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useComputedStyleObserver 신규 훅 추가 - @ssi02014

- [#790](https://github.com/modern-agile-team/modern-kit/pull/790) [`2bd2da3`](https://github.com/modern-agile-team/modern-kit/commit/2bd2da3b9883d1ea863970454c6082af5c2e27fb) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useDropZone 신규 훅 추가 - @ssi02014

- [#743](https://github.com/modern-agile-team/modern-kit/pull/743) [`078ffae`](https://github.com/modern-agile-team/modern-kit/commit/078ffaeb25721311202121c99010d9f3fc4e879b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): remove useUserAgent - @ssi02014

- [#759](https://github.com/modern-agile-team/modern-kit/pull/759) [`47d489e`](https://github.com/modern-agile-team/modern-kit/commit/47d489e5c180607b1403b8a4d4807535ef45dc0d) Thanks [@dngur9801](https://github.com/dngur9801)! - feat(react): useDidUpdate 신규 훅 추가 - @dngur9801

- [#764](https://github.com/modern-agile-team/modern-kit/pull/764) [`77f5fbc`](https://github.com/modern-agile-team/modern-kit/commit/77f5fbc2287ea96ee470595a3b9f46f4edffa19a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): EventExtender 신규 컴포넌트 추가 - @ssi02014

- [#706](https://github.com/modern-agile-team/modern-kit/pull/706) [`7574f89`](https://github.com/modern-agile-team/modern-kit/commit/7574f894e7cbad5fe2bc0bab634dbd41ced73d68) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: update react/utils build setting - @ssi02014

### Patch Changes

- [#710](https://github.com/modern-agile-team/modern-kit/pull/710) [`2ab42b6`](https://github.com/modern-agile-team/modern-kit/commit/2ab42b6e6bfb5ec90948100aa5c084cbfc1d2ea3) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): ClientGate, IfElse, When, Mounted 인터페이스 개선 - @ssi02014

- [#777](https://github.com/modern-agile-team/modern-kit/pull/777) [`d5a833b`](https://github.com/modern-agile-team/modern-kit/commit/d5a833b546762117b9a68dcc26b2702e24d14ed3) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useIntersectionObserver isIntersecting prop 추가 - @ssi02014

## 2.0.0

### Major Changes

- [#693](https://github.com/modern-agile-team/modern-kit/pull/693) [`d86d4d0`](https://github.com/modern-agile-team/modern-kit/commit/d86d4d0c7ed83a9dae649e03356732c8ea6e80d5) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: @modern-kit/react SubPath 제공 - @ssi0214

### Patch Changes

- Updated dependencies [[`360e4a4`](https://github.com/modern-agile-team/modern-kit/commit/360e4a4154ebc30dbce033b74bf6d5eb664491b3)]:
  - @modern-kit/utils@2.0.0

## 1.27.7

### Patch Changes

- [#688](https://github.com/modern-agile-team/modern-kit/pull/688) [`f91b55c`](https://github.com/modern-agile-team/modern-kit/commit/f91b55cc8cdf78fde337c838dcd6558970cbaa25) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): dist exports 추가하여 SubPath 동작 개선 - @ssi02014

## 1.27.6

### Patch Changes

- [#686](https://github.com/modern-agile-team/modern-kit/pull/686) [`6405c00`](https://github.com/modern-agile-team/modern-kit/commit/6405c00006bc75e3220d0a950316f27f88585796) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): rollup setting 수정 - @ssi02014

## 1.27.5

### Patch Changes

- [#684](https://github.com/modern-agile-team/modern-kit/pull/684) [`5add6d9`](https://github.com/modern-agile-team/modern-kit/commit/5add6d940a902397ec5048a7251659ba7068147b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): package.json 및 build utils 변경 - @ssi02014

## 1.27.4

### Patch Changes

- [#682](https://github.com/modern-agile-team/modern-kit/pull/682) [`780be1b`](https://github.com/modern-agile-team/modern-kit/commit/780be1b52fce718cf81e9968bf4334293b994330) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): package.json dependencies - @ssi02014

## 1.27.3

### Patch Changes

- [#678](https://github.com/modern-agile-team/modern-kit/pull/678) [`8a6494b`](https://github.com/modern-agile-team/modern-kit/commit/8a6494b4d782e1c845e5617505cace5641466a07) Thanks [@ssi02014](https://github.com/ssi02014)! - chore(react): subPath 임시 적용 - @ssi02014

## 1.27.2

### Patch Changes

- [#677](https://github.com/modern-agile-team/modern-kit/pull/677) [`41a4223`](https://github.com/modern-agile-team/modern-kit/commit/41a42238f4f700f5c2531fb4627a740cb7119b15) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): SwitchCase 하위 타입스크립트/리액트 버전 타입 호환성을 위해 반환 타입 수정 - @ssi02014

## 1.27.1

### Patch Changes

- [#650](https://github.com/modern-agile-team/modern-kit/pull/650) [`b655d00`](https://github.com/modern-agile-team/modern-kit/commit/b655d00df66232d40a1005da35969dbaab281c8e) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: react/utils modern-kit/types 의존성 제거 - @ssi02014

## 1.27.0

### Minor Changes

- [#628](https://github.com/modern-agile-team/modern-kit/pull/628) [`52131b7`](https://github.com/modern-agile-team/modern-kit/commit/52131b788c304a7955dee27bf170a4a723a6d5a7) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useBlockMultipleClick -> useBlockMultipleAsyncCalls 네이밍 변경 - @ssi02014

- [#627](https://github.com/modern-agile-team/modern-kit/pull/627) [`d7ad2bc`](https://github.com/modern-agile-team/modern-kit/commit/d7ad2bc7c6fb794ebf9884e1b5191d409e1c2094) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useAsyncEffect 신규 훅 추가 - @ssi02014

- [#615](https://github.com/modern-agile-team/modern-kit/pull/615) [`fa2db96`](https://github.com/modern-agile-team/modern-kit/commit/fa2db96b33427940aac77d36a06163f6ad60339c) Thanks [@Collection50](https://github.com/Collection50)! - feat(react): useDependencyTimeout 구현 - @Collection50

- [#635](https://github.com/modern-agile-team/modern-kit/pull/635) [`c1120fc`](https://github.com/modern-agile-team/modern-kit/commit/c1120fc7037c68f7bd00b9af895e59f468167d1b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useOutsidePointerDown 훅 excludeRefs 신규 props 추가 - @ssi02014

- [#626](https://github.com/modern-agile-team/modern-kit/pull/626) [`889289c`](https://github.com/modern-agile-team/modern-kit/commit/889289c6cd40c0eb95526b336d52c6773881ec40) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useAsyncPreservedCallback 불 필요한 훅 제거 및 peerDependencies 업데이트 - @ssi02014

## 1.26.0

### Minor Changes

- [#623](https://github.com/modern-agile-team/modern-kit/pull/623) [`8fba1a6`](https://github.com/modern-agile-team/modern-kit/commit/8fba1a613248418556ab0f38bf4406255787b2ba) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): OutsidePointerDownHandler 다형성 및 컴포넌트 합성 기능 추가 - @ssi02014

### Patch Changes

- [#622](https://github.com/modern-agile-team/modern-kit/pull/622) [`eb5e4d6`](https://github.com/modern-agile-team/modern-kit/commit/eb5e4d63b9f40721530e849c6cebbe3b02099377) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): SwithCase 인터페이스 개선 - @ssi02014

- [#613](https://github.com/modern-agile-team/modern-kit/pull/613) [`acc099f`](https://github.com/modern-agile-team/modern-kit/commit/acc099f4a72ea354e4c31121b72d74906738c570) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): inView 타입 수정 - @ssi02014

## 1.25.0

### Minor Changes

- [#601](https://github.com/modern-agile-team/modern-kit/pull/601) [`ad1ab11`](https://github.com/modern-agile-team/modern-kit/commit/ad1ab112d757751c149d5b636bfbd9ad83b805f8) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): InView 컴포넌트 Slot 및 polymorphicForwardRef 활용을 통한 다형성 지원 - @ssi02014

- [#602](https://github.com/modern-agile-team/modern-kit/pull/602) [`f373ec5`](https://github.com/modern-agile-team/modern-kit/commit/f373ec51e839a95d7caf7c58cc50550a29b0ebc7) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): InfiniteScroll 컴포넌트 추가 - @ssi02014

- [#604](https://github.com/modern-agile-team/modern-kit/pull/604) [`8ce270c`](https://github.com/modern-agile-team/modern-kit/commit/8ce270c61d44c833c7705032af0788bf4bc48ec6) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useBeforUnload 훅 추가 - @ssi02014

- [#609](https://github.com/modern-agile-team/modern-kit/pull/609) [`7b98712`](https://github.com/modern-agile-team/modern-kit/commit/7b98712b5abd2479c960c8b2cca45f09fea20ecc) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): AspectRatio Slot 및 polymorphicForwardRef 활용을 통한 다형성 지원 - @ssi02014

## 1.24.2

### Patch Changes

- [#590](https://github.com/modern-agile-team/modern-kit/pull/590) [`78c9b28`](https://github.com/modern-agile-team/modern-kit/commit/78c9b28682bdf7cc7a521f8dede57377f1236ab6) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): @modern-kit/utils 의존성 위치 변경 - @ssi02014

## 1.24.1

### Patch Changes

- [#588](https://github.com/modern-agile-team/modern-kit/pull/588) [`29a8a04`](https://github.com/modern-agile-team/modern-kit/commit/29a8a04c6e2300a1aace014eb08ea7777978d866) Thanks [@ssi02014](https://github.com/ssi02014)! - chore(react): lodash-es @types 의존성 위치 변경 - @ssi02014

## 1.24.0

### Minor Changes

- [#587](https://github.com/modern-agile-team/modern-kit/pull/587) [`77f2d1b`](https://github.com/modern-agile-team/modern-kit/commit/77f2d1b91e5c182681673c8bfe536b4c82a326c3) Thanks [@ssi02014](https://github.com/ssi02014)! - chore(react): lodash-es 의존성 위치 변경 - @ssi02014

- [#579](https://github.com/modern-agile-team/modern-kit/pull/579) [`b14a556`](https://github.com/modern-agile-team/modern-kit/commit/b14a55672db9c77874644c1561b4ff6019eb6909) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): AspectRatio Slot 적용 - @ssi0214

### Patch Changes

- [#585](https://github.com/modern-agile-team/modern-kit/pull/585) [`28d3035`](https://github.com/modern-agile-team/modern-kit/commit/28d303518ce91b24ee7d885efb75b47e182beeba) Thanks [@ssi02014](https://github.com/ssi02014)! - refac(react): useLocalStorage/SessionStorage setState 함수 타입 변경 - @ssi02014

- Updated dependencies [[`0de16eb`](https://github.com/modern-agile-team/modern-kit/commit/0de16eb44f645ae3c258b5f80539e22be88cacfd), [`b3d371f`](https://github.com/modern-agile-team/modern-kit/commit/b3d371ffae4779c1377dbdc91f0bd79e058ce8eb), [`5601799`](https://github.com/modern-agile-team/modern-kit/commit/5601799f4a72f0add55b09b3c5ee8bbffa775ddc), [`ca40d96`](https://github.com/modern-agile-team/modern-kit/commit/ca40d96bc213dbf8b6878870ef81c28a32cae7a4), [`1d18dd5`](https://github.com/modern-agile-team/modern-kit/commit/1d18dd5d959bbbf0233796d00bf6bb55d2ce6723)]:
  - @modern-kit/utils@1.23.0

## 1.23.0

### Minor Changes

- [#552](https://github.com/modern-agile-team/modern-kit/pull/552) [`9ec94d0`](https://github.com/modern-agile-team/modern-kit/commit/9ec94d0f15a6245601c4284a4f936e95814a9221) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): Slot 컴포넌트 추가 - @ssi02014

- [#538](https://github.com/modern-agile-team/modern-kit/pull/538) [`c25bbbb`](https://github.com/modern-agile-team/modern-kit/commit/c25bbbbb90de673002b81a658347eed23c18c63e) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(react): ClientGate 컴포넌트 추가 - @Sangminnn

### Patch Changes

- [#550](https://github.com/modern-agile-team/modern-kit/pull/550) [`f1a84c8`](https://github.com/modern-agile-team/modern-kit/commit/f1a84c8a66d0eff0051ae04d4b39ef1989b8f65e) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useNetwork 스펙 변경 - @ssi02014

- [#551](https://github.com/modern-agile-team/modern-kit/pull/551) [`c714508`](https://github.com/modern-agile-team/modern-kit/commit/c7145089f5d56bfcb3d219fd0233edb9ea0c9c99) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useIntersectionObserver 기능 개선 - @ssi02014

## 1.22.0

### Minor Changes

- [#529](https://github.com/modern-agile-team/modern-kit/pull/529) [`e20ac17`](https://github.com/modern-agile-team/modern-kit/commit/e20ac1751d16ab7149154ce2ddf9c3349283ad5f) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useCycleList reset 기능 추가 - @ssi02014

## 1.21.0

### Minor Changes

- [#522](https://github.com/modern-agile-team/modern-kit/pull/522) [`9ff3274`](https://github.com/modern-agile-team/modern-kit/commit/9ff327419f2c749715bd9d25a20c1850b41d340f) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useKeyDown 및 useResizeObserver 로직 개선 - @ssi02014

## 1.20.0

### Minor Changes

- [#497](https://github.com/modern-agile-team/modern-kit/pull/497) [`e277211`](https://github.com/modern-agile-team/modern-kit/commit/e277211c5f586e0553b064fe501cf25cac514651) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(react): useToggleState 훅 추가 - @Sangminnn

- [#510](https://github.com/modern-agile-team/modern-kit/pull/510) [`6561a60`](https://github.com/modern-agile-team/modern-kit/commit/6561a6044e6a77b7d739d0930d5eb94165f11917) Thanks [@99mini](https://github.com/99mini)! - feat(react): useFocus 신규 훅 추가 - @99mini

- [#489](https://github.com/modern-agile-team/modern-kit/pull/489) [`7548153`](https://github.com/modern-agile-team/modern-kit/commit/7548153e59ff3ccc36c97bdc606278ae17249cb9) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useColorScheme 신규 훅 추가 - @ssi02014

### Patch Changes

- [#499](https://github.com/modern-agile-team/modern-kit/pull/499) [`7978fe9`](https://github.com/modern-agile-team/modern-kit/commit/7978fe90deedd30f895117825cfa373793e799b4) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useUserAgent 수정 - @ssi02014

- [#486](https://github.com/modern-agile-team/modern-kit/pull/486) [`878077c`](https://github.com/modern-agile-team/modern-kit/commit/878077c6a4a570640146b64f7798fbd9053ae596) Thanks [@Sangminnn](https://github.com/Sangminnn)! - fix(react): useBlockPromiseMultipleClick isLoading 이슈 해결 - @Sangminnn

- [#501](https://github.com/modern-agile-team/modern-kit/pull/501) [`02f201a`](https://github.com/modern-agile-team/modern-kit/commit/02f201a8a47fc5a2b9f37c95dadfa85834b299c1) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useUserAgent, useHover 수정 - @ssi02014

## 1.19.1

### Patch Changes

- [#479](https://github.com/modern-agile-team/modern-kit/pull/479) [`aa6f860`](https://github.com/modern-agile-team/modern-kit/commit/aa6f86089257956c6e51de4c690c1d5e3385a15a) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: useEventListener ref 대응 추가 - @ssi02014

## 1.19.0

### Minor Changes

- [#476](https://github.com/modern-agile-team/modern-kit/pull/476) [`b0f3cbc`](https://github.com/modern-agile-team/modern-kit/commit/b0f3cbcb9a2a2e805480ddc96186d480dc8c888c) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useEventListenr 신규 훅 추가 - @ssi02014

- [#476](https://github.com/modern-agile-team/modern-kit/pull/476) [`b0f3cbc`](https://github.com/modern-agile-team/modern-kit/commit/b0f3cbcb9a2a2e805480ddc96186d480dc8c888c) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useOnClickOutside -> useOutsidePointerDown 네이밍 변경 (BC) - @ssi02014

## 1.18.0

### Minor Changes

- [#474](https://github.com/modern-agile-team/modern-kit/pull/474) [`894bf95`](https://github.com/modern-agile-team/modern-kit/commit/894bf95b5b9d74fb9d2c00a7df87134c0b5eb134) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useThrottle 훅 추가 - @ssi02014

- [#473](https://github.com/modern-agile-team/modern-kit/pull/473) [`81f69c2`](https://github.com/modern-agile-team/modern-kit/commit/81f69c2b0677381666dcd9745305044fb84aa82e) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useDebouncedState 신규 훅 추가 - @ssi02014

### Patch Changes

- [#469](https://github.com/modern-agile-team/modern-kit/pull/469) [`e150f81`](https://github.com/modern-agile-team/modern-kit/commit/e150f81fd23ebe98bee70f78559f0de7c08f72b1) Thanks [@ssi02014](https://github.com/ssi02014)! - refac(react): storage setState 타입 변경 - @ssi02014

## 1.17.0

### Minor Changes

- [#466](https://github.com/modern-agile-team/modern-kit/pull/466) [`c6c2a5f`](https://github.com/modern-agile-team/modern-kit/commit/c6c2a5f116d4594982b60f40323cd8da4b6cb45a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat: clipboard read 관련 유틸 함수 추가 및 useClipboard 기능 추가 - @ssi02014

### Patch Changes

- [#458](https://github.com/modern-agile-team/modern-kit/pull/458) [`e2f0dab`](https://github.com/modern-agile-team/modern-kit/commit/e2f0dab7ea5aa17cde5241cbf0b0072774749fd3) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useIntersectionObserver 반환 타입 수정 - @ssi02014

## 1.16.0

### Minor Changes

- [#447](https://github.com/modern-agile-team/modern-kit/pull/447) [`1368833`](https://github.com/modern-agile-team/modern-kit/commit/136883321f05746563e6467037a7149e1a17cd2d) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useTimeout, useInterval 개선 - @ssi02014

## 1.15.0

### Minor Changes

- [#440](https://github.com/modern-agile-team/modern-kit/pull/440) [`51e8d74`](https://github.com/modern-agile-team/modern-kit/commit/51e8d74313625ef24cfb02661d24c3637787632c) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useDebouncedInputValue 신규 훅 추가 - @ssi02014

## 1.14.0

### Minor Changes

- [#424](https://github.com/modern-agile-team/modern-kit/pull/424) [`ef34d01`](https://github.com/modern-agile-team/modern-kit/commit/ef34d01fdb694743117df0a39a78980719f63c41) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): AspectRatio 신규 컴포넌트 추가 - @ssi02014

- [#417](https://github.com/modern-agile-team/modern-kit/pull/417) [`5cfc8dd`](https://github.com/modern-agile-team/modern-kit/commit/5cfc8ddced347e89fcb36d1529838788589011b5) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): deepEqual 제거 및 isEqual 추가 - @ssi02014

- [#404](https://github.com/modern-agile-team/modern-kit/pull/404) [`4c41115`](https://github.com/modern-agile-team/modern-kit/commit/4c41115d1f0aae907d6c4f4be74293278f6d711d) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useCounter 함수 추가 - @ssi02014

## 1.13.1

### Patch Changes

- [#381](https://github.com/modern-agile-team/modern-kit/pull/381) [`3c46b27`](https://github.com/modern-agile-team/modern-kit/commit/3c46b2704462e4dab7f41cf18499f57b85bc0cb0) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useScrollTo align 옵션 추가 - @ssi02014

## 1.13.0

### Minor Changes

- [#376](https://github.com/modern-agile-team/modern-kit/pull/376) [`f805877`](https://github.com/modern-agile-team/modern-kit/commit/f8058778b65525ebc4d6cc15395ca0abb5fe3727) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useScrollTo 특정 요소 스크롤 기능 추가 - @ssi02014

- [#351](https://github.com/modern-agile-team/modern-kit/pull/351) [`e9e3bde`](https://github.com/modern-agile-team/modern-kit/commit/e9e3bde01a7437568289ee9e66795fd158728951) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useCycleList 신규 훅 추가 - @ssi02014

- [#355](https://github.com/modern-agile-team/modern-kit/pull/355) [`ec49a21`](https://github.com/modern-agile-team/modern-kit/commit/ec49a21a515b8cebb6709d8e46f4df69f4e7b823) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useTimeout 개선 및 기능 추가 - @ssi02014

- [#364](https://github.com/modern-agile-team/modern-kit/pull/364) [`7d092d6`](https://github.com/modern-agile-team/modern-kit/commit/7d092d68abc97bf9b916c1ef5798d969c97d2f9e) Thanks [@haejunejung](https://github.com/haejunejung)! - feat(react): IfElse 컴포넌트 기능 추가 - @haejunejung

### Patch Changes

- [#349](https://github.com/modern-agile-team/modern-kit/pull/349) [`1c08709`](https://github.com/modern-agile-team/modern-kit/commit/1c087098d8de54caaa1d9a3b16ca35e72809fc82) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useStep의 step의 최소 값과 initialStep의 기본 값을 0으로 수정 - @ssi02014

- [#354](https://github.com/modern-agile-team/modern-kit/pull/354) [`37fa669`](https://github.com/modern-agile-team/modern-kit/commit/37fa669c9515faf3b4e9035aa3d9720c7360dc5b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): usePreservedCallback 최신 함수 보장 이슈 해결 - @ssi02014

## 1.12.0

### Minor Changes

- [#285](https://github.com/modern-agile-team/modern-kit/pull/285) [`d003f21`](https://github.com/modern-agile-team/modern-kit/commit/d003f2147bead771e418ea951c7ab4db4ccf4389) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useWindowScrollTo를 useScrollTo로 개선 - @ssi02014

- [#281](https://github.com/modern-agile-team/modern-kit/pull/281) [`0954125`](https://github.com/modern-agile-team/modern-kit/commit/0954125e60516b83c1a538745b94e42bb08f0293) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useStepState 신규 커스텀 훅 추가 - @ssi02014

- [#322](https://github.com/modern-agile-team/modern-kit/pull/322) [`1559db7`](https://github.com/modern-agile-team/modern-kit/commit/1559db7917215887314b8f0180b3c83ece32e344) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): usePreferredColocScheme 신규 훅 추가 - @ssi02014

### Patch Changes

- [`d668f7f`](https://github.com/modern-agile-team/modern-kit/commit/d668f7fc37a33afd14d9865dc0d574c50684d9c3) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): storage hook initialValue에 usePreservedState 적용 - @ssi02014

- [#305](https://github.com/modern-agile-team/modern-kit/pull/305) [`19f99e4`](https://github.com/modern-agile-team/modern-kit/commit/19f99e49ff80814d6131e279bb80b94d39f0a51b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): 컴포넌트 개선 Iterator, SeparatedIterator - @ssi02014

## 1.11.0

### Minor Changes

- [#268](https://github.com/modern-agile-team/modern-kit/pull/268) [`58d7750`](https://github.com/modern-agile-team/modern-kit/commit/58d7750822359b0d4b9a5f52e2e023296ecbb3d7) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): Iterator 유틸 컴포넌트 추가 - @ssi02014

- [#276](https://github.com/modern-agile-team/modern-kit/pull/276) [`dbbaac5`](https://github.com/modern-agile-team/modern-kit/commit/dbbaac51a662dc943b438a9ccc7a8d960c7b203f) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(react): ClientOnly 컴포넌트 작업 완료 - @Sangminnn

- [#274](https://github.com/modern-agile-team/modern-kit/pull/274) [`08e4eaf`](https://github.com/modern-agile-team/modern-kit/commit/08e4eafa1f3520a16f3c998f4f414cda371dca1b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): SeparatedIterator 신규 컴포넌트 추가 - @ssi02014

### Patch Changes

- [#275](https://github.com/modern-agile-team/modern-kit/pull/275) [`0873718`](https://github.com/modern-agile-team/modern-kit/commit/0873718e6c29d22da30974ae7df2747955b5b676) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useMergeRefs 개선 - @ssi02014

- [`2689590`](https://github.com/modern-agile-team/modern-kit/commit/2689590d1e23256c4d491e095634292a51a88bb0) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): SwitchCase props 좁은 타입으로 변경 - @ssi02014

## 1.10.0

### Minor Changes

- [#253](https://github.com/modern-agile-team/modern-kit/pull/253) [`dcd89c8`](https://github.com/modern-agile-team/modern-kit/commit/dcd89c8fd67dcfee59d484eea26baa7cc4e0a9f4) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useStep 훅 추가 - @ssi02014

- [#264](https://github.com/modern-agile-team/modern-kit/pull/264) [`3557c49`](https://github.com/modern-agile-team/modern-kit/commit/3557c49a161fd4729812801e7196b0dc18249015) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useUserAgent 신규 커스텀 훅 추가 - @ssi0214

### Patch Changes

- [#254](https://github.com/modern-agile-team/modern-kit/pull/254) [`6f8844f`](https://github.com/modern-agile-team/modern-kit/commit/6f8844f2a88893a35b0d986f116cfd70a3496499) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useVhProperty 옵션 및 문서 수정 - @ssi02014

- [#248](https://github.com/modern-agile-team/modern-kit/pull/248) [`3f209e0`](https://github.com/modern-agile-team/modern-kit/commit/3f209e01be9139db20c4d0f362c20512b9c3e4e1) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useIntersectionObserver enabled 옵션 추가 - @ssi02014

## 1.9.0

### Minor Changes

- [#239](https://github.com/modern-agile-team/modern-kit/pull/239) [`16e27d1`](https://github.com/modern-agile-team/modern-kit/commit/16e27d1de225e42ec2a4882cfe7a13c881a53128) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useLocalStorage 신규 훅 추가 - @ssi02014

- [#236](https://github.com/modern-agile-team/modern-kit/pull/236) [`7d875e1`](https://github.com/modern-agile-team/modern-kit/commit/7d875e178d0aae7db2a34feb1d18fa3aeb5b7ff9) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): FallbackLazyImage 신규 컴포넌트 추가 - @ssi02014

- [#246](https://github.com/modern-agile-team/modern-kit/pull/246) [`3992c9b`](https://github.com/modern-agile-team/modern-kit/commit/3992c9b5d628ab93a2e097f941a2ab733861411a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useSessionStorage 신규 훅 추가 - @ssi02014

### Patch Changes

- [#232](https://github.com/modern-agile-team/modern-kit/pull/232) [`c00d281`](https://github.com/modern-agile-team/modern-kit/commit/c00d2811f8d1058e27ad1d660b4c13f7953d6c26) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): LazyImage 내부 스타일 제거 - @ssi02014

## 1.8.0

### Minor Changes

- [#212](https://github.com/modern-agile-team/modern-kit/pull/212) [`b0a08c9`](https://github.com/modern-agile-team/modern-kit/commit/b0a08c9192484dd83e2c4f99d515fdb7212a5ef1) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useScrollLock 신규 컴포넌트 추가 - @ssi02014

- [#225](https://github.com/modern-agile-team/modern-kit/pull/225) [`b680413`](https://github.com/modern-agile-team/modern-kit/commit/b68041325d32aac5e28eaa5d1b20cd873d746ec4) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(react): useVhProperty 훅 추가 완료 - @sangminnn

### Patch Changes

- [#208](https://github.com/modern-agile-team/modern-kit/pull/208) [`822e21c`](https://github.com/modern-agile-team/modern-kit/commit/822e21c4ffa8f95da0b000468d8c056078035220) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useIntersectionObserver 개선 및 InView, LazyImage 수정 - @ssi02014

## 1.7.0

### Minor Changes

- [#186](https://github.com/modern-agile-team/modern-kit/pull/186) [`af930a0`](https://github.com/modern-agile-team/modern-kit/commit/af930a08e104aaed16a38550021ef90ccd010a75) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(react): useMouse 신규 훅 추가 - @Sangminnn

- [#194](https://github.com/modern-agile-team/modern-kit/pull/194) [`e12da88`](https://github.com/modern-agile-team/modern-kit/commit/e12da882a0bd76ba80aaee7ba7c61bbb43a82c3d) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useNetwork 신규 훅 추가 - @ssi02014

## 1.6.0

### Minor Changes

- [#167](https://github.com/modern-agile-team/modern-kit/pull/167) [`e00b236`](https://github.com/modern-agile-team/modern-kit/commit/e00b2361cdefab3365f82c827869ca40fbfca7f7) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(react): useHover 신규 훅 추가 - @Sangminnn

- [#163](https://github.com/modern-agile-team/modern-kit/pull/163) [`28f9877`](https://github.com/modern-agile-team/modern-kit/commit/28f9877a40ae0a18faeb24eebaac69365d1e8863) Thanks [@Collection50](https://github.com/Collection50)! - feat(react): OutsideClick 컴포넌트 구현 - @Collection50

- [#154](https://github.com/modern-agile-team/modern-kit/pull/154) [`589dd5b`](https://github.com/modern-agile-team/modern-kit/commit/589dd5b8dcb30019fcdacbecd7d44ad230fba1e4) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useDocumentTitle 커스텀 훅 추가 - @ssi02014

### Patch Changes

- [#161](https://github.com/modern-agile-team/modern-kit/pull/161) [`fdb918e`](https://github.com/modern-agile-team/modern-kit/commit/fdb918ef3e846d731979687323207e20b03f181a) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): clipboard 관련 함수 네이밍 변경 - @ssi02014

- [#173](https://github.com/modern-agile-team/modern-kit/pull/173) [`04ab39e`](https://github.com/modern-agile-team/modern-kit/commit/04ab39e13be9e19f63d9fe4a277034fa40ba9004) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useInterval enabled 속성 추가 - @ssi02014

- [#178](https://github.com/modern-agile-team/modern-kit/pull/178) [`9958080`](https://github.com/modern-agile-team/modern-kit/commit/995808023df257ca9d9cefbc2f34bd2b465c7377) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useInterval startInterval/stopInterval 함수 추가 - @ssi02014

## 1.5.0

### Minor Changes

- [#134](https://github.com/modern-agile-team/modern-kit/pull/134) [`20e4a45`](https://github.com/modern-agile-team/modern-kit/commit/20e4a45e18d0413db3f01b1ad52ce8b094baae08) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useClipboard 커스텀 훅 추가 - @ssi02014

- [#142](https://github.com/modern-agile-team/modern-kit/pull/142) [`795257d`](https://github.com/modern-agile-team/modern-kit/commit/795257d6c90141aa2c4b48da3f4ce542098701c4) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useKeyDown 커스텀 훅 추가 - @ssi02014

### Patch Changes

- [#133](https://github.com/modern-agile-team/modern-kit/pull/133) [`85aa78d`](https://github.com/modern-agile-team/modern-kit/commit/85aa78d568a87ab0461903a59b9b6c5374266984) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): useWindowScroll named export로 변경

- [#120](https://github.com/modern-agile-team/modern-kit/pull/120) [`76cb6b5`](https://github.com/modern-agile-team/modern-kit/commit/76cb6b5d1cf88f7c50bda81eb948fc0b051edc5a) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: utils의 hasOwnProperty 함수 재활용 및 useAsyncProcessQueue 타입 개선

## 1.4.1

### Patch Changes

- [#112](https://github.com/modern-agile-team/modern-kit/pull/112) [`ef5707f`](https://github.com/modern-agile-team/modern-kit/commit/ef5707f6a96b75bf29a04fdc4eadea34a7d3276e) Thanks [@ssi02014](https://github.com/ssi02014)! - refac: modern-kit refactoring & test coverage 증가

- [#114](https://github.com/modern-agile-team/modern-kit/pull/114) [`bf9bcc2`](https://github.com/modern-agile-team/modern-kit/commit/bf9bcc284a3542cb292696b979092cd97cc18f33) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): formatNumberByUnits, formatNumberCurrency 추가

## 1.4.0

### Minor Changes

- [#111](https://github.com/modern-agile-team/modern-kit/pull/111) [`75e98e7`](https://github.com/modern-agile-team/modern-kit/commit/75e98e72eb6a3980977bcf2d2fbbace63dafc8e4) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useFileReader 훅 추가

- [#102](https://github.com/modern-agile-team/modern-kit/pull/102) [`d6173fb`](https://github.com/modern-agile-team/modern-kit/commit/d6173fbbed943bc84b9baadf20f1345956ff9363) Thanks [@ssi02014](https://github.com/ssi02014)! - feat: SwitchCase Component 추가 및 When fallback props 추가 - #100 61d5df3 @soonki-98

### Patch Changes

- [#106](https://github.com/modern-agile-team/modern-kit/pull/106) [`ef1094d`](https://github.com/modern-agile-team/modern-kit/commit/ef1094d488a7e3dc1efffdc606856909e03aa462) Thanks [@Collection50](https://github.com/Collection50)! - refactor(react): Add fallback default function parammeter and change Condition's type

## 1.3.0

### Minor Changes

- [#87](https://github.com/modern-agile-team/modern-kit/pull/87) [`151bbd7`](https://github.com/modern-agile-team/modern-kit/commit/151bbd7f2258a79c1914ebb941a8cc1e8c404d7a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(react): useBlockDoubleClick 추가 @Sangminnn

### Patch Changes

- [#80](https://github.com/modern-agile-team/modern-kit/pull/80) [`368c30c`](https://github.com/modern-agile-team/modern-kit/commit/368c30c0645c7dc6640ada893ef8d5385819c069) Thanks [@ssi02014](https://github.com/ssi02014)! - refac: eslint react/recomended rule 적용

## 1.2.1

### Patch Changes

- [#74](https://github.com/modern-agile-team/modern-kit/pull/74) [`1193b38`](https://github.com/modern-agile-team/modern-kit/commit/1193b3872763dba0c35a2f4d5b0d43761ea9a4c7) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: test & build env

- [#65](https://github.com/modern-agile-team/modern-kit/pull/65) [`0ea91e2`](https://github.com/modern-agile-team/modern-kit/commit/0ea91e2cd99e21e032d7092bc4457aad8c73d240) Thanks [@ssi02014](https://github.com/ssi02014)! - refac: applied @modern-kit/types Nullable

- [#57](https://github.com/modern-agile-team/modern-kit/pull/57) [`03b3d3b`](https://github.com/modern-agile-team/modern-kit/commit/03b3d3bc9e83be8baf263cd2f1b81ea606f4a596) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: useIntersectionObserver 기능 개선

- [#73](https://github.com/modern-agile-team/modern-kit/pull/73) [`0b58516`](https://github.com/modern-agile-team/modern-kit/commit/0b58516082cacd99eb738559ef955acd655142f6) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: codecov

- [`7176afb`](https://github.com/modern-agile-team/modern-kit/commit/7176afbabdda2f538e3c2278611c482905314096) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: remove unnecessary packages

## 1.2.0

### Minor Changes

- [#42](https://github.com/modern-agile-team/modern-kit/pull/42) [`30eaf83`](https://github.com/modern-agile-team/modern-kit/commit/30eaf83544176fc9e589d0dfaa24cf96afa2713f) Thanks [@ssi02014](https://github.com/ssi02014)! - feat: usePreservedState 추가

## 1.1.1

### Patch Changes

- 961a8aa: refac: ESLint 적용

## 1.1.0

### Minor Changes

- 4bd0e00: Migration Babel to ESBuild

## 1.0.3

### Patch Changes

- 1053a64: fix: useAsyncProcessQueue

## 1.0.2

### Patch Changes

- 443f52b: fix(react): DebounceWrapper

## 1.0.1

### Patch Changes

- ca42d48: fix: ab component

## 0.12.3

### Patch Changes

- 2b03d46: fix: useWindowSize

## 0.12.2

### Patch Changes

- 5042645: fix: useVisibilityChange

## 0.12.1

### Patch Changes

- ad33dc0: fix: useUnmount

## 0.12.0

### Minor Changes

- a9ff36e: fix: useAsyncPreservedCallback
- ca69a40: chore: package.json
