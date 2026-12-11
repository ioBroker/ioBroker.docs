---
chapters: {"pages":{"en/adapterref/iobroker.appliance-monitor/README.md":{"title":{"en":"ioBroker.appliance-monitor"},"content":"en/adapterref/iobroker.appliance-monitor/README.md"},"en/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md":{"title":{"en":"Development of ioBroker.appliance-monitor"},"content":"en/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md"}}}
---
# Development of ioBroker.appliance-monitor

This file is for people who want to work on the adapter itself. User documentation: [README.md](/#/adapters/appliance-monitor)
(English) and [doc/de/README.md](https://github.com/Kespri/ioBroker.appliance-monitor/blob/main/doc/de/README.md) (German).

## Requirements

- Node.js 22 or newer
- The only runtime dependency is `@iobroker/adapter-core`.

## Layout

| Path                    | Content                                                             |
| ----------------------- | ------------------------------------------------------------------- |
| `main.js`               | adapter: setup, objects, state handling, admin messages, migrations |
| `lib/detector.js`       | run detection from power (start, pause, end, abort, outage)         |
| `lib/statedetector.js`  | run detection from a status datapoint                               |
| `lib/notifier.js`       | speech and message outputs, quiet times                             |
| `lib/recipients.js`     | recipient tables and the payload for each messaging adapter         |
| `lib/format.js`         | layout of the messages per service                                  |
| `lib/advisor.js`        | threshold suggestions from everyday runs                            |
| `lib/learn.js`          | learning run                                                        |
| `lib/texts.js`          | default texts, words and units                                      |
| `lib/i18n.js`           | language of generated texts, multilingual datapoint names           |
| `lib/objnames.js`       | translations of the datapoint names                                 |
| `admin/jsonConfig.json` | admin page (JSON config)                                            |

## Tests and lint

```
npm install
npm test               # unit tests (node --test) and package check
npm run lint           # ESLint + Prettier
npm run test:integration
```

The integration test starts a real js-controller and runs in GitHub Actions.

## Languages

- Admin texts in `admin/jsonConfig.json` are English keys; the translations are in `admin/i18n/<lang>.json`.
  `test/i18n.test.js` checks keys and placeholders of every language.
- Texts the adapter generates (default messages, units, admin replies) use `t('German', 'English')` from
  `lib/i18n.js`: German if the system language is German, English otherwise.
- Datapoint names use `I.name('German', 'English')`; the other nine languages come from `lib/objnames.js`.
- Log messages are English only and never translated.

## Release

1. Raise the version in `package.json` and `io-package.json`, add `news` (all 11 languages, at most 7 entries) and
   the changelog entry in `README.md`.
2. Push a tag `v<version>`. The `deploy` job in `.github/workflows/test-and-release.yml` stages the package on npm
   (trusted publishing with provenance) and creates the GitHub release.
3. The maintainer approves the staged package on npm.