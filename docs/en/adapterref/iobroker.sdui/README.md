---
chapters: {"pages":{"en/adapterref/iobroker.sdui/README.md":{"title":{"en":"ioBroker.sdui"},"content":"en/adapterref/iobroker.sdui/README.md"},"en/adapterref/iobroker.sdui/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sdui/DEVELOPMENT.md"}}}
---
# ioBroker.sdui

Unofficial community adapter for SDUI school timetables and
school news in ioBroker, including two VIS 2 widgets.

**Official SDUI website:** https://sdui.de/

**License:** MIT

> This is an independent community project.
> It is not affiliated with or endorsed by SDUI.

## Features

### Timetable

- Retrieve school timetable data from SDUI.
- Display weekly timetables from Monday to Friday.
- Show subjects, teachers, rooms and lesson times.
- Highlight substitutions and cancelled lessons.
- Configure subject colors and timetable appearance.
- Navigate between available timetable weeks.
- Retrieve future holiday information when provided by SDUI.
- Provide timetable data as ioBroker states, HTML and JSON.

### School news

- Retrieve available SDUI school news.
- Display messages in a VIS 2 dialog.
- Show a news indicator and unread message count.
- Mark individual messages as read.
- Mark all messages as read.

News read-status actions interact with SDUI. Timetable
retrieval is read-only.

## VIS 2 widgets

The adapter includes a widget set named **SDUI Widgets**.

Two widgets are available:

1. **Timetable (inventwo style)**
   - Weekly timetable display
   - Configurable appearance

2. **SDUI logo with news dialog**
   - SDUI logo
   - Unread news indicator
   - News dialog
   - Read-status controls

Both widgets include preview images in the VIS 2 editor.

Legacy widget bundles are retained for compatibility with
existing VIS 2 projects.

## Requirements

- A working ioBroker installation
- A supported Node.js version
- VIS 2 for the included widgets
- An SDUI account with access to school data
- Network connectivity to the SDUI service

Available data and actions depend on the permissions of
the SDUI account and the school's configuration.

## Installation

The adapter is published on npm as `iobroker.sdui`.

Installation through the ioBroker adapter list will be available
once the adapter has been added to the official ioBroker repository.

Until then, the adapter is intended for experienced users
testing the community release.

Back up your ioBroker installation before updating an adapter.

## Configuration

Open the SDUI adapter settings in ioBroker Admin.

The configuration includes:

- **identifier**: SDUI login identifier
- **password**: SDUI password
- **schoolSearch**: School search input
- **slink**: School selection
- **userId**: User selection
- **intervalMinutes**: Polling interval
- **daysPast**: Past timetable range
- **daysFuture**: Future timetable range

Some settings may require an active SDUI login or school
selection before values become available.

After saving the configuration, verify that the adapter
connects successfully and creates timetable/news states.

Never publish account credentials, authentication tokens
or personal school data.

## ioBroker data points

Examples for the first adapter instance:

### Timetable

- `sdui.0.timetable.weekGrid.html`
- `sdui.0.timetable.weekGrid.json`
- `sdui.0.timetable.weekGrid.navigationHtml`

Additional timetable, substitution and holiday data
points may be available depending on the SDUI response.

### News and controls

- `sdui.0.news.items`
- `sdui.0.news.count`
- `sdui.0.news.unread`
- `sdui.0.news.markRead`
- `sdui.0.news.markAllRead`
- `sdui.0.control.refresh`

Use control states only for their documented actions.

## JSON timetable fields

The simplified timetable, substitution and cancellation JSON states use the following field names. Raw JSON states have a different structure:

| Field | Meaning |
|---|---|
| `datum` | Lesson date |
| `stunde` | Lesson period |
| `beginn` | Start time |
| `ende` | End time |
| `fach` | Subject |
| `lehrer` | Teacher |
| `raum` | Room |
| `status` | Lesson status |

These German field names are retained for backward compatibility
with existing VIS views, Blockly scripts and JavaScript automations.

## Privacy and security

This adapter connects to SDUI using the configured account.

- Keep your SDUI credentials private.
- Do not publish ioBroker backups or instance configuration.
- Do not share screenshots containing student information.
- Check your school's rules and applicable privacy
  requirements before displaying school data publicly.
- News read-status actions may modify the read state
  associated with your SDUI account.

No real student data or credentials are included in this
public source repository.

## Development

Developer instructions are available in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.sdui/DEVELOPMENT.md).

## Changelog

### 0.6.31

- Removed temporary login and JWT diagnostics.
- Removed internal historical holiday diagnostics.
- Improved README formatting and development documentation.

### 0.6.30

- Added missing ioBroker release notes for version 0.6.29.
- Updated multilingual release notes for all supported languages.

### 0.6.29

- Updated configuration keys and state names to English.
- Preserved compatibility with existing subject color settings.
- Protected lesson states with custom configurations from automatic deletion.
- Updated existing object names without changing custom settings.
- Improved documentation, translations, and log messages.
- Added regression tests for object name updates.
- Improved automated validation and release preparation.

### 0.6.28

- Added the official ioBroker release script for automated future releases.

- Completed release note translations for all supported languages.

### 0.6.27

- Added missing release notes for version 0.6.26.

### 0.6.26

- Renamed adapter display title to "Sdui" in all supported languages.

### 0.6.25

- Updated Node.js and ioBroker compatibility requirements.
- Added admin translations for eleven languages.
- Improved responsive admin configuration.
- Updated repository metadata, documentation and CI workflow.

### 0.6.24

- Combined SDUI timetable and school news widgets for VIS 2.
- Added preview images for both widgets.
- Retained legacy widget compatibility.

## License

Copyright (c) 2026 helfi9999 helfi9999@gmail.com

MIT License. See [LICENSE](https://github.com/helfi9999/ioBroker.sdui/blob/main/LICENSE).