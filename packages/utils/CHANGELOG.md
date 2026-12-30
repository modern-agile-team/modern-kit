# @modern-kit/utils

## 3.6.0

### Minor Changes

- [#1169](https://github.com/modern-agile-team/modern-kit/pull/1169) [`654bc24`](https://github.com/modern-agile-team/modern-kit/commit/654bc241ccd27fe8939e288fb8b269b3cc61aab4) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): getCurrentChromeVersion · getInteractiveWidgetValue · isAndroidWebView 신규 함수 추가 - @ssi02014

  - `getCurrentChromeVersion`: `userAgent`에서 Chrome 메이저 버전을 가져오는 함수 추가
  - `getInteractiveWidgetValue`: viewport 메타 태그에서 `interactive-widget` 값을 가져오는 함수 추가
  - `isAndroidWebView`: `userAgent`로 Android WebView 환경인지 확인하는 함수 추가

- [#1178](https://github.com/modern-agile-team/modern-kit/pull/1178) [`65a1e38`](https://github.com/modern-agile-team/modern-kit/commit/65a1e38469a9d4e536c462a30e42ed990e38fcf3) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): hangul 카테고리 및 신규 함수 추가 - @ssi02014

  - `disassembleSyllable`: 완성형 한글 한 글자를 초성·중성·종성으로 나누는 함수 추가
  - `disassembleHangul`: 한글을 자모 단위로 풀어 쓰는 함수 추가
  - `getChoseong`: 한글 음절을 초성으로 바꾸는 함수 추가
  - `matchesHangul`: 초성 검색과 입력 중인 글자를 지원하는 검색어 포함 여부 확인 함수 추가
  - `pickJosa`: 단어에 어울리는 조사만 골라 반환하는 함수 추가
  - `attachJosa`: 단어 뒤에 어울리는 조사를 붙이는 함수 추가

### Patch Changes

- [#1173](https://github.com/modern-agile-team/modern-kit/pull/1173) [`a2836f1`](https://github.com/modern-agile-team/modern-kit/commit/a2836f1f962d00205ddf941e54db19bdd38512a9) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): debounce leading과 maxWait을 함께 쓸 때 maxWait이 동작하지 않던 문제 수정 - @ssi02014

  - `debounce`: `maxWait`을 첫 호출이 아니라 마지막 실행 기준으로 계산해, 호출이 이어지는 동안 `maxWait`마다 실행
  - `debounce`: `leading`과 `maxWait`을 함께 쓰면 첫 호출을 바로 실행한 뒤 `maxWait`마다 실행
  - `debounce`: `trailing`이 `false`일 때 `flush`는 실행하지 않고 대기 중인 호출을 취소
  - `throttle`: `maxWait`을 `wait`과 같게 준 `debounce`로 단순화
  - `useDebounce` · `useDebouncedState` · `useDebouncedInputValue`: `maxWait` 설명을 바뀐 동작에 맞게 수정

## 3.5.0

### Minor Changes

- [#1159](https://github.com/modern-agile-team/modern-kit/pull/1159) [`c660aeb`](https://github.com/modern-agile-team/modern-kit/commit/c660aeb9ed28a30bda034930cc0bf8198813ca7d) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): formatOrdinal/formatPhoneNumberInput 신규 함수 추가 - @ssi02014

  - `formatOrdinal`: 0 이상의 정수에 영어 서수 접미사(`st`, `nd`, `rd`, `th`)를 붙입니다. (예: `1` → `'1st'`, `11` → `'11th'`)
  - `formatPhoneNumberInput`: 입력 중인 전화번호에 입력한 만큼 하이픈을 붙입니다. (예: `'0101'` → `'010-1'`)

- [#1138](https://github.com/modern-agile-team/modern-kit/pull/1138) [`e292dd2`](https://github.com/modern-agile-team/modern-kit/commit/e292dd22731b3bb7f70c404f2c8e1cb4d04696cd) Thanks [@ssi02014](https://github.com/ssi02014)! - feat: StorageManager/useLocalStorage/useSessionStorage throwOnError 옵션 추가 및 스토리지 훅 공통화 - @ssi02014

- [#1162](https://github.com/modern-agile-team/modern-kit/pull/1162) [`53cdc8b`](https://github.com/modern-agile-team/modern-kit/commit/53cdc8bf5a845b2a4e01ce6e1d13ccb73f0f37a8) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): clipboard 함수 throwOnError 옵션·Promise 값 지원 및 호환성·에러 처리 개선 - @ssi02014

  - `copyClipboardText`, `copyClipboardImage`: 복사할 값으로 `Promise` 를 받을 수 있습니다. 값을 기다리지 않고 `ClipboardItem` 에 넘겨, 사용자 동작 직후의 복사만 허용하는 Safari 에서도 비동기 값을 복사합니다.
  - 모든 clipboard 함수에 `throwOnError` 옵션을 추가했습니다. `false` 면 실패 시 에러 대신 `null` 을 반환합니다.
  - `copyFallbackClipboardText`: 복사 후 원래 포커스를 되돌리고, iOS 에서 화면이 확대되지 않도록 숨긴 입력란의 글자 크기를 지정합니다.
  - ⚠️ 실패 시 에러를 `클립보드에 복사하는데 실패했습니다. message: ...` 형식으로 감싸서 던지고, 원본 에러(`NotAllowedError` 등)는 `error.cause` 에 담습니다. `console.error` 는 더 이상 출력하지 않습니다.
  - ⚠️ `copyFallbackClipboardText`: `execCommand` 가 `false` 를 반환하면 복사에 실패한 것으로 보고 에러를 던집니다. (이전에는 값을 그대로 반환)
  - ⚠️ `copyClipboardImage`: `toText` 옵션과 이미지를 텍스트로 복사하던 대체 동작을 제거했습니다. `clipboard.write` 를 지원하지 않는 환경에서는 에러를 던지며, 반환 타입이 `Blob | string` 에서 `Blob` 으로 바뀝니다.
  - ⚠️ `readClipboardText`, `readClipboardContents`: 브라우저가 지원하지 않으면 지원하지 않는다는 에러를 던집니다.
  - ⚠️ `@modern-kit/react` `useClipboard`: `copyImage` 의 `toText` 옵션을 제거했습니다. `copyText`, `copyImage` 는 `Promise` 값도 받습니다.

- [#1161](https://github.com/modern-agile-team/modern-kit/pull/1161) [`888d502`](https://github.com/modern-agile-team/modern-kit/commit/888d5025e45ef0af9c5038233894db1170afe987) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isIPad/isTablet/getDeviceType 신규 함수 추가 및 getOS/isMobile iPadOS 대응 - @ssi02014

  - `isIPad`: iPad 인지 판별합니다. Mac 과 같은 UA 를 보내는 iPadOS 13+ Safari 도 터치 지원 여부로 판별합니다.
  - `isTablet`: 태블릿인지 판별합니다. Android 데스크톱 사이트 모드의 큰 태블릿도 판별하고, 펼친 폴더블은 제외합니다.
  - `getDeviceType`: 장치 종류(`'phone'` · `'tablet'` · `'desktop'` · `'server'`)를 반환합니다.
  - ⚠️ `getOS`, `isMobile`, `isIOS`: Mac UA 이면서 터치를 지원하는 iPadOS Safari 를 iPad 로 판별합니다. 이 기기에서 `getOS` 는 `'web'` 대신 `'ios'`, `isMobile` · `isIOS` 는 `true` 를 반환합니다.

- [#1160](https://github.com/modern-agile-team/modern-kit/pull/1160) [`f1a4ac9`](https://github.com/modern-agile-team/modern-kit/commit/f1a4ac9847a56d3d9c28c903dd613aa21b122547) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): isEqual Date/RegExp 비교 지원 및 countBy/groupBy 결과를 프로토타입 없는 객체로 변경 - @ssi02014

  - ⚠️ `isEqual`
    - `Date` 는 시각(`getTime()`)으로, `RegExp` 는 `source` · `flags` 로 비교합니다. 이전에는 서로 다른 `Date` / `RegExp` 도 항상 같다고 판단했습니다.
    - `Object.create(null)` 로 만든 객체와 일반 객체를 같은 타입으로 보고 내용을 비교합니다.
    - `isEqual` 을 쓰는 `@modern-kit/react` 의 `usePreservedState`, `useDeepCompareEffect` 도 `Date` / `RegExp` 변경을 감지합니다.
  - ⚠️ `countBy`, `groupBy`
    - 결과 객체를 `Object.create(null)` 로 만들어 `toString`, `constructor`, `__proto__` 같은 키도 안전하게 집계·그룹화합니다. 이전에는 결과가 깨지거나 에러가 발생했습니다.
    - 결과 객체에서 `.hasOwnProperty()` 를 직접 호출하면 에러가 발생합니다. `Object.hasOwn(result, key)` 또는 `key in result` 를 사용하세요.

- [#1158](https://github.com/modern-agile-team/modern-kit/pull/1158) [`5eddd32`](https://github.com/modern-agile-team/modern-kit/commit/5eddd32525e67b979c50935f74a082da7c4198c8) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): formatNumberWithCommas/formatNumberWithUnits/formatPhoneNumber 로직 개선 및 splitByLengths 추가 - @ssi02014

  - ⚠️ `formatNumberWithCommas`
    - 빈 문자열(공백만 있는 문자열 포함)은 `'0'` 대신 `''` 를 반환합니다.
    - `Infinity` / `-Infinity` 는 에러를 던집니다.
  - ⚠️ `formatNumberWithUnits`
    - 먼저 반올림한 뒤 단위를 나눠, `19999.6` 이 `"1만 10,000"` 대신 `"2만"` 으로 포맷됩니다.
    - `units` 를 작은 단위부터 넘기면 결과가 틀리던 문제를 수정했습니다. (정렬 전 `units` 를 사용하던 버그)
    - 반올림한 값이 `0` 이면 `''` 대신 `'0'` 을 반환하고, 빈 문자열은 `''` 를 반환합니다.
    - `commas: false` 에서도 소수점 끝의 0 을 표시하지 않습니다.
    - `formatCurrencyKRWWithUnits` 도 같은 영향을 받습니다. (예: `0` → `'0원'`)
  - ⚠️ `formatPhoneNumber`
    - 마스킹 문자(`*`)를 유지합니다. (예: `'0101234****'` → `'010-1234-****'`)
    - `050` 으로 시작하는 12자리 안심번호를 지원합니다. (`'0504-1234-5678'`)
    - 형식에 맞지 않는 길이(입력 중인 번호, `+82` 국가번호, 너무 긴 번호 등)는 하이픈 없이 숫자와 `*` 만 반환합니다.
  - `splitByLengths`: 문자열을 길이별로 나누는 신규 함수 추가

- [#1163](https://github.com/modern-agile-team/modern-kit/pull/1163) [`b4f9902`](https://github.com/modern-agile-team/modern-kit/commit/b4f9902310e01beb45ec79d191fff2fded298118) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): share 카테고리 및 shareContent/shareFiles 신규 함수 추가 - @ssi02014

  - `shareContent`: 텍스트·URL 을 Web Share API 로 공유하고, 지원하지 않는 환경(데스크톱 등)에서는 클립보드에 복사합니다. 결과는 `'success'` · `'copied'` · `'cancelled'` · `'failed'` 입니다.
  - `shareFiles`: 파일을 Web Share API 로 공유합니다. 지원하지 않는 환경에서는 실패합니다.
  - 사용자가 공유 시트를 닫은 경우(`AbortError`)는 실패가 아니므로 `'cancelled'` 를 반환하고, `throwOnError: false` 면 실패 시 에러 대신 `'failed'` 를 반환합니다.
  - `@modern-kit/utils/share` 서브패스로도 가져올 수 있습니다.

## 3.4.0

### Minor Changes

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): mapEntries 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): forEachObject 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): excludeChars 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): sortKeysDeep 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isEmpty 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): flattenObject 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): unset 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): minBy 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): words 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): sortKeys 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): removeLetters 제거 (excludeChars로 대체) - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): extractLetters 제거 (extractChars로 대체) - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): removeSpecialCharacters 제거 (excludeChars로 대체) - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): max 제거 (array/maxBy로 대체) - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): min 제거 (array/minBy로 대체) - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): excludeNumber 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): extractChars 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): escape, unescape 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): escapeRegExp 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): truncate 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): forEachAsync 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): maxBy 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): keyBy 추가 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): reduceObject 추가 - @ssi02014

### Patch Changes

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): isPlainObject 순수 객체 판별 로직 개선 - @ssi02014

- [#1121](https://github.com/modern-agile-team/modern-kit/pull/1121) [`5529fb4`](https://github.com/modern-agile-team/modern-kit/commit/5529fb49a09bf842b8ecbd6c57432234cfab0a7b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): cloneDeep 클래스 인스턴스·Error 프로토타입 유지 및 복사 불가 객체 대응 - @ssi02014

- [#1122](https://github.com/modern-agile-team/modern-kit/pull/1122) [`533e73d`](https://github.com/modern-agile-team/modern-kit/commit/533e73d87d3570d77e69a4b7548fac5b09b7c280) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: yarn catalog 적용 - @ssi02014

## 3.3.0

### Minor Changes

- [#1095](https://github.com/modern-agile-team/modern-kit/pull/1095) [`2783bf6`](https://github.com/modern-agile-team/modern-kit/commit/2783bf6c01e2af49548a262f392b3c577b1f8083) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): toPairs, fromPairs 추가 - @ssi02014

### Patch Changes

- [#1099](https://github.com/modern-agile-team/modern-kit/pull/1099) [`c61a4b8`](https://github.com/modern-agile-team/modern-kit/commit/c61a4b8490b025987cf7ac164323e9e839263f1d) Thanks [@electrohyun](https://github.com/electrohyun)! - fix(utils): size, getDateRange 배럴 export 누락 수정 - @electrohyun

- [#1095](https://github.com/modern-agile-team/modern-kit/pull/1095) [`2783bf6`](https://github.com/modern-agile-team/modern-kit/commit/2783bf6c01e2af49548a262f392b3c577b1f8083) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): retry 기본 옵션 추가 - @ssi02014

## 3.2.0

### Minor Changes

- [#1087](https://github.com/modern-agile-team/modern-kit/pull/1087) [`7f0b2ea`](https://github.com/modern-agile-team/modern-kit/commit/7f0b2eab8fb8bae3fc1790002f08c2f57355ed0b) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: rolldown 적용 - @ssi02014

## 3.1.0

### Minor Changes

- [#1072](https://github.com/modern-agile-team/modern-kit/pull/1072) [`3aa58d6`](https://github.com/modern-agile-team/modern-kit/commit/3aa58d652eca6dfec10d0146f9c9d9e25d4bf490) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): createSingleRequest 함수 추가 - @ssi02014

## 3.0.0

### Major Changes

- [#1068](https://github.com/modern-agile-team/modern-kit/pull/1068) [`8c44ed1`](https://github.com/modern-agile-team/modern-kit/commit/8c44ed1932d16aeee8d4dfc38670d7ce60198421) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): createSingleRequest 함수 추가 - @ssi02014

## 2.8.0

### Minor Changes

- [#1056](https://github.com/modern-agile-team/modern-kit/pull/1056) [`ad32ae4`](https://github.com/modern-agile-team/modern-kit/commit/ad32ae452da53f612fa41355a4ac9935b86967f6) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): createSingleRequest 함수 추가 - @ssi02014

## 2.7.0

### Minor Changes

- [#968](https://github.com/modern-agile-team/modern-kit/pull/968) [`8ef2d9a`](https://github.com/modern-agile-team/modern-kit/commit/8ef2d9ab349ea5ce7f26fc1468e3d74eaf145a30) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): getSafeWindow 신규 유틸 함수 추가 - @ssi02014

- [#968](https://github.com/modern-agile-team/modern-kit/pull/968) [`8ef2d9a`](https://github.com/modern-agile-team/modern-kit/commit/8ef2d9ab349ea5ce7f26fc1468e3d74eaf145a30) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): getDateStartOf 신규 유틸 함수 추가 - @ssi02014

- [#968](https://github.com/modern-agile-team/modern-kit/pull/968) [`8ef2d9a`](https://github.com/modern-agile-team/modern-kit/commit/8ef2d9ab349ea5ce7f26fc1468e3d74eaf145a30) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): getDateEndOf 신규 유틸 함수 추가 - @ssi02014

- [#968](https://github.com/modern-agile-team/modern-kit/pull/968) [`8ef2d9a`](https://github.com/modern-agile-team/modern-kit/commit/8ef2d9ab349ea5ce7f26fc1468e3d74eaf145a30) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): getDateRange 유틸 함수 추가 - @ssi02014

- [#959](https://github.com/modern-agile-team/modern-kit/pull/959) [`1ba6e57`](https://github.com/modern-agile-team/modern-kit/commit/1ba6e5732ab621f4c52a19e1030b14d93c3d139d) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): storageManager 신규 유틸 함수 추가 - @ssi02014

## 2.6.0

### Minor Changes

- [#931](https://github.com/modern-agile-team/modern-kit/pull/931) [`03b4c9d`](https://github.com/modern-agile-team/modern-kit/commit/03b4c9d8869b35c41aa020b67042cff41f026979) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): set 신규 함수 추가 - @ssi02014

- [#941](https://github.com/modern-agile-team/modern-kit/pull/941) [`c703587`](https://github.com/modern-agile-team/modern-kit/commit/c703587ee3b71d93a073371bdb8121fe0a38fd6a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): hasRepeatingChars 신규 함수 추가 - @ssi02014

- [#929](https://github.com/modern-agile-team/modern-kit/pull/929) [`794515b`](https://github.com/modern-agile-team/modern-kit/commit/794515ba521f04f79e99756b566ee427756f9eac) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): getInValue -> get 네이밍 변경 - @ssi02014

## 2.5.0

### Minor Changes

- [#923](https://github.com/modern-agile-team/modern-kit/pull/923) [`9da0e09`](https://github.com/modern-agile-team/modern-kit/commit/9da0e090149256ab7975cd1b404f790073102b22) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isHangul/isHangulAlphanumeric/isAlphabet 신규 함수 추가 - @ssi02014

- [#923](https://github.com/modern-agile-team/modern-kit/pull/923) [`9da0e09`](https://github.com/modern-agile-team/modern-kit/commit/9da0e090149256ab7975cd1b404f790073102b22) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): parseDateString 신규 함수 추가 - @ssi02014

- [#923](https://github.com/modern-agile-team/modern-kit/pull/923) [`9da0e09`](https://github.com/modern-agile-team/modern-kit/commit/9da0e090149256ab7975cd1b404f790073102b22) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): getInValue 신규 함수 추가 - @ssi02014

- [#923](https://github.com/modern-agile-team/modern-kit/pull/923) [`9da0e09`](https://github.com/modern-agile-team/modern-kit/commit/9da0e090149256ab7975cd1b404f790073102b22) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isAOS/isIOS 함수 추가 - @ssi02014

- [#916](https://github.com/modern-agile-team/modern-kit/pull/916) [`bc9261e`](https://github.com/modern-agile-team/modern-kit/commit/bc9261ef6e83bc25b2d035f0ae80cf2e3b0e43f3) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): capitalize 신규 함수 추가 - @ssi02014

- [#916](https://github.com/modern-agile-team/modern-kit/pull/916) [`bc9261e`](https://github.com/modern-agile-team/modern-kit/commit/bc9261ef6e83bc25b2d035f0ae80cf2e3b0e43f3) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): [Breaking Changes] countOccurrencesInArray -> countBy 변환- @ssi02014

## 2.4.0

### Minor Changes

- [#903](https://github.com/modern-agile-team/modern-kit/pull/903) [`132f2df`](https://github.com/modern-agile-team/modern-kit/commit/132f2df6e474a209087b49f24b05b3fe54309dd2) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): debounce, throttle 신규 유틸 함수 추가 - @ssi02014

## 2.3.1

### Patch Changes

- [#866](https://github.com/modern-agile-team/modern-kit/pull/866) [`c88d511`](https://github.com/modern-agile-team/modern-kit/commit/c88d5116961e468b887ef3569eb796fd588f732e) Thanks [@ssi02014](https://github.com/ssi02014)! - docs(utils): at 주석 수정 - @ssi02014

## 2.3.0

### Minor Changes

- [#856](https://github.com/modern-agile-team/modern-kit/pull/856) [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): formatNumberWithUnits/formatValueWithSymbol 관심사 분리 및 재정비 - @ssi02014

- [#856](https://github.com/modern-agile-team/modern-kit/pull/856) [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): formatCurrencyUSD 신규 함수 추가 - @ssi02014

- [#856](https://github.com/modern-agile-team/modern-kit/pull/856) [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): formatNumberTruncate 신규 함수 추가 - @ssi02014

- [#856](https://github.com/modern-agile-team/modern-kit/pull/856) [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): formatCurrencyKRW 신규 함수 추가 - @ssi00214

- [#856](https://github.com/modern-agile-team/modern-kit/pull/856) [`13b9eef`](https://github.com/modern-agile-team/modern-kit/commit/13b9eef77b23ba5e863dc57b35b08857ca7fab20) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): formatCurrencyKRWWithUnits 신규 함수 추가 - @ssi02014

## 2.2.0

### Minor Changes

- [#837](https://github.com/modern-agile-team/modern-kit/pull/837) [`6ef1107`](https://github.com/modern-agile-team/modern-kit/commit/6ef1107dc96b046f1f20ab11bd45850d3427fa6a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isOdd, isEven 유틸 함수 추가 - @ssi02014

- [#826](https://github.com/modern-agile-team/modern-kit/pull/826) [`f263b20`](https://github.com/modern-agile-team/modern-kit/commit/f263b207b3153b1961ee6ede81a183c14523f3d7) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): percentage 신규 유틸 함수 추가 - @ssi02014

- [#824](https://github.com/modern-agile-team/modern-kit/pull/824) [`a758f05`](https://github.com/modern-agile-team/modern-kit/commit/a758f05505faebc1a5309a7a751600092821bdaa) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): number pacakge 생성 - @ssi02014

- [#826](https://github.com/modern-agile-team/modern-kit/pull/826) [`f263b20`](https://github.com/modern-agile-team/modern-kit/commit/f263b207b3153b1961ee6ede81a183c14523f3d7) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): subtract 신규 함수 추가 - @ssi02014

### Patch Changes

- [#795](https://github.com/modern-agile-team/modern-kit/pull/795) [`f990cc2`](https://github.com/modern-agile-team/modern-kit/commit/f990cc209c74701e6ec17f187efd3986c71029af) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): flat, range, isReference 타입 개선 - @ssi02014

## 2.1.0

### Minor Changes

- [#765](https://github.com/modern-agile-team/modern-kit/pull/765) [`cd2baa4`](https://github.com/modern-agile-team/modern-kit/commit/cd2baa44c00411e1d77174ed1592f6fbb3ee6bad) Thanks [@rhehfl](https://github.com/rhehfl)! - feat(utils): isSet 함수 추가 - @rhehfl

- [#785](https://github.com/modern-agile-team/modern-kit/pull/785) [`68157fc`](https://github.com/modern-agile-team/modern-kit/commit/68157fca11ded81e33cc45d6364548f88f8f75c5) Thanks [@rhehfl](https://github.com/rhehfl)! - feat(utils): isRegExp 함수 추가 - @rhehfl

- [#747](https://github.com/modern-agile-team/modern-kit/pull/747) [`17d1b3c`](https://github.com/modern-agile-team/modern-kit/commit/17d1b3ca1f55d590afffb18ced43cc10f4538094) Thanks [@YeonnJ](https://github.com/YeonnJ)! - feat(utils): trimStart 신규 함수 추가 - @YeonnJ

- [#774](https://github.com/modern-agile-team/modern-kit/pull/774) [`7a65987`](https://github.com/modern-agile-team/modern-kit/commit/7a659870959bfa9e55d41cb687524b43bccd1e69) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): invariant 신규 함수 추가 - @ssi02014

- [#761](https://github.com/modern-agile-team/modern-kit/pull/761) [`0f8ad19`](https://github.com/modern-agile-team/modern-kit/commit/0f8ad195bdf305d309b04e131eac3bfb703a2b36) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): parseDate 신규 유틸 함수 추가 - @ssi02014

- [#748](https://github.com/modern-agile-team/modern-kit/pull/748) [`e0bd3ee`](https://github.com/modern-agile-team/modern-kit/commit/e0bd3ee8498c6e826f7d50b89d31bdc157dce8a9) Thanks [@GNOSss](https://github.com/GNOSss)! - feat(utils): isBirthDate 함수 추가 - @GNOSss

- [#749](https://github.com/modern-agile-team/modern-kit/pull/749) [`66972c2`](https://github.com/modern-agile-team/modern-kit/commit/66972c2127e8d600b8e48e7958d82e1a4eaaf838) Thanks [@dngur9801](https://github.com/dngur9801)! - feat(utils): isAlphanumeric 함수 추가 - @dngur9801

- [#718](https://github.com/modern-agile-team/modern-kit/pull/718) [`87238a3`](https://github.com/modern-agile-team/modern-kit/commit/87238a36ced9566c972852d609e6377c0b34efe7) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isBlob 함수 추가 - @ssi02014

- [#766](https://github.com/modern-agile-team/modern-kit/pull/766) [`e852048`](https://github.com/modern-agile-team/modern-kit/commit/e85204831039d6f6866f16379a5a88ae86c0852f) Thanks [@dngur9801](https://github.com/dngur9801)! - feat(utils): zip 함수 추가 - @dngur9801

- [#762](https://github.com/modern-agile-team/modern-kit/pull/762) [`a33b43b`](https://github.com/modern-agile-team/modern-kit/commit/a33b43b8f5cf7503d0d97aec1fe02ddcc26686e4) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): trim 신규 유틸 함수 추가 - @ssi02014

- [#746](https://github.com/modern-agile-team/modern-kit/pull/746) [`8d1a383`](https://github.com/modern-agile-team/modern-kit/commit/8d1a383073f66ffb08a130132c2a6a25486e6823) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils) random, randomInt 함수 추가 - @Gaic4o

- [#751](https://github.com/modern-agile-team/modern-kit/pull/751) [`346c9e9`](https://github.com/modern-agile-team/modern-kit/commit/346c9e950f7279146862feeb6aaf0e735777014a) Thanks [@YeonnJ](https://github.com/YeonnJ)! - feat(utils) trimEnd 함수 추가 - @YeonnJ

- [#706](https://github.com/modern-agile-team/modern-kit/pull/706) [`7574f89`](https://github.com/modern-agile-team/modern-kit/commit/7574f894e7cbad5fe2bc0bab634dbd41ced73d68) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: update react/utils build setting - @ssi02014

- [#775](https://github.com/modern-agile-team/modern-kit/pull/775) [`a762a44`](https://github.com/modern-agile-team/modern-kit/commit/a762a447ac4e619ac36fc7ad6aa0530b6cfbf1ec) Thanks [@dngur9801](https://github.com/dngur9801)! - feat(utils): retry 함수 추가 - @dngur9801

- [#772](https://github.com/modern-agile-team/modern-kit/pull/772) [`04279f0`](https://github.com/modern-agile-team/modern-kit/commit/04279f090ab2c1a2a85b0e73c2198949a686de65) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): removeLetters 추가 - @ssi02014

- [#788](https://github.com/modern-agile-team/modern-kit/pull/788) [`1fdc1fe`](https://github.com/modern-agile-team/modern-kit/commit/1fdc1fe0cdeb06c0a8c2f704040d71a724ab1e4b) Thanks [@zzzRYT](https://github.com/zzzRYT)! - feat(utils): isMap 유틸 함수 추가

### Patch Changes

- [#735](https://github.com/modern-agile-team/modern-kit/pull/735) [`9390892`](https://github.com/modern-agile-team/modern-kit/commit/939089263d2ecd1046d816a9f83c0d25968571a8) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): formatNumberWithCommas, isDateInRange iOS Safari 대응 - @ssi02014

## 2.0.0

### Major Changes

- [#690](https://github.com/modern-agile-team/modern-kit/pull/690) [`360e4a4`](https://github.com/modern-agile-team/modern-kit/commit/360e4a4154ebc30dbce033b74bf6d5eb664491b3) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: @modern-kit/utils SubPath 제공 - @ssi0214

## 1.26.2

### Patch Changes

- [#674](https://github.com/modern-agile-team/modern-kit/pull/674) [`8b3f288`](https://github.com/modern-agile-team/modern-kit/commit/8b3f288142384b78fc888e1d45d3412dfd768c8b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): formatValueWithSymbol 자연스러운 역할 이해를 위해 네이밍 변경 - @ssi02014

## 1.26.1

### Patch Changes

- [#671](https://github.com/modern-agile-team/modern-kit/pull/671) [`37ef40a`](https://github.com/modern-agile-team/modern-kit/commit/37ef40acf5c37c679c60531c67228a66146b6306) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): formatNumberWithCurrency locale 값 타입을 locale 포맷에 맞게 변경 - @ssi02014

## 1.26.0

### Minor Changes

- [#666](https://github.com/modern-agile-team/modern-kit/pull/666) [`57ff5c1`](https://github.com/modern-agile-team/modern-kit/commit/57ff5c1045bd6cee5df99ba3595e96057bf19a3d) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): formatNumberWithUnits, formatNumberWithCurrency 로직 개선 및 인터페이스 변경 - @ssi02014

## 1.25.1

### Patch Changes

- [#664](https://github.com/modern-agile-team/modern-kit/pull/664) [`3ac397e`](https://github.com/modern-agile-team/modern-kit/commit/3ac397e26b4afdfc7a83fa4f5077dd0bae748b32) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): formatNumberWithCommas 로직 수정으로 인터페이스 개선 - @ssi02014

## 1.25.0

### Minor Changes

- [#652](https://github.com/modern-agile-team/modern-kit/pull/652) [`cd87aec`](https://github.com/modern-agile-team/modern-kit/commit/cd87aecce51ef712b878ec0f410c9db81c39ae5b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isAfterDate, isBeforeDate 추가 - @ssi02014

- [#654](https://github.com/modern-agile-team/modern-kit/pull/654) [`7db2d20`](https://github.com/modern-agile-team/modern-kit/commit/7db2d2084cedf97c0746fa4ff9e3563bba7c2659) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isDateInRange 함수 추가 - @ssi02014

- [#650](https://github.com/modern-agile-team/modern-kit/pull/650) [`b655d00`](https://github.com/modern-agile-team/modern-kit/commit/b655d00df66232d40a1005da35969dbaab281c8e) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isDate, getDDay 함수 추가 - @ssi02014

- [#662](https://github.com/modern-agile-team/modern-kit/pull/662) [`c62d822`](https://github.com/modern-agile-team/modern-kit/commit/c62d822ba45818a456c0653b254aaa026c3c3c55) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): getAge 신규 함수 추가 - @ssi02014

- [#662](https://github.com/modern-agile-team/modern-kit/pull/662) [`c62d822`](https://github.com/modern-agile-team/modern-kit/commit/c62d822ba45818a456c0653b254aaa026c3c3c55) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isUnderAge 신규 함수 추가 - @ssi02014

### Patch Changes

- [#650](https://github.com/modern-agile-team/modern-kit/pull/650) [`b655d00`](https://github.com/modern-agile-team/modern-kit/commit/b655d00df66232d40a1005da35969dbaab281c8e) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: react/utils modern-kit/types 의존성 제거 - @ssi02014

## 1.24.1

### Patch Changes

- [#640](https://github.com/modern-agile-team/modern-kit/pull/640) [`caf8d1d`](https://github.com/modern-agile-team/modern-kit/commit/caf8d1db4b7844fe50f928296fb47974ad821ebd) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: objectKeys/Values/Entries 타입 수정 및 ts-doc 추가 - @ssi02014

- Updated dependencies [[`caf8d1d`](https://github.com/modern-agile-team/modern-kit/commit/caf8d1db4b7844fe50f928296fb47974ad821ebd)]:
  - @modern-kit/types@1.5.1

## 1.24.0

### Minor Changes

- [#603](https://github.com/modern-agile-team/modern-kit/pull/603) [`7aa51ec`](https://github.com/modern-agile-team/modern-kit/commit/7aa51ec69c126625f063e342002fafa4b9e04957) Thanks [@metacode22](https://github.com/metacode22)! - feat(utils): clamp 추가 - @metacode22

## 1.23.0

### Minor Changes

- [#567](https://github.com/modern-agile-team/modern-kit/pull/567) [`b3d371f`](https://github.com/modern-agile-team/modern-kit/commit/b3d371ffae4779c1377dbdc91f0bd79e058ce8eb) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): intersectionWithDuplicates 제거 및 difference/intersection 개선 - @ssi02014

- [#575](https://github.com/modern-agile-team/modern-kit/pull/575) [`1d18dd5`](https://github.com/modern-agile-team/modern-kit/commit/1d18dd5d959bbbf0233796d00bf6bb55d2ce6723) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): isValidPhoneNumber 네이밍 변경 - @ssi02014

### Patch Changes

- [#574](https://github.com/modern-agile-team/modern-kit/pull/574) [`0de16eb`](https://github.com/modern-agile-team/modern-kit/commit/0de16eb44f645ae3c258b5f80539e22be88cacfd) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): findKey 인터페이스 변경 - @ssi00214

- [#559](https://github.com/modern-agile-team/modern-kit/pull/559) [`5601799`](https://github.com/modern-agile-team/modern-kit/commit/5601799f4a72f0add55b09b3c5ee8bbffa775ddc) Thanks [@ssi02014](https://github.com/ssi02014)! - imp(utils): difference 성능 개선 및 문서 개선 - @ssi02014

- [#573](https://github.com/modern-agile-team/modern-kit/pull/573) [`ca40d96`](https://github.com/modern-agile-team/modern-kit/commit/ca40d96bc213dbf8b6878870ef81c28a32cae7a4) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): invert 스펙 변경 - @ssi02014

## 1.22.1

### Patch Changes

- [#554](https://github.com/modern-agile-team/modern-kit/pull/554) [`5b0d154`](https://github.com/modern-agile-team/modern-kit/commit/5b0d1542160fd2eaf39f8fa1feb2c5244a818412) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): isInRange, range 로직 개선 - @ssi02014

- [#557](https://github.com/modern-agile-team/modern-kit/pull/557) [`c142bff`](https://github.com/modern-agile-team/modern-kit/commit/c142bffb9f4cdb0e6c723102a3608bd715471dcb) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): uniq/union 기능 및 타입 개선 - @ssi02014

- [#556](https://github.com/modern-agile-team/modern-kit/pull/556) [`d9f442f`](https://github.com/modern-agile-team/modern-kit/commit/d9f442fb54eac52d531a0e3684f16dbb4241e8a7) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): formatNumberWithCommas 기능 개선 - @ssi02014

## 1.22.0

### Minor Changes

- [#544](https://github.com/modern-agile-team/modern-kit/pull/544) [`3ff42e5`](https://github.com/modern-agile-team/modern-kit/commit/3ff42e58c2765332cd54cba045d56173a0cdd67d) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): pickBy, omitBy 함수 추가 - @ssi02014

## 1.21.0

### Minor Changes

- [#531](https://github.com/modern-agile-team/modern-kit/pull/531) [`f3dbad6`](https://github.com/modern-agile-team/modern-kit/commit/f3dbad69978e6fb2d7e3d99ca8f81cfb02db0739) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): merge 함수 추가 및 mergeProperties deprecate - @ssi02014

### Patch Changes

- [#529](https://github.com/modern-agile-team/modern-kit/pull/529) [`e20ac17`](https://github.com/modern-agile-team/modern-kit/commit/e20ac1751d16ab7149154ce2ddf9c3349283ad5f) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): isPlainObject 로직 수정'

## 1.20.0

### Minor Changes

- [#521](https://github.com/modern-agile-team/modern-kit/pull/521) [`a291208`](https://github.com/modern-agile-team/modern-kit/commit/a291208a56cef156d5bb3982d3dd7dd5b807e5ac) Thanks [@99mini](https://github.com/99mini)! - feat(utils): formatSizeStyleValue 함수 추가 - @99mini

- [#514](https://github.com/modern-agile-team/modern-kit/pull/514) [`dc69e83`](https://github.com/modern-agile-team/modern-kit/commit/dc69e839317357ee82fea82592c4c04db4ea74a6) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): findLastKey 함수 추가 - @Sangminnn

## 1.19.0

### Minor Changes

- [#507](https://github.com/modern-agile-team/modern-kit/pull/507) [`c94a786`](https://github.com/modern-agile-team/modern-kit/commit/c94a7867f70dea890efa7e012ceb99fe4b8e0ac3) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): findKey 함수 추가 - @Sangminnn

- [#512](https://github.com/modern-agile-team/modern-kit/pull/512) [`571ec6e`](https://github.com/modern-agile-team/modern-kit/commit/571ec6e016ebb6b663a2aff5ab34b63eb660d6a6) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): deepCopy -> cloneDeep 네이밍 변경 및 기능 개선 - @ssi02014

- [#500](https://github.com/modern-agile-team/modern-kit/pull/500) [`a60dad3`](https://github.com/modern-agile-team/modern-kit/commit/a60dad392f022e67267d110def25ee25c104bccf) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils) xor 유틸 함수 추가 - @Gaic4o

- [#498](https://github.com/modern-agile-team/modern-kit/pull/498) [`8069768`](https://github.com/modern-agile-team/modern-kit/commit/80697688c5c42655f32d690edbaefbe64060b180) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): at 신규 함수 추가 - @ssi02014

### Patch Changes

- [#512](https://github.com/modern-agile-team/modern-kit/pull/512) [`571ec6e`](https://github.com/modern-agile-team/modern-kit/commit/571ec6e016ebb6b663a2aff5ab34b63eb660d6a6) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): uniq 관련 함수 개선 - @ssi02014

- [#512](https://github.com/modern-agile-team/modern-kit/pull/512) [`571ec6e`](https://github.com/modern-agile-team/modern-kit/commit/571ec6e016ebb6b663a2aff5ab34b63eb660d6a6) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): omit, pick 인터페이스 수정 및 로직 간소화 - @ssi02014

## 1.18.0

### Minor Changes

- [#471](https://github.com/modern-agile-team/modern-kit/pull/471) [`d172d55`](https://github.com/modern-agile-team/modern-kit/commit/d172d5510968238bc0a7750c40e7805399b9b8f2) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): take 유틸함수 작업 완료 - @Sangminnn

## 1.17.0

### Minor Changes

- [#466](https://github.com/modern-agile-team/modern-kit/pull/466) [`c6c2a5f`](https://github.com/modern-agile-team/modern-kit/commit/c6c2a5f116d4594982b60f40323cd8da4b6cb45a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat: clipboard read 관련 유틸 함수 추가 및 useClipboard 기능 추가 - @ssi02014

- [#451](https://github.com/modern-agile-team/modern-kit/pull/451) [`db46ea3`](https://github.com/modern-agile-team/modern-kit/commit/db46ea3774f24d0946317a66d36d1db3e3a1c300) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils): swap 함수 추가 - @Gaic4o

- [#461](https://github.com/modern-agile-team/modern-kit/pull/461) [`9eda2e6`](https://github.com/modern-agile-team/modern-kit/commit/9eda2e69d12f7e76ec2576e2b6342e4295fa6a15) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat: drop 유틸함수 추가 - @Sangminnn

- [#459](https://github.com/modern-agile-team/modern-kit/pull/459) [`71b2d07`](https://github.com/modern-agile-team/modern-kit/commit/71b2d07704542e4b283734e198bbfe52aaa851c2) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat: fill 함수 작업 완료 - @Sangminnn

## 1.16.0

### Minor Changes

- [#442](https://github.com/modern-agile-team/modern-kit/pull/442) [`0c5069b`](https://github.com/modern-agile-team/modern-kit/commit/0c5069b4a3e47a27b032221ec965c8172a3e2bb6) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): once 함수 추가 - @ssi02014

## 1.15.0

### Minor Changes

- [#427](https://github.com/modern-agile-team/modern-kit/pull/427) [`0c8897c`](https://github.com/modern-agile-team/modern-kit/commit/0c8897cc96ed890c10ffb1438705fc8b6eb997a0) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils): compact 유틸 함수 추가 - @Gaic4o

- [#435](https://github.com/modern-agile-team/modern-kit/pull/435) [`a3f914b`](https://github.com/modern-agile-team/modern-kit/commit/a3f914bee27e93508703829a82eea09768d2e143) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): flatMapDeep 신규 함수 추가 - @ssi02014

## 1.14.0

### Minor Changes

- [#411](https://github.com/modern-agile-team/modern-kit/pull/411) [`e031af0`](https://github.com/modern-agile-team/modern-kit/commit/e031af03ed0f34afa7d53ca6aeb5e35025fb9a50) Thanks [@haejunejung](https://github.com/haejunejung)! - feat(groupBy): Add groupBy - @haejunejung

- [#395](https://github.com/modern-agile-team/modern-kit/pull/395) [`aed003f`](https://github.com/modern-agile-team/modern-kit/commit/aed003fa9f323f0bef121593a8092109e407d10c) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils): mapKeys 유틸 함수 추가 - @Gaic4o

- [#417](https://github.com/modern-agile-team/modern-kit/pull/417) [`5cfc8dd`](https://github.com/modern-agile-team/modern-kit/commit/5cfc8ddced347e89fcb36d1529838788589011b5) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): deepEqual 제거 및 isEqual 추가 - @ssi02014

- [#380](https://github.com/modern-agile-team/modern-kit/pull/380) [`59f4995`](https://github.com/modern-agile-team/modern-kit/commit/59f49955c98a8224b615bf0b14f1802858908eb4) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): pickFalsy 함수 추가 완료 - @Sangminnn

- [#422](https://github.com/modern-agile-team/modern-kit/pull/422) [`c4fd147`](https://github.com/modern-agile-team/modern-kit/commit/c4fd147c55c0e48cbb89a463f1f19467ee5cc7ec) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): flatMap 신규 유틸 함수 추가 - @ssi02014

## 1.13.0

### Minor Changes

- [#368](https://github.com/modern-agile-team/modern-kit/pull/368) [`c8cbde2`](https://github.com/modern-agile-team/modern-kit/commit/c8cbde2b247d029b3de8febdd2dfde1b7a514309) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils): mapValues 유틸 함수 추가 - @Gaic4o

## 1.12.0

### Minor Changes

- [#375](https://github.com/modern-agile-team/modern-kit/pull/375) [`185e22b`](https://github.com/modern-agile-team/modern-kit/commit/185e22bb34d1517ebd14c838b18e515850453869) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): serialize 유틸함수 추가 완료 - @Sangminnn

- [#333](https://github.com/modern-agile-team/modern-kit/pull/333) [`9dcb2b4`](https://github.com/modern-agile-team/modern-kit/commit/9dcb2b4857a7ac42f4adee2acb06e0a6dc6a69a6) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): isNullish, isNotNullish -> isNill, isNotNill 로 네이밍 변경 (breaking changes) - @ssi0214

- [#336](https://github.com/modern-agile-team/modern-kit/pull/336) [`da23fa8`](https://github.com/modern-agile-team/modern-kit/commit/da23fa8a78a826cab4378da2f2442e3fe6242da5) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): size 신규 유틸 함수 추가 - @ssi02014

- [#342](https://github.com/modern-agile-team/modern-kit/pull/342) [`03ddbc9`](https://github.com/modern-agile-team/modern-kit/commit/03ddbc9024e8f0d4084ed9edf647adf64ee9eeb4) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils): mapRight 유틸 함수 추가 - @Gaic4o

- [#376](https://github.com/modern-agile-team/modern-kit/pull/376) [`f805877`](https://github.com/modern-agile-team/modern-kit/commit/f8058778b65525ebc4d6cc15395ca0abb5fe3727) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isWindow 신규 함수 추가 - @ssi02014

- [#339](https://github.com/modern-agile-team/modern-kit/pull/339) [`14791a5`](https://github.com/modern-agile-team/modern-kit/commit/14791a573135ca9f1bc4d9a36bc907fe5f0521e8) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): shuffle 신규 함수 추가 - @ssi02014

- [#344](https://github.com/modern-agile-team/modern-kit/pull/344) [`929c3ec`](https://github.com/modern-agile-team/modern-kit/commit/929c3ec90d8044783261be541973596b3b4856f4) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): range 함수 추가 완료 - @Sangminnn

- [#329](https://github.com/modern-agile-team/modern-kit/pull/329) [`b63bcea`](https://github.com/modern-agile-team/modern-kit/commit/b63bceafc525a70c1c94be3f0e0fa926c9c03c2e) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils): forEachRight 유틸 함수 추가 - @Gaic4o

### Patch Changes

- [#338](https://github.com/modern-agile-team/modern-kit/pull/338) [`3fa199e`](https://github.com/modern-agile-team/modern-kit/commit/3fa199eb6d3d71802bf584de4464685c503c98ed) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): chunk 기능 개선 - @ssi02014

## 1.11.0

### Minor Changes

- [#326](https://github.com/modern-agile-team/modern-kit/pull/326) [`6c19c79`](https://github.com/modern-agile-team/modern-kit/commit/6c19c790cb7df32d4138b7faa92792e5e2b7f7f5) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): deepFlatThenMap -> flattenDeepThenMap 네이밍 변경 및 flattenDeep 추가 - @ssi02014

## 1.10.0

### Minor Changes

- [#283](https://github.com/modern-agile-team/modern-kit/pull/283) [`e2cc663`](https://github.com/modern-agile-team/modern-kit/commit/e2cc6633f85877ae566ec7869285792315ce9f34) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils): isReference 유틸 함수 추가 - @Gaic4o

- [#294](https://github.com/modern-agile-team/modern-kit/pull/294) [`fc6eb4d`](https://github.com/modern-agile-team/modern-kit/commit/fc6eb4df8c818fe5e9ae23158887bd9506459998) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): flatMapDeep 신규 유틸 함수 추가 - @ssi02014

- [#287](https://github.com/modern-agile-team/modern-kit/pull/287) [`ae52b01`](https://github.com/modern-agile-team/modern-kit/commit/ae52b0152bfd828474c8207c242a8b9e323fb9b6) Thanks [@Collection50](https://github.com/Collection50)! - feat(util): average 함수 구현

- [#323](https://github.com/modern-agile-team/modern-kit/pull/323) [`e6ed357`](https://github.com/modern-agile-team/modern-kit/commit/e6ed3572a91e939728983565ca277195e16834d0) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat: reverseString 함수 추가 완료 - @Sangminnn

- [`b377000`](https://github.com/modern-agile-team/modern-kit/commit/b3770009adfeb50590811913568a2cecb10d967a) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): sum 함수 추가 - @Collection50

- [#303](https://github.com/modern-agile-team/modern-kit/pull/303) [`cf117da`](https://github.com/modern-agile-team/modern-kit/commit/cf117da02d93eeeda6413ddc72a15830f77c3487) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): flatten 신규 유틸 함수 추가 - @ssi02014

- [#300](https://github.com/modern-agile-team/modern-kit/pull/300) [`c85b3f4`](https://github.com/modern-agile-team/modern-kit/commit/c85b3f42570f79e6095ad295109b1c72a9ece49a) Thanks [@Gaic4o](https://github.com/Gaic4o)! - feat(utils): isPlainObject 유틸 함수 추가 - @Gaic4o

- [#309](https://github.com/modern-agile-team/modern-kit/pull/309) [`7a94508`](https://github.com/modern-agile-team/modern-kit/commit/7a94508a9388f3df699625ca7454dc021a97103c) Thanks [@beberiche](https://github.com/beberiche)! - Feat(utils): isSubset 신규 유틸 함수 추가 - @beberiche

- [#314](https://github.com/modern-agile-team/modern-kit/pull/314) [`30d4546`](https://github.com/modern-agile-team/modern-kit/commit/30d454673160730071d5127c68e0816a5c0b030f) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): flattenDeep 함수 추가 - @ssi02014

### Patch Changes

- [#297](https://github.com/modern-agile-team/modern-kit/pull/297) [`1192591`](https://github.com/modern-agile-team/modern-kit/commit/11925919a0a18f59b09ed4704fba60263a9f40b9) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): omit 타입 변경 및 deepCopy 개선 - @ssi02014

- [`a64b991`](https://github.com/modern-agile-team/modern-kit/commit/a64b991cb9e83a57bb0c51021ac2b924bebf6ab3) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): deleteFalsyProperties 타입 수정 - @ssi02014

- [#304](https://github.com/modern-agile-team/modern-kit/pull/304) [`eba8634`](https://github.com/modern-agile-team/modern-kit/commit/eba8634038f503c5cd4c1207c8a720eebbc097ed) Thanks [@Collection50](https://github.com/Collection50)! - fix(util): math util 함수의 반복문을 for...of 문으로 수정 - @Collection50

- [#319](https://github.com/modern-agile-team/modern-kit/pull/319) [`dc17782`](https://github.com/modern-agile-team/modern-kit/commit/dc177820173c067bcbb7626c4df3463229b0d282) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): mergeProperties 및 isArray 개선 - @ssi02014

- [#305](https://github.com/modern-agile-team/modern-kit/pull/305) [`19f99e4`](https://github.com/modern-agile-team/modern-kit/commit/19f99e49ff80814d6131e279bb80b94d39f0a51b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(react): 컴포넌트 개선 Iterator, SeparatedIterator - @ssi02014

## 1.9.1

### Patch Changes

- [#273](https://github.com/modern-agile-team/modern-kit/pull/273) [`37dcb88`](https://github.com/modern-agile-team/modern-kit/commit/37dcb88f1b6bdeddee4df9d67c331f22f097839c) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): excludeElements 성능 개선을 위해 인터페이스 변경 - @ssi02014

## 1.9.0

### Minor Changes

- [#255](https://github.com/modern-agile-team/modern-kit/pull/255) [`e18b27d`](https://github.com/modern-agile-team/modern-kit/commit/e18b27d34be1b84d8cfb0f33cda199155d70a687) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): min, max 함수 추가 - @ssi02014

- [#250](https://github.com/modern-agile-team/modern-kit/pull/250) [`26343a2`](https://github.com/modern-agile-team/modern-kit/commit/26343a24fbdd24cc5e983bab4fe3f5a2af5cb894) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): difference 함수 추가 완료 - @Sangminnn

### Patch Changes

- [#266](https://github.com/modern-agile-team/modern-kit/pull/266) [`4ac36fa`](https://github.com/modern-agile-team/modern-kit/commit/4ac36faa9b56362dfe9c644982dd9c17810f24b9) Thanks [@Sangminnn](https://github.com/Sangminnn)! - chore(utils): intersection 내부구현 수정 완료

## 1.8.0

### Minor Changes

- [#230](https://github.com/modern-agile-team/modern-kit/pull/230) [`21c6398`](https://github.com/modern-agile-team/modern-kit/commit/21c639880f267394f3a17339f0c484fe21055508) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): isFloat 함수 추가 완료 - @Sangminnn

- [#243](https://github.com/modern-agile-team/modern-kit/pull/243) [`2a7853b`](https://github.com/modern-agile-team/modern-kit/commit/2a7853b) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): intersection 함수 작업 - @Sangminnn

- [#241](https://github.com/modern-agile-team/modern-kit/pull/241) [`ffd22b1`](https://github.com/modern-agile-team/modern-kit/commit/ffd22b1992d7ce8ba588748923b2e6f3018f8ba1) Thanks [@beberiche](https://github.com/beberiche)! - feat(utils): extractletters 신규 유틸 함수 추가 - @beberiche

- [#244](https://github.com/modern-agile-team/modern-kit/pull/244) [`be8965a`](https://github.com/modern-agile-team/modern-kit/commit/be8965a77a542766ba650cc87136129de6a3697b) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): parseJSON 개선 - @ssi02014

- [#242](https://github.com/modern-agile-team/modern-kit/pull/242) [`b9277f0`](https://github.com/modern-agile-team/modern-kit/commit/b9277f0b99f9a04bc7bcd7ee243ad459c36a5eb6) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): isInRange 함수 작업 완료 - @Sangminnn

### Patch Changes

- [`03a6ada`](https://github.com/modern-agile-team/modern-kit/commit/03a6adae84f32851be2082b91f6a3a1d6e8c7619) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): isFunction 개선 - @ssi02014

## 1.7.0

### Minor Changes

- [`c21a97c`](https://github.com/modern-agile-team/modern-kit/commit/c21a97c2a2a85b38141a2c45b2d4db985d4a01cb) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: 누락된 isMIMEType export 추가 - @ssi02014

- [#209](https://github.com/modern-agile-team/modern-kit/pull/209) [`b226599`](https://github.com/modern-agile-team/modern-kit/commit/b226599ddd978bdca778101115dddac543de1879) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): invert, identity 유틸 함수 추가 - @ssi02014

- [#217](https://github.com/modern-agile-team/modern-kit/pull/217) [`b239f85`](https://github.com/modern-agile-team/modern-kit/commit/b239f85ab91f78b5e032390ecc74feb2e430b6bc) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isPrimitive 함수 추가 및 Primitive, Reference 유틸 타입 추가 - @ssi02014

- [#229](https://github.com/modern-agile-team/modern-kit/pull/229) [`00d17f5`](https://github.com/modern-agile-team/modern-kit/commit/00d17f50ed612363097ab985ec029078fd4eb1b9) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): union 유틸 함수 추가 및 ArrayWithReadonly 유틸 타입 추가 - @ssi02014

- [#221](https://github.com/modern-agile-team/modern-kit/pull/221) [`a633ff0`](https://github.com/modern-agile-team/modern-kit/commit/a633ff0c21d719fa4fe5eb77f1c5d4f84725d511) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): isValidPassword 유틸 함수 추가 - @ssi02014

- [#221](https://github.com/modern-agile-team/modern-kit/pull/221) [`a633ff0`](https://github.com/modern-agile-team/modern-kit/commit/a633ff0c21d719fa4fe5eb77f1c5d4f84725d511) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): regex 관련 유틸 함수 추가(containsConsecutiveCharacters, containsHangul, containsLowerCase 등) - @ssi02014

- [#223](https://github.com/modern-agile-team/modern-kit/pull/223) [`b4b1578`](https://github.com/modern-agile-team/modern-kit/commit/b4b1578730c0511cee9c03b42b75f1db17ce5d49) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): uniq 신규 유틸 함수 추가 - @ssi02014

- [#198](https://github.com/modern-agile-team/modern-kit/pull/198) [`8c1b5fa`](https://github.com/modern-agile-team/modern-kit/commit/8c1b5fa929347ee90f8fce150e7541454eaafde8) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): contain 신규 유틸 함수 추가 - @ssi02014

- [#216](https://github.com/modern-agile-team/modern-kit/pull/216) [`fc43010`](https://github.com/modern-agile-team/modern-kit/commit/fc4301098ad2e7d9ae90b64272ef39eee91aef7b) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): partition 유틸 함수 추가 - @ssi02014

### Patch Changes

- [#205](https://github.com/modern-agile-team/modern-kit/pull/205) [`a21eaa7`](https://github.com/modern-agile-team/modern-kit/commit/a21eaa717095ba6d9affbfde2514ae5b4d07c8a2) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): delay 유틸 함수 개선 - @ssi02014

## 1.6.0

### Minor Changes

- [#184](https://github.com/modern-agile-team/modern-kit/pull/184) [`ac3725a`](https://github.com/modern-agile-team/modern-kit/commit/ac3725a0fe2f1263b7e13590be2d0e4f81f223e9) Thanks [@Collection50](https://github.com/Collection50)! - feat(utils): chunk 유틸 함수 추가 및 Interger, NaturalNumber WholeNumber 유틸 타입 추가

### Patch Changes

- [#195](https://github.com/modern-agile-team/modern-kit/pull/195) [`8119e35`](https://github.com/modern-agile-team/modern-kit/commit/8119e35c4f3bb2aae721406f7d0f55b8ccc973a6) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): chunk exceptionCase 변수 추가 - @ssi02014

## 1.5.0

### Minor Changes

- [#159](https://github.com/modern-agile-team/modern-kit/pull/159) [`7842e3e`](https://github.com/modern-agile-team/modern-kit/commit/7842e3ea3eedee41605d41de5f105b5c772f5963) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): countOccurrencesInArray 유틸 함수 추가 - @ssi02014

- [#182](https://github.com/modern-agile-team/modern-kit/pull/182) [`60b6e37`](https://github.com/modern-agile-team/modern-kit/commit/60b6e37854684e63b899a837e7cc6439421e64a1) Thanks [@Collection50](https://github.com/Collection50)! - feat(utils): excludeElements 신규 유틸 함수 추가 - @Collection50

- [#172](https://github.com/modern-agile-team/modern-kit/pull/172) [`6930cc7`](https://github.com/modern-agile-team/modern-kit/commit/6930cc72ab764f10eafd71510f0149b216b31c89) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): rem 신규 유틸 함수 추가 - @ssi02014

### Patch Changes

- [#168](https://github.com/modern-agile-team/modern-kit/pull/168) [`73a9f34`](https://github.com/modern-agile-team/modern-kit/commit/73a9f34a6fe58040808bfca6e47869f6f76aed2e) Thanks [@hoonloper](https://github.com/hoonloper)! - fix(utils): 특수 문자에 대한 개수와 공백에 대한 처리 추가 - @hoonloper

- [#161](https://github.com/modern-agile-team/modern-kit/pull/161) [`fdb918e`](https://github.com/modern-agile-team/modern-kit/commit/fdb918ef3e846d731979687323207e20b03f181a) Thanks [@ssi02014](https://github.com/ssi02014)! - fix(utils): clipboard 관련 함수 네이밍 변경 - @ssi02014

- [#151](https://github.com/modern-agile-team/modern-kit/pull/151) [`16d958f`](https://github.com/modern-agile-team/modern-kit/commit/16d958f415072d8b05c0bd680a19175c3308488d) Thanks [@hoonloper](https://github.com/hoonloper)! - fix(utils): deepCopy 순환참조 이슈 수정 및 Date, Regex 테스트 코드 추가 - @hoonloper

- [#164](https://github.com/modern-agile-team/modern-kit/pull/164), [#165](https://github.com/modern-agile-team/modern-kit/pull/165) [`b193474`](https://github.com/modern-agile-team/modern-kit/commit/b193474b6495051aa1fbbbfdebf06933978e6c73) Thanks [@hoonloper](https://github.com/hoonloper)! - feat(utils): deepEqual, delay 함수 개선 - @hoonloper

- [#165](https://github.com/modern-agile-team/modern-kit/pull/165) [`b0e872d`](https://github.com/modern-agile-team/modern-kit/commit/b0e872d556403e9787b7b8b69200a78248df1828) Thanks [@hoonloper](https://github.com/hoonloper)! - feat(utils): delay 인자 음수, NaN 검증 추가 - @hoonloper

## 1.4.0

### Minor Changes

- [#127](https://github.com/modern-agile-team/modern-kit/pull/127) [`54d89df`](https://github.com/modern-agile-team/modern-kit/commit/54d89dfd47e4b68d25b4982441a2c76182d5ca6e) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): MIME 관련 유틸 함수 추가(getMIMEType\*) - @ssi02014

- [#135](https://github.com/modern-agile-team/modern-kit/pull/135) [`d1a29b7`](https://github.com/modern-agile-team/modern-kit/commit/d1a29b735465c73c77d687e4270fd497f32afe39) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): convertImageToBlob 함수 추가 완료

- [#129](https://github.com/modern-agile-team/modern-kit/pull/129) [`75e45fc`](https://github.com/modern-agile-team/modern-kit/commit/75e45fc2f83406f45acac2c638e07fcfca66362f) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): converImageToBase64 함수 추가 - @ssi02014

- [#121](https://github.com/modern-agile-team/modern-kit/pull/121) [`65c6667`](https://github.com/modern-agile-team/modern-kit/commit/65c6667e0b4946ab4c233eaaca9f525f3f9b6a84) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): Add Clipboard 유틸 함수 추가 (clipboardFallbackTextCopy, clipboardTextCopy, clipboardImageCopy) - @ssi02014

### Patch Changes

- [#120](https://github.com/modern-agile-team/modern-kit/pull/120) [`76cb6b5`](https://github.com/modern-agile-team/modern-kit/commit/76cb6b5d1cf88f7c50bda81eb948fc0b051edc5a) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: utils의 hasOwnProperty 함수 재활용 및 useAsyncProcessQueue 타입 개선

- [#118](https://github.com/modern-agile-team/modern-kit/pull/118) [`c8bdbbe`](https://github.com/modern-agile-team/modern-kit/commit/c8bdbbe6de50a517eb25b5c8f3306b1c1c192184) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: deleteFalsyProperties 개선

## 1.3.0

### Minor Changes

- [#114](https://github.com/modern-agile-team/modern-kit/pull/114) [`bf9bcc2`](https://github.com/modern-agile-team/modern-kit/commit/bf9bcc284a3542cb292696b979092cd97cc18f33) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): formatNumberByUnits, formatNumberCurrency 추가

- [#116](https://github.com/modern-agile-team/modern-kit/pull/116) [`1e51a93`](https://github.com/modern-agile-team/modern-kit/commit/1e51a93d63732f9fe449b0e520995f2625e7643f) Thanks [@ssi02014](https://github.com/ssi02014)! - feat(utils): parseJson 함수 추가 완료 - @Sangminnn

## 1.2.5

### Patch Changes

- [#90](https://github.com/modern-agile-team/modern-kit/pull/90) [`8f039d3`](https://github.com/modern-agile-team/modern-kit/commit/8f039d380537e12cb1d2fd5dd8f875a930986b41) Thanks [@ssi02014](https://github.com/ssi02014)! - feat: isPromise 함수 및 테스트 코드 추가

- [#92](https://github.com/modern-agile-team/modern-kit/pull/92) [`fa308f6`](https://github.com/modern-agile-team/modern-kit/commit/fa308f61fb849ae04c1eae49192387d6972b7703) Thanks [@Sangminnn](https://github.com/Sangminnn)! - feat(utils): delay 함수 추가

## 1.2.4

### Patch Changes

- [#74](https://github.com/modern-agile-team/modern-kit/pull/74) [`1193b38`](https://github.com/modern-agile-team/modern-kit/commit/1193b3872763dba0c35a2f4d5b0d43761ea9a4c7) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: test & build env

- [#65](https://github.com/modern-agile-team/modern-kit/pull/65) [`0ea91e2`](https://github.com/modern-agile-team/modern-kit/commit/0ea91e2cd99e21e032d7092bc4457aad8c73d240) Thanks [@ssi02014](https://github.com/ssi02014)! - refac: applied @modern-kit/types Nullable

- [#73](https://github.com/modern-agile-team/modern-kit/pull/73) [`0b58516`](https://github.com/modern-agile-team/modern-kit/commit/0b58516082cacd99eb738559ef955acd655142f6) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: codecov

- [`7176afb`](https://github.com/modern-agile-team/modern-kit/commit/7176afbabdda2f538e3c2278611c482905314096) Thanks [@ssi02014](https://github.com/ssi02014)! - chore: remove unnecessary packages

## 1.2.3

### Patch Changes

- [#50](https://github.com/modern-agile-team/modern-kit/pull/50) [`92132c4`](https://github.com/modern-agile-team/modern-kit/commit/92132c4fafc26e99f7f69855d143f83e3a288c7e) Thanks [@ssi02014](https://github.com/ssi02014)! - fix: deepEqual logic

## 1.2.2

### Patch Changes

- 98b58c0: @modern-kit/types 타입 적용

## 1.2.1

### Patch Changes

- 961a8aa: refac: ESLint 적용

## 1.2.0

### Minor Changes

- 4bd0e00: Migration Babel to ESBuild

## 1.1.0

### Minor Changes

- ef454ea: feat(utils): hasProperty 추가
