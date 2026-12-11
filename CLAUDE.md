# CLAUDE.md

Modern-kit is a Korean-language TypeScript monorepo that publishes `@modern-kit/react`, `@modern-kit/utils`, and `@modern-kit/types` as CJS + ESM. Every package must work in Next.js SSR.

## Verifying changes

- All packages (root): `yarn build` runs eslint, typecheck, tests, and build. Individually: `yarn eslint`, `yarn typecheck`, `yarn test`
- Single test (from the package directory): `yarn vitest run src/array/chunk`. Add `--typecheck` to also run `.test-d.ts` type tests.
- Benchmarks (`packages/utils`): `yarn test:bench`
- Docs: `yarn start` (`start:ko` / `start:en`), `yarn build:docs`

## Workspace

- Use `yarn` only, never npm. Yarn 4 runs in PnP mode without zero-installs: `.yarn/cache` and `.pnp.*` are not committed, so run `yarn install` after the lockfile changes.
- Packages import each other through their built `dist` (react → utils → types). Turborepo builds upstream packages first for `typecheck` and `test:run`; when running a package script directly, build upstream with `yarn build:all` first.
- Internal dependencies use `workspace:^`.
- Shared external dependencies use the catalogs in `.yarnrc.yml`:
  - If a dependency is in a catalog, reference it as `catalog:<name>` and never hard-code a version in `package.json`.
  - Upgrade versions only in `.yarnrc.yml`, then run `yarn install`.
  - A new dependency used by two or more workspaces goes into a catalog (an existing one or a new `stable/<group>`). Single-workspace dependencies may keep a normal range.
- Releases go through Changesets: add a changeset (`yarn changeset`) for package changes.

## Code rules

- Named exports only. No `React.FC`.
- Avoid `any` in public parameter and return types; use `unknown` or generics. `any` inside generic constraints such as `(...args: any[]) => any` is allowed.
- `@modern-kit/react` supports React >= 18 (peer dependency) while tests run on React 19, so don't use React 19-only APIs (`use`, `useActionState`, ref as a prop instead of `forwardRef`, etc.).
- Array parameters accept `T[] | readonly T[]`.
- Branch types on optional parameters with function overloads, each with its own JSDoc.
- Type names: `FunctionNameOptions` / `UseHookNameOptions` for options, `UseHookNameReturnType` for return types. Export types with `export type { ... }`.
- New utils function: export it from its category barrel `src/[category]/index.ts`; the build uses only category barrels as entries. A new category also needs `CATEGORY_LIST` in `packages/utils/rolldown.config.mjs` and `src/index.ts`.
- Guard browser APIs with `isServer()` / `isClient()` (utils `device`). In React hooks use `useIsomorphicLayoutEffect` and `useIsMounted`.
- Code comments, JSDoc, and commit messages are written in Korean.
- JSDoc on public APIs: `@description` (Korean), `@template`, `@param {Type} name`, `@returns`, `@example` (expected result as a comment), `@throws`, `@see` (MDN, RFC, or spec).

## Testing Conventions

- Test environment and global mocking rules: `.claude/rules/testing_rules.md`.
- Descriptions are Korean, end with `~해야 합니다`, and never use "should". Group cases with nested `describe` and follow Arrange-Act-Assert.
- React components: `renderSetup` from `packages/react/src/_internal/test/renderSetup` (includes `userEvent`). Hooks: `renderHook`.
- Optional utils test files: `[feature].server.spec.ts` (server cases in node), `[feature].test-d.ts` (type inference with `expectTypeOf`), `[feature].bench.ts` (compared against `lodash-es`).

## Documentation

- Every doc page needs a Korean file under `docs/docs/` and an English file at the same path under `docs/i18n/en/docusaurus-plugin-content-docs/current/`, with the same structure. Translate only the prose.
- Formats: `.claude/rules/utils_docs_md_format.md` (utils, `.md`), `.claude/rules/react_docs_mdx_format.md` (react, `.mdx`), `.claude/rules/types_docs_md_format.md` (types, `.md`).
