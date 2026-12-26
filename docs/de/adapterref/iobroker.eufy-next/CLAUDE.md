---
chapters: {"pages":{"en/adapterref/iobroker.eufy-next/README.md":{"title":{"en":"ioBroker.eufy-next"},"content":"en/adapterref/iobroker.eufy-next/README.md"},"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md"},"en/adapterref/iobroker.eufy-next/CLAUDE.md":{"title":{"en":"ioBroker.eufy-next — development notes"},"content":"en/adapterref/iobroker.eufy-next/CLAUDE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.eufy-next/CLAUDE.md
title: ioBroker.eufy-next - Entwicklungsnotizen
hash: G5fE+9PDWK13wkqQsb939Gm0qSHKvfjxNBNEUHMC30s=
---
# ioBroker.eufy-next – Entwicklungsnotizen

ioBroker-Adapter für Anker-eufy-Geräte auf Basis von `@mega-yfue/eufy-sdk` (nur ESM, Node.js ≥ 24.5).
Der Adapter ist in TypeScript geschrieben, wird nach CommonJS (`build/`) kompiliert und lädt das SDK mit `await import(...)`.

## Architektur

- `src/main.ts`: Anmeldung (2FA/Captcha über `auth.*`-Datenpunkte und `sendTo` aus der Admin-Oberfläche), Sitzungs- und Push-Speicher im
  Datenverzeichnis der Instanz, SDK-Ereignisse → Datenpunkte, Schreibvorgänge auf Datenpunkte → SDK.
- `src/lib/mapping.ts`: reine Abbildung des SDK-Manifests (`dev.describe()`) auf ioBroker-Objekte. **Kein
  modellspezifischer Code** – neue Geräte und Fähigkeiten müssen allein über das Manifest erscheinen.
- Eine Eigenschaft kann das Lesen mehrerer Fähigkeiten speisen; `propertyChanged` muss sie alle aktualisieren. (SDK 0.6 löst
  den früheren `battery`-Fall selbst: Ein Gerät mit `lock` hat `lock.battery` und kein `battery.level`.)
- Seit SDK 0.7 stammen die meisten Einstellungen, ihre Auswahlmöglichkeiten und ihr Wire-Format aus der Produktbeschreibung, die das SDK aus der eufy-Cloud abruft (`things`, gespeichert in `session.json`). Ohne sie ist ein Manifest unvollständig, daher darf `removeStaleObjects` nicht ausgeführt werden (`hasDescription()`); ein solches Gerät wird nach dem nächsten Abruf erneut eingerichtet (höchstens 3 Mal). Tests erstellen Beschreibungen aus dem Katalog des SDK (`test/fixtures/things.mjs`). `eufy.getDevices()` weckt Akku-Kameras auf: Rufen Sie es nur beim Anmelden auf.
- SDK 0.5.x beschreibt einen Schreibvorgang nur dann als `stateful` (mit `reflects`), wenn das Gerät den Wert meldet; andernfalls als
  `momentary` ohne `reflects` (Blindschreibvorgang, z. B. `camera.setImageFlipped` an einer T8142). Der Adapter legt dafür einen
  Befehlsdatenpunkt an – das ist beabsichtigt, bitte nicht "korrigieren".
- `src/lib/livestream.ts`: go2rtc (go2rtc-static) als Player-Server; ffmpeg schiebt `camera.live()` per RTSP hinein.
  go2rtc nimmt einen Push nur für Streams an, die beim Start konfiguriert wurden (vorher `register()`, sonst ein Neustart).
  Video wird kopiert; Audio wird immer nach AAC kodiert, weil der RTSP-Muxer die AAC-Konfiguration im Header benötigt, die ein
  rohes ADTS-Stream erst später preisgibt. Die rohe ffmpeg-Eingabe verwendet Wanduhr-Zeitstempel und benötigt daher Frames in
  Echtzeit (Tests spielen Dateien mit 15 fps ab). Die go2rtc-Konfiguration (RTSP-Passwort, TLS-Schlüssel) wird in eine Datei mit
  den Rechten 0600 im Datenverzeichnis der Instanz geschrieben, niemals auf die Kommandozeile. Die Webserver-Einstellungen des Players
  verwenden die ioBroker-Standardnamen `port`, `bind`, `secure`, `certPublic`, `certPrivate` (REVIEW\_CHECKLIST der ioBroker.repositories);
  `migrateConfig()` benennt die Namen vor 0.8.0 (`liveApiPort`, `liveHttps`, `liveCert*`) einmalig um. Mit einer bestimmten
  `bind`-Adresse erreichen Adapter und ffmpeg go2rtc unter dieser Adresse statt unter 127.0.0.1.
  `livestream.active`/`url` werden erst gesetzt, nachdem go2rtc einen Producer für den Stream meldet (`ready` → `hasProducer`);
  davor erhält ein Player "streams: unknown error". ffmpeg nutzt eine kurze Probe (`-probesize`/`-analyzeduration`),
  damit Batteriekameras mit niedriger Bildrate schnell starten. Ein Start, der nie abspielbar wird, schreibt seinen Grund in
  `livestream.error`. Der Integrationstest lässt die Fake-Kamera mit 3 fps laufen, um dies abzudecken.
  Batteriekameras senden Ton in Paketen; ein Browser-Player (MSE) friert das Bild ein, solange die Audiospur keine Daten hat. Deshalb füllt `LiveSession` Pausen mit Stille in der realen Bildrate auf (stiller Mono-AAC-LC-Block `01 18 20 07`
  hinter dem ADTS-Header der Kamera; 0xD5 für G.711). Der Integrationstest verwendet `FAKE_SDK_AUDIO=sparse`; eine Reproduktion
  mit Chromium (Playwright) zeigte, dass `currentTime` ohne das Auffüllen bei 0 hängen blieb.
- Jedes Gerät hat `info.available` (`indicator.reachable`) sowie das invertierte `info.unreachable`
  (`indicator.maintenance.unreach`, vom Typerkenner vorausgesetzt); beide werden über `setAvailable()` gesetzt.
- `common.declareUsedResources: true`: Der Adapter registriert die Ports von go2rtc selbst (`usedPorts()` in livestream.ts:
  Player, RTSP, WebRTC TCP+UDP, interner HTTP-Port im HTTPS-Modus), sobald das go2rtc-Serverobjekt erstellt ist; das ist durch
  `supportsFeature('CONTROLLER_USED_RESOURCES')` und try/catch abgesichert. `usedPorts()` muss stets mit `go2rtcConfig()` übereinstimmen.
- Das SDK verweigert nicht verifizierte Schreibpfade mit einer Ausnahme – beabsichtigt; der Adapter protokolliert eine Warnung und arbeitet weiter.
- Rollen folgen der ioBroker-Rollenliste (stateroles.md): keine nackten `level.mode`/`value.mode`; `value.*` nur für
  reine Lesezahlen, `level.*`/`switch` lesbar und schreibbar. `test/mapping.test.mjs` erzwingt dies für jeden Datenpunkt,
  den das SDK erzeugen kann.
- Log-Meldungen sind in Englisch. Admin-Texte liegen in `admin/i18n/<lang>/translations.json` (11 Sprachen).
- Hintergrund-Promises laufen über `this.bg(...)` (protokolliert eine Ablehnung); Timer verwenden die `this.setTimeout` des Adapters.
- ioBroker-Repository-Checker-Regeln: kein einfaches `setTimeout`/`clearTimeout` und keine handgeschriebenen Sleep-Promises in
  `src/` (die Timer des Adapters verwenden; `node:timers` nur als dokumentierter Fallback während des Entladens), kein
  `process.env`, keine Installationsbefehle in `README.md`, `.commitinfo` in `.gitignore`. ffmpeg ist der konfigurierte
  Pfad, andernfalls das mitgelieferte `ffmpeg-static`, andernfalls einfach `ffmpeg`.

## Tests

- `npm test` = Unit-Tests (`test/mapping.test.mjs` über alle Fähigkeiten des installierten SDK,
  `test/livestream.test.mjs`) + Paket-Test.
- `npm run test:integration`: echter js-controller; die zweite Suite ersetzt das SDK über einen Modul-Hook durch
  `test/fixtures/fake-sdk.mjs` (Fake-Cloud, echte SDK-Fähigkeitsobjekte; die Fake-Kamera spielt H.264/AAC, erstellt mit
  ffmpeg-static, als Livestream ab, go2rtc und ffmpeg laufen echt). Benötigt Node.js 24.

## Versionierung

Jede zu mergende Änderung erhöht die Adapter-Version **einmal pro Pull Request** (Semantic Versioning, solange < 1.0):
neue Funktion → Minor, Fehlerbehebung → Patch, inkompatible Änderung → Minor, im Changelog als **Breaking** gekennzeichnet.
Reine Änderungen an Entwicklungswerkzeugen ohne Auswirkung auf Anwender (CI-Workflows, Tests, Lint-Konfiguration, `CLAUDE.md`)
benötigen keine neue Version.

Bei jeder Aktualisierung:

- `package.json` und `package-lock.json` (`version`, in der Lockfile oben und unter `packages[""]`)
- `io-package.json`: `common.version` und ein neuer Eintrag oben in `common.news` in allen 11 Sprachen
  (en, de, ru, pt, nl, fr, it, es, pl, uk, zh-cn); **höchstens 7 Einträge** behalten und nur Versionen, die auf npm existieren
- `README.md`: Abschnitt `### X.Y.Z (YYYY-MM-DD)` oben im Changelog, Einträge **auf Englisch** als
  `- (Exc3pt10n) …`. Die README muss ausschließlich auf Englisch sein (ioBroker-Repository-Checker); die deutsche Beschreibung ist
  `doc/de/README.md` und wird bei neuen Funktionen aktualisiert. Ältere Changelog-Einträge dürfen nach `CHANGELOG_OLD.md` verschoben werden.

### Freigeben

Releases stammen aus dem zentralen Workflow in
[Exc3pt10n/ioBroker-workflows](https://github.com/Exc3pt10n/ioBroker-workflows), eingebunden in
`.github/workflows/test-and-release.yml` über `@v1` (Dateiname wie vom ioBroker-Repository-Checker erwartet und wie
npm Trusted Publishing konfiguriert ist).Nach einem Merge nach `main` laufen alle Prüfungen; nur wenn sie grün sind und die Version
aus `package.json` noch keinen Tag hat, erstellt der Release-Job:

- den annotierten Tag `vX.Y.Z`,
- ein GitHub-Release mit den Notizen aus dem README-Changelog und dem gebauten `iobroker.eufy-next-X.Y.Z.tgz`,
- anschließend veröffentlicht `npm-publish.yml` genau diese `.tgz` auf npm (Trusted Publishing, kein Token).

Erstellen oder pushen Sie niemals selbst Tags, Releases oder npm-Versionen – insbesondere nicht für eine Versionserhöhung auf einem Feature-Branch. Ein Merge ohne Versionserhöhung (z. B. nur Tooling) erzeugt kein Release.

Der `release-guard` prüft diese Regeln: Wenn ein Pull Request ausgelieferte Dateien (`files`/`main` aus
`package.json`, `io-package.json`, `src/`) oder Laufzeitabhängigkeiten ändert (auch nur in der Lockdatei, z. B. durch
`npm audit fix`), muss die Version erhöht und vollständig dokumentiert werden.

## Verteilung über npm

Der Adapter wird über npm verteilt (Parameter `npm-package: true` des zentralen Workflows) und befindet sich im ioBroker-Repository _latest_. Das stable-Repository wird noch nicht angefragt, darüber entscheidet der Owner.

- Es gibt **kein** `prepare`-Skript: Anwender erhalten das gebaute Paket, der Build läuft nur in der CI.
- `common.nogit` ist in `io-package.json` gesetzt (der Build liegt nicht im Repository).
- `@iobroker/testing` bleibt aktuell (6.x), `admin` als globale Abhängigkeit mindestens in Version 7.6.20.
- Alles, was der Build benötigt, steht in `devDependencies`.
- Installation: `iobroker url iobroker.eufy-next` oder Admin → benutzerdefinierte URL → Reiter npm. Für Tester ohne npm-
  Version: das `.tgz` des GitHub-Releases. Die Installation aus `tarball/main` funktioniert nicht mehr.

Prüfen Sie vor einem Pull Request die Ergebnisse des ioBroker-Repository-Checkers:

```bash
npx @iobroker/repochecker https://github.com/Exc3pt10n/ioBroker.eufy-next <branch>
```

## Automatisierte Tests (GitHub Actions)

`.github/workflows/test-and-release.yml` folgt dem ioBroker-Standard: `check-and-lint`
(`ioBroker/testing-action-check@v2`: Typprüfung, Lint, Paket-Tests), `adapter` (zentraler Workflow: Build, Tests,
Integrations- und Installationstest, Audit, Release-Guard, Release), `adapter-tests` (`ioBroker/testing-action-adapter@v1`,
Node 24/26 unter Linux, Windows und macOS) und `deploy` (npm-Veröffentlichung nach einem Release). Node 22 wird nicht getestet: das SDK
erfordert Node.js ≥ 24.5.

Pflichtprüfungen im Branch-Schutz von `main`: `adapter / ci-result` und `check-and-lint`.

Fehler im zentralen Workflow gehören in das Repository `Exc3pt10n/ioBroker-workflows`.

## Vor dem Push

```bash
npm run lint && npm run check && npm test && npm run build
npm run test:integration   # for changes to src/main.ts, the livestream or the mapping
```

Führen Sie den `release-guard` lokal aus (mit einem Klon von ioBroker-workflows neben diesem Repository):

```bash
node ../ioBroker-workflows/scripts/check-release.mjs pr --base origin/main --npm-package true
```