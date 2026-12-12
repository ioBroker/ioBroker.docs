---
chapters: {"pages":{"en/adapterref/iobroker.appliance-monitor/README.md":{"title":{"en":"ioBroker.appliance-monitor"},"content":"en/adapterref/iobroker.appliance-monitor/README.md"},"en/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md":{"title":{"en":"Development of ioBroker.appliance-monitor"},"content":"en/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.appliance-monitor/DEVELOPMENT.md
title: Entwicklung von ioBroker.appliance-monitor
hash: tkBcWn6ccDCQwppGyLSKr+7V3I/vyhKqAlWbPG0QIFo=
---
# Entwicklung von ioBroker.appliance-monitor

Diese Datei richtet sich an Personen, die am Adapter selbst arbeiten möchten. Benutzerdokumentation: [README.md](/#/adapters/appliance-monitor) (Englisch) und [doc/de/README.md](https://github.com/Kespri/ioBroker.appliance-monitor/blob/main/doc/de/README.md) (Deutsch).

## Anforderungen

- Node.js 22 oder neuer
- Die einzige Laufzeitabhängigkeit ist `@iobroker/adapter-core`.

## Layout

| Weg                     | Inhalt                                                                                     |
| ----------------------- | ------------------------------------------------------------------------------------------ |
| `main.js`               | Adapter: Einrichtung, Objekte, Behandlung von Datenpunkten, Admin-Nachrichten, Migrationen |
| `lib/detector.js`       | Erkennung von Läufen anhand der Leistung (Start, Pause, Ende, Abbruch, Stromausfall)       |
| `lib/statedetector.js`  | Erkennung von Läufen anhand eines Statusdatenpunkts                                        |
| `lib/notifier.js`       | Sprach- und Nachrichtenausgaben, Ruhezeiten                                                |
| `lib/recipients.js`     | Empfängertabellen und die Nutzlast für jeden Nachrichtenadapter                            |
| `lib/format.js`         | Aufbau der Nachrichten pro Dienst                                                          |
| `lib/advisor.js`        | Schwellenwertvorschläge aus alltäglichen Läufen                                            |
| `lib/learn.js`          | Lernlauf                                                                                   |
| `lib/texts.js`          | Standardtexte, Wörter und Einheiten                                                        |
| `lib/i18n.js`           | Sprache der erzeugten Texte, mehrsprachige Namen von Datenpunkten                          |
| `lib/objnames.js`       | Übersetzungen der Namen von Datenpunkten                                                   |
| `admin/jsonConfig.json` | Admin-Seite (JSON-Konfiguration)                                                           |

## Tests und Lint

```
npm install
npm test               # unit tests (node --test) and package check
npm run lint           # ESLint + Prettier
npm run test:integration
```

Der Integrationstest startet einen echten js-controller und läuft in GitHub Actions.

## Sprachen

- Admin-Texte in `admin/jsonConfig.json` sind englische Schlüssel; die Übersetzungen stehen in `admin/i18n/<lang>.json`.
  `test/i18n.test.js` prüft Schlüssel und Platzhalter jeder Sprache.
- Vom Adapter erzeugte Texte (Standardnachrichten, Einheiten, Antworten der Admin-Seite) verwenden `t('German', 'English')` aus
  `lib/i18n.js`: Deutsch, wenn die Systemsprache Deutsch ist, andernfalls Englisch.
- Namen von Datenpunkten verwenden `I.name('German', 'English')`; die übrigen neun Sprachen stammen aus `lib/objnames.js`.
- Logmeldungen sind ausschließlich auf Englisch und werden niemals übersetzt.

## Freigeben

1. Erhöhen Sie die Version in `package.json` und `io-package.json`, ergänzen Sie `news` (alle 11 Sprachen, höchstens 7 Einträge) sowie den Changelog-Eintrag in `README.md`.
2. Schieben Sie einen Tag `v<version>`. Der Job `deploy` in `.github/workflows/test-and-release.yml` stellt das Paket auf npm bereit (vertrauenswürdiges Publizieren mit Provenance) und erstellt das GitHub-Release.
3. Der Maintainer gibt das bereitgestellte Paket auf npm frei.