# Contributing

This is a pnpm + Turborepo monorepo on Node 24. `pnpm` reads the Node version from `devEngines` in the root `package.json` and downloads it if needed. CI, automated release PRs, GitHub Releases, and npm publishing are handled via GitHub Actions.

Published packages are bundled with [tsdown](https://tsdown.dev). Each build also runs [publint](https://publint.dev) and [Are the Types Wrong?](https://arethetypeswrong.github.io), and fails on any warning they report.

## Development

```bash
pnpm install
pnpm lint
pnpm format:check
pnpm typecheck
pnpm test
pnpm build
```

`pnpm test:coverage` runs the tests with coverage and writes an HTML report to each package's `coverage/index.html`. CI uploads the same reports to [Codecov](https://app.codecov.io/gh/mynthio/oss), which comments on every pull request with the change per package.

To work on a specific package:

```bash
cd packages/sdk
pnpm test
pnpm build
```

Source files import each other with explicit `.ts` extensions (enforced by lint), so they also run directly under Node.

Open a pull request against `main`.

## Commit Message Rules (Required)

Releases are generated from commit messages, so commits must follow Conventional Commits.

Use one of these types:

- `feat:`
- `fix:`
- `docs:`
- `chore:`
- `refactor:`
- `perf:`
- `test:`
- `build:`
- `ci:`
- `style:`
- `revert:`

Examples:

```text
feat: add async polling retry backoff
fix(convex): handle missing webhook signature header
feat!: remove deprecated image output field
```

Notes:

- Optional scope is supported: `feat(api): ...`
- Breaking changes should use `!` (for example `feat!:`) and/or a `BREAKING CHANGE:` footer
- PR CI validates commit subjects and will fail on invalid commit messages

## Release Process (Maintainers)

This repository uses [Release Please](https://github.com/googleapis/release-please) with a commit-based changelog.

How it works:

1. Changes are merged into `main` with Conventional Commit messages.
2. The `Release` workflow runs and updates/creates a Release Please PR with:
   - patch version bumps for affected packages
   - per-package `CHANGELOG.md` updates
   - release notes draft content
3. When the Release Please PR is merged, the workflow creates GitHub Releases and tags (e.g. `sdk-v1.0.0`).
4. Each released package is published to npm in a separate matrix job.

Important:

- npm publishing uses GitHub Actions OIDC (trusted publishing) and the `npm` environment in GitHub Actions
- Release Please is configured to always publish patch bumps; Conventional Commits still drive changelog grouping and release notes
- If commits do not follow Conventional Commits, changelog quality will be degraded

## Pull Request Checklist

- CI passes
- Commit messages follow Conventional Commits
- User-facing changes include docs/README updates when needed
- Breaking changes are clearly marked

## Claude Code plugin

The plugin in `plugins/mynth` keeps its own copy of the `mynth` skill, so that installing it copies only that folder. After changing `skills/mynth`:

1. Copy it over: `rm -rf plugins/mynth/skills/mynth && cp -R skills/mynth plugins/mynth/skills/`
2. Bump `version` in `plugins/mynth/.claude-plugin/plugin.json`. Without a new version, `claude plugin update` treats installed copies as current.
3. Check it: `claude plugin validate --strict ./plugins/mynth`
