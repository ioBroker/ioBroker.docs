---
chapters: {"pages":{"en/adapterref/iobroker.mach/README.md":{"title":{"en":"ioBroker.mach"},"content":"en/adapterref/iobroker.mach/README.md"},"en/adapterref/iobroker.mach/docs/PROTOCOL.md":{"title":{"en":"MACH cloud protocol (as used by this adapter)"},"content":"en/adapterref/iobroker.mach/docs/PROTOCOL.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.mach/README.md
title: ioBroker.mach
hash: rSbexa7+l9wpkJY2XEPem9OzNs2kv1gT/CVDVg3GdYo=
---
<img src="admin/mach.png" width="96" alt="Logo" align="right">

# ioBroker.mach

ioBroker-Adapter für **Adria-Wohnwagen und -Wohnmobile mit der MACH-Box**
(MACH 2.0 / „MACH by Adria Mobil“, hergestellt von Solvesall d.o.o.).
Herstellerseite: [MACH-App - Adria Mobil](https://www.adria-mobil.com/mach-app).

Der Adapter verbindet sich über Ihr eigenes MACH-Konto mit der MACH-Cloud, so wie es die App über LTE tut, und stellt die Werte der Box in ioBroker bereit.

> **Inoffizielles Projekt.** Dieser Adapter wird weder von Adria Mobil noch von Solvesall hergestellt, empfohlen oder unterstützt. „Adria“ und „MACH“ sind Namen ihrer jeweiligen Inhaber und werden hier nur verwendet, um zu beschreiben, womit der Adapter arbeitet. Das Protokoll wurde eigenständig erarbeitet, damit die Box mit ioBroker zusammenarbeiten kann. Der Hersteller kann es jederzeit ändern, wodurch der Adapter möglicherweise nicht mehr funktioniert. Die Nutzung erfolgt auf eigene Gefahr - insbesondere beim Schalten von Geräten (Heizung!) aus der Ferne.

_Eine deutsche Zusammenfassung finden Sie in [docs/de/README.md](https://github.com/VierlingMt/ioBroker.mach/blob/main/docs/de/README.md)._

## Merkmale

- Liest **alle Werte** der Box: beim Verbinden, alle 15 Minuten und wenige Sekunden nach jeder Änderung, die die Box meldet. Die Werte werden wie in der App benannt (`values.AIR_HEATER_TEMPERATURE`, `values.FRIDGE_VALUE`, `values.GAS_BOTTLE_LEVEL`, …), mit Skalierung und Wertelisten aus der Wertetabelle, die Ihr eigenes Konto aus dem MACH-Backend herunterlädt.
- Änderungen, die die Box meldet, werden sofort übernommen (Push).
- **Alles, was die Box erlaubt, lässt sich schalten** (ab 2.0.0, Beta): Heizung, Klimaanlage, Kühlschrank, Boiler, Wasserpumpe, Licht und Lichtszenen, Energiequelle und mehr - direkt auf `values.<NAME>` als Schalter, Schieberegler oder Auswahl. Was schreibbar ist, ergibt sich aus der Wertetabelle Ihrer Box, daher funktioniert es für jedes Adria-Modell. Siehe [Werte schreiben](#writing-values).
- `control.reboot` startet die Box neu, wie „Restart MACH“ in der App (höchstens einmal alle 10 Minuten).
- Sensible Werte (Bluetooth-PIN, SIM-ICCID/IMSI, Modem-IMEI) werden bewusst **nicht** als Datenpunkte gespeichert.

## Anforderungen

- Ein Adria-Fahrzeug mit MACH-Box und **aktiver LTE-Verbindung** (der Adapter spricht über die MACH-Cloud mit der Box, nicht über Bluetooth/WLAN)
- Ein MACH-App-Konto, bei dem das Fahrzeug gekoppelt ist
- ioBroker mit js-controller ≥ 6.0.11, Admin ≥ 7.6.20, Node.js ≥ 22

## Installation

Installieren Sie den Adapter über den ioBroker-Admin: Adapter → nach „mach“ suchen. Er ist dort verfügbar, sobald er in die ioBroker-Repositories aufgenommen wurde.

## Konfiguration

| Feld                  | Wert                                                             |
| --------------------- | ---------------------------------------------------------------- |
| `username`            | E-Mail-Adresse Ihres MACH-App-Kontos                             |
| `password`            | Passwort (verschlüsselt gespeichert)                             |
| `machId`              | 12 Hex-Zeichen, z. B. `A1B2C3D4E5F6` (App → Geräteeinstellungen) |
| Schreibzugriff        | `off`, `operation` (Standard) oder `setup` - siehe unten         |
| Zusätzlich schreibbar | eigene Liste von Namen, `*` erlaubt                              |
| Nie schreibbar        | eigene Liste von Namen, `*` erlaubt                              |

## Schreibwerte

Ab 2.0.0 ist jeder Wert, den die Box zu ändern erlaubt, unter `values.<NAME>` schreibbar. Schreiben Sie ihn mit `ack=false` wie jeden anderen Datenpunkt:

| Wert in der Box        | Zustand                         | Beispiel                                          |
| ---------------------- | ------------------------------- | ------------------------------------------------- |
| Ein/Aus                | `boolean`, Rolle `switch`       | `values.FRIDGE_VALUE = true`                      |
| Auswahl                | `number` mit `states`            | `values.WATER_HEATER_TEMPERATURE = 2` (Boost)     |
| Zahl mit Bereich       | `number` mit `min`/`max`/`step` | `values.LIGHT_GROUP_1_BRIGHTNESS = 40`, `0` = aus |
| Aktion ohne Datenpunkt | eine Schaltfläche pro Aktion    | `values.LIGHT_SYSTEM_MEMORY_1_RESTORE = true`     |
| Text                   | `string`                        | nur in "setup"                                    |

Der Adapter prüft Bereich, Schrittweite und Auswahl, sendet die Befehle nacheinander und fragt die Box dann nach dem Wert. Der Datenpunkt erhält `ack=true` mit dem Wert, den die **Box** meldet. Lehnt die Box ab oder bestätigt sie nicht innerhalb von 20 s, kehrt der Datenpunkt zum letzten Wert der Box zurück.

**Schreibzugriff** (Instanzeinstellungen):

- **operation** (Standard): alles, was die Wertetabelle als schreibbar markiert, außer Texten und Setup-Werten.
- **setup**: zusätzlich Sensorkopplung (Reifen, Gas, Batterie), Grenzwerte, Sensoradressen und -namen.
- **off**: nur lesen.
- **Additionally writable**: Ihre eigene Liste für Dinge, die die Wertetabelle nicht als schreibbar markiert oder die Ihr Modell zusätzlich hat, z. B. `MY_VALUE, LIGHT_*`. Funktioniert nur für Werte mit bekanntem Typ.
- **Never writable**: Ihre eigene Sperrliste, z. B. `POWER_CONTROL_*`.

Teile, die **etwas bewegen oder auslösen**, sind nur schreibbar, wenn Sie deren Namen selbst unter "Additionally writable" eintragen. Die Einstellung "setup" reicht nicht aus. Betroffen sind Slide-outs, Markisen, Hebevorrichtungen (Bett, TV, Fahrrad, Garage), Trittstufen, Dach, Satellitenantenne, Winde, vordere Blende, Türen, Ablassventile, Zentralverriegelung und Generator. Wer sie aus der Ferne schaltet, ohne sie zu sehen, kann Personen oder das Fahrzeug schädigen. Die meisten Wohnwagen haben sie nicht. Die Wertetabelle enthält sie für Wohnmobile und Anhänger.

Einige Werte lassen sich **nie** schreiben, unabhängig von den Einstellungen: LTE an/aus, alle SIM-Einstellungen (Slot, APN, Benutzer, Passwort, PIN), die Bluetooth-PIN, Bootloader-/Anwendungsmodus und Debug-Schalter. Ein falscher Wert dort kann die LTE-Verbindung unterbrechen oder die Box unbrauchbar machen, ohne Möglichkeit, sie aus der Ferne zurückzusetzen.

## Staaten

| Zustand                  | Bedeutung                                                                                  |
| ------------------------ | ------------------------------------------------------------------------------------------ |
| `info.connection`        | mit der Box verbunden                                                                      |
| `info.lastAllValuesAt`   | Zeitpunkt des letzten vollständigen Zustands (ms). Damit erkennen Sie veraltete Daten.     |
| `info.lastFrameAt`       | Zeitpunkt der letzten Nachricht von der Box (ms)                                           |
| `values.<NAME>`          | jeder Wert der Box, benannt wie in der App; schreibbare als Schalter/Schieberegler/Auswahl |
| `values.<NAME>_<ACTION>` | Schaltflächen für Aktionen ohne Datenpunkt (z. B. Lichtszene speichern/wiederherstellen)   |
| `control.reboot`         | Schaltfläche: Box neu starten                                                              |
| `tlv.*`                  | Rohwerte, die nicht in der Wertetabelle stehen (zur Analyse)                               |

Die Wertetabelle selbst wird zur Referenz im Dateispeicher der Instanz gespeichert (Admin → Dateien → `mach.0/drivers.json`).

**Tipp für Automatisierungen:** Handeln Sie nur auf Basis von Werten, wenn `info.lastAllValuesAt` aktuell ist (z. B. jünger als 30 Minuten). Verliert die Box LTE, bleiben die letzten Werte in ioBroker erhalten.

## So funktioniert es

Siehe [docs/PROTOCOL.md](/#/docs/adapterref/iobroker.mach/docs/PROTOCOL.md).

## Mitwirken

Berichte von anderen Adria-Modellen sind sehr willkommen - besonders welche Werte Ihre Box meldet (`values.*`) und welche davon geschaltet werden können. Feedback und Fragen: [Testthread im ioBroker-Forum](https://forum.iobroker.net/topic/85913/test-adapter-mach-v2.0.0) oder ein [GitHub-Issue](https://github.com/VierlingMt/ioBroker.mach/issues). Bitte **niemals** Ihr Passwort, `machId`, `sharedSecret`, Tokens oder rohe Mitschnitte in Issues posten.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.0.1 (2026-11-24)

- No functional changes. Releases are now made with the release script
  (@alcalzone/release-script); integration test fixed for js-controller 8;
  README links to the test thread in the ioBroker forum.

### 2.0.0 (2026-11-20)

**Breaking changes – please read before updating from 1.x:**

- The old trees `named.*` (German IDs such as `named.Heizung_Aktiv`) and
  `frames.*` are no longer created; on start the adapter deletes them.
  States with custom settings (e.g. history) are kept and logged once.
  Every value is under `values.*` with the name from the app's value
  table, e.g. `named.Heizung_Schalter` → `values.AIR_HEATER_VALUE`,
  `named.Heizung_Sollwert` → `values.AIR_HEATER_TEMPERATURE`,
  `named.Innentemperatur` → `values.LIVING_MEASURED_TEMPERATURE`.
  Please update scripts, aliases and visualisations.
- The heating write path without value table (from 1.x) was removed;
  writing always uses the value table of the box.
- Settings got English names (`writeAccess`, `extraWritable`,
  `neverWritable`); values from the 2.0.0 betas are taken over.
- All log messages are in English.

Everything from the betas 2.0.0-beta.0 to beta.2 (writing every value the
box allows, write access levels, own allow and block lists, moving parts
only with own allow list, waiting for the box confirmation).

### 2.0.0-beta.2 (2026-11-14)

- Negative temperatures in `named.Innentemperatur` and
  `named.Aussentemperatur` are decoded with sign: -3 °C no longer shows
  as 253 °C. The `values.*` states were already correct.

### 2.0.0-beta.1 (2026-11-01)

- While a write is pending, a different value reported by the box (often
  the old value arriving right after the command) no longer resets the
  state. The adapter asks again after 3 s and only takes the box's value
  with a warning when the 20 s deadline passes.
- Note: some boxes report the external light brightness scaled
  (60 % of the value sent); the state then shows what the box reports.

### 2.0.0-beta.0 (2026-11-01)

**Breaking:** on/off values under `values.*` are now `boolean` (was text
`"on"`/`"off"`), other selections are `number` with `states` (was the text
of the selection). Adjust scripts that compare with `"on"` or with the text.
Existing objects are converted on the next start.

- Writing every value the box allows (see "Writing values"), generic from
  the value table: selections, numbers, texts, actions.
- Write access setting (off / operation / setup) plus own allow and block
  lists; values that could cut the connection are always blocked; moving
  parts, valves, locks and generator need an explicit own allow entry.
- Commands are queued, checked against range/step/selection and confirmed by
  asking the box for the value (GET_DEVICE_VALUE_FOR_VALUEID).
- Values from push messages go to `values.*` right away.

Older entries are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Martin Vierling <vierling.martin@gmail.com>

The adapter is free software under the [MIT License](https://github.com/VierlingMt/ioBroker.mach/blob/main/LICENSE): use it,
copy it, change it and share it, also commercially, as long as the license
text stays with it.

**What this license covers – and what not:**

- It covers only the code and documentation **written for this
  repository** (adapter, protocol description, logo).
- The author has **no rights** to the MACH app, the MACH box firmware, the
  MACH backend or any of their code, data or trademarks. These belong to
  Solvesall d.o.o. and Adria Mobil d.o.o. and are **not** licensed here.
- No code, files or data of the MACH app are included in this repository.
  The value table is downloaded at runtime from the MACH backend with the
  user's own account and is not part of this project.

See also [NOTICE](https://github.com/VierlingMt/ioBroker.mach/blob/main/NOTICE).