---
chapters: {"pages":{"en/adapterref/iobroker.e3oncan/README.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/README.md"},"en/adapterref/iobroker.e3oncan/lib/data-points.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/lib/data-points.md"},"en/adapterref/iobroker.e3oncan/README.de.md":{"title":{"en":"ioBroker.e3oncan"},"content":"en/adapterref/iobroker.e3oncan/README.de.md"},"en/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md":{"title":{"en":"Raw-Gateway-API (open3e-esp32 ↔ ioBroker.e3oncan)"},"content":"en/adapterref/iobroker.e3oncan/docs/raw-gateway-api.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.e3oncan/lib/data-points.md
title: ioBroker.e3oncan
hash: 7ikMMWOR0DWjTs0qOfwrHBw7w8I5gizFRVRzKiPCfBA=
---
![Logo](../../../../en/adapterref/iobroker.e3oncan/lib/admin/e3oncan_small.png)

# ioBroker.e3oncan

## Umgang mit Datenpunkten

### Inhaltsverzeichnis

- [Was ist ein Datenpunkt?](#what-is-a-data-point)
- [Generische und Varianten-Datenpunkte](#generic-and-variant-data-points)
- [Metadaten](#metadata)
- [Datenformate für Temperatur, Datum und Uhrzeit](#data-formats-for-temperature-date-and-time)
- [Schreibbarkeit von Datenpunkten](#writability-of-data-points)
- [Was passiert beim Start des Adapters und nach Updates](#what-happens-on-adapter-start-and-after-updates)
- [Ausführen eines Datenpunkt-Scans](#running-a-data-point-scan)
- [Topologie und Anlagenprofil](#topology-and-plant-profile)
- [Benutzerdefinierte Datenpunktstrukturen in udsDidsSpecific](#user-defined-data-point-structures-in-udsdidsspecific)
- [Changelog der Datenpunktdefinitionen](#changelog-of-data-point-definitions)

---

### Was ist ein Datenpunkt?

Bei Geräten der E3-Serie ist sämtliche Information in Datenpunkten organisiert. Jeder Datenpunkt besitzt:

- eine numerische ID (z. B. `256`)
- einen Namen (z. B. `BusIdentification`)
- eine Länge in Byte
- eine interne Struktur, die durch einen Codec beschrieben wird

Lesen und Schreiben überträgt immer rohe Bytes über den CAN-Bus. Der Codec übersetzt zwischen diesen Bytes und für Menschen lesbaren Werten. Ist die Struktur eines Datenpunkts noch nicht bekannt, wird der `RawCodec` verwendet, der den unveränderten Byte-Strom durchreicht.

Die Datenbank bekannter Datenpunkte wird im Projekt [open3e](https://github.com/open3e) gepflegt. Dieser Adapter und das Projekt [E3onCAN](https://github.com/MyHomeMyData/E3onCAN) nutzen dieselbe, von open3e abgeleitete Datenbank. Aktualisierungen fließen regelmäßig ein. Beiträge sind willkommen über das open3e-Diskussionsforum, Issues oder Pull Requests.

---

### Generische und Varianten-Datenpunkte

Manche Datenpunkte haben auf verschiedenen Geräten unterschiedliche Längen und Strukturen. Um damit umzugehen, werden Datenpunkte in zwei Kategorien eingeteilt:

- **Generische Datenpunkte** - eine einzige Definition, die auf die meisten Geräte passt.
- **Varianten-Datenpunkte** - alternative Definitionen für Geräte, auf die die generische Definition nicht zutrifft.

Der Adapter wählt während des Datenpunkt-Scans automatisch die passende Variante für jedes Gerät aus.

Eine Variante mit der Länge **0** kennzeichnet einen Datenpunkt, dessen Länge durch die Antwort vorgegeben wird. Manche Geräte senden einen Text, z. B. den Namen eines Heizkreises (DIDs 627-634), mit der Länge des Textes plus einem abschließenden Nullzeichen, statt ihn auf eine feste Länge aufzufüllen. Die Länge ändert sich dann, wenn der Text geändert wird. Solche Datenpunkte werden mit der tatsächlichen Länge dekodiert, höchstens bis zur Länge der generischen Definition, und als Text plus abschließendes Nullzeichen geschrieben. Geräte, die die feste Länge verwenden, behalten die generische Definition.

Eine Übersicht aller bekannten Datenpunkte einschließlich ihrer Varianten finden Sie im [open3e-Projekt](https://github.com/open3e/open3e/blob/develop/src/open3e/Open3Edatapoints.md).

---

### Metadaten

Ab open3e-Version 0.6.1 und Adapter-Version 0.11.0 enthalten viele Datenpunkte zusätzliche Metadaten:

| Metadatenfeld         | Beschreibung                                              |
| --------------------- | --------------------------------------------------------- |
| Beschreibung          | Kurze, für Menschen lesbare Erläuterung des Datenpunkts   |
| Physikalische Einheit | z. B. °C, kWh, W (falls zutreffend)                       |
| Hinweise / Link       | Weiterführende Informationen oder Referenz                |
| Zugang                | Ob der Datenpunkt nur lesbar oder les- und schreibbar ist |

Metadaten werden während des Datenpunkt-Scans zu den Datenpunkt-Objekten hinzugefügt. Für Datenpunkte, die beim Start des Adapters neu angelegt werden (z. B. nach einer strukturellen Änderung einer Definition), werden Metadaten automatisch angewendet. Für alle anderen bestehenden Datenpunkte werden Metadaten nur durch Ausführen eines neuen Datenpunkt-Scans aktualisiert.

---

### Datenformate für Temperatur, Datum und Uhrzeit

Der Datenpunkt `382` enthält die Konfiguration der Datenformate des Geräts, darunter:

- **Physikalisches Format:** Metrisch (°C) oder Imperial (°F)
- **Datumsformat:** DayMonthYear, MonthDayYear, YearMonthDay
- **Uhrzeitformat:** TwentyFourHours oder TwelveHours

Die Standardkonfiguration lautet: `Metric / DayMonthYear / TwentyFourHours`.

Ab Adapter-Version 0.11.0 werden diese Informationen während des Geräte-Scans gelesen und pro Gerät gespeichert. Die gespeicherte Konfiguration wird anschließend wie folgt angewendet:

- **Während eines Datenpunkt-Scans:** Die Einheitenbezeichnungen für Temperaturen werden auf °C (metrisch) bzw. °F (Imperial) gesetzt. Eine Umrechnung der Zahlenwerte findet nicht statt.
- **Beim Lesen und Schreiben:** Datums- und Uhrzeitwerte werden gemäß dem gespeicherten Format interpretiert. Im Format MonthDayYear wird beispielsweise ein Datum erwartet und als Monat-Tag-Jahr gespeichert statt als Tag-Monat-Jahr.

> **Hinweis:** Die Verarbeitung nicht standardmäßiger Datums- und Uhrzeitformate ist experimentell. Bitte überprüfen Sie die Ergebnisse sorgfältig, wenn Ihr Gerät nicht mit der Standardkonfiguration betrieben wird.

Ist der Datenpunkt `382` für ein Gerät nicht vorhanden, wird die Konfiguration des Master-Geräts (CAN-Adresse `0x680`) als Ersatz verwendet. Steht überhaupt keine Konfiguration zur Verfügung, verhält sich der Adapter wie in Versionen vor 0.11.0.

---

### Schreibbarkeit von Datenpunkten

Ein Datenpunkt gilt als schreibbar, wenn eine der folgenden Bedingungen zutrifft:

- Seine ID ist in der Whitelist `e3oncan.0.<DEVICE>.info.udsDidsWritable` enthalten.
- Er ist in seinen Metadaten als les- und schreibbar gekennzeichnet (verfügbar ab Adapter-Version 0.11.0).

Beide Bedingungen werden ausgewertet; die Whitelist funktioniert wie bisher.

---

### Was passiert beim Start des Adapters und nach Updates

Bei jedem Start des Adapters werden die Versionen der vorhandenen Datenpunktdefinitionen mit den Versionen verglichen, die im aktuellen Adapter enthalten sind. Sind neuere Definitionen verfügbar (z. B. nach einem Adapter-Update), werden die betroffenen Datenpunkte automatisch aktualisiert. Dieser Vorgang wird ausführlich protokolliert.

**Was Sie während eines Updates erwarten können:**

- Ändert sich die Struktur eines Datenpunkts, wird das gesamte Unterobjekt `tree` für diesen Datenpunkt gelöscht und mit der neuen Struktur neu angelegt. Dies ist notwendig, damit der Adapter korrekt funktioniert, hat aber Nebenwirkungen:
  - **Archivierte Daten** für Elemente des betroffenen Unterobjekts `tree` können verloren gehen.
  - **Referenzen** auf diese Elemente in Skripten, Visualisierungen oder anderen Adaptern müssen unter Umständen aktualisiert werden.
- Wurde ein gerätespezifischer Datenpunkt vom Anwender geändert, wird vor Anwendung des Updates eine Sicherung der ursprünglichen Struktur erstellt.

> **Empfehlung bei Arbeiten am ioBroker-Beta-Repository:** Sichern Sie vor dem ersten Start des Adapters nach einer Aktualisierung alle Objekte der Adapter-Instanz (z. B. `e3oncan.0`) oder zumindest die Objekte einzelner Geräte.

---

### Durchführen eines Datenpunkt-Scans

Ein Datenpunkt-Scan erkennt alle verfügbaren Datenpunkte auf jedem Gerät und legt die entsprechenden Objekte in ioBroker an oder aktualisiert sie.

**Was ein Scan bewirkt:**

- Erkennt alle verfügbaren Datenpunkte auf jedem konfigurierten Gerät.
- Ergänzt oder aktualisiert die Metadaten (Beschreibung, Einheit, Zugriffsinformationen) für jeden vorhandenen Datenpunkt - Details siehe Option zum Speichern unten.
- Setzt die Bezeichnungen der Temperatureinheiten anhand der Geräteformat-Konfiguration (Datenpunkt `382`).
- Schreibt optional die beim Scan gelesenen Werte in den Objektbaum (siehe unten).

**Option: Alle Datenpunktwerte während des Scans speichern**

Der Scan-Dialog bietet ein Kontrollkästchen **Alle Datenpunktwerte während des Scans im Objektbaum speichern**:

- **Aktiviert (Standard):** Alle beim Scan gelesenen Werte werden in den Objektbaum geschrieben. Fehlende Datenpunkt-Objekte werden angelegt.
- **Deaktiviert:** Werte und Metadaten werden nur für _vorhandene_ Datenpunkt-Objekte geschrieben. Datenpunkt-Objekte, die noch nicht existieren, werden _nicht_ angelegt. Verwenden Sie diese Option, um Metadaten zu aktualisieren, ohne den Objektbaum zu erweitern, zum Beispiel nach einer Migration von einer älteren Adapter-Version.

**Wann ein Scan durchgeführt werden sollte:**

- Während der Erstkonfiguration (dringend empfohlen, für Schreibzugriffe erforderlich).
- Nach einer Adapter-Aktualisierung, die neue Datenpunkt-Definitionen einführt.
- Nach einem Software-Update von Viessmann-Geräten.

> **Empfehlung:** Führen Sie zuerst einen Geräte-Scan durch (wechseln Sie zum Reiter **Liste der UDS-Geräte** und klicken Sie auf **Scan starten …**).

**So starten Sie einen Scan:**

Öffnen Sie den Konfigurationsdialog des Adapters, wechseln Sie zum Reiter **Liste der Datenpunkte**, klicken Sie auf **Scan starten …** und bestätigen Sie mit **OK**. Der Scan läuft im Hintergrund und kann bis zu 5 Minuten dauern. Fortschritt und Ergebnis werden in der Statuszeile unterhalb der Schaltfläche angezeigt; weitere Details finden Sie im Adapter-Log.

---

### Topologie und Anlagenprofil

Während des Scans sammelt der Adapter die Daten, die zur Beschreibung von Bus und Anlage benötigt werden. Am Ende eines Scans schreibt er drei Datenpunkte in den Kanal `info`:

| Zustand             | Inhalt                                                                                                                                                                                                                                                                                                       |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `info.topology`     | Bus-Topologie als JSON: die über UDS erreichbaren Geräte (aus dem Datenpunkt `256` BusIdentification) und alle in den Topologie-Matrizen aufgeführten Geräte (Datenpunkte `954` und `1286`-`1289`), einschließlich Geräten, die nicht über UDS erreichbar sind, z. B. am internen CAN-Bus oder am ServiceBus |
| `info.plantProfile` | Anlagenprofil als JSON: Wärmeerzeuger, Rolle jedes Steuergeräts, Kältekreislauf oder Heizkessel, Sensoren, Warmwasser, Pufferspeicher, Elektroheizstab, Energiespeichersystem, Heizkreise sowie die Aktoren und Sensoren, die im Datenpunkt `1238` aufgeführt sind                                           |
| `info.topologyHtml` | Beide liegen als HTML vor. Sie werden über die Schaltfläche **Topologie** auf der Datenpunkt-Seite angezeigt.                                                                                                                                                                                                |

**So wird das Anlagenprofil abgeleitet:**

- **Rolle der Steuergeräte** aus dem Datenpunkt `256`: z. B. ist `HPMUMASTER` die Inneneinheit einer Wärmepumpe, `HMUMASTER` die eines Heizkessels; die Außeneinheit ist das Gerät, das den Verdichter meldet (Datenpunkt `2346`), `EHCU` ist der Elektroheizstab und `EMCU` das Energiespeichersystem. Gateways, Raumregelung und HMI erhalten keine Rolle, da sie für jeden Datenpunkt der Datenbank antworten.
- **Was der Scan nicht findet, ist nicht vorhanden:** Ein Gerät antwortet auf Datenpunkte von Teilen, die es nicht besitzt, mit einer negativen Antwort.
- **Was antwortet, ist nicht zwingend verbaut:** Nicht genutzte Sensoranschlüsse antworten mit `SensorStatus` `not_available`, verbaute mit `no_error`. Weitere Datenpunkte geben Aufschluss über die Konfiguration, z. B. `933`-`936` (Art des Heizkreises), `1415`-`1418` (Betriebszustand) und `2574` (Leistung des Elektroheizstabs).

Die Werte sind eine Momentaufnahme während des Scans. Sie werden unabhängig davon erfasst, ob die Option _Alle Datenpunktwerte während des Scans im Objektbaum speichern_ aktiviert ist. Ein auf ausgewählte Datenpunkte beschränkter Scan kann nicht erkennen, welche Teile fehlen, daher bleibt das bisherige Profil erhalten. Die Erkennungsregeln folgen der Anlagenansicht von [open3e-esp32](https://github.com/boonkerz/open3e-esp32) von boonkerz.

---

### Benutzerdefinierte Datenpunktstrukturen in udsDidsSpecific

Der Datenpunkt `e3oncan.0.<DEVICE>.info.udsDidsSpecific` speichert die gerätespezifischen Datenpunkt-Definitionen, die von den generischen Definitionen in `didsE3.json` abweichen. Dazu gehören:

- **Varianten-Datenpunkte** - Definitionen, die während eines Datenpunkt-Scans automatisch ausgewählt werden, weil das Gerät eine Länge zurückgibt, die einem Eintrag in `didsE3var.json` entspricht, oder eine Länge, die von der generischen Definition eines Datenpunkts mit Variante der Länge 0 (variable Länge) abweicht.
- **Benutzerdefinierte Strukturen** - Definitionen, die manuell vom Benutzer angelegt oder geändert wurden.

Jeder Eintrag in `udsDidsSpecific` ist ein JSON-Objekt, das über die numerische Datenpunkt-ID adressiert wird. Der Adapter verfolgt die Herkunft jedes Eintrags über das Feld `source`:

| Wert von `source`      | Bedeutung                                                                                                                     |
| ---------------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| nicht vorhanden        | Vom Benutzer angelegte Definition oder automatisch angelegt, bevor die Versionsverfolgung eingeführt wurde (Adapter < 0.11.0) |
| `"didsE3var_YYYYMMDD"` | Automatisch vom Adapter gesetzt; Version von `didsE3var.json` zum Zeitpunkt der letzten Aktualisierung                        |

**Verhalten beim Adapter-Start und beim Datenpunkt-Scan:**

- Einträge mit `source: "didsE3var_..."` werden auf die neueste Version aus `didsE3var.json` aktualisiert, wenn sich die Struktur geändert hat.
- Einträge ohne ein `source`-Feld, die `RawCodec` verwenden (durch alte Scans automatisch angelegt), werden ebenfalls aktualisiert.
- Eine Sicherung überschriebener Einträge wird im Unterabschnitt `Backup` von `udsDidsSpecific` gespeichert.

**Schutz einer benutzerdefinierten Struktur vor dem Überschreiben (Adapter ≥ 1.0.3):**

Wenn Sie die Struktur eines Variant-Datenpunkts manuell definiert oder überprüft haben und verhindern möchten, dass der Adapter sie überschreibt, fügen Sie dem Eintrag in `udsDidsSpecific` ein `"protected": true`-Feld hinzu. Optional können Sie ein `"reason"`-Feld mit einer Freitextbeschreibung ergänzen; dieser Text wird im Adapter-Log jedes Mal angezeigt, wenn der Schutz angewendet wird.

Beispieleintrag für DID 2086:

```json
"2086": {
  "codec": "O3EComplexType",
  "len": 68,
  "id": "ZigBeeOneDeviceCurrentValues",
  "protected": true,
  "reason": "Custom ZigBee TRV structure verified for my device",
  "args": { ... },
  "source": "didsE3var_20260527"
}
```

Der Adapter protokolliert `Variant datapoint ... is protected by user. Update skipped. Reason: "..."` und lässt die Definition unverändert, sowohl beim Start des Adapters als auch während eines Datenpunkt-Scans.

> **Hinweis:** Der Schutz gilt nur für **Varianten**-Datenpunkte (solche, die in `didsE3var.json` vorhanden sind). Definitionen für gemeinsame Datenpunkte (aus `didsE3.json`) werden in `udsDidsCommon` gespeichert und von diesem Mechanismus nicht berührt.

---

## Änderungsprotokoll der Datenpunktdefinitionen

### v1.5.1

**Gängige Datenpunkte (didsE3.json, v20261212)**

- **DID 2540 `NoiseReductionSettings` **: jetzt dekodiert (vorher Rohdaten) und der Zugriff wurde auf `rw` geändert, sodass die Geräuschreduzierung wie in der App ein- und ausgeschaltet werden kann. `Release` ist der Installateurparameter 2540.0 (0: Modus deaktiviert, 1: Zeitprogramm durch den Betreiber festgelegt, 2: nur durch den Installateur). `Enabled` schaltet das Zeitprogramm ein und aus. `Level` ist die Stufe der aktiven Zeitphase (0: keine, 1: leicht reduziert, 2: maximal) und wird vom Gerät gesetzt. Schreiben Sie stets alle Felder, d. h. verwenden Sie den Zustand `json`: Das alleinige Schreiben von `Enabled` hatte bei einem Gerät ohne Fehlermeldung keine Wirkung. Siehe open3e-Diskussion #216.
- **DIDs 1439–1445 `NoiseReductionTimeSchedule<Day>` **: jetzt dekodiert (vorher Rohdaten) als Zeitpläne mit `Start`, `Stop` und `Level`.
- **DID 2369 `HeatPumpCompressorStatistical` **: Minimal-, Maximal- und Durchschnittsdrehzahl des Verdichters seit dem letzten Start werden dekodiert (`RpsMin`, `RpsMax`, `RpsAvg`).
- **DIDs 2369 und 2370 `AdditionalElectricHeaterStatistical` **: `starts` und `hours` sind nun 32-Bit-Werte; ihre Namen bleiben unverändert. Die Felder `Unknown2` und `Unknown3` entfallen (bei 2369 zusätzlich `Unknown1`).

Die `tree`-Objekte dieser Datenpunkte werden beim Start des Adapters neu erstellt, siehe [Was beim Start des Adapters und nach Updates passiert](#what-happens-on-adapter-start-and-after-updates).

**Codecs**

- Zeitwerte von Zeitplänen: Das Tagesende `24:00` wird als solches angezeigt und geschrieben. Bisher wurde es als `00:00:00` angezeigt, und beim Zurückschreiben des Zeitplans wurde es auf dem Gerät auf 0:00 geändert.

### v1.5.0 (2026-12-05)

**Gemeinsame Datenpunkte (didsE3.json, v20261128)**

- **DIDs 631–634 `CentralHeating…CircuitName` **: generische Länge von 12 auf 40 Byte geändert, wie bei 627–630.
- **DIDs 627–634 `CentralHeating…CircuitName` **: Zugriff geändert auf `rw`.
- **DIDs 873 `LegionellaProtectionActivation`, 875 `LegionellaProtectionStartTime`, 876 `LegionellaProtectionWeekday` **: Zugriff geändert auf `rw` (Hygieneprogramm der ViCare-App). Siehe open3e-PR #418.

**Varianten-Datenpunkte (didsE3var.json, v20261127)**

- **DIDs 627–634 `CentralHeating…CircuitName` **: Die 12-Byte-Varianten von 627–630 wurden durch eine Variante mit **variabler Länge** (Länge 0) für jeden der DIDs 627–634 ersetzt. Einige Geräte (z. B. Vitodens) senden den Namen des Heizkreises in der Länge des Namens plus einem abschließenden Nullbyte, und die Länge ändert sich, wenn der Name in ViCare geändert wird. Diese Namen wurden bisher als Rohdatenpunkte `DeviceSpecific` gespeichert. Beim Start des Adapters werden bestehende Definitionen auf die neue Variante umgestellt, die `DeviceSpecific`-Zustände werden durch die benannten Zustände ersetzt. Definitionen, die mit exakt der gemeinsamen Länge (40 Byte, Geräte mit fester Länge) gespeichert wurden, werden stattdessen auf die gemeinsame Definition umgestellt, sodass Werte beim Schreiben aufgefüllt werden. Datenpunkte mit variabler Länge werden nicht mit Dienst 0x77 geschrieben. Zugriff `rw`. Siehe open3e-Diskussion #415 und PR #417.

### v1.4.0 (2026-11-25)

**Gemeinsame Datenpunkte (didsE3.json, v20261124)**

- **DID 1238 `AvailableActorSensorComponents` **: jetzt dekodiert (vorher Rohdaten) als Liste der am Gerät angebrachten Aktoren und Sensoren, angegeben durch ihre Datenpunktnummern, z. B. 381 (Heizkreispumpe), 1842 (Umschaltventil), 491 (Zirkulationspumpe). Dekodierung gefunden von boonkerz in open3e-esp32.
- Neuer **DID 3737 `AllengraSensorOutdoorUnit` ** hinzugefügt: Durchflussmenge im Heizwasserkreis, gemessen an der Außeneinheit. Einige Geräte liefern bei DID 1043 `AllengraSensor` den Wert 0 und stellen die Durchflussmenge stattdessen hier bereit; die Beschreibung von DID 1043 weist nun darauf hin.
- Zuvor als Rohdaten vorliegende **DID 2808 `InverterInternalPowerModuleTemperature` ** (Temperatursensor mit Ist-, Minimal-, Maximal- und Durchschnittswert sowie Sensorstatus) und **DID 3119 `RefrigerantCircuitFourWayValveStatistical` ** (`Count` und `Duration` in s) sind nun dekodiert, basierend auf Erkenntnissen an einem Vitocal 200-A.
- **Einheiten:** Die Drucksensoren **318 `WaterPressureSensor`, 322 `CompressorInletPressureSensor` und 325 `CompressorOutletPressureSensor` ** zeigen nun `bar` statt `hPa` an; die Werte waren immer in bar angegeben. Die Temperatursensoren **3015, 3017, 3018 und 3019** erhielten die Einheit `°C`, **2626 `MaximumPowerElectricalHeater` ** und **3384 `ElectricalActivePowerConsumptionLimitationDefaultValue` ** die Einheit `W`, das Feld `Actual` von **381 `CentralHeatingPump` ** die Einheit `%`.
- **Schreibbarkeit:** Die Heizkennlinien der Mischerkreise 1 bis 4 (**880–883 `Mixer…CircuitCentralHeatingCurve` **) wurden von schreibgeschützt auf lesbar und schreibbar geändert; ein Vitocal 250-A akzeptiert das Schreiben. Die neuen Flags wirken mit dem nächsten Datenpunkt-Scan.

**Aufzählungen (enums.js, v20261116)**

- Neues Gerät `DCIOU` (73) in der Liste der Gerätetypen.

### v1.3.0 (2026-11-17)

- **Neue Geräte** zu den Aufzählungswerten hinzugefügt
- **ZigBee-Geräte**: dekodiert `Hardware-Version` (zuvor roh, in **40 `ZigBee*DeviceProperty` DIDs**) und Gerät `ConnectionState` (zuvor roh, in **80 `ZigBee*DeviceCurrentValues` Definitionen**, sowohl 57- als auch 68-Byte-Varianten) mit neuer Aufzählung `ZigBeeConnectionStates`, siehe PR #402
- ** `OpStates` **: korrigiert gemäß Issue #145 - die bisherige Dekodierung (aus einer älteren viGuide-App-Version stammend) war durch Feldtests nachweislich falsch; die neuen Werte wurden gegen zwei unabhängige Berichte (Philip-Wiege's systematische Tests an einer Vitocal 250-A sowie wangnicks Beobachtung des Werts 255 bei ungenutzten Heizkreisen) und gegen die Daten der aktuellen viGuide-App geprüft
- ** `Errors` **: erweitert von 1098 auf 1351 Einträge auf Basis des Fehlerkatalogs der aktuellen viGuide-App; zwei an den Positionen 1095/1096 falsch platzierte Einträge (`WallboxGeneralError`/`EebusConfigurationIncorrect`) wurden korrigiert und stehen nun an ihren tatsächlichen Positionen 65533/65534, zusammen mit den beiden Sonderwerten (`ViewedErrorList`/`ErrorHasBeenConfirmed`), die dort zuvor angezeigt wurden
- Fehlende Enum-Werte ergänzt, die beim Vergleich mit der aktuellen viGuide-App gefunden wurden: ** `GasTypes` ** (+1: `BioGas`), ** `BusTypes` ** (+2: `PWM`, `IP`), ** `RemoteControls` ** (+5), ** `DigitalInputConfigurations` ** (+6), ** `PowerStates` ** (+1)
- **DID 1718 `ElectricalEnergySystemConfiguration` **: die beiden bisher als Rohbytes ausgegebenen Werte wurden nun als `InverterType` und `SystemType` dekodiert, mit neuen Enums `ElectricalEnergySystemInverterTypes` und `EnergyManagementControlUnitTypes`, basierend auf der Strukturzuordnung der aktuellen viGuide-App
- Neu hinzugefügt: **DID 3369 `ElectricalActivePowerConsumptionLimitationSettings` ** (Modusauswahl für die Lastbegrenzung nach §14a EnWG, neuer Enum `FourteenAConfigurationModes`) und **DID 3370 `ElectricalActivePowerConsumptionLimitationSettingsConfiguration` ** (unverarbeitete 4-Byte-Bitmaske mit Unterstützungsflags für die fünf Modi von DID 3369), gefunden in der aktuellen viGuide-App
- **Vitoair FS 300 (VCU)**: 6-Byte-Varianten für **DIDs 1006/1007 `TargetQuickMode`/`CurrentQuickMode` ** und **DID 2605 `QuickModeRuntime` ** ergänzt, siehe PR #398
- **Vitoair FS 300 (VCU)**: bisher unverarbeitete **DIDs 2489 `FrostProtectionStatus`, 2493 `VentilationBypassPosition`, 2608 `FilterSettings`, 2759 `EnergyRecoveredCrossHeatExchanger`, 2946 `EnergyConsumptionElectricalPreHeater` ** nun dekodiert und neue **DIDs 2846 `VentilationBypassDynamicVentilationLevel`, 3206 `FilterPercentageBlocked` ** ergänzt, siehe PR #399

### v1.2.0 (2026-10-15)

**Gemeinsame Datenpunkte (didsE3.json, v20261014)**

- Dekodierung für **DID 1593 `BufferHysteresis` ** hinzugefügt
- **Einheiten bei Unterfeldern:** Die Unterfelder von 250 zusammengesetzten Datenpunkten tragen nun ihre Einheiten, z. B. zeigen die Temperatursensoren `°C`, wo zuvor die Einheit leer war. 13 weitere Datenpunkte haben eine Einheit erhalten, z. B. `MainPowerSupplyValue` (`V`).
- **Strukturierte Dekodierung:** 171 Datenpunkte, die zuvor als Rohbytes dekodiert wurden, haben nun eine Struktur: 147 als Listen (`O3EList`), 23 als zusammengesetzte Strukturen (`O3EComplexType`), z. B. `DaylightSavingTimeActive` (912), und 1 als Byte-Wert (`O3EByteVal`). Ihr Objektbaum ändert sich und wird beim nächsten Start des Adapters neu aufgebaut.
- **Schreibbarkeit:** 18 Datenpunkte wurden von schreibgeschützt auf les- und schreibbar umgestellt, darunter `DaylightSavingTimeActive` (912), `DomesticHotWaterHysteresis` (1085), `CentralHeatingPumpPerformance` (1432), `IntervalStrategyProperties` (1606), `WaterPressureConfiguration` (1721) sowie die Raum-Eco- und Frostschutz-Einstellungen der vier Mischerkreise (2426-2429, 2855-2858). Ein Datenpunkt, `TargetDemandHeatProducer` (2353), wurde von les- und schreibbar auf schreibgeschützt umgestellt. Die neuen Flags wirken mit dem nächsten Datenpunkt-Scan.
- **Korrekturen:** Der Skalierungsfaktor von `OutsideTemperatureDampingFactor` (919) wurde von 10 auf 1 korrigiert, und `GatewayRemoteSignalStrength` (900) hat eine Beschreibung erhalten.

**Variantendatenpunkte (didsE3var.json, v20260727)**

- Zwei Varianten ergänzt: `DomesticHotWaterSetpointMetaData` (504, Länge 10) und `LegionellaProtectionTargetTemperatureSetpoint` (874, Länge 2).

**Enumerationen (enums.js, v20260727)**

- Neue Enumeration `RoomSetpoints` (2 Reduziert, 3 Normal, 4 Komfort).

### v1.1.1 (2026-07-06)

**Gemeinsame Datenpunkte (didsE3.json, v20260705)**

- **ZigBee-Istwerte-DIDs 2086-2143 und 2262** (57 Byte): Neu strukturiert um einen neuen Diskriminator `ViCareDevice` O3ESwitch, der die dekodierten Felder nach Gerätetyp auswählt. Details siehe unten (v1.1.0).

### v1.1.0 (2026-07-05)

**Variantendatenpunkte (didsE3var.json, v20260630)**

- **ZigBee-Istwerte-DIDs 2086-2143 und 2262** (68-Byte-Variante): Neu strukturiert um einen neuen Diskriminator `ViCareDevice` O3ESwitch, der die dekodierten Felder nach Gerätetyp auswählt:
  - Typ 0 - leerer Steckplatz (roh)
  - Typ 1 - Klimasensor: `ActualTemperature` (°C), `Humidity` (%)
  - Typ 2 - Heizkörperregler (TRV): `ActualTemperature` (°C), `ValveOpening` (%), `DeviceDisplayTurned`, `DeviceChildLockActive`, `DeviceTemperatureSetpoint` (°C)
  - Typ 3 - Fußbodenthermostat / Verteiler: `FlowTemperature` (°C, int16 LE), `OperatingMode`
  - Typ 4/5 - Aktor NC/NO: `Demand` (%), `ValveState`
  - `SignalLevel` (%) und `BatteryRssi` (dBm, vorzeichenbehaftet) für alle Typen ergänzt
- **Raumeigenschafts-DIDs 1884-1943** (85-Byte-Variante): Verknüpfte ZigBee-Geräteindex-Felder ergänzt; Beschreibung von `ChildLockActive` aktualisiert; Enum von `WindowDetection` korrigiert.
- **DID 1603** (PointOfCommonCouplingPower): kleinere Aktualisierung der Beschreibung.

**Gemeinsame Datenpunkte (didsE3.json, v20260701)**

- **3 neue DIDs** mit `O3EFloat32`:
  - 2990 `ElectricalEnergySystemBatteryCapacityDelta`
  - 2991 `ElectricalEnergySystemBatteryCapacity`
  - 2992 `ElectricalEnergySystemStateOfChargeUseable`
- **Einheitenkorrekturen**: DID 279 und 281 Feld `Actual`: Einheit auf °C korrigiert (war leer); DID 321 Feld `Average`: Einheit auf °C korrigiert (war hPa); DID 322 Feld `Average`: Einheit auf hPa korrigiert (war °C).
- `decimals`-Feld zu allen numerischen Unterfeldern hinzugefügt, um die Konsistenz mit der aktualisierten Codec-Definition herzustellen (Wert `0` - keine Änderung der decodierten Werte).

### v1.0.3 (2026-05-31)

- **ZigBee-DIDs 2084-2319 strukturiert**: ZigBeeDeviceProperty (inkl. ArticleNumber), ZigBeeDeviceCurrentValues in den Varianten mit 57 Byte (Gasheizung) und 68 Byte (Wärmepumpe) mit den Feldern WorkingMode, Setpoint, Display, ChildLock
- **Room-DIDs 1884-1943 strukturiert**: RoomProperty (Name, Typ, Temperaturregelung, Fenstererkennung) und RoomCurrentValues (Temperatur, Luftfeuchtigkeit Min/Max) in den Varianten mit 84 und 85 Byte
- **Neue, aus ViGuide abgeleitete DID-Strukturen**: Brennstoffzellen-Kennzahlen (1349-1362), Energiedeckungsmatrizen (1354-1373), Bedarfsdeckung (1383), Batterie-/Wechselrichter-Subscription-DIDs (257-266, 2214 ff.)
- **Enums aktualisiert**: `ViCareDeviceTypes` (TRV, Sensor, Repeater, Stellantrieb der Fußbodenheizung), `CurrentWorkingModeLevels` (Cooling=100)
- Codec-Konvention: Felder `Unknown*` verwenden nun einheitlich `RawCodec`

### v0.11.0 (2026-04-14)

Struktur der folgenden Datenpunkte aktualisiert:
268, 269, 271, 274, 279, 282, 284, 285, 286, 287, 288, 289, 290, 291, 318, 320, 321, 324, 531, 1659, 1684, 1768, 1769, 1770, 1771, 1772, 2084, 2085, 2087, 2088, 2090, 2091, 2093, 2094, 2096, 2097, 2099, 2100, 2102, 2103, 2105, 2106, 2108, 2109, 2111, 2112, 2114, 2115, 2117, 2118, 2120, 2121, 2123, 2124, 2126, 2127, 2129, 2130, 2132, 2133, 2135, 2136, 2138, 2139, 2141, 2142, 2240, 2260, 2261, 2263, 2264, 2266, 2267, 2269, 2270, 2272, 2273, 2275, 2276, 2278, 2279, 2281, 2282, 2284, 2285, 2287, 2288, 2290, 2291, 2293, 2294, 2296, 2297, 2299, 2300, 2302, 2303, 2305, 2306, 2308, 2309, 2311, 2312, 2314, 2315, 2317, 2318, 2320, 2333, 2334, 2351, 2352, 2593, 2735, 2806, 3014, 3015, 3016, 3017, 3018, 3032, 3034, 3035, 3036

**Hinweise:**

- Bei allen Sensor-Datenpunkten wurde der letzte Eintrag `Unknown` in `SensorStatus` umbenannt. Dies ist der Grund für die große Anzahl geänderter Datenpunkte.
- Bei den häufig verwendeten Datenpunkten 531, 2351, 2532 und 2735 wurde der numerische Wert in einen Unterzustand `ID` verschoben:
  - `0531_DomesticHotWaterOperationState.ID`
  - `2351_HeatPumpCompressor.PowerState.ID`
  - `2352_AdditionalElectricHeater.PowerState.ID`
  - `2735_FourThreeWayValveValveCurrentPosition.ID`