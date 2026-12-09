# formatPhoneNumber

주어진 `문자열`을 대한민국 전화번호 형식으로 포맷팅하여 반환하는 함수입니다.

숫자와 마스킹 문자(`*`)만 남긴 뒤 길이와 앞자리에 따라 하이픈을 넣습니다.
- `02`로 시작하는 서울 번호(9~10자리)는 `02-XXX-XXXX` 또는 `02-XXXX-XXXX` 형식으로 포맷됩니다.
- `050`으로 시작하는 12자리 안심번호는 `0504-XXXX-XXXX` 형식으로 포맷됩니다.
- 8자리 대표번호는 `XXXX-XXXX` 형식으로 포맷됩니다.
- 그 외 10~11자리 번호는 `XXX-XXX-XXXX` 또는 `XXX-XXXX-XXXX` 형식으로 포맷됩니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatPhoneNumber/index.ts)

<br />

## Interface
```ts title="typescript"
function formatPhoneNumber(value: string): string
```

<br />

## Remarks

:::caution 주의사항
- 위 형식에 맞지 않는 길이(입력 중인 번호, `+82` 국가번호 등)는 하이픈 없이 숫자와 `*`만 반환합니다.
- 지역번호(앞자리)를 뺀 나머지 자리는 일부 또는 전체가 `*`로 마스킹되어 있어도 됩니다.
- 입력 중인 번호를 포맷해야 한다면 [formatPhoneNumberInput](./formatPhoneNumberInput)을 사용하세요.
:::

<br />

## Usage
### 기본 동작
```ts title="typescript"
import { formatPhoneNumber } from '@modern-kit/utils';

formatPhoneNumber('03112345678'); // '031-1234-5678'
formatPhoneNumber('01012345678'); // '010-1234-5678'
formatPhoneNumber('021231234'); // '02-123-1234'
formatPhoneNumber('(02)12351234'); // '02-1235-1234'
formatPhoneNumber('12334788'); // '1233-4788'
formatPhoneNumber('050412345678'); // '0504-1234-5678'
```

<br />

### 마스킹(*) 처리된 번호
```ts title="typescript"
import { formatPhoneNumber } from '@modern-kit/utils';

formatPhoneNumber('0101234****'); // '010-1234-****'
formatPhoneNumber('010****1234'); // '010-****-1234'
```

<br />

### 형식에 맞지 않는 길이
```ts title="typescript"
import { formatPhoneNumber } from '@modern-kit/utils';

formatPhoneNumber('010-12'); // '01012'
formatPhoneNumber('+82 10-1234-1234'); // '821012341234'
```

<br />

## References
- [대한민국의 전화번호 체계](https://ko.wikipedia.org/wiki/%EB%8C%80%ED%95%9C%EB%AF%BC%EA%B5%AD%EC%9D%98_%EC%A0%84%ED%99%94%EB%B2%88%ED%98%B8_%EC%B2%B4%EA%B3%84)
