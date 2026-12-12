---
chapters: {"pages":{"en/adapterref/iobroker.eufy-next/README.md":{"title":{"en":"ioBroker.eufy-next"},"content":"en/adapterref/iobroker.eufy-next/README.md"},"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.eufy-next/DEVELOPMENT.md"},"en/adapterref/iobroker.eufy-next/CLAUDE.md":{"title":{"en":"ioBroker.eufy-next — development notes"},"content":"en/adapterref/iobroker.eufy-next/CLAUDE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.eufy-next/DEVELOPMENT.md
title: Entwicklung
hash: ovljeqxamiEQ1MGZx8462FG/ECYEdgKVyUYCRgCZGkg=
---
# Entwicklung

Hinweise für Mitwirkende. Benutzerdokumentation: [README.md](/#/adapters/eufy-next) (Englisch) und [doc/de/README.md](https://github.com/Exc3pt10n/ioBroker.eufy-next/blob/main/doc/de/README.md) (Deutsch).

## Einrichtung und Prüfungen

```bash
npm install
npm run build
npm run lint && npm run check
npm test                   # unit + package tests
npm run test:integration   # adapter in a real js-controller test instance (Node.js >= 24.5)
```

## Architektur

- `src/main.ts` – Anmeldung (2FA/Captcha über `auth.*`-Zustände und `sendTo` aus der Admin-Oberfläche), Sitzungs- und Push-Speicher im Datenverzeichnis der Instanz, SDK-Ereignisse → Zustände, Schreibvorgänge auf Zustände → SDK.
- `src/lib/mapping.ts` – reine Abbildung des SDK-Gerätemanifests (`dev.describe()`) auf ioBroker-Objekte. Kein modellspezifischer Code: Geräte und Fähigkeiten, die dem SDK hinzugefügt werden, erscheinen allein durch das Manifest.
- `src/lib/livestream.ts` – go2rtc als Player-Server; ffmpeg überträgt die Frames von `camera.live()` per RTSP an diesen.

## Tests

- `test/mapping.test.mjs` führt die Abbildung über ein synthetisches Gerät aus, das **jede** Fähigkeit besitzt, die das installierte SDK kennt (einschließlich der Rollen- und Attributregeln der ioBroker-Rollenliste). So wird jede neue SDK-Version automatisch geprüft.
- `test/livestream.test.mjs` deckt die go2rtc-Konfiguration, URLs, ffmpeg-Argumente und den Lebenszyklus der Sitzung ab.
- `test/integration.js` startet die Instanz in einem echten js-controller. Die zweite Testsuite ersetzt das SDK durch `test/fixtures/fake-sdk.mjs` (über einen Node-Modul-Hook): Die Cloud ist simuliert, die Geräteobjekte sind jedoch die echten Fähigkeitsobjekte des SDK. Abgedeckt werden 2FA-Anmeldung, Objektbaum, Live-Aktualisierungen, Ereignisse, Befehle und der Livestream mit echten go2rtc- und ffmpeg-Prozessen.

## Veröffentlichungen

Siehe [CLAUDE.md](/#/docs/adapterref/iobroker.eufy-next/CLAUDE.md) (Versionierung, Release-Workflow, npm-Verteilung).