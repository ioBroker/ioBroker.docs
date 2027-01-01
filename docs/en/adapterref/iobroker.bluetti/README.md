---
chapters: {"pages":{"en/adapterref/iobroker.bluetti/README.md":{"title":{"en":"ioBroker.bluetti"},"content":"en/adapterref/iobroker.bluetti/README.md"},"en/adapterref/iobroker.bluetti/docs/research/bluetti-ha-api-notes.md":{"title":{"en":"BLUETTI Home Assistant API Notes"},"content":"en/adapterref/iobroker.bluetti/docs/research/bluetti-ha-api-notes.md"},"en/adapterref/iobroker.bluetti/docs/auth-flow.md":{"title":{"en":"BLUETTI Auth, Token and Device Selection Flow"},"content":"en/adapterref/iobroker.bluetti/docs/auth-flow.md"}}}
---
<div align="center">

<img src="admin/bluetti.png" alt="BLUETTI" width="120" />

# ioBroker.bluetti

**Read-only ioBroker adapter for [BLUETTI](https://www.bluettipower.com) power stations — battery, solar, grid and load telemetry from the BLUETTI cloud.**

[![NPM version](https://img.shields.io/npm/v/iobroker.bluetti.svg)](https://www.npmjs.com/package/iobroker.bluetti)
[![Downloads](https://img.shields.io/npm/dm/iobroker.bluetti.svg)](https://www.npmjs.com/package/iobroker.bluetti)
<!-- Badges removed until adapter is in ioBroker repository (#81) -->
<!-- ![Number of Installations](https://iobroker.live/badges/bluetti-installed.svg) -->
<!-- ![Current version in stable repository](https://iobroker.live/badges/bluetti-stable.svg) -->
![Test and Release](https://github.com/Percy2Live/ioBroker.bluetti/workflows/Test%20and%20Release/badge.svg)

</div>

---

Bring your BLUETTI power station's live data into ioBroker: state of charge, PV/grid input and AC/DC output power, plus connection and health indicators for UPS-style automations. Authentication uses the same BLUETTI cloud login as the official Home Assistant integration — no app passwords, no scraping.

> **Status:** working and verified end-to-end against a live BLUETTI account (Elite 30 V2) on js-controller 7.0.7. Available in the ioBroker **beta** repository (formerly called **latest**). The core telemetry is stable; richer per-model telemetry is still being validated against real payloads.

## ✨ Features

- 🔋 **Battery & power telemetry** — state of charge, PV input, grid input, AC/DC output power
- 🔐 **Secure cloud login** — BLUETTI OAuth with built-in credentials; the token is stored encrypted and refreshed automatically
- 🔎 **Device discovery** — pick your device from a list after login
- 🩺 **Health & connection states** — reachability, consecutive failures and a conservative outage-suspicion signal for UPS automations
- 👀 **Read-only & safe** — the adapter never writes to your device (no mode/AC/DC/firmware changes)

## 🔌 Supported devices

| Model | Product codes | Status |
|---|---|---|
| BLUETTI Elite 30 V2 | `EL30V2`, `PR30V2` | ✅ Verified |

Other BLUETTI models that expose the same cloud API are likely to work but are not yet validated. Sanitized real-world payloads are welcome to help extend support.

## 📦 Requirements

- ioBroker with **js-controller ≥ 6.0.11** and **admin ≥ 7.8.23**
- A BLUETTI account with your device bound in the BLUETTI app
- The device connected to the BLUETTI cloud (online in the app)

## 🚀 Installation & setup

> The adapter is available in the ioBroker **beta** repository (formerly called **latest**). If the **Adapters** tab in Admin does not list "bluetti", open the system settings, activate **beta** on the **Repositories** tab and reload the adapter list. This setting applies to all adapters.

1. Install the adapter and create a `bluetti.0` instance.
2. Open the instance configuration in ioBroker Admin.
3. Click **Authenticate with BLUETTI** and complete the login in the browser window that opens. The adapter uses its built-in BLUETTI client credentials, so no client ID/secret fields are shown in the admin UI.
4. Pick your device from the **device selector**.
5. **Save.** Polling starts automatically; `info.connection` turns `true` once the first poll succeeds.

You only authenticate once — the token is kept encrypted in the `auth.tokenJson` state and refreshed in the background.

> **Security note:** The OAuth token is stored in an encrypted ioBroker state (`auth.tokenJson`) with `read: false, write: false`. The encryption protects against casual exposure and backup/file-system access. Any ioBroker admin user can still read and decrypt the state via scripting or the REST API, since the encryption key is instance-wide. This is an accepted tradeoff: ioBroker admin users already have full system access, so the encrypted state does not weaken the overall security posture.

If you need to override the built-in client credentials for expert/debug use, edit the instance's native object directly in ioBroker. The adapter still falls back to its shipped defaults when those native values are empty.

## 📊 Objects & states

All states are **read-only**.

### `info`
| State | Type | Description |
|---|---|---|
| `info.connection` | `boolean` | True when authenticated and a selected device returns usable data |

### `device`
| State | Type | Description |
|---|---|---|
| `device.serial` | `string` | Device serial number |
| `device.model` | `string` | Device model |
| `device.name` | `string` | Device name |
| `device.online` | `boolean` | Whether the device is online in the BLUETTI cloud |
| `device.unreachable` | `boolean` | True when the device is offline in the BLUETTI cloud (inverse of `device.online`, role `indicator.maintenance.unreach`) |
| `device.workMode` | `string` | Current working mode as reported by the device (raw enum, e.g. `workmode_3`) |

### `battery`
| State | Type | Description |
|---|---|---|
| `battery.soc` | `number %` | Battery state of charge |
| `battery.dischargeRemaining` | `number min` | Estimated minutes until empty at the current load |
| `battery.chargeRemaining` | `number min` | Estimated minutes until fully charged; 0 when not charging |

### `power`
| State | Type | Description |
|---|---|---|
| `power.pvInput` | `number W` | Photovoltaic (solar) input power |
| `power.gridInput` | `number W` | Grid input power |
| `power.acOutput` | `number W` | AC output (load) power |
| `power.dcOutput` | `number W` | DC output (load) power |
| `power.acOutputActive` | `boolean` | Whether the AC output is currently switched on |
| `power.dcOutputActive` | `boolean` | Whether the DC output is currently switched on |
| `power.acEco` | `boolean` | Whether AC ECO power-saving mode is enabled |
| `power.dcEco` | `boolean` | Whether DC ECO power-saving mode is enabled |

### `health`
| State | Type | Description |
|---|---|---|
| `health.outageSuspected` | `boolean` | Conservative outage-suspicion trigger |
| `health.consecutiveFailures` | `number` | Consecutive polling failures |
| `health.authFailed` | `boolean` | BLUETTI permanently rejects the login and you need to log in again; not set for a short rejection |

### `status`
| State | Type | Description |
|---|---|---|
| `status.lastUpdate` | `string` | Timestamp of the last successful poll |
| `status.lastError` | `string` | Last sanitized error message; while `health.authFailed` is set, it asks you to log in again in the adapter settings |

## ⚙️ Configuration

| Option | Default | Description |
|---|---|---|
| Poll interval | `300 s` | How often the BLUETTI cloud is polled for fresh telemetry |
| OAuth client ID / secret | built in | Not exposed in Admin; expert overrides remain available via direct native-object edit |

## ⚠️ Cloud dependency & UPS caveat

This adapter reads from the **BLUETTI cloud**, so it depends on your internet connection and BLUETTI's servers being reachable.

A cloud-only adapter **cannot prove a grid outage on its own**. It can only expose evidence — stale telemetry, cloud/device reachability, and repeated polling failures. For reliable power-outage automations, combine these states with at least one **local** signal, such as a router/ping check, a smart meter, a Shelly/energy meter, or a dedicated UPS signal.

## 🛠️ Development

The adapter is a TypeScript, class-based ioBroker adapter with a JSON admin config, scaffolded with `@iobroker/create-adapter`.

| Script | Purpose |
|---|---|
| `npm run build` | Compile TypeScript sources |
| `npm run check` | Type-check without emitting |
| `npm run lint` | Run ESLint |
| `npm test` | Run unit and package tests |
| `npm run test:integration` | Run the ioBroker startup integration test |
| `npm run test:repo` | Run the ioBroker repository checker locally |

Architecture and research notes:

- [BLUETTI Home Assistant API notes](/#/docs/adapterref/iobroker.bluetti/docs/research/bluetti-ha-api-notes.md) — source-backed upstream OAuth, token, device and telemetry findings.
- [Auth, token and device-selection flow](/#/docs/adapterref/iobroker.bluetti/docs/auth-flow.md) — the OAuth/token/device architecture, with the current implementation status noted at the top.

If you find this adapter useful, you can support its development through [GitHub Sponsors](https://github.com/sponsors/Percy2Live).

## Changelog

<!-- markdownlint-disable-next-line MD024 -->
### 1.1.2 (2026-12-24)
- Fixed false authentication failures: BLUETTI sometimes rejects a valid login for a short time. After refreshing the token, the adapter now waits 5 and then 15 seconds and asks again with the same token.
- `health.authFailed` is now only set when the login is really invalid: BLUETTI rejects the token refresh, or at least three polls in a row are rejected over 30 minutes or more. `status.lastError` then asks you to log in again in the adapter settings. An unreachable cloud is still reported as an outage.
- Rejected requests are now logged at info level, without any login data.

<!-- markdownlint-disable-next-line MD024 -->
### 1.1.1 (2026-12-23)
- Added `device.unreachable` (role `indicator.maintenance.unreach`), always the inverse of `device.online`, so typedetector-based visualisations and iot detect an unreachable station. `device.online` is unchanged (#202).
- Fixed a single glitched poll writing 0 across all telemetry (soc, gridInput, acOutput, dischargeRemaining): BLUETTI occasionally answers an otherwise successful poll with the device marked offline and/or an empty stateList, which the adapter wrote through as zeros, so the history showed a phantom empty battery and any soc/gridInput alarm would fire. Such a non-authoritative snapshot now holds the last-known values and flags `health.socStale`/`health.telemetryFresh` instead of overwriting them, and the held poll is logged as a warning (#185).
- Version 1.1.0 was tagged but never published to npm; its changes are part of 1.1.1.

<!-- markdownlint-disable-next-line MD024 -->
### 1.0.2 (2026-09-29)
- Fixed re-authentication having no effect until a manual instance restart: after completing the admin OAuth login the running poll loop kept using the previous (often expired) token, leaving `info.connection` false with no telemetry. The poll loop is now rebuilt with the new token immediately after re-auth (#175).
- Fixed a single transient token refresh failure (network error, timeout, 5xx) blocking telemetry for up to 75 minutes: the refresh retry backoff is now classified per error. Rejected credentials (invalid_grant / other 4xx) still back off for an hour, but a transient failure only skips roughly the next poll (#178).
- The underlying reason of a failed token refresh is now logged once as a warning, so it is visible even though `status.lastError` is later overwritten by the throttle message (#178).
- Fixed the token being refreshed on every poll: BLUETTI delivers the numeric OAuth fields (notably `expires_in`) as strings, which the token normalizer dropped, so no expiry could be derived and `isNearExpiry()` stayed true. Numeric strings are now coerced, restoring the #46 behaviour of refreshing only near real expiry (#178).

<!-- markdownlint-disable-next-line MD024 -->
### 1.0.1 (2026-09-25)
- Fixed polling stopping permanently after a single stuck poll: a hung request or state write could block the poll loop before it rescheduled, leaving the instance alive but silently not fetching. A per-cycle watchdog now abandons a stuck poll and reschedules with backoff (#171).
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.

### 1.0.0

- First stable release: full repochecker compliance, OIDC trusted publishing with provenance signing.
- All pre-release repochecker findings resolved (#103–#107, #123, #124).
- Object structure dump validated and attached to ioBroker repository submission (#108).
- Adapter submitted to ioBroker latest repository (#81).

### 0.0.2

- Trusted publishing setup: OIDC-based npm publish with provenance signing, registry-url and npm 11 in CI.
- Populate `device.model` and `device.name` from `getUserProducts` cache; resolve `workMode` labels via `supportModeValues`.
- Device selector always visible; empty list signals unauthenticated state.
- Degrade gracefully when persisted OAuth token is corrupt instead of crashing the adapter.
- Refresh device list after OAuth completes without reopening the config dialog.
- Redact device serial in info-level polling log line.
- Repo cleanup: remove non-adapter files, redundant `publishConfig`, and GitHub/npm install instructions from README.
- Remove `prepare` lifecycle script and set `common.nogit` to suppress repochecker warnings.
- Add local repochecker audit results and prepare `ioBroker.repositories` submission entry.

### 0.0.1

- Initial release: BLUETTI cloud OAuth login, device discovery/selection, and read-only telemetry polling for the Elite 30 V2.
- Added verified Elite 30 V2 telemetry from a real `deviceStates` payload: battery discharge/charge time remaining, AC/DC output and ECO status, and working mode.

Older entries are kept in CHANGELOG_OLD.md.

## License

MIT License — see the [LICENSE](https://github.com/Percy2Live/ioBroker.bluetti/blob/main/LICENSE) file for the full license text.

Copyright (c) 2026 Percy2Live <iobroker@own-automation.com>