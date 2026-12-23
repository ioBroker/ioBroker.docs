---
chapters: {"pages":{"en/adapterref/iobroker.sungrow-wifi-v31-local/README.md":{"title":{"en":"ioBroker.sungrow-wifi-v31-local"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/README.md"},"en/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md"},"en/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md":{"title":{"en":"Notes for further development"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md
title: Entwicklung
hash: 6gtYOJiUXknkwsP5bkyAz3D5/jTeWNTPqN3iFv/CRkk=
---
# Entwicklung

Hinweise für Mitwirkende. Benutzerdokumentation: [README.md](/#/adapters/sungrow-wifi-v31-local) (Englisch) und [docs/de/README.md](https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local/blob/main/docs/de/README.md) (Deutsch).

## Einrichtung und Prüfungen

```bash
npm ci
npm run lint
npm test                   # unit and package tests
npm run test:integration   # adapter in a real js-controller test instance with a simulated WiFi dongle
```

## Schneller Test ohne ioBroker

`tools/test-dongle.js` liest die Register einmal aus und gibt sie aus:

```bash
node tools/test-dongle.js <dongle IP> [slave ID] [auto|on|off]
```

## Projektstruktur

```
main.js                  adapter life cycle, poll loop, states
lib/sungrowModbus.js     Modbus TCP client incl. Sungrow key handshake and AES-128-ECB framing
lib/registers.js         register table, work state texts, decoding (U16/S16/U32/S32, low word first)
test/mockDongle.js       simulated WiFi dongle (plain and encrypted) for unit and integration tests
tools/test-dongle.js     command line check of a real dongle
admin/jsonConfig.json    instance settings (translated into all ioBroker languages)
```

## Protokoll

Neuere Firmware des Dongles umhüllt Modbus TCP mit AES-128-ECB. Der Sitzungsschlüssel wird über einen unverschlüsselten Handshake (`GET_KEY`) angefordert und mit einem festen Schlüssel per XOR verknüpft. Antwortet der Dongle mit einem Schlüssel aus lauter Nullen oder lauter 0xFF, spricht er reines Modbus TCP. Die Implementierung folgt der Community-Bibliothek [SungrowModbusTcpClient](https://github.com/rpvelloso/Sungrow-Modbus).

## Veröffentlichungen

Versionierung, Changelog und Release-Prozess sind in [CLAUDE.md](/#/docs/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md) beschrieben. Releases (Tag, GitHub-Release mit `.tgz`, npm-Paket) werden nur durch den Workflow `.github/workflows/test-and-release.yml` nach einem Merge in `main` erstellt.