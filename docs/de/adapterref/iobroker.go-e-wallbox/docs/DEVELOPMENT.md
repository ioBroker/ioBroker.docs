---
chapters: {"pages":{"en/adapterref/iobroker.go-e-wallbox/README.md":{"title":{"en":"ioBroker.go-e-wallbox"},"content":"en/adapterref/iobroker.go-e-wallbox/README.md"},"en/adapterref/iobroker.go-e-wallbox/docs/DEVELOPMENT.md":{"title":{"en":"Development notes"},"content":"en/adapterref/iobroker.go-e-wallbox/docs/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.go-e-wallbox/docs/DEVELOPMENT.md
title: Entwicklungsnotizen
hash: RoJ31JSKc9nfSi6ileoSuAuBu5307hDFhIyPlBrDJes=
---
# Entwicklungsnotizen

## Ziel und Umfang

`go-e-wallbox` spiegelt einen go-e Charger in ioBroker-Datenpunkte. Er enthält keine Ladelogik und soll auch so bleiben: keine Überschusssteuerung, keine Zeitpläne, keine Annahmen darüber, was der Nutzer mit der Wallbox erreichen will.

Einzige Quelle für das Verhalten der Wallbox ist die [offizielle go-e-API-Dokumentation](https://github.com/goecharger/go-eCharger-API-v2) sowie Messungen an realen Geräten. Der Adapter wird von Grund auf neu geschrieben; Code anderer Adapter wird nicht als Vorlage verwendet.

## Layout

| Weg                          | Inhalt                                                                                                |
| ---------------------------- | ----------------------------------------------------------------------------------------------------- |
| `src/main.ts`                | Adapter-Klasse: Konfiguration, Abfrageschleife, Objekterstellung, Schreibverarbeitung                 |
| `src/lib/transport.ts`       | Schnittstelle von `ChargerTransport`: `read(keys)` und `write(key, value)`                            |
| `src/lib/httpV2Transport.ts` | Lokale HTTP-API v2 (`/api/status?filter=…`, `/api/set?key=<json>`)                                    |
| `src/lib/datapoints.ts`      | Tabelle aller Datenpunkte: ID, API-Schlüssel, Typ, Rolle, Einheit, Werteliste, Lese-/Schreibzuordnung |
| `src/i18n/<lang>.json`       | Namen von Kanälen und Datenpunkten, Schlüssel = ID unterhalb des Geräts (`src/lib/i18n.ts`)           |
| `src/lib/*.test.ts`          | Unit-Tests, kompiliert nach `build/` und von dort ausgeführt (nicht Teil des npm-Pakets)              |
| `admin/jsonConfig.json`      | Instanzeinstellungen; Texte in `admin/i18n/<lang>.json`                                               |
| `test/package.js`            | Validierung von `package.json` und `io-package.json`                                                  |
| `test/integration.js`        | Startet den Adapter in einem echten js-controller                                                     |
| `scripts/check-release.mjs`  | Prüft vor einem Release Versionen, News und Release Notes                                             |
| `docs/de/README.md`          | Deutsche README; synchron halten mit `README.md`                                                      |

## Werkzeuge

| Werkzeug                                                                    | Wird verwendet für                                                               |
| --------------------------------------------------------------------------- | -------------------------------------------------------------------------------- |
| [`@iobroker/testing`](https://github.com/ioBroker/testing)                  | Paket- und Integrationstests; bringt außerdem `mocha` mit                        |
| [`@iobroker/eslint-config`](https://github.com/ioBroker/eslint-config)      | Lint- und Formatierungsregeln (`npm run lint`, Formate `--fix`)                  |
| [`@iobroker/adapter-dev`](https://github.com/ioBroker/adapter-dev)          | `npm run translate`: ergänzt fehlende Sprachen                                   |
| [`@alcalzone/release-script`](https://github.com/AlCalzone/release-script)  | `npm run release`: Version, Changelog, News, Commit, Tag, Push                   |
| ioBroker-GitHub-Actions (`testing-action-check`, `-adapter`, `-deploy`)     | CI: Prüfungen, Tests auf allen Systemen, npm-Veröffentlichung und GitHub-Release |
| [`@iobroker/repochecker`](https://github.com/ioBroker/ioBroker.repochecker) | Anforderungen des ioBroker-Repositorys (Ausführung mit `npx`, siehe unten)       |
| Dependabot                                                                  | Monatliche Pull Requests für Abhängigkeitsaktualisierungen                       |

## So funktioniert es

- Eine Abfrageschleife pro Wallbox. Jeder Zyklus ist eine einzelne gefilterte Statusanfrage, die genau die Schlüssel enthält, die die Datenpunkte benötigen, zusätzlich zu den weiteren Schlüsseln des Nutzers.
- Die Seriennummer (`sse`) wird zur Geräte-ID. Vor der ersten Antwort wird nichts angelegt.
- Ein Datenpunkt-Objekt wird beim ersten Mal angelegt, wenn die Firmware seinen Schlüssel liefert. Schlüssel, die eine Firmware nicht kennt, bleiben einfach weg.
- Datenpunkte werden nur geschrieben, wenn sich der Wert geändert hat; Messwerte werden in `datapoints.ts` gerundet, um das Rauschen gering zu halten.
- Ein Schreibvorgang (`ack = false`) wird vom Datenpunkt validiert, gesendet und nach einer Sekunde von einem erneuten Lesen gefolgt. Der Datenpunkt wird mit dem Wert bestätigt, den die Wallbox meldet. Bei jedem Fehler wird der zuletzt gemeldete Wert wiederhergestellt.
- Im Nur-Lese-Modus wird niemals etwas gesendet.

## Konventionen

- Werte werden auf der Transportebene unter den Schlüsselnamen der API v2 gemeldet, unabhängig davon, welche API sie geliefert hat. Ein Transport für die Legacy-API v1 muss ihre Felder in diese Namen übersetzen; die Datenpunkte dürfen sich nicht ändern.
- Datenpunkt-IDs sind Teil der öffentlichen Schnittstelle. Benennen Sie einen bestehenden Datenpunkt nicht um und skalieren Sie ihn nicht neu; legen Sie stattdessen einen neuen an.
- Code, Logmeldungen und Commit-Meldungen sind auf Englisch. Nutzertexte liegen auf Englisch und Deutsch vor.
- Admin-Texte (`admin/i18n/en.json`, `de.json`), Namen von Kanälen und Datenpunkten (`src/i18n/en.json`, `de.json`) sowie `titleLang`/`desc` in `io-package.json` werden von Hand auf Englisch und Deutsch geschrieben. Die Namen der Instanz-Objekte in `io-package.json` werden aus den `instance.*`-Schlüsseln in `src/i18n` kopiert; ein Unit-Test vergleicht sie. `npm run translate` ergänzt die übrigen ioBroker-Sprachen per maschineller Übersetzung; bestehende Texte überschreibt es nicht. Der Prüfer des ioBroker-Repositorys verlangt alle Sprachen.
- Die Member-Namen der Adapter-Klasse dürfen nicht mit Membern der ioBroker-Basisklasse kollidieren (zum Beispiel `connected` oder `createDevice`); die Typprüfung meldet solche Kollisionen.
- Kein Beispiel in Code, Tests oder Dokumentation darf echte Adressen, Seriennummern oder andere Daten einer tatsächlichen Installation enthalten. Verwenden Sie offensichtlich generische Werte.

## Einen Datenpunkt hinzufügen

1. Schlagen Sie den Schlüssel in der API-Dokumentation nach (Typ, Lesen/Schreiben, Werteliste).
2. Fügen Sie einen Eintrag zu `DATAPOINTS` in `src/lib/datapoints.ts` hinzu. Verwenden Sie die Hilfsfunktionen (`numberOf`, `enumTo`, …); eine `read`-Funktion gibt `undefined` zurück, wenn der Schlüssel fehlt, und `null`, wenn die Wallbox keinen Wert meldet.
3. Fügen Sie einen Unit-Test hinzu oder erweitern Sie einen bestehenden.
4. Dokumentieren Sie den Datenpunkt in beiden READMEs.

## Prüfungen vor jedem Commit

```bash
npm run check
npm run lint
npm test
```

`npm run test:integration` lädt einen js-controller herunter und dauert etwa eine Minute; führen Sie es vor einem Release und nach Änderungen an `main.ts` oder `io-package.json` aus.

## Einen Fehler beheben

1. Reproduzieren Sie das Problem und finden Sie die Ursache. Messen Sie nach Möglichkeit an einer realen Wallbox: Speichern Sie für jeden Datenpunkt des Geräts die vollständige `/api/status` und vergleichen Sie die Dateien. Diese Dateien enthalten Daten Ihrer Installation; committen Sie sie niemals und hängen Sie sie nicht an Issues an.
2. Bevorzugen Sie Werte, die die Wallbox selbst meldet, gegenüber Werten, die der Adapter aus anderen Schlüsseln ableitet.
3. Beheben Sie den Fehler und fügen Sie einen Unit-Test hinzu oder erweitern Sie einen bestehenden. Führen Sie alle Prüfungen aus; führen Sie den Integrationstest nach Änderungen an `main.ts` oder `io-package.json` aus.
4. Fügen Sie eine Zeile zum Changelog unterhalb von `### **WORK IN PROGRESS**` in `README.md` hinzu.
5. Committen und pushen Sie die Änderungen und warten Sie, bis alle CI-Jobs grün sind.
6. Veröffentlichen Sie eine Patch-Version (siehe „Releasing“).

## Installation einer Paketdatei

Bevor der Adapter im ioBroker-Repository gelistet wird, und für Testversionen, wird er aus einer Paketdatei installiert
(`.tgz`). Die Installation direkt über die GitHub-Repository-URL funktioniert **nicht**: Das Repository enthält nur die TypeScript-Quellen, der kompilierte Code ist Teil der Paketdatei.

1. Laden Sie `iobroker.go-e-wallbox-<version>.tgz` aus den Releases dieses Repositorys herunter oder erstellen Sie die Datei auf einem beliebigen Computer mit Node.js 22 oder neuer:

   ```bash
   git clone https://github.com/BenZ-ITS/ioBroker.go-e-wallbox.git
   cd ioBroker.go-e-wallbox
   npm ci
   npm run build
   npm pack
   ```

   Benennen Sie die Datei nicht um: ioBroker leitet den Adapternamen aus dem Dateinamen ab.

2. Öffnen Sie in der Admin-Oberfläche **Adapter** und schalten Sie den **Expertenmodus** ein (Kopf-Symbol unten im Seitenmenü; er gilt nur für die aktuelle Browsersitzung).

3. Klicken Sie in der Werkzeugleiste auf das **GitHub-Symbol** und wählen Sie einen dieser Reiter:
   - **Aus Datei**: Wählen Sie die `.tgz` auf Ihrem Computer aus.
   - **Custom**: Geben Sie eine URL der `.tgz` ein, die der ioBroker-Host erreichen kann, oder den Pfad der Datei auf dem ioBroker-Host. Für eine veröffentlichte Version funktioniert die npm-Adresse:
     `https://registry.npmjs.org/iobroker.go-e-wallbox/-/iobroker.go-e-wallbox-<version>.tgz`. Adressen auf
     `github.com`, einschließlich des Download-Links eines GitHub-Release, werden abgelehnt ("Cannot install from GitHub"). Laden Sie eine solche Datei herunter und verwenden Sie stattdessen **From file**.

4. Lassen Sie „Create instance if it does not exist yet“ angehakt und klicken Sie auf **Installieren**. Die rote Warnung im Dialog wird bei jeder Installation von außerhalb des offiziellen Repositorys angezeigt.

In der Kommandozeile des ioBroker-Hosts:

```bash
iobroker url /path/to/iobroker.go-e-wallbox-<version>.tgz
iobroker add go-e-wallbox
```

Eine neuere Paketdatei wird auf dieselbe Weise installiert; Instanz und Einstellungen bleiben erhalten.

## Veröffentlichung

Releases werden mit dem [Release-Skript](https://github.com/AlCalzone/release-script) erstellt (`.releaseconfig.json`, Plugins `iobroker`, `license` und `manual-review`). Der GitHub-Workflow testet danach den Tag, veröffentlicht das Paket auf npm und erstellt das GitHub-Release.

1. Fügen Sie unterhalb des Platzhalters `### **WORK IN PROGRESS**` im Changelog von `README.md` eine Zeile pro Änderung hinzu (`- …`). Das Release-Skript macht aus diesen Zeilen den Changelog-Eintrag und trägt sie in `common.news` von `io-package.json` ein, übersetzt in alle ioBroker-Sprachen.
2. Schreiben Sie die Release-Notes in `docs/release-notes/<new version>.md` (siehe unten).
3. Committen Sie beides. Das Arbeitsverzeichnis muss sauber sein; führen Sie alle Prüfungen einschließlich des Integrationstests aus.
4. Führen Sie `npm run release patch` (oder `minor`, `major`) aus. Das Skript erhöht die Version in `package.json` und `io-package.json` und aktualisiert Changelog und News. Anschließend führt es `npm run release:check` aus: zuerst den Build, dann `scripts/check-release.mjs` (gleiche Version überall, englische und deutsche News, Release-Notes vorhanden). Das Release-Skript führt diesen Befehl ohne Shell aus, daher muss er ein einzelnes npm-Skript bleiben. Danach pausiert es für eine Überprüfung und fragt „Are you done?“.
5. Prüfen Sie die Änderungen vor der Antwort: `git diff`, besonders die News in `io-package.json`. Sie sind maschinell übersetzt und können falsch sein; korrigieren Sie den deutschen Text von Hand. **Die Standardantwort ist „yes“**, drücken Sie also nicht einfach die Eingabetaste. Nach „yes“ committet das Skript, setzt den Tag `v<version>` und pusht beides.

`npm run release patch -- --dry` zeigt, was passieren würde, ohne etwas zu ändern. Ein Probelauf gibt nur den Befehl `release:check` aus; er führt ihn nicht aus. 6. Der Workflow führt alle Tests für den Tag aus, prüft die Release-Metadaten erneut, veröffentlicht auf npm (Job `deploy`) und erstellt das GitHub-Release. Der Job `release-notes` hängt die `.tgz` aus `npm pack` an und ersetzt den Text des Release durch die Release-Notes. 7. Prüfen Sie das Ergebnis: `npm view iobroker.go-e-wallbox version dist-tags` und das GitHub-Release (Paketdatei und Text).

Wenn ein Release-Schritt fehlschlägt, nachdem der Tag gepusht wurde, beheben Sie die Ursache, löschen Sie den Tag (`git push origin :refs/tags/v<version>` und `git tag -d v<version>`) und veröffentlichen Sie eine neue Patch-Version, anstatt den Tag zu verschieben.

### Vorabversionen (Alpha, Beta, Release Candidate)

Das ioBroker-Repository hat zwei Kanäle: **latest** (Beta) bietet immer die neueste reguläre Version auf npm an, und **stable** bietet eine feste, getestete Version. Einen separaten Alpha- oder Nightly-Kanal gibt es nicht. Vorabversionen werden daher nur über npm und GitHub verteilt:

1. Schreiben Sie Changelog-Zeilen und Release-Notes wie für ein normales Release (`docs/release-notes/<version>.md`, z. B. `0.2.0-beta.0.md`).
2. Führen Sie das Release-Skript mit einer Pre-Release-Erhöhung und einer Kennung aus:
   - `npm run release preminor beta`: 0.1.3 → 0.2.0-beta.0
   - `npm run release prepatch alpha`: 0.1.3 → 0.1.4-alpha.0
   - `npm run release prerelease`: 0.2.0-beta.0 → 0.2.0-beta.1
3. Der Workflow veröffentlicht Versionen mit einem Bindestrich unter dem npm-Tag ** `next` ** (nicht `latest`) und markiert das GitHub-Release als **Vorabversion**. Nutzer der regulären Kanäle erhalten sie nicht.
4. Tester installieren sie im Admin (Expertenmodus, "Install from custom URL" → **Custom**) mit `https://registry.npmjs.org/iobroker.go-e-wallbox/-/iobroker.go-e-wallbox-<version>.tgz`, oder laden die `.tgz` des GitHub-Pre-Releases herunter und verwenden **From file**.
5. Die finale Version folgt mit der üblichen Versionserhöhung: `npm run release minor` macht aus 0.2.0-beta.1 die Version 0.2.0, die als `latest` veröffentlicht wird und den latest-Kanal erreicht.

Prüfen Sie mit `npm view iobroker.go-e-wallbox dist-tags`, dass `latest` noch auf die letzte reguläre Version zeigt.

### Release-Notes

Jede Version erhält eine Datei `docs/release-notes/<version>.md` mit einem englischen und einem deutschen Teil. Jeder Teil beantwortet drei Fragen: was sich geändert hat, was es für Anwender bedeutet (Datenpunkte, Einstellungen, Skripte, alles, was nach dem Update zu tun ist) und warum die Änderung vorgenommen wurde. Der kurze Eintrag in `common.news` ist das, was die Admin-Oberfläche anzeigt; die Release-Notes sind die vollständige Beschreibung.

```markdown
## English

### What changed

### Impact

### Why

## Deutsch

### Was sich geändert hat

### Auswirkungen

### Hintergrund
```

## Wie das Paket veröffentlicht wird

- npm veröffentlicht `iobroker.go-e-wallbox` nur aus dem Job `deploy` des Workflows dieses Repositorys, über [vertrauenswürdige Veröffentlichung (Trusted Publishing)](https://docs.npmjs.com/trusted-publishers): Es wird an keiner Stelle ein npm-Token gespeichert.
- Der vertrauenswürdige Publisher auf npmjs.com (Paket → **Settings**) ist GitHub Actions, Repository `BenZ-ITS/ioBroker.go-e-wallbox`, Workflow `test-and-release.yml`, ohne Environment. Unter "Allowed actions" muss **Allow npm publish** aktiviert sein. Ohne diese Option darf der Workflow eine Veröffentlichung nur vorbereiten, die dann eine manuelle Freigabe benötigt.
- "Publishing access" erfordert Zwei-Faktor-Authentifizierung und verbietet Tokens, die diese umgehen. npm akzeptiert für die Zwei-Faktor-Authentifizierung nur WebAuthn (ein Sicherheitsschlüssel oder ein Passkey, zum Beispiel aus einem Passwortmanager).
- Ein vertrauenswürdiger Publisher kann nur zu einem bestehenden Paket hinzugefügt werden. Die erste Version wurde daher einmalig mit einem kurzlebigen Token veröffentlicht, das danach gelöscht wurde.
- Auch die ioBroker-Organisation ist Eigentümerin des npm-Pakets (`bluefox`), wie es das ioBroker-Repository verlangt.

## Repository-Checker

Der ioBroker-Repository-Checker prüft die Anforderungen an das ioBroker-Adapter-Repository. Führen Sie die aktuelle Version lokal aus:

```bash
npx -y @iobroker/repochecker@latest https://github.com/BenZ-ITS/ioBroker.go-e-wallbox
```

- Er wartet bis zu zehn Minuten auf laufende Workflows.
- Ohne GitHub-Token verwendet er die anonyme GitHub-API, die auf 60 Anfragen pro Stunde begrenzt ist. Bricht er mit "API rate limit exceeded" ab, warten Sie eine Stunde. Eine Datei mit `GITHUB_TOKEN=…` kann mit `--env <file>` übergeben werden.
- Die Webversion unter [adapter-check.iobroker.in](https://adapter-check.iobroker.in/) läuft unter Umständen mit einer älteren Checker-Version; maßgeblich ist der lokale Lauf.
- Ohne Anmeldung zu erwarten: Warnungen, dass Job-Logs nicht gelesen werden können (W3050, W3052).

## Veröffentlichung im ioBroker-Repository

Die Anforderungen stehen in [ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories#readme). Prüfen Sie diese vor jedem Schritt erneut, denn sie ändern sich.

1. Der Repository-Checker meldet keine Fehler.
2. Fügen Sie den Adapter dem **latest**-Repository (Beta) hinzu: Melden Sie sich auf [iobroker.dev](https://www.iobroker.dev) mit GitHub an, öffnen Sie den Adapter und wählen Sie **manage → ADD TO LATEST**. Alternativ forken Sie `ioBroker/ioBroker.repositories`, führen `npm run addToLatest -- --name go-e-wallbox --type energy` aus und öffnen dann einen Pull Request.
3. Für **stable**: Eröffnen Sie einen Testthread im ioBroker-Forum, sammeln Sie Feedback und führen Sie dann `npm run addToStable -- --name go-e-wallbox --version <version>` im Fork aus und öffnen Sie einen Pull Request.

## Continuous Integration

`.github/workflows/test-and-release.yml` verwendet die gemeinsamen ioBroker-Actions. `check-and-lint` führt Typprüfung, Lint und Paket-Tests aus; `adapter-tests` führt Unit- und Integrationstests auf Node.js 22, 24 und 26 unter Linux, Windows und macOS aus. Für Versions-Tags veröffentlicht `deploy` auf npm über Trusted Publishing (kein npm-Token) und erstellt das GitHub-Release; `release-notes` schließt es ab. Beide verwenden das Token, das GitHub Actions bereitstellt, und benötigen kein Secret.

## Abhängigkeits-Updates

Dependabot (`.github/dependabot.yml`) schlägt Updates einmal im Monat vor, frühestens sieben Tage nach der Veröffentlichung einer Version. Major-Updates von `@types/node` und `typescript` werden absichtlich ignoriert: `@types/node` folgt der minimal unterstützten Node.js-Version, und TypeScript bleibt bei 5.x, bis die ioBroker-Lint-Regeln eine neuere Major-Version unterstützen.

1. Warten Sie, bis alle CI-Jobs des Pull Requests grün sind.
2. Lesen Sie bei einem Major-Update das Changelog des Pakets.
3. Mergen Sie den Pull Request auf GitHub und führen Sie danach `git pull` lokal aus.

Updates von Dev-Abhängigkeiten und GitHub-Actions brauchen kein Release. Ein Release ist nur nötig, wenn sich `dependencies` (das, was Nutzer installieren) ändert.

Fügen Sie `mocha` oder `@types/mocha` nicht zu `devDependencies` hinzu; sie kommen mit `@iobroker/testing`.

## Bekannte Lücken

- Implementiert ist bisher nur die lokale HTTP-API v2. Die API v1 (ältere Hardware) ist als zweiter Transport geplant.
- Getestet wurde nur ein Gerät: go-eCharger V4, Firmware 60.5. Dabei verifiziert wurden: das Lesen aller Datenpunkte, das Schreiben eines geänderten Wertes (bestätigt mit dem Wert, den die Wallbox meldet), ein vom Adapter abgelehnter Wert (Warnung, nichts gesendet, Datenpunkt wiederhergestellt) sowie Änderungen außerhalb von ioBroker. Das Format der Antwort der Wallbox auf einen ungültigen Wert (`{"<key>": "<key>: failed: …"}`) wurde direkt gemessen; die Reaktion des Adapters darauf ist durch einen Unit-Test abgedeckt, nicht durch einen Test am Gerät. Andere Modelle, andere Firmware-Versionen und mehrere Wallboxen gleichzeitig sind nicht getestet.
- Noch nicht bereitgestellt: das Einspeisen von PV-Daten in die Wallbox (`ids`), die temporäre Strombegrenzung (`tcl`), RFID-Karten, Scheduler, Lastverteilung sowie MQTT- und OCPP-Einstellungen. Sie können über "Additional API keys" gelesen werden.
- Datenpunktnamen sind nur auf Englisch und Deutsch verfügbar.
- Das Icon ist ein Platzhalter.