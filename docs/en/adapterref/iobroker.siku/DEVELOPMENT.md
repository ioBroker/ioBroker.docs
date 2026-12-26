---
chapters: {"pages":{"en/adapterref/iobroker.siku/README.md":{"title":{"en":"ioBroker.siku"},"content":"en/adapterref/iobroker.siku/README.md"},"en/adapterref/iobroker.siku/DEVELOPMENT.md":{"title":{"en":"Development and dependency security"},"content":"en/adapterref/iobroker.siku/DEVELOPMENT.md"},"en/adapterref/iobroker.siku/RELEASING.md":{"title":{"en":"Releasing and official ioBroker inclusion"},"content":"en/adapterref/iobroker.siku/RELEASING.md"}}}
---
# Development and dependency security

## Supported toolchain

Use a current patch of Node.js 22, 24 or 26 as in CI (`@iobroker/testing` requires
at least 22.19.0). Run `npm ci`, then:

```sh
npm run build
npm run check
npm test
npm run lint
npm run coverage
npm run audit:dependencies
npm run test:integration
```

The integration test uses the official `@iobroker/testing` harness. It installs an
isolated controller, starts the adapter without configured devices, and checks its
lifecycle. It does not use or modify an existing home ioBroker installation.
These tests require npm network access and are also run on Linux, macOS and Windows.

For interactive Admin and hardware tests, use a separate ioBroker test installation,
for example the [official Docker image](https://github.com/buanet/ioBroker.docker).
Build and pack the adapter with `npm run build && npm pack`, install that package in
the test installation, and upload its Admin files using the normal ioBroker tools.
Do not use a production installation as an unrestricted development sandbox. UDP
broadcast detection needs access to the device network; Docker Desktop's NAT network
does not automatically forward local-network broadcast packets.

## Why the old dev-server dependency was removed

`@iobroker/dev-server@0.8.0` still installs `bs-html-injector`, `request`, an old
`jsdom`, and `xmldom`. The obsolete HTML hot-reload stack has no supported update
that removes all its reported security problems. This adapter uses JSON config and
does not need HTML injection for builds, tests or the running adapter.

The dependency and `npm run dev-server` entry point are deliberately removed, rather
than moved to a global install to make an audit appear clean. This does mean the
old development server's interactive hot-reload feature is no longer provided by
this repository. Use integration tests for automated checks and a separate test
installation for interactive checks. Existing `.dev-server` data is not deleted or
migrated; stop any old development-server processes and do not keep using that
outdated environment. The repo audit does not inspect old profiles, global tools,
the separately installed integration controller or Docker images.

`@iobroker/adapter-dev` 2 changed its default JavaScript output target. The explicit
`node12` setting in `.buildconfig.json` preserves the previously generated `build/`
files byte for byte. It does not change the supported runtime (Node.js 22 or newer).
Change this target separately when intentionally regenerating the tracked files.

## Scoped compatibility-tested overrides

`@iobroker/testing` 6.3.6 supports the current controller and no longer depends
on `@alcalzone/esbuild-register`. The old npm alias is gone. Package tests reject
its reintroduction and compile a TypeScript fixture with the actual `esbuild`
resolved by `@iobroker/adapter-dev`, then run the result in a child process.

Mocha 12 and NYC 18 still request `glob` 13, and Mocha and NYC's `test-exclude` 8
request `minimatch` 10. Only these test and coverage tools use overrides for
`glob` 15 and `minimatch` 11. Check `npm ls --all`, `npm test` and `npm run coverage`
after updates: test discovery and coverage exclusions must keep working. Remove
each override once the corresponding consumer supports the newer versions.

NYC's `istanbul-lib-processinfo` is updated to the upstream fix (3.0.1), which uses
`node:crypto` instead of the old `uuid` dependency. No uuid override is needed.
Package tests check actual process-ID creation; the coverage command checks the
complete NYC path.

Keep overrides scoped to the affected consumers. `npm audit fix --force`, global
overrides and `--legacy-peer-deps` are not part of the update workflow.

## ESLint and TypeScript upgrades

The lockfile contains the latest compatible ESLint 9 and typescript-eslint 8 versions.
TypeScript 6.0.3 remains intentional: typescript-eslint currently supports
[`>=4.8.4 <6.1.0`](https://typescript-eslint.io/users/dependency-versions/), not
TypeScript 7. ESLint 10 alone does not change that restriction, and the React plugin
used by ioBroker's shared config also still requires ESLint 9 or older.
Re-evaluate the whole stack before merging a TypeScript or ESLint major upgrade.

The test-and-release workflow runs `audit:dependencies` as a blocking gate, including
development dependencies and low-severity findings. A zero-finding audit is a snapshot
of known npm advisories, not a general security guarantee.