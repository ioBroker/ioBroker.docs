---
chapters: {"pages":{"en/adapterref/iobroker.philips-air/README.md":{"title":{"en":"ioBroker.philips-air"},"content":"en/adapterref/iobroker.philips-air/README.md"},"en/adapterref/iobroker.philips-air/docs/devices.md":{"title":{"en":"Devices and settings"},"content":"en/adapterref/iobroker.philips-air/docs/devices.md"},"en/adapterref/iobroker.philips-air/docs/devices_de.md":{"title":{"en":"Geräte und Einstellungen"},"content":"en/adapterref/iobroker.philips-air/docs/devices_de.md"},"en/adapterref/iobroker.philips-air/docs/CX3550.md":{"title":{"en":"Philips/Versuni CX3550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX3550.md"},"en/adapterref/iobroker.philips-air/docs/CX7550.md":{"title":{"en":"Philips/Versuni CX7550/01"},"content":"en/adapterref/iobroker.philips-air/docs/CX7550.md"},"en/adapterref/iobroker.philips-air/AGENTS.md":{"title":{"en":"AGENTS.md - rules for contributors and their AI assistants"},"content":"en/adapterref/iobroker.philips-air/AGENTS.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-air/AGENTS.md
title: AGENTS.md - Regeln für Mitwirkende und deren KI-Assistenten
hash: q0VmkQBlG2qyGP4AUjiuNKadNKKKcSWW0KcmHfAc39M=
---
# AGENTS.md - Regeln für Mitwirkende und deren KI-Assistenten

Diese Regeln gelten für jede Änderung in diesem Repository, unabhängig davon, ob ein Mensch oder ein Werkzeug sie schreibt. Sie sind
bewusst kurz gehalten: Jede dieser Regeln hat mindestens einmal eine Review-Runde gekostet.

## Was dieser Adapter ist

ioBroker.philips-air kommuniziert **lokal** mit Philips-Luftreinigern, Ventilatoren und Luftbefeuchtern - verschlüsseltes CoAP für
die aktuellen Geräte, HTTP für die klassischen. Keine Cloud. Aufbau:

- `main.js` - der Adapter: Datenpunkt-Objekte, Bestätigung von Steuerbefehlen, der Hinweis "falsches Modell?"
- `lib/mapping.js` - jedes Geräteregister, das der Adapter kennt, pro Modell
- `lib/coap.js`, `lib/http.js`, `lib/httpClient.js` - Transport
- `admin/jsonConfig.json` - Instanzeinstellungen, einschließlich der Modellliste
- `docs/devices.md` + `docs/devices_de.md` - Benutzerdokumentation, gleicher Inhalt in beiden Sprachen
- `test/` - Mocha, ausgeführt mit den Befehlen am Ende dieser Datei

## 1. `lib/mapping.js` ist die einzige Quelle der Wahrheit

- Jeder Gerätedatenpunkt wird zur Laufzeit aus der Zuordnung erzeugt. **Niemals** Gerätedatenpunkte zu
  `io-package.json` hinzufügen; nur die eigene Infrastruktur des Adapters (`info.*`, die Kanäle) liegt dort.
- `STANDARD_MAPPING` enthält schreibgeschützte Einträge, die allen Modellen gemeinsam sind. `MODEL_MAPPING[model]` enthält die
  Steuerungen und alles Modellspezifische. Es ist immer nur eine Modelltabelle aktiv, weshalb zwei
  Modelle dasselbe Rohregister unterschiedlich interpretieren können.
- Ein freundlicher Name bedeutet auf jedem Modell dasselbe (`preFilterCleanInHours` ist immer das Paar für den 720-h-Vorfilter).
  Ein Register, das auf einem anderen Modell etwas anderes bedeutet, erhält einen eigenen Namen, nie einen wiederverwendeten.
- Tabellen dürfen aufeinander aufbauen (`...AC3221_CONTROLS`), wenn ein Gerät die Steuerungen tatsächlich teilt - dies im
  Kommentar angeben und die Belege nennen.

## 2. Jedes Register braucht Belege

- Ein Register darf nur mit **(a) einer Messung am Gerät** zugeordnet werden - der Wert folgte einer Änderung, die der Benutzer in
  der App vornahm, oder einem Schreibvorgang aus ioBroker, auf den das Gerät reagierte - **oder (b) zwei unabhängigen Quellen**
  (zum Beispiel die bestehenden Tabellen dieses Adapters plus kongo09/philips-airpurifier-coap oder
  tinkerologie/ha-philips-airpurifier). Eine einzelne Referenztabelle reicht nicht aus.
- Nicht bestätigt? Dann bleibt das Register in `unknownStates.*` und wird im Kommentar der Modelltabelle
  mit dem beobachteten Wert und dem, was fehlt, aufgeführt. Die Bedeutung niemals erfinden; ein falscher Name ist schlimmer als ein Rohcode.
- Widersprechen sich eine Benutzermessung und eine Referenztabelle, gilt die Benutzermessung - dabei angeben, welche Quelle sich durchgesetzt hat und warum.
- Die Belege direkt beim Eintrag festhalten: wer was gemessen hat, das GitHub-Issue, der beobachtete Wert. Die Kommentare sind die Dokumentation der Entscheidung; eine spätere Leserin oder ein späterer Leser muss sie ohne das Issue überprüfen können.

## 3. Datenpunkt-Objekte

- Die spezifische Rolle am Eintrag setzen (`role: 'level.mode'` für eine Auswahlliste, `level.temperature`,
  `value.humidity`, ...). Referenz: `docs/en/dev/stateroles.md` in ioBroker.docs. Eine `level.*`-Rolle darf nur bei einem
  beschreibbaren Datenpunkt stehen.
- Eine Steuerung trägt `control: true`, `rawType`, `options` (roh -> freundlich) und, falls das Gerät beim Schreiben einen anderen Rohwert benötigt,
  `writeOptions`. Numerische Steuerungen erhalten `min`, `max`, `step` und `unit`, wenn der Wertebereich bekannt ist.
- Schaltflächen: `role: 'button'`, `type: 'boolean'`, `read: false`, `write: true`; den Datenpunkt nach der Aktion quittieren, sobald sie ausgeführt wurde.
- Ein geschriebener Steuerbefehl wird durch den **nächsten Statusframe** bestätigt (`confirmPendingControl` in `main.js`),
  niemals durch die Antwort `{"status":"success"}` des Geräts - diese Antwort bedeutet nur "Anfrage geparst".

## 4. Code-Konventionen

- Einfaches CommonJS-JavaScript, typgeprüft über JSDoc mit `npm run check`. JSDoc vollständig halten.
- Timer ausschließlich über `adapter.setTimeout` / `adapter.clearTimeout` (js-controller räumt sie beim Entladen auf).
  `setImmediate` ist in Ordnung.
- `npm run lint` sauber, und `npx prettier --check` sauber bei jeder angefassten Datei. Dateien, die Sie nicht geändert haben, nicht neu formatieren.
- Logging: ein unbekanntes Register einmal auf info, ein fehlgeschlagener Steuerbefehl auf warn, alles andere auf debug.

## 5. Ein neues Gerätemodell wird mit all dem ausgeliefert

1. Die Tabelle in `MODEL_MAPPING`, mit den Belegkommentaren aus Regel 2.
2. Die Option in der Modellauswahl von `admin/jsonConfig.json` (alphabetisch).
3. Tests in `test/testMapping.js`: ein Statusframe, durchgängig umbenannt, die Schreib-Payload jeder Steuerung und die beiden Modelllisten (`bestMatchingModels`, `modelsOwningRawKey`) erweitert.
4. Eine Tabellenzeile **und** ein kurzer Abschnitt in `docs/devices.md` und `docs/devices_de.md` - was funktioniert, was
   auf Hardware bestätigt ist, was in `unknownStates` verbleibt.
5. Eine Changelog-Zeile unter `### **WORK IN PROGRESS**` in `README.md`: für Benutzer formuliert (die Wirkung, nicht die Umsetzung), mit `(your github name)` vorne und `(GitHub #issue)` am Ende.

## Befehle

```
npm run check         # tsc over the JSDoc types
npm run lint          # eslint
npm run test:js       # unit tests
npm run test:package  # package / io-package consistency
npm test              # test:js + test:package
```