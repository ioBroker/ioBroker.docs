---
chapters: {"pages":{"en/adapterref/iobroker.proxon-hesp/README.md":{"title":{"en":"ioBroker.proxon-hesp"},"content":"en/adapterref/iobroker.proxon-hesp/README.md"},"en/adapterref/iobroker.proxon-hesp/README.de.md":{"title":{"en":"ioBroker.proxon-hesp"},"content":"en/adapterref/iobroker.proxon-hesp/README.de.md"},"en/adapterref/iobroker.proxon-hesp/NOTICE.md":{"title":{"en":"Sources and acknowledgements"},"content":"en/adapterref/iobroker.proxon-hesp/NOTICE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.proxon-hesp/README.md
title: ioBroker.proxon-hesp
hash: tJqhPYYtJAKEXYVq4I4AzLMLaxpAH/YGOUCa7gHQGhQ=
---
# ioBroker.proxon-hesp

_[Deutsche Version / German version](/#/docs/adapterref/iobroker.proxon-hesp/README.de.md)_

Hört den internen HESP-Bus von Proxon-Lüftungs-/Wärmepumpengeräten (z. B. FWT 2-R, Hersteller: [Zimmermann Lüftungs- und Wärmesysteme](https://www.zimmermann-lueftung.de/)) **passiv** mit und speichert alle Werte in ioBroker. Der Bus wird über ein RS485-zu-TCP-Gateway oder direkt über eine serielle RS485-Schnittstelle (z. B. einen USB-RS485-Adapter) angebunden. Standardmäßig sendet der Adapter nichts auf den Bus. Optional kann er Raumsollwerte schreiben und die Parameter aller Busmodule auslesen (nur Leseabfragen).

> **Hinweis:** Inoffizielles Community-Projekt, nicht mit dem Hersteller verbunden. Alle Zuordnungen beruhen auf Beobachtungen des Busses, nicht auf Herstellerdokumentation. Die Nutzung erfolgt auf eigene Gefahr, insbesondere bei den optionalen Schreibfunktionen: Schreibzugriffe auf den Bus können die Herstellergarantie für Ihr Gerät beeinträchtigen.

## Anforderungen

- Zugriff auf den HESP-Bus (19200 Baud, 8N1), eine der folgenden Optionen:
  - **TCP-Client** (Standard): RS485-zu-TCP-Gateway im transparenten TCP-Server-Modus (z. B. Port 502); der Adapter verbindet sich damit. Mehrere TCP-Clients gleichzeitig sind unproblematisch, solange sie nur mithören.
  - **TCP-Server:** Das Gateway arbeitet als TCP-Client und verbindet sich mit dem Adapter (Port konfigurierbar).
  - **Serielle Schnittstelle:** eine RS485-Schnittstelle am ioBroker-Host, z. B. ein USB-RS485-Adapter (`/dev/ttyUSB0`, besser der stabile Name unter `/dev/serial/by-id/`, oder `COM3` unter Windows). Ohne Pufferung im Gateway ist das Senden in die kurzen Buslücken vermutlich zuverlässiger (noch nicht an einem echten Bus getestet).
- Für _Parameter auslesen_ und Schreibzugriffe sollten Sie möglichst nur den Adapter mit dem Gateway verbinden: Die Sendelücke auf dem Bus beträgt nur etwa 70-80 ms, und jede weitere Verbindung verzögert das Gateway.
- js-controller ≥ 6, Admin ≥ 7.6.20, Node.js ≥ 22.

## Installation

1. **Buszugriff:** Verbinden Sie ein RS485-zu-TCP-Gateway (getestet: Serie USR-TCP232) oder einen USB-RS485-Adapter mit den HESP-Busleitungen (A/B) des Geräts.
   - Einstellungen: 19200 Baud, 8 Datenbits, keine Parität, 1 Stoppbit.
   - Gateway-Modus: TCP-Server (oder TCP-Client, siehe oben), transparent (keine Modbus-Umsetzung).
2. **Adapter:** Installieren Sie ihn im Admin unter _Adapter_ und legen Sie eine Instanz an.
3. **Instanz:**
   - **Verbindung:** Datenquelle (TCP-Client, TCP-Server oder serielle Schnittstelle) und deren Einstellungen.
   - **Module:** ordnet Busadressen Ordnernamen zu.
     - `2` = Lüftungsgerät (`unit`), `10`-`15` = Raummodule (`room10` … `room15`, benennen Sie sie beliebig um), wahrscheinlich sekundäre Bedienteile (NBE, „Neben-Bedienelement“; sie melden den Namen „Nbe“).
     - Bei der untersuchten Anlage folgten 10-15 der Reihenfolge der zentralen Bedieneinheit (BDE): Flur, Schlafzimmer, Kind 1-4.
   - **Zuordnungen:** Die Standardwerte passen zu einer FWT 2-R mit BDE Comfort.
   - **Steuerung** (optional): Aktivieren Sie das Schreiben von Raumsollwerten und das periodische Abfragen der Parameter.

## Staaten

| Weg                                              | Inhalt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| ------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `info.connection`                                | Verbunden und gültige Telegramme werden empfangen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `info.events`, `info.lastEvent`                  | Seltene Ereignisse: neue Register, geänderte Texte, Meta-Antworten                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| `info.capture`                                   | Schalter: schreibt alle Telegramme für _n_ Minuten in eine Datei im Datenordner der Instanz                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `info.framesPerHour`, `info.skippedBytesPerHour` | Statistiken                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `<module>.<name>`                                | Benannte Werte gemäß der Tabelle der **Zuordnungen** (ein führendes `/` erzeugt den Datenpunkt unterhalb der Instanzwurzel)                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `<module>.registers.<R/W>_<DP>`                  | Jedes gesehene Register: `value` (automatisch dekodiert), `raw` (hex), `lastSeen`, `count`                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `<room>.heaterEnable`                            | Nur wenn "enable/lock room heater" aktiviert ist: beschreibbar (true/false), wird einmal als SET `0x0196` gesendet und bestätigt, sobald das Modul den Zustand in `0x0194` Bit 3 meldet. Die zentrale Bedieneinheit (BDE) wird nicht informiert. Die Tastensperre (`0x0199`) lässt sich auf diesem Weg nicht umschalten: Die zentrale Bedieneinheit schreibt sie etwa alle 11 s neu                                                                                                                                                                                |
| `unit.device.setClock`                           | Nur wenn "allow setting the clock" aktiviert ist: Schaltfläche; stellt die Uhr des Lüftungsgeräts (SET `1>2 0x032E`) auf Systemzeit + Offset (Einstellungen). Die Schaltfläche "Set clock now" in den Einstellungen tut dasselbe. Es werden nur Datum, Stunde und Minute gesetzt - das Gerät zählt seine Sekunden selbst weiter; die Minute wird so gewählt, dass die Abweichung höchstens 30 s beträgt. Die zentrale Bedieneinheit fragt die Zeit vom Gerät ab und zeigt dann die neue Zeit an.                                                                   |
| `<room>.setpoint`                                | Nur wenn Schreiben aktiviert ist: beschreibbarer Sollwert, wird als SET `0x01FB` an das Raummodul gesendet und bestätigt, nachdem das Modul ihn zurückmeldet. Er wird erst 2 s nach der letzten Änderung gesendet (Schieberegler liefern beim Ziehen Zwischenwerte). Gesendet wird in den Buslücken nach `2>1 0x02D9` und nach `40>1 0x0194` (jeweils nur etwa 70 ms); Frames kollidieren dort häufig mit dem Busverkehr, daher werden bis zu 10 Versuche unternommen. Bisher scheint eine aktive Tastensperre das Akzeptieren durch das Modul nicht zu verhindern |
| `<module>.meta.*`                                | Selbstbeschreibung eines Moduls (Name, DP-Liste, Typcodes, Zugriff, Einheiten, Fehlertext)                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| `<module>.parameters.*`                          | Werte aller Register eines Moduls, ausgelesen mit _Parameter auslesen_                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `paramRead.*`                                    | Schaltfläche `start` und Status (`running`, `progress`, `status`, `lastRun`) von _Parameter auslesen_                                                                                                                                                                                                                                                                                                                                                                                                                                                              |

`R` = Antwort eines Moduls auf eine Leseabfrage, `W` = Wert, den der Master in das Modul schreibt. Registernummern in Datenpunkt-IDs sind dezimal.

Die beschreibbaren Datenpunkte (`setpoint`, `heaterEnable`, `setClock`) existieren nur, solange die entsprechende Option aktiviert ist.

## Aktualisierung von 0.5.x

Bis Version 0.5.x waren die Objekt-IDs deutsch (z. B. `Zentrale.Temperaturen.T1_Zuluft`). Version 0.6.0 verwendet englische IDs (z. B. `unit.temperatures.t1SupplyAir`). Beim ersten Start migriert der Adapter einmalig:

- Modul- und Zuordnungsnamen in der Instanzkonfiguration, soweit sie noch die bisherigen Standardnamen tragen (eigene Namen, z. B. Raumnamen, bleiben erhalten),
- alle Objekte einschließlich ihres aktuellen Werts und ihrer Einstellungen (z. B. Verlaufsprotokollierung),
- Enum-Zugehörigkeiten (Räume, Funktionen) und Alias-Ziele,
- der Ordner des Lernprotokolls (`lernen` → `learn`).

Die Liste der alten und neuen IDs wird in `iobroker-data/proxon-hesp.N/migration-0.6.0.json` geschrieben. **Vor der Aktualisierung aufgezeichnete Werte bleiben unter den alten IDs** in Ihrer Verlaufsdatenbank erhalten; Skripte, Visualisierungen und Diagramme müssen auf die neuen IDs umgestellt werden.

## Lernprotokoll

Die Option _Lernprotokoll_ (Reiter _Erweitert_, standardmäßig deaktiviert) schreibt tägliche Dateien nach `iobroker-data/proxon-hesp.N/learn/`:

- `changes_YYYY-MM-DD.log`: jede Wertänderung eines Registers, eine Zeile `ms-timestamp R|W<module>:<dp hex>:<sub> <payload hex>`. Jede Datei beginnt mit dem vollständigen Zustand.
- `unknown_YYYY-MM-DD.log`: Bytes, die nicht als Telegramm erkannt werden konnten (CRC-Fehler, Datenmüll), sowie Telegramme unbekannten Typs.

Dateien, die älter als die konfigurierte Anzahl an Tagen sind (Standard 90, 0 = behalten), werden gelöscht. Eine Tagesdatei umfasst in der Regel einige MB.

## Parameter lesen

Die Schaltfläche `paramRead.start` fragt jedes konfigurierte Modul ab, zuerst das Lüftungsgerät:

- seinen Namen (Meta `0x0001`)
- sein Verzeichnis (Meta `0x0033` DP-Liste, `0x0034` Typ, `0x0038` Zugriff, `0x0039` Einheit)
- jeden Parameter einmal

Es werden nur Leseabfragen gesendet, eine pro Buslücke (etwa alle 12 s), sodass ein vollständiger Durchlauf mehr als eine Stunde dauert. Das zyklische Abfragen des Lüftungsgeräts kann unter _Steuerung_ aktiviert werden (standardmäßig deaktiviert).

## Protokoll (Kurzfassung)

```
h0 h1 h2 | id (uint32 LE) | len (nibbles) | payload | CRC16 LE
```

- Header: 24 Bit, LE (Little Endian).
  - Bits 0-3 Typ: 0 Abfrage, 1 Setzen, 2 Antwort, 3 Bestätigung, 4 Ablehnung (z. B. Meta-Seite außerhalb der Liste).
  - Bits 4-13 Quelle, Bits 14-23 Ziel.
- ID: Datenpunkt in den unteren 16 Bit; die oberen 16 Bit bilden den Unterselektor (Elementversatz für Meta-Listen).
- CRC: Initialwert `0xFFFF`, reflektiertes Polynom `0x8048`, 16 Schiebeschritte pro Byte.
- Das Längenfeld läuft bei 128-Byte-Antworten über (`0x00`).

Quellen und Danksagungen: siehe [NOTICE.md](/#/docs/adapterref/iobroker.proxon-hesp/NOTICE.md).

## Changelog
### 0.6.2 (2026-11-23)

- Objects with custom settings (e.g. history logging) are no longer deleted when an option is disabled; they are kept read-only and a warning is logged
- Module names that are already used (case-insensitive) or reserved (`info`, `paramRead`) fall back to `module<address>` with a warning
- Name of the module folder of bus address 1 is translated (was still German from older versions)
- Errors of background tasks are logged instead of restarting the adapter
- Names for the heat pump parameters 0x0115 (switch-on threshold) and 0x011C (continuous operation temperature)

### 0.6.1 (2026-11-19)

- State and channel names in all 11 ioBroker languages (previously English and German only); existing objects are updated on the first start
- Hourly statistics states are created at start

### 0.6.0 (2026-11-18)

- (breaking) English object IDs; existing installations are migrated automatically on the first start (see "Upgrading from 0.5.x")
- State names in English and German; log messages, event texts and value texts in English
- Learning log files renamed (`learn/changes_*`, `learn/unknown_*`)
- Timer settings are limited to valid ranges in the code
- Writable states of disabled options are removed; missing parent channels are created
- README: installation only via the ioBroker repository; NOTICE.md in English

### 0.5.1 (2026-11-17)

- First release published automatically via npm trusted publishing (with provenance)
- README: link to the manufacturer; package metadata cleaned up

### 0.5.0 (2026-11-17)

- Data source selectable: TCP client (as before), TCP server (the gateway connects to the adapter) or a serial interface (e.g. USB-RS485)
- Admin UI translated (English, German and further languages); news and description in all languages
- Node.js ≥ 22 and Admin ≥ 7.6.20 required; standard ioBroker test and release workflow
- Address 30 identified as PTC module (name "PTC-Modul"); new states heat pump requested/active, room sensor correction
- Optional learning log: every value change and all unrecognised bytes in daily files
- Read parameters: up to 8 tries per query (the bus gap is only ~70–80 ms, only about 40 % of the queries get through), rejections (type 4) are recognised immediately; after 12 unanswered queries in a row the gateway connection is re-established
- Optional: enable/lock the room heater (SET `0x0196`, acknowledged via `0x0194` bit 3)
- Optional: set the clock of the ventilation unit (SET `0x032E`, system time + offset in minutes)
- Setpoints: sent in two bus gaps per cycle, up to 10 tries

### 0.4.0 (2026-11-09)

- Read parameters of all modules; button and status directly under the instance; meta lists merged

### 0.3.2 (2026-11-09)

- Read parameters: more robust against missing replies, abort is reported

### 0.3.1 (2026-11-09)

- Setpoint step configurable, default 1 °C (room modules ignored 20.5 °C in tests)

### 0.3.0 (2026-11-09)

- Button "read parameters" (read queries only), optional periodic polling (off by default)

### 0.2.1 (2026-11-09)

- Address 40 identified as air-quality sensor (humidity, CO2)

### 0.2.0 (2026-11-08)

- Optional writing of room setpoints

### 0.1.2 (2026-11-08)

- First versions: passive listening, CRC check with resync, mappings, register store, meta data points, events, capture

## License

MIT License, see [LICENSE](https://github.com/mkneppe/ioBroker.proxon-hesp/blob/main/LICENSE).

Copyright (c) 2026 Martin <mkspam@kneppe.org>