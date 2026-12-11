# CLAUDE.md (한국어 번역본)

> `CLAUDE.md`의 한국어 번역본입니다. Claude Code는 `CLAUDE.md`만 읽으므로, 내용을 바꿀 때는 `CLAUDE.md`를 먼저 고치고 이 파일을 함께 맞춥니다.

Modern-kit은 `@modern-kit/react`, `@modern-kit/utils`, `@modern-kit/types`를 CJS + ESM으로 배포하는 한국어 기반 TypeScript 모노레포입니다. 모든 패키지는 Next.js SSR 환경에서 동작해야 합니다.

## 변경 사항 확인

- 전체 패키지(루트): `yarn build`는 eslint, 타입 체크, 테스트, 빌드를 실행합니다. 개별 실행: `yarn eslint`, `yarn typecheck`, `yarn test`
- 테스트 하나만 실행(패키지 디렉터리에서): `yarn vitest run src/array/chunk`. `.test-d.ts` 타입 테스트까지 실행하려면 `--typecheck`를 붙입니다.
- 벤치마크(`packages/utils`): `yarn test:bench`
- 문서: `yarn start` (`start:ko` / `start:en`), `yarn build:docs`

## 워크스페이스

- npm은 쓰지 않고 `yarn`만 사용합니다. Yarn 4는 zero-install 없이 PnP 모드로 동작합니다. `.yarn/cache`와 `.pnp.*`는 커밋하지 않으므로 lockfile이 바뀌면 `yarn install`을 실행합니다.
- 패키지끼리는 빌드된 `dist`를 통해 서로 import합니다(react → utils → types). Turborepo가 `typecheck`, `test:run` 전에 상위 패키지를 먼저 빌드합니다. 패키지 스크립트를 직접 실행할 때는 먼저 `yarn build:all`로 상위 패키지를 빌드합니다.
- 내부 의존성은 `workspace:^`를 사용합니다.
- 공유 외부 의존성은 `.yarnrc.yml`의 catalog를 사용합니다.
  - catalog에 있는 의존성은 `catalog:<name>`으로 참조하고, `package.json`에 버전을 직접 적지 않습니다.
  - 버전은 `.yarnrc.yml`에서만 올리고 `yarn install`을 실행합니다.
  - 두 개 이상의 워크스페이스에서 쓰는 새 의존성은 catalog(기존 catalog 또는 새 `stable/<group>`)에 추가합니다. 한 워크스페이스에서만 쓰는 의존성은 일반 버전 범위를 써도 됩니다.
- 릴리스는 Changesets로 합니다. 패키지를 변경하면 changeset을 추가합니다(`yarn changeset`).

## 코드 규칙

- named export만 사용합니다. `React.FC`는 쓰지 않습니다.
- 공개 파라미터와 반환 타입에는 `any` 대신 `unknown`이나 제네릭을 씁니다. `(...args: any[]) => any` 같은 제네릭 제약 안의 `any`는 허용합니다.
- `@modern-kit/react`는 React 18 이상(peer dependency)을 지원하지만 테스트는 React 19에서 실행되므로, React 19 전용 API(`use`, `useActionState`, `forwardRef` 대신 ref를 prop으로 받는 방식 등)는 쓰지 않습니다.
- 배열 파라미터는 `T[] | readonly T[]`를 받습니다.
- 선택적 파라미터에 따라 타입이 갈리면 함수 오버로드로 작성하고, 시그니처마다 JSDoc을 따로 답니다.
- 타입 이름: 옵션은 `FunctionNameOptions` / `UseHookNameOptions`, 반환 타입은 `UseHookNameReturnType`. 타입은 `export type { ... }`으로 내보냅니다.
- utils에 새 함수를 추가하면 카테고리 barrel `src/[category]/index.ts`에서 export합니다. 빌드는 카테고리 barrel만 엔트리로 씁니다. 새 카테고리는 `packages/utils/rolldown.config.mjs`의 `CATEGORY_LIST`와 `src/index.ts`도 수정합니다.
- 브라우저 API는 `isServer()` / `isClient()`(utils `device`)로 분기합니다. React 훅에서는 `useIsomorphicLayoutEffect`와 `useIsMounted`를 사용합니다.
- 코드 주석, JSDoc, 커밋 메시지는 한국어로 작성합니다.
- 공개 API의 JSDoc: `@description`(한국어), `@template`, `@param {Type} name`, `@returns`, `@example`(기대 결과를 주석으로), `@throws`, `@see`(MDN, RFC, 스펙).

## Testing Conventions

- 테스트 환경과 전역 객체 모킹 규칙: `.claude/rules/testing_rules.md`.
- 설명은 한국어로 쓰고 `~해야 합니다`로 끝내며 "should"는 쓰지 않습니다. 케이스는 중첩 `describe`로 묶고 Arrange-Act-Assert 패턴을 따릅니다.
- React 컴포넌트: `packages/react/src/_internal/test/renderSetup`의 `renderSetup`(`userEvent` 포함). 훅: `renderHook`.
- utils의 선택적 테스트 파일: `[feature].server.spec.ts`(node 환경의 서버 케이스), `[feature].test-d.ts`(`expectTypeOf`로 타입 추론 검증), `[feature].bench.ts`(`lodash-es`와 비교).

## 문서

- 모든 문서 페이지는 `docs/docs/` 아래의 한국어 파일과, `docs/i18n/en/docusaurus-plugin-content-docs/current/` 아래 같은 경로의 영어 파일이 필요하며 구조를 같게 유지합니다. 설명 문장만 번역합니다.
- 형식: `.claude/rules/utils_docs_md_format.md`(utils, `.md`), `.claude/rules/react_docs_mdx_format.md`(react, `.mdx`), `.claude/rules/types_docs_md_format.md`(types, `.md`).
