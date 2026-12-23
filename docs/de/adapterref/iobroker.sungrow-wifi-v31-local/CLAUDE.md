---
chapters: {"pages":{"en/adapterref/iobroker.sungrow-wifi-v31-local/README.md":{"title":{"en":"ioBroker.sungrow-wifi-v31-local"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/README.md"},"en/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md"},"en/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md":{"title":{"en":"Notes for further development"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md
title: Notizen für die weitere Entwicklung
hash: cmY4PTUEGuK+UrLHV9UutNld9X0QGkkOirTv5m12aOQ=
---
# Notizen für die weitere Entwicklung

## Versionierung

Jede Änderung, die ein Benutzer beim Betrieb des Adapters bemerkt (Funktion, Fehlerbehebung, geänderte oder entfernte Datenpunkte, Einstellungen), erhöht die Adapter-Version **einmal pro Pull Request** (Semantic Versioning, solange < 1.0):

| Änderung                                                                   | Version                                             |
| -------------------------------------------------------------------------- | --------------------------------------------------- |
| Neue Funktion                                                              | Minor: 0.6.0 → 0.7.0                                |
| Fehlerbehebung, kleine Verbesserung                                        | Patch: 0.6.0 → 0.6.1                                |
| Inkompatible Änderung (Datenpunkte, Texte, Einstellungen, Voraussetzungen) | Minor, im Changelog als **Breaking** gekennzeichnet |

Bei mehreren Änderungen in einem Pull Request gilt die höchste Stufe. Wird ein Pull Request vor dem Merge erweitert, behält er diese eine Erhöhung bei (bei Bedarf von Patch auf Minor anheben).

Ausnahme: rein interne Änderungen an Entwicklungswerkzeugen ohne Auswirkung auf Benutzer (CI-Workflows, Tests, Lint-Konfiguration, Dokumentation, `CLAUDE.md`) benötigen keine neue Version.

Manuell aktualisieren:

- `package.json` und `package-lock.json` (`version` oben und unter `packages[""]`),
- `io-package.json`: `common.version` und ein neuer Eintrag oben in `common.news` in allen 11 Sprachen (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn); höchstens **7 Einträge** behalten und nur Versionen, die auf npm existieren,
- `README.md`: Abschnitt `### X.Y.Z (YYYY-MM-DD)` oben im Changelog mit englischen Einträgen `- (Exc3pt10n) …`, Breaking Changes mit `**Breaking:**` gekennzeichnet. Die Release Notes werden daraus generiert, daher keinen Platzhalter wie `**WORK IN PROGRESS**` für eine Version verwenden. Alte Einträge nach `CHANGELOG_OLD.md` verschieben.
- Die deutsche Beschreibung in `docs/de/README.md` wird bei neuen Funktionen aktuell gehalten.

## Sprache

- `README.md` ist vollständig auf Englisch (ioBroker-Repochecker). `docs/de/README.md` ist die deutsche Benutzerdokumentation; keines von beiden enthält eine Installation von GitHub oder Entwicklerbefehle, diese gehören in `DEVELOPMENT.md`.
- Texte im Code sind Englisch: Logmeldungen, Objektnamen, Zustandstexte, Fehlermeldungen, Ausgabe von `tools/`.
- Texte in `admin/jsonConfig.json` und übersetzte Felder in `io-package.json` (`titleLang`, `desc`, News) enthalten immer alle 11 Sprachen.
- Antworten an den Maintainer im Chat sind auf Deutsch.

## Freigeben

Releases werden automatisch durch den zentralen Workflow aus [Exc3pt10n/ioBroker-workflows](https://github.com/Exc3pt10n/ioBroker-workflows) erstellt, eingebunden in `.github/workflows/test-and-release.yml` über `@v1` (Dateiname beibehalten: Repochecker und npm Trusted Publishing sind davon abhängig). Nach einem Merge auf `main` laufen alle Prüfungen; nur wenn sie grün sind und die Version aus `package.json` noch keinen Tag hat, erstellt der Release-Job:

- den annotierten Tag `vX.Y.Z`,
- ein GitHub-Release mit den Notizen aus dem Changelog-Abschnitt der README und dem gepackten `iobroker.sungrow-wifi-v31-local-X.Y.Z.tgz` als Asset,
- danach veröffentlicht der Job `deploy` (`npm-publish.yml`) genau diese `.tgz` auf npm (Trusted Publishing, kein Token).

**Niemals** selbst Tags, GitHub-Releases oder npm-Versionen erstellen oder pushen, insbesondere nicht für eine Versionserhöhung auf einem Feature-Branch. Ein versehentlich lokal erstellter Tag wird mit `git tag -d vX.Y.Z` gelöscht. Ein Merge ohne Versionserhöhung (z. B. nur Werkzeuge) erzeugt kein Release.

Das `release-guard` im Workflow prüft diese Regeln: Ändert ein Pull Request ausgelieferte Dateien (`admin/`, `lib/`, `main.js`, `io-package.json`, `tools/`), Laufzeitfelder in `package.json` oder Laufzeitpakete in der Lockdatei (z. B. durch `npm audit fix`), muss die Version erhöht und vollständig eingetragen werden.

Fehler im zentralen Workflow selbst gehören in `Exc3pt10n/ioBroker-workflows`.

## Verteilung über npm

Der Adapter wird über npm verteilt (`npm-package: true` im zentralen Workflow), nicht (noch nicht) über das ioBroker-Repository:

- Kein `prepare`-Skript; alles, was nur für die Entwicklung benötigt wird, steht in `devDependencies`.
- `common.nogit` wird in `io-package.json` gesetzt; eine Installation von GitHub (`tarball/main`, `tarball/release`) wird nicht mehr dokumentiert, der Branch `release` wird nicht mehr aktualisiert (`release-branch: ''`).
- `@iobroker/testing` bleibt aktuell (6.x), `admin` als globale Abhängigkeit mindestens in Version 7.6.20.
- Tester ohne npm können das `.tgz` aus einem GitHub-Release installieren: `iobroker url https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local/releases/download/vX.Y.Z/iobroker.sungrow-wifi-v31-local-X.Y.Z.tgz`

Vor einem Pull Request den ioBroker-Repochecker prüfen:

```bash
npx @iobroker/repochecker https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local <branch>
```

## Automatisierte Tests (GitHub Actions)

`.github/workflows/test-and-release.yml` folgt dem ioBroker-Standardaufbau:

- `check-and-lint`: `ioBroker/testing-action-check@v2` (Lint, Pakettests)
- `adapter`: zentraler Workflow (Tests auf Node 22/24, Integrations- und Installationstest, `npm audit --omit=dev`, `release-guard`, Release nach einem Merge auf `main`)
- `adapter-tests`: Unit- und Integrationstests mit `ioBroker/testing-action-adapter@v1` auf Node 22/24/26 unter Linux, Windows und macOS
- `deploy`: veröffentlicht nach einem Release auf npm
- wöchentlich und über `workflow_dispatch`: vollständige Matrix; `workflow_dispatch` auf `main` schließt zudem ein unterbrochenes Release ab

Erforderliche Prüfungen für den Branch-Schutz von `main`: `adapter / ci-result` und `check-and-lint`.

Wenn sich die minimale Node.js-Version ändert: Aktualisieren Sie `engines` in `package.json`/`package-lock.json` sowie die Anforderungen in `README.md` und `docs/de/README.md` gemeinsam.

## Prüfungen vor dem Push

```bash
npm run lint
npm test
npm run test:integration
```

Führen Sie den Release-Guard lokal aus (mit einem Klon von ioBroker-workflows neben diesem Repository):

```bash
node ../ioBroker-workflows/scripts/check-release.mjs pr --base origin/main --npm-package true
```