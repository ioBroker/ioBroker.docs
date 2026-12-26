---
chapters: {"pages":{"en/adapterref/iobroker.qhome-ess-hyb-g2/README.md":{"title":{"en":"ioBroker.qhome-ess-hyb-g2"},"content":"en/adapterref/iobroker.qhome-ess-hyb-g2/README.md"},"en/adapterref/iobroker.qhome-ess-hyb-g2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.qhome-ess-hyb-g2/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.qhome-ess-hyb-g2/DEVELOPMENT.md
title: Entwicklung
hash: m/QPsGLLoXiQQiRblSarzCT5Bugdm9oT/n3WgxAuosI=
---
# Entwicklung

## Einrichtung und Prüfungen

```bash
npm ci
npm run lint
npm test                 # unit tests (test/unit) and package file checks
npm run test:integration # starts the adapter in a test ioBroker instance (stable js-controller)
```

Unit-Tests liegen in `test/unit/`, nicht neben den Quellen in `lib/`: alles in `lib/` wird ausgeliefert, und der
`release-guard` behandelt jede Änderung dort als Änderung am Paket, für die eine neue Version erforderlich ist.

## Projektstruktur

| Weg               | Inhalt                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------- |
| `main.js`         | Adapter: Konfiguration, Polling-Schleife, Erstellung der Datenpunkte, Persistenz der Zähler |
| `lib/ess.js`      | Definitionen der Datenpunkte und Umwandlung der ESS-Antwort (`computeValues`)               |
| `lib/counters.js` | Energiezähler pro Zeitraum (Integration, Wechsel des Zeitraums, vorheriger Zeitraum)        |
| `lib/external.js` | Zusätzliche PV-Wechselrichter (abonnierte fremde Datenpunkte, Prüfung auf veraltete Werte)  |
| `lib/i18n.js`     | Übersetzungen aller Objektnamen (11 Sprachen)                                               |
| `admin/`          | Einstellungsseite (jsonConfig) und Übersetzungen (`admin/i18n/<lang>/translations.json`)    |

## Übersetzungen

Texte im Code und Log-Meldungen sind auf Englisch verfasst. Objektnamen sind i18n-Objekte in allen 11 Sprachen, erstellt mit `t("<English text>")` aus `lib/i18n.js` (neue Texte dort mit allen Übersetzungen hinzufügen); die Einstellungsseite verwendet
`"i18n": true` mit einem `translations.json` pro Sprache (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn).

## Veröffentlichungen

Releases werden durch den zentralen Workflow
[`Exc3pt10n/ioBroker-workflows`](https://github.com/Exc3pt10n/ioBroker-workflows) (`.github/workflows/test-and-release.yml`) erstellt:

1. Ein Pull Request, der ausgelieferte Dateien ändert, erhöht die Version **einmalig**: `version` in `package.json` /
   `package-lock.json`, `common.version` und ein neuer Eintrag oben in `common.news` (alle 11 Sprachen, höchstens 7
   Einträge) in `io-package.json`, sowie ein Changelog-Abschnitt `### X.Y.Z (YYYY-MM-DD)` im README. Der Check
   `release-guard` prüft dies im Pull Request.
2. Nach dem Merge in `main` setzt der Release-Job das Tag `vX.Y.Z` und erstellt einen GitHub-Release mit dem gepackten
   `.tgz`; anschließend veröffentlicht der Job `deploy` genau dieses Paket auf npm (Trusted Publishing).

Vor einem Pull Request prüfen Sie die Ergebnisse des ioBroker-Repository-Checkers:

```bash
npx @iobroker/repochecker https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2 <branch>
```

Personen ohne npm können das `.tgz` eines GitHub-Releases installieren:

```bash
iobroker url https://github.com/Exc3pt10n/ioBroker.qhome-ess-hyb-g2/releases/download/vX.Y.Z/iobroker.qhome-ess-hyb-g2-X.Y.Z.tgz qhome-ess-hyb-g2
```