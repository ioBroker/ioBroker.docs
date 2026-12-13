---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
---
# Ecovacs Deebot 2

An ioBroker adapter for controlling multiple Ecovacs DEEBOT robots through one cloud account, with maps and room controls in the same adapter. Manufacturer: [Ecovacs](https://www.ecovacs.com/).

## Release status

Version 0.10.107 has been tested by the project owner, including custom-area interaction and cleaning history. This does not establish compatibility with every model. Additional testers are welcome. The project is being prepared for public distribution; inclusion in the ioBroker Latest repository is not yet confirmed.

## Features

- Separate device trees and connections for multiple robots in one instance.
- Whole-home, room, room-group and custom-area cleaning, with pause, resume, stop and return-to-station commands where supported.
- Cleaning settings such as suction, water and cleaning mode, depending on model feedback.
- SVG and HTML maps with rooms, robot and station positions, map rotation and cleaning trails.
- Clickable room selection and movable/resizable custom-area rectangles in compatible VIS environments.
- Writable local room names and room groups.
- Multiple stored floor maps when supplied by the robot.
- Combined live report and persistent cleaning history.
- Model-dependent battery, consumables, cleaning statistics, device and station information, water warnings and other settings.
- Ecovacs e-mail verification and session renewal after rejected authentication tokens.

Only data supplied by a model can be displayed. Station activity, cleaning phases and history may require additional validation on other models. Water warnings are status/error reports, not a measured tank percentage.

## Requirements and setup

The current package requires Node.js 22 or later, js-controller 5.0.19 or later and Admin 6 or later. The prepared CI workflow targets Node.js 22 and 24.

Configure the Ecovacs account, two-letter country code and continent in the instance settings. If `auth.status` reports `verificationRequired`, enter the Ecovacs e-mail code in the adapter settings and save. Keep the configured or automatically derived client ID unchanged after verification.

The adapter communicates through the Ecovacs cloud using an included, modified copy of the `ecovacs-deebot` 0.9.6-beta.12 protocol library. An internet connection and a working Ecovacs account are required.

The release package contains compiled JavaScript. Direct GitHub installation is disabled with `common.nogit`; npm publication is required before ordinary installation through the ioBroker repositories.

## Objects and maps

Each robot has its own tree under `devices.<robot-name>`:

| Channel      | Purpose                                                 |
| ------------ | ------------------------------------------------------- |
| `info`       | Device details and model-dependent telemetry            |
| `status`     | Detection and compatibility information                 |
| `control`    | Cleaning commands and settings                          |
| `rooms`      | Rooms of the displayed map, names, groups and selection |
| `customArea` | Custom-area coordinates, display and start command      |
| `map`        | SVG/HTML map and floor selection                        |
| `history`    | Current report and stored events                        |
| `appearance` | Map appearance settings                                 |

Use `devices.<robot>.map.html` for the interactive HTML map in a compatible VIS HTML widget. Select rooms on the map or through their `selected` states, then use the appropriate cleaning control. Custom-area editing uses `customArea.active` and `customArea.values`.

Use `map.multiFloor.selectedId` to select the map **displayed by the adapter**. An empty value follows the latest map automatically. `map.multiFloor.list` lists known maps. The selected ID does not issue a physical floor-switch, restore or overwrite command to the robot. Move the robot to the desired floor and let it localize as required by its model. The expert `map.floors` objects retain individual map snapshots; ordinary room controls are under `rooms`.

`history.current` contains the current live report; `history.events` contains the stored event list. History describes reported or inferred transitions, with availability and accuracy depending on the robot's telemetry.

## Testing and feedback

For reports, include the adapter version, robot model, cleaning mode, whether the command came from ioBroker or the Ecovacs app, and the event sequence annotated with actual behavior. Remove account credentials, tokens and personal information before sharing exports.

## Development

Developer setup and testing instructions are available in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md).

## Changelog
### 0.10.124 (2026-12-13)

- Add configurable extended map diagnostics in the adapter settings.
- Keep diagnostics disabled by default.
- Preserve support for ECOVACS_MAP_DIAGNOSTICS=1.
- Improve privacy-conscious map event and room contour diagnostics.
- Preserve map retries after empty MapDataObject responses.
- Extend automated tests for diagnostic configuration.

### 0.10.123 (2026-12-11)

- Fix MQTT disconnect handling during adapter shutdown and restart.
- Prevent ioBroker shutdown timer warnings by using native Node.js timers.
- Improve MQTT unsubscribe error handling and socket cleanup.
- Update MQTT.js to 5.16.1 and refresh dependencies.
- Verify clean adapter restarts with two real Ecovacs robots.

### 0.10.122 (2026-12-10)

- Add a multilingual `info.unreachable` maintenance indicator for each robot, reflecting the inverse of its connection state.
- Move developer setup and testing instructions to `DEVELOPMENT.md`.
- Update ioBroker testing tools and pin `cross-spawn` to a patched version.

### 0.10.121 (2026-12-07)

- Add multilingual names for additional cleaning and auto-empty telemetry states.
- Add 11-language translations for Ecovacs system telemetry.
- Preserve individual floor names across all 11 ioBroker languages.

### 0.10.120 (2026-12-07)

- Add object name translations for all 11 supported ioBroker languages.
- Translate 185 object labels, including authentication and connection states.
- Add regression tests for multilingual object names and translation completeness.

### 0.10.119 (2026-12-05)

- Add German and English translations for ioBroker object names.
- Add regression tests for multilingual object names.
- Reduce npm package size by excluding TypeScript sources and tsconfig.json.

Earlier releases are documented in CHANGELOG_OLD.md.

## Dependency security

See [dependency security checks](/#/docs/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md) for the tested
versions, audit results and remaining hardware/CI validation. `npm run
test:security:all` checks the development dependency tree. This is an audit
snapshot, not a guarantee that no vulnerabilities exist. The older protocol
sources are locally maintained so that models such as DEEBOT 900 remain
available for testing.

## License

Copyright (c) 2026 Thomas H. (helfi9999@gmail.com). Distributed under **GPL-3.0-only**;
see [LICENSE](https://github.com/helfi9999/ioBroker.ecovacs-deebot2/blob/main/LICENSE). Original MIT notices for the earlier map project and
the Ecovacs adapter reference are preserved in [licenses](https://github.com/helfi9999/ioBroker.ecovacs-deebot2/blob/main/licenses).

This adapter uses Sascha Hölzel's GPL-licensed `ecovacs-deebot.js` library.
See [THIRD_PARTY_NOTICES.md](/#/docs/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md) for component origins,
retained notices, source availability and the original project icon.

This is an independent community project, not an official Ecovacs product.