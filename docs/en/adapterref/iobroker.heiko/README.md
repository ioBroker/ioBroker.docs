---
BADGE-Release QA: https://github.com/Zorax24/ioBroker.heiko/actions/workflows/test-and-release.yml/badge.svg
BADGE-GitHub release: https://img.shields.io/github/v/release/Zorax24/ioBroker.heiko
BADGE-License: https://img.shields.io/github/license/Zorax24/ioBroker.heiko
chapters: {"pages":{"en/adapterref/iobroker.heiko/README.md":{"title":{"en":"HEIKO user guide"},"content":"en/adapterref/iobroker.heiko/README.md"},"en/adapterref/iobroker.heiko/controls.md":{"title":{"en":"Controls And State Semantics"},"content":"en/adapterref/iobroker.heiko/controls.md"},"en/adapterref/iobroker.heiko/migration.md":{"title":{"en":"Settings migration in 0.15.0"},"content":"en/adapterref/iobroker.heiko/migration.md"},"en/adapterref/iobroker.heiko/guide.md":{"title":{"en":"HEIKO · Setup and troubleshooting"},"content":"en/adapterref/iobroker.heiko/guide.md"},"en/adapterref/iobroker.heiko/operations.md":{"title":{"en":"Installation And Operations"},"content":"en/adapterref/iobroker.heiko/operations.md"},"en/adapterref/iobroker.heiko/validation.md":{"title":{"en":"Validation And Evidence"},"content":"en/adapterref/iobroker.heiko/validation.md"},"en/adapterref/iobroker.heiko/MAPPING.md":{"title":{"en":"HEIKO W600 protocol and state mapping"},"content":"en/adapterref/iobroker.heiko/MAPPING.md"}}}
---
# HEIKO user guide

[English](/#/adapters/heiko) · [Deutsch](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/de/README.md) · [Polski](https://github.com/Zorax24/ioBroker.heiko/blob/main/docs/pl/README.md)

HEIKO receives readings from the USR-W600 on your local network. MyHeatPump access is optional and disabled by default. Local monitoring works without a cloud account.

1. Follow the [quick start](https://github.com/Zorax24/ioBroker.heiko/blob/main/README.md#quick-start). Install through ioBroker Admin once HEIKO is listed in the selected repository.
2. Check the bind address and port before directing the W600 to the listener. Keep it on a trusted network. Verify `info.bridgeListening`, `info.connection` and the timestamp of the last reading.
3. Check [controls and limits](/#/docs/adapterref/iobroker.heiko/controls.md) before enabling writes. See the [ID migration table](/#/docs/adapterref/iobroker.heiko/migration.md) before upgrading to 0.15.0.
4. Back up the instance before updates. A missing reading is represented by an acknowledged null. The state and its history settings remain available.

[Setup and screenshots](/#/docs/adapterref/iobroker.heiko/guide.md) · [Operations and rollback](/#/docs/adapterref/iobroker.heiko/operations.md) · [Test coverage](/#/docs/adapterref/iobroker.heiko/validation.md) · [Protocol mapping](/#/docs/adapterref/iobroker.heiko/MAPPING.md)

## Changelog

### 0.16.0 (2026-12-16)

- Accept one W600 client by default. Allow an optional second client and restrict connections to a configured source IP. Undocumented commands 08 and 09 now require separate opt-in.
- Register the listening TCP port on supported controllers. Schedule cloud polls after completion and skip unchanged object metadata.
- Use English option labels and adapter messages. Mark heater runtimes with the ioBroker minute unit m. State IDs and numeric values stay unchanged.
- Move the protocol mapping to docs/en and update the setup guides.

### 0.15.0 (2026-12-16)

- Breaking change: settings move from Einstellungen.* to confirmedSettings.*. Back up ioBroker and update scripts, aliases and dashboards using the migration table.
- Migrate confirmed values and custom settings once. Mark migrated readings as stale until fresh data arrives. Never replay pending commands.
- Preserve history configuration when readings disappear, correct state roles and declare optional cloud access.
- Simplify the guides, document installation through Admin and remove unused code.

### 0.14.3 (2026-12-15)

- Show controller setup and database startup in the integration test logs for ioBroker review. Adapter behavior is unchanged.

### 0.14.2 (2026-12-15)

- Require a successful test run on the release tag before publishing. Adapter behavior is unchanged.

### 0.14.1 (2026-12-15)

- Update the installation guide and consolidate the release notes in the README. No changes to heat pump controls.
- Use GitHub Actions for npm publishing with a verifiable build origin.

### 0.14.0 (2026-12-15)

- Require Node.js 22.22.2 or later and migrate listener settings to `bind` and `port`.
- Disable upstream forwarding and raw-frame retention by default on new instances.
- Use portable IDs on new instances and preserve existing parameter IDs. Translate object names and descriptions and align state roles with ioBroker.
- Apply the same 16–24 °C whole-degree cooling limits to both local write paths.
- Limit raw requests to reads and check frame shape and telemetry freshness.

### 0.13.2

- Add Polish configuration labels, display names and descriptions for all 128 parameters, telemetry and operating/control states.
- Add Polish selection labels and a Polish quick-start guide. Existing object IDs, numeric options, ranges and control behavior remain unchanged.
- Extend offline translation and installed-object checks. Diagnostic messages and vendor/OS errors retain their existing languages.

## License

[MIT License](LICENSE)

Copyright (c) 2026 Zorax24 <zorax245@gmail.com>

[Third-party notices](THIRD_PARTY_NOTICES.md)