---
chapters: {"pages":{"en/adapterref/iobroker.toshiba-ac/README.md":{"title":{"en":"ioBroker.toshiba-ac"},"content":"en/adapterref/iobroker.toshiba-ac/README.md"},"en/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.toshiba-ac/DEVELOPMENT.md
title: Entwicklung
hash: oBWIZw/fJRTmyW0k5QU4Xan3ei1GGtOnSFPZaWw9Mbc=
---
# Entwicklung

Hinweise für Mitwirkende. Benutzerdokumentation: [README.md](/#/adapters/toshiba-ac).

## Einrichtung und Prüfungen

```bash
npm install
npm run lint               # ESLint / Prettier (ioBroker configuration)
npm test                   # unit tests (node:test) and package tests (@iobroker/testing)
npm run test:integration   # adapter in a real js-controller test instance
```

Adapter in reinem JavaScript ohne Build-Schritt: `main.js` und `lib/` werden unverändert ausgeliefert.

## Struktur

| Datei                                        | Zweck                                                                                                |
| -------------------------------------------- | ---------------------------------------------------------------------------------------------------- |
| `main.js`                                    | Adapter: Objekte, Verarbeitung der Datenpunkte, Polling, Befehle                                     |
| `lib/httpApi.js`                             | REST-API der Toshiba Home AC Control Cloud (Anmeldung, Geräteliste, Registrierung, Energie)          |
| `lib/iotHub.js`                              | Verbindung zum Azure IoT Hub (MQTT): Echtzeit-Aktualisierungen und Befehle                           |
| `lib/fcuState.js`                            | Kodierung/Dekodierung des 19-Byte-Gerätezustands                                                     |
| `lib/features.js`                            | Unterstützte Funktionen pro Gerät (`MeritFeature`, Modell-ID)                                        |
| `admin/jsonConfig.json`, `admin/i18n/*.json` | Instanzeinstellungen; Texte werden in `admin/i18n/<lang>.json` übersetzt (alle 11 ioBroker-Sprachen) |

## Versionierung

Jede Änderung, die zusammengeführt werden soll, erhöht die Adapter-Version **einmal pro Pull Request**
(Semantic Versioning, solange < 1.0):

| Änderung                                       | Version                                       |
| ---------------------------------------------- | --------------------------------------------- |
| Neue Funktion                                  | Minor: 0.2.0 → 0.3.0                          |
| Fehlerbehebung, kleine Verbesserung            | Patch: 0.2.0 → 0.2.1                          |
| Inkompatible Änderung (Einstellungen, Objekte) | Minor, im Changelog mit **Breaking** markiert |

Reine Änderungen an Entwicklungswerkzeugen (CI-Workflows, Tests, Lint-Konfiguration, `DEVELOPMENT.md`, `CLAUDE.md`)
benötigen keine neue Version.

Bei jedem Release aktualisieren:

- `package.json` und `package-lock.json` (`version`, in der Lockfile oben und unter `packages[""]`)
- `io-package.json`: `common.version` und ein neuer Eintrag oben in `common.news` in allen 11 Sprachen
  (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn). Behalten Sie höchstens **7 Einträge** bei und nur Versionen, die auf npm existieren.
- `README.md`: Abschnitt `### X.Y.Z (YYYY-MM-DD)` oben im Changelog, Einträge auf Englisch im Stil
  `- (Exc3pt10n) …`. Die Release-Notes werden aus diesem Abschnitt übernommen. Ältere Einträge wandern nach `CHANGELOG_OLD.md`.

Wird ein Pull Request vor dem Merge erweitert, behält er diese eine Versionserhöhung bei (bei Bedarf Patch auf Minor anheben).
Nach einem Merge beginnt die nächste Änderung mit einer neuen Erhöhung.

## Freigeben

Releases werden automatisch vom zentralen Workflow aus
[Exc3pt10n/ioBroker-workflows](https://github.com/Exc3pt10n/ioBroker-workflows) erstellt, eingebunden in
`.github/workflows/test-and-release.yml` über `@v1` (Dateiname, wie er vom ioBroker-Repository-Checker und vom npm Trusted Publishing erwartet wird). Nach einem Merge nach `main` laufen alle Prüfungen; nur wenn sie bestanden werden und die Version aus
`package.json` noch keinen Tag hat, erstellt der Release-Job:

- den annotierten Tag `vX.Y.Z`,
- ein GitHub-Release mit den Release-Notes aus dem README-Changelog und dem gepackten `iobroker.toshiba-ac-X.Y.Z.tgz`,
- danach veröffentlicht der Job `deploy` genau dieses `.tgz` auf npm (`npm-publish.yml`, Trusted Publishing, ohne Token).

Erstellen oder pushen Sie Tags, Releases oder npm-Versionen niemals selbst - schon gar nicht für eine Versionserhöhung in einem
Feature-Branch. Ein versehentlich lokal erstellter Tag wird mit `git tag -d vX.Y.Z` entfernt. Ein Merge ohne
Versionserhöhung (z. B. nur Werkzeuge) erstellt kein Release.

Die `release-guard` prüft diese Regeln bei jedem Pull Request: Ändert ein Pull Request ausgelieferte Dateien
(`files`/`main` aus `package.json`, `io-package.json`) oder Laufzeitabhängigkeiten (auch nur in der Lockfile,
z. B. über `npm audit fix`), muss die Version erhöht und überall eingetragen werden.

## Verteilung über npm

Der Adapter wird über npm verteilt (Parameter `npm-package: true` im zentralen Workflow):

- Es gibt **kein** `prepare`-Skript.
- `common.nogit` ist in `io-package.json` gesetzt.
- `@iobroker/testing` bleibt aktuell (6.x), `admin` als globale Abhängigkeit mindestens in Version 7.6.20.
- Die Installation von GitHub (`…/tarball/…`) wird nicht mehr unterstützt.

Einmalige Schritte für Maintainer, wenn das Paket zum ersten Mal veröffentlicht wird:

1. Nach dem ersten Release veröffentlichen Sie das `.tgz` aus dem GitHub-Release einmalig von Hand
   (`npm publish iobroker.toshiba-ac-X.Y.Z.tgz --access public`). Trusted Publishing lässt sich erst einrichten,
   wenn das Paket existiert; der `deploy`-Job überspringt Versionen, die bereits existieren.
2. npmjs → Paket → Settings → Trusted Publishing: GitHub Actions, Owner `Exc3pt10n`, Repository
   `ioBroker.toshiba-ac`, Workflow `test-and-release.yml`.
3. Branch-Schutz von `main`: erforderliche Prüfungen `adapter / ci-result` und `check-and-lint`.

Prüfen Sie vor einem Pull Request die Ergebnisse des ioBroker-Repository-Checkers:

```bash
npx @iobroker/repochecker https://github.com/Exc3pt10n/ioBroker.toshiba-ac <branch>
```

und führen Sie `release-guard` lokal aus (mit einem Klon von ioBroker-workflows neben diesem Repository):

```bash
node ../ioBroker-workflows/scripts/check-release.mjs pr --base origin/main --npm-package true
```

## Automatisierte Tests (GitHub Actions)

`.github/workflows/test-and-release.yml` folgt dem ioBroker-Standardaufbau:

- `check-and-lint`: `ioBroker/testing-action-check` (Lint- und Paket-Tests)
- `adapter`: zentraler Workflow - Tests auf Node 22 und 24, Integrationstest, Installationstest des gepackten
  Pakets, `npm audit --omit=dev`, `release-guard` (Pull Requests) und das Release (nach einem Merge nach `main`)
- `adapter-tests`: Unit- und Integrationstests mit `ioBroker/testing-action-adapter` auf Node 22/24/26,
  Linux, Windows und macOS
- `deploy`: veröffentlicht ein neues Release auf npm
- wöchentlich: vollständige Matrix des zentralen Workflows (Linux + Windows, Node 22/24/26)

Erforderliche Prüfungen im Branch-Schutz von `main`: `adapter / ci-result` und `check-and-lint`.
Fehler im zentralen Workflow selbst gehören zu `Exc3pt10n/ioBroker-workflows`.

Beim Ändern der minimalen Node.js-Version: Aktualisieren Sie `engines` in `package.json`/`package-lock.json` und die
README (Anforderungen) gemeinsam.

## Sprache

Code, Log-Meldungen, Objektnamen und Dokumentation sind auf Englisch. Texte in `io-package.json`
(`titleLang`, `desc`, `news`) und die Admin-Übersetzungen in `admin/i18n/*.json` benötigen alle 11 ioBroker-Sprachen.