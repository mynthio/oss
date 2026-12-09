# Mynth OSS

[![coverage](https://codecov.io/gh/mynthio/oss/badge.svg)](https://app.codecov.io/gh/mynthio/oss)

Open-source packages by [Mynth](https://mynth.io).

## Packages

| Package                                                          | Description                                                                     | npm                                                                                                                             | Coverage                                                                                                                                                    |
| ---------------------------------------------------------------- | ------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [`@mynthio/sdk`](./packages/sdk)                                 | Official SDK for Mynth image and video generation, analysis, and webhooks       | [![npm](https://img.shields.io/npm/v/@mynthio/sdk)](https://www.npmjs.com/package/@mynthio/sdk)                                 | [![coverage](https://codecov.io/gh/mynthio/oss/badge.svg?flag=sdk)](https://app.codecov.io/gh/mynthio/oss?flags%5B0%5D=sdk)                                 |
| [`@mynthio/cli`](./packages/cli)                                 | Official CLI for generating, analyzing, and delivering images from the terminal | [![npm](https://img.shields.io/npm/v/@mynthio/cli)](https://www.npmjs.com/package/@mynthio/cli)                                 | [![coverage](https://codecov.io/gh/mynthio/oss/badge.svg?flag=cli)](https://app.codecov.io/gh/mynthio/oss?flags%5B0%5D=cli)                                 |
| [`@mynthio/ai-sdk-provider`](./packages/ai-sdk-provider)         | Mynth image and video generation provider for the Vercel AI SDK                 | [![npm](https://img.shields.io/npm/v/@mynthio/ai-sdk-provider)](https://www.npmjs.com/package/@mynthio/ai-sdk-provider)         | [![coverage](https://codecov.io/gh/mynthio/oss/badge.svg?flag=ai-sdk-provider)](https://app.codecov.io/gh/mynthio/oss?flags%5B0%5D=ai-sdk-provider)         |
| [`@mynthio/tanstack-ai-adapter`](./packages/tanstack-ai-adapter) | Mynth image generation adapter for TanStack AI                                  | [![npm](https://img.shields.io/npm/v/@mynthio/tanstack-ai-adapter)](https://www.npmjs.com/package/@mynthio/tanstack-ai-adapter) | [![coverage](https://codecov.io/gh/mynthio/oss/badge.svg?flag=tanstack-ai-adapter)](https://app.codecov.io/gh/mynthio/oss?flags%5B0%5D=tanstack-ai-adapter) |

Install the CLI with `npm install -g @mynthio/cli`, or run it once with `npx @mynthio/cli --help`.

## MCP server

Mynth also runs a remote MCP server at `https://api.mynth.io/mcp`. There is nothing to install: point your MCP client at the URL and sign in with your Mynth account, or send a `mak_` API key as a Bearer token. For example, in Claude Code:

```bash
claude mcp add --transport http mynth https://api.mynth.io/mcp
```

Setup for other clients and the tool list: [mynth.io/docs/sdks/agents/mcp](https://mynth.io/docs/sdks/agents/mcp).

## Claude Code plugin

The [`mynth` plugin](./plugins/mynth) bundles the MCP server with the `mynth` skill. In Claude Code:

```text
/plugin install mynth --marketplace mynthio/oss
```

On Claude Code older than 2.1.275, add the marketplace first:

```bash
claude plugin marketplace add mynthio/oss
claude plugin install mynth@mynth
```

## Examples

| Example                                                                         | Description                                                          |
| ------------------------------------------------------------------------------- | -------------------------------------------------------------------- |
| [`tanstack-start-ai-mynth-adapter`](./examples/tanstack-start-ai-mynth-adapter) | Streaming image generation with TanStack Start and the Mynth adapter |

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md).

## License

MIT
