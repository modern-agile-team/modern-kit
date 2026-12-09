---
'@modern-kit/utils': minor
---

feat(utils): isIPad/isTablet/getDeviceType 신규 함수 추가 및 getOS/isMobile iPadOS 대응 - @ssi02014

- `isIPad`: iPad 인지 판별합니다. Mac 과 같은 UA 를 보내는 iPadOS 13+ Safari 도 터치 지원 여부로 판별합니다.
- `isTablet`: 태블릿인지 판별합니다. Android 데스크톱 사이트 모드의 큰 태블릿도 판별하고, 펼친 폴더블은 제외합니다.
- `getDeviceType`: 장치 종류(`'phone'` · `'tablet'` · `'desktop'` · `'server'`)를 반환합니다.
- ⚠️ `getOS`, `isMobile`, `isIOS`: Mac UA 이면서 터치를 지원하는 iPadOS Safari 를 iPad 로 판별합니다. 이 기기에서 `getOS` 는 `'web'` 대신 `'ios'`, `isMobile` · `isIOS` 는 `true` 를 반환합니다.
