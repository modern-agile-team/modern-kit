# formatPhoneNumberInput

입력 중인 전화번호에 입력한 만큼 하이픈을 붙이는 함수입니다.

`formatPhoneNumber`는 완성된 번호의 전체 길이로 형식을 정하므로 입력 중에는 쓸 수 없습니다. 이 함수는 지금까지 입력한 앞자리로 형식을 정해, 입력하는 동안에도 하이픈이 자연스럽게 붙도록 합니다.

<br />

## Code
[🔗 실제 구현 코드 확인](https://github.com/modern-agile-team/modern-kit/blob/main/packages/utils/src/formatter/formatPhoneNumberInput/index.ts)

<br />

## Interface
```ts title="typescript"
function formatPhoneNumberInput(value: string): string
```

<br />

## Remarks

:::caution 주의사항
- 숫자만 남기고, 번호 종류별 최대 길이를 넘는 숫자는 버립니다.
- 앞자리에 따라 아래처럼 끊습니다.
  - `010`: `010-XXXX-XXXX`. 가운데를 처음부터 4자리로 끊어 입력 중에 하이픈이 움직이지 않습니다.
  - `050X` 안심번호: `050X-XXXX-XXXX`
  - `02` 서울: 입력 중에는 `02-XXX-XXXX`로 끊고, 10자리가 되면 `02-XXXX-XXXX`로 바뀝니다.
  - 그 외 `0`으로 시작하는 번호: 입력 중에는 `XXX-XXX-XXXX`로 끊고, 11자리가 되면 `XXX-XXXX-XXXX`로 바뀝니다.
  - `0`으로 시작하지 않는 번호(`1588` 같은 대표번호): `XXXX-XXXX`
- 다 입력한 번호의 결과는 `formatPhoneNumber`와 같습니다. 단, 10자리 `010` 번호는 지원하지 않습니다.
- 마스킹(`*`)과 국가번호(`+82`)는 지원하지 않습니다.
:::

<br />

## Usage
### 휴대폰 번호
```ts title="typescript"
import { formatPhoneNumberInput } from '@modern-kit/utils';

formatPhoneNumberInput('010'); // '010'
formatPhoneNumberInput('0101'); // '010-1'
formatPhoneNumberInput('01012345'); // '010-1234-5'
formatPhoneNumberInput('01012345678'); // '010-1234-5678'
```

<br />

### 지역번호
```ts title="typescript"
import { formatPhoneNumberInput } from '@modern-kit/utils';

// 마지막 자리에서 가운데 길이가 정해집니다.
formatPhoneNumberInput('0311234567'); // '031-123-4567'
formatPhoneNumberInput('03112345678'); // '031-1234-5678'

formatPhoneNumberInput('021234567'); // '02-123-4567'
formatPhoneNumberInput('0212345678'); // '02-1234-5678'
```

<br />

### 대표번호
```ts title="typescript"
import { formatPhoneNumberInput } from '@modern-kit/utils';

formatPhoneNumberInput('1588'); // '1588'
formatPhoneNumberInput('15881234'); // '1588-1234'
```
