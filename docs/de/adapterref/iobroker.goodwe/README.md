---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.goodwe/README.md
title: ioBroker.goodwe
hash: RRfl/WXhHgoroqLcgwPorCda7KOyO7TqMU8y/CTUTZ8=
---
![Logo](../../../en/adapterref/iobroker.goodwe/admin/goodwe.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.goodwe.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.goodwe.svg)
![Anzahl der Installationen](https://iobroker.live/badges/goodwe-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/goodwe-stable.svg)
![NPM](https://nodei.co/npm/iobroker.goodwe.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/typhosj/ioBroker.goodwe/workflows/Test%20and%20Release/badge.svg)

# ioBroker.goodwe

## goodwe-Adapter für ioBroker

Kommunikation mit GoodWe Wechselrichtern der Serien ET/EH/BH/BT

Hersteller: [GoodWe](https://www.goodwe.com/)

Dieser Adapter basiert auf der Originalarbeit von Thomas Schönberger.

## Anforderungen

- Node.js 22 oder neuer
- js-controller 6.0.11 oder neuer
- Admin 7.8.23 oder neuer

## Unterstützte Daten

Der Adapter liest die Registerblöcke des GoodWe EMS Modbus-Protokolls v1.7 für ET/EH/BH/BT-Geräte:

- Geräteinformationen, einschließlich optionaler SIMCCID
- Laufende Daten
- Externe Kommunikation und erweiterte Zählerdaten
- Flash-Informationen
- BMS-Informationen und detaillierte BMS-Informationen
- CEI-Autotestinformationen
- Informationen zur Leistungsgrenze
- Batterie- und EMS-Einstellungen, einschließlich der Netzexportgrenze und des EMS-Modus
- Betriebsmodus, Zeitfenster des Eco-Modus und Einstellungen der Laststeuerung

Rohregisterwerte werden als ioBroker-Zustände gespeichert. Moduswerte sind numerische Zustände mit ioBroker-Enumerationsbezeichnungen. Wichtige Bitfelder werden zusätzlich als dekodierte Textzustände bereitgestellt, beispielsweise aktive Wechselrichterfehler, Diagnosestatus, BMS-Alarme und DRM-Status.

## Wichtige Staaten

| Bundesstaat                                                                                      | Beschreibung                                                                                                                                                                                                                                                                        |
| ------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `DeviceInfo.*`                                                                                   | Wechselrichterprotokoll, Nennleistung, Seriennummer, Gerätetyp und Firmware-Daten                                                                                                                                                                                                   |
| `RunningData.PV1.*`... `RunningData.PV4.*`                                                      | PV-Spannung, Stromstärke, Leistung und Betriebsart                                                                                                                                                                                                                                  |
| `RunningData.GridL1.*`... `RunningData.GridL3.*`                                                | Netzspannung, Stromstärke, Frequenz und Leistung                                                                                                                                                                                                                                    |
| `RunningData.BackUpL1.*`... `RunningData.BackUpL3.*`                                            | Ausgangsspannung, -strom, -frequenz, -leistung und -modus der Notstromversorgung                                                                                                                                                                                                    |
| `RunningData.Battery1.*`                                                                         | Batteriespannung, Stromstärke, Leistung und Modus                                                                                                                                                                                                                                   |
| `RunningData.*Energy*`                                                                           | Tages- und Gesamtenergiezähler                                                                                                                                                                                                                                                      |
| `RunningData.*Mode`, `RunningData.GridMode`, `RunningData.WorkMode`, `RunningData.OperationMode` | Numerische Moduszustände mit ioBroker-Enumerationsbezeichnungen                                                                                                                                                                                                                     |
| `RunningData.ErrorMessageActive`                                                                 | Fehlerbits des aktiven Wechselrichters als Text                                                                                                                                                                                                                                     |
| `RunningData.DiagStatusActive`                                                                   | Aktive Diagnosebits als Text, dekodiert von `RunningData.DiagStatusL`                                                                                                                                                                                                               |
| `RunningData.DiagStatusH`                                                                        | Höchstwert des Diagnosestatus, der als Rohzahl gespeichert wird, da das GoodWe-Protokoll keine Bits dafür definiert.                                                                                                                                                                |
| `ExtComData.*`                                                                                   | Smart-Meter- und Kommunikationsdaten                                                                                                                                                                                                                                                |
| `BMSInfo.*`                                                                                      | BMS-Status, SOC, SOH, Fehler- und Warndaten                                                                                                                                                                                                                                         |
| `BMSInfo.ErrorCodeActive`                                                                        | Dekodiertes BMS-Alarm-Bitfeld                                                                                                                                                                                                                                                       |
| `BMSInfo.WarningCodeActive`, `BMSInfo.DRMStatusActive`                                           | Dekodierte BMS-Warnungen und DRM-Bitfelder bei aktiviertem erweitertem BMS-Polling                                                                                                                                                                                                  |
| `FlashInfo.*`                                                                                    | Informationen zur Flash-Version und zur Anzahl der Schreibvorgänge, sofern diese Option aktiviert ist und vom Wechselrichter unterstützt wird.                                                                                                                                      |
| `BMSDetail.*`                                                                                    | Detaillierte BMS-Werte, sofern aktiviert und vom Wechselrichter unterstützt.                                                                                                                                                                                                        |
| `CEIAutoTest.*`                                                                                  | CEI-Autotestwerte, sofern vom Wechselrichter unterstützt                                                                                                                                                                                                                            |
| `PowerLimit.*`                                                                                   | Leistungsbegrenzungs- und -verteilungswerte, sofern aktiviert und vom Wechselrichter unterstützt.                                                                                                                                                                                   |
| `Settings.Battery.*`                                                                             | Batteriekapazität, Modulanzahl, Lade- und Entladegrenzen sowie Entladetiefe werden von der SolarGo-App angezeigt.                                                                                                                                                                   |
| `Settings.GridExportEnabled`, `Settings.GridExportLimit`                                         | Netzexport-Grenzschalter und Wert                                                                                                                                                                                                                                                   |
| `Settings.EmsMode`, `Settings.EmsPowerLimit`                                                     | EMS-Modus und die Leistung, mit der der EMS-Modus arbeitet                                                                                                                                                                                                                          |
| `Settings.WorkMode`                                                                              | Betriebsmodus, der in der SolarGo-App eingestellt wird: 0 general, 1 off-grid, 2 backup, 3 eco, 4 peak shaving, 5 self-use. Mit Wechselrichtersteuerung können 0 und 3 geschrieben werden                                                                                           |
| `Settings.EcoMode.Slot1.*`... `Settings.EcoMode.Slot4.*`                                        | Zeitfenster des Eco-Modus: Start, Ende, Leistung, Tage, Ein/Aus und das gesamte Zeitfenster als JSON; bei ARM-Firmware 19 und neuer außerdem Typ, SoC und Monate. Mit Wechselrichtersteuerung können die Datenpunkte für JSON, Ein/Aus und Leistung geschrieben werden, siehe unten |
| `Settings.LoadControl.*`                                                                         | Die Steuerausgabe (Modus, Schalter, SOC) wird als Klartext ausgegeben, da GoodWe deren Bedeutung nicht dokumentiert. Schreibgeschützt, benötigt ARM-Firmware 19 oder neuer.                                                                                                         |

## Konfiguration

- `ipAddr` IP-Adresse des Wechselrichters. Bei Neuinstallationen leer. Der Adapter prüft beim Start, ob es sich um eine gültige IPv4-Hostadresse handelt.
- `transport`: So kommuniziert der Adapter mit dem Wechselrichter. `udp` (Standard) verwendet UDP-Port 8899, das Protokoll des GoodWe-WLAN-Dongles. `tcp` verwendet Modbus TCP auf Port 502 und ist für den WiFi/LAN-Dongle 2.0 (WLA0000-01-00P) gedacht, der bei einer LAN-Verbindung nicht auf UDP-Port 8899 antwortet.
  Anwender haben Modbus TCP am Dongle 2.0 bestätigt, auch parallel zu anderen Modbus-Clients wie einer Wallbox. Falls es bei Ihnen nicht funktioniert, eröffnen Sie bitte ein Issue mit einem Debug-Log.
- `discoverySubnet` Optional `/24` Subnetz für die Netzwerkermittlung, zum Beispiel `192.168.178.0/24` Die
- `pollCycle`: Sekunden zwischen zwei Abfragen der Live-Daten (`RunningData`, `ExtComData`, `BMSInfo`) sowie der Einstellungen für Batterie, EMS, Betriebsmodus und Zeitfenster des Eco-Modus, von 2 bis 3600.
  Die übrigen optionalen Registergruppen, einschließlich `Settings.LoadControl.*`, folgen diesem Zyklus nicht: Sie teilen sich einen Slot, der etwa alle 30 Sekunden im Rundlauf abgefragt wird, und `DeviceInfo` wird einmal pro Verbindung gelesen.
- `timeoutMs`: Timeout für die Anfrage in Millisekunden, von 1000 bis 30000.
- `retries`: Anzahl der Wiederholungsversuche pro Anfrage, von 0 bis 5.
- `pollExtended`: Hauptschalter für optionale Registergruppen. `DeviceInfo`, `RunningData`, `ExtComData` Und `BMSInfo` werden immer gelesen.
- `pollSimccid`: Aktiviert die optionale SIMCCID-Abfrage.
- `pollExtendedMeter`: Aktiviert erweiterte Zählerregister.
- `pollFlashInfo`: Aktiviert Flash-Informationsregister.
- `pollBmsExtended`: Aktiviert erweiterte BMS-Informationsregister.
- `pollBmsDetail`: Aktiviert BMS-Detailregister, sofern vom Wechselrichter unterstützt.
- `pollCeiAutoTest`: Aktiviert die automatischen Testregister von CEI.
- `pollPowerLimit`: Aktiviert Leistungsbegrenzungsregister, sofern vom Wechselrichter unterstützt.
- `pollSettings`: Aktiviert die Register für Batterie, EMS, Betriebsmodus, Zeitfenster des Eco-Modus und die Einstellungen der Laststeuerung.
- `enableControl`: Macht die Datenpunkte für EMS, Netzeinspeisung, Betriebsmodus, Zeitfenster des Eco-Modus, Entladetiefe, Ladestrom und Entladestrom schreibbar, siehe unten. Standardmäßig deaktiviert.

Die Seite mit den Grundeinstellungen bietet außerdem Suchhilfen:

- `Inverter IP` Speichert nur die IPv4-Adresse des Wechselrichters.
- `Validate inverter IP` Prüft die konfigurierte Adresse. `udp` Es sendet die GoodWe-ID-Anfrage an den UDP-Port 8899, mit `tcp` Es liest ein Register über Modbus TCP auf Port 502.
- `Discover inverters` Durchsucht die konfigurierte `/24` Subnetz mit der ausgewählten Verbindung, auf UDP-Port 8899 oder auf Modbus TCP-Port 502, und zeigt gefundene Wechselrichter mit IP-Adresse, Verbindung, Modellname, Seriennummer und Versionsinformationen an, sofern diese vom Wechselrichter bereitgestellt werden. `Use` übernimmt die IP-Adresse und die Verbindung. Ein Modbus-Gerät an Port 502 wird nur dann als Wechselrichter gezählt, wenn es eine GoodWe-Seriennummer aus Register 35003 zurückgibt. Die Modbus-TCP-Suche liest ein Register von jedem Gerät an Port 502 im Subnetz; manche Geräte bedienen nur einen Modbus-Client und können ihre bestehende Verbindung kurzzeitig unterbrechen.

## Wechselrichtersteuerung

Wenn `enableControl` eingeschaltet ist, werden die 21 folgenden Datenpunkte schreibbar. Einzelne Werte werden als einzelne Registerschreibvorgänge gesendet; ein Zeitfenster des Eco-Modus und das Zurücksetzen des EMS vor einem Wechsel des Betriebsmodus werden als ein Schreibvorgang mehrerer Register (Modbus-Funktion 0x10) gesendet. Alle anderen Datenpunkte bleiben nur lesbar.

| Zustand                                              | Registrieren                         | Reichweite     | Beschreibung                                                                                                                                                                                     |
| ---------------------------------------------------- | ------------------------------------ | -------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `Settings.GridExportEnabled`                         | 47509                                | 0-1            | Schaltet die Netzexportbegrenzung ein oder aus                                                                                                                                                   |
| `Settings.GridExportLimit`                           | 47510                                | 0-30000 W      | Maximale in das Netz eingespeiste Leistung                                                                                                                                                       |
| `Settings.EmsMode`                                   | 47511                                | 1-12           | EMS-Modus, zum Beispiel 1 Auto, 11 Akku laden, 12 Akku entladen                                                                                                                                  |
| `Settings.EmsPowerLimit`                             | 47512                                | 0-30000 W      | Der ausgewählte EMS-Modus funktioniert mit                                                                                                                                                       |
| `Settings.Battery.DischargeDepth`                    | 45356                                | 0-95 %         | Entladetiefe im Netz, wie sie die SolarGo-App anzeigt                                                                                                                                            |
| `Settings.Battery.DischargeDepthOffline`             | 45358                                | 0-95 %         | Entladetiefe im netzunabhängigen Betrieb, wie sie die SolarGo-App anzeigt                                                                                                                        |
| `Settings.Battery.ChargeCurrent`                     | 45353                                | 0-100 A        | Maximaler Batterieladestrom; das Batteriemanagementsystem kann ihn weiter begrenzen                                                                                                              |
| `Settings.Battery.DischargeCurrent`                  | 45355                                | 0-100 A        | Maximaler Batterie-Entladestrom; das BMS kann ihn weiter begrenzen. Der Wechselrichter kehrt nach einem Neustart auf seinen Standardwert zurück, daher muss ein Skript den Wert erneut schreiben |
| `Settings.WorkMode`                                  | 47000                                | 0, 3           | Betriebsmodus: 0 general, 3 eco. Setzt zuerst den EMS-Modus auf auto, siehe unten                                                                                                                |
| `Settings.EcoMode.Slot1.Json`... `Slot4.Json`       | 47515-47530, from ARM 19 47547-47570 | JSON           | Ein Zeitfenster des Eco-Modus, siehe [Zeitfenster des Eco-Modus](#eco-mode-time-slots)                                                                                                           |
| `Settings.EcoMode.Slot1.Enabled`... `Slot4.Enabled` | als `Json`                           | 0, 1           | Schaltet ein Zeitfenster des Eco-Modus aus oder ein                                                                                                                                              |
| `Settings.EcoMode.Slot1.Power`... `Slot4.Power`     | als `Json`                           | -100 bis 100 % | Leistung eines Zeitfensters des Eco-Modus                                                                                                                                                        |

`GridExportLimit`, `EmsPowerLimit`, die Entladetiefen, `ChargeCurrent` und `DischargeCurrent` begrenzen Werte außerhalb ihres Bereichs auf die Grenzwerte. Der Wechselrichter speichert die Entladetiefe als verbleibende Reserve, also 100 minus den angezeigten Wert; der Adapter rechnet in beide Richtungen um, sodass ein geschriebener Wert von 90 % als Reserve von 10 % ankommt. Der Bereich endet bei 95 %, dort, wo die SolarGo-App aufhört. `GridExportEnabled`, `EmsMode` und `WorkMode` sind Enum-Register und akzeptieren nur die oben aufgeführten Werte - ein Wert außerhalb dieser Liste wird abgelehnt, statt in einen Modus begrenzt zu werden, den niemand angefordert hat. `WorkMode` zeigt alle sechs Betriebsmodi, weil die SolarGo-App jeden davon einstellen kann, aber nur general und eco können geschrieben werden: off-grid, backup und peak shaving verändern, wie der Wechselrichter das Netz behandelt, und self-use gibt es nur auf neueren Wechselrichter-Plattformen, nicht bei der ET-Serie. Bevor der Adapter `WorkMode` schreibt, setzt er in einer Anfrage `EmsMode` auf 1 (auto) und `EmsPowerLimit` auf 0, so wie die SolarGo-App es bei jedem Wechsel des Betriebsmodus tut: ein manueller EMS-Modus wie charge battery verhindert, dass der Wechselrichter dem Betriebsmodus folgt. Dies geschieht bei jedem `WorkMode`-Schreibvorgang, auch wenn der Betriebsmodus gleich bleibt, und wird übersprungen, wenn der Wechselrichter bereits auto und 0 hält. Lehnt der Wechselrichter die kombinierte Anfrage ab, schreibt der Adapter `EmsMode` und danach `EmsPowerLimit` einzeln nacheinander. Kann der EMS-Modus auf keinem der beiden Wege gesetzt werden, wird der Betriebsmodus nicht geschrieben. Nach einem Wechsel zu general (0) schreibt der Adapter außerdem eine 1 in Register 47533, wie es auch die Home-Assistant-Integration tut: Ohne diesen Schritt lief ein aktives Zeitfenster des Eco-Modus nach dem Wechsel auf ARM 17 weiter. Das Register ist nicht dokumentiert. Es wird nur geschrieben, wenn sich der Betriebsmodus tatsächlich auf general ändert, nicht wenn ein Skript general erneut schreibt. Auf ARM 17 beantwortet der Wechselrichter 47533, indem er das aktive Zeitfenster ausschaltet; ein Skript, das zurück zu eco wechselt, muss daher `Enabled` dieses Zeitfensters erneut auf 1 setzen. Zahlen, die als einfacher Dezimaltext geschrieben werden, etwa `"500"` aus einem Eingabefeld, werden akzeptiert, und `GridExportEnabled` nimmt außerdem `true` und `false` an; jeder andere Wert wird abgelehnt. Die Datenpunkte sind Zahlen, daher weist ioBroker bei Text und booleschen Werten im Log des schreibenden Adapters mit einer Info-Zeile darauf hin. Nach einem abgelehnten Wert und nach jedem Schreibvorgang wird die Registergruppe zurückgelesen, sodass die Datenpunkte zeigen, was der Wechselrichter tatsächlich gespeichert hat.

Ein Schreibvorgang, während der Wechselrichter offline ist, wird ohne Datenübertragung abgelehnt, da jede Anfrage lediglich ihr Timeout abwarten würde. Die erste Abfrage nach der Wiederverbindung speichert den vom Wechselrichter gespeicherten Wert im Status.

Vor einem Schreibvorgang liest der Adapter die Registergruppe und überspringt den Schreibvorgang, wenn der Wechselrichter den Wert bereits enthält. Ein Skript, das denselben Sollwert in jedem Zyklus wiederholt, sendet daher nicht jedes Mal einen Registerschreibvorgang.

Wenn `enableControl` eingeschaltet ist, werden die Register für Batterie, EMS, Betriebsmodus und Zeitfenster des Eco-Modus weiterhin abgefragt, auch wenn `pollSettings` oder `pollExtended` ausgeschaltet ist, weil die schreibbaren Datenpunkte vorhanden sein und zurückgelesen werden müssen. Anders als bei den übrigen optionalen Gruppen pausiert ein fehlgeschlagenes Lesen dieser Gruppe nicht eine Stunde lang; es wird im nächsten Abfragezyklus erneut versucht.

Die Einstellungen für Batterie, EMS, Betriebsmodus und Zeitfenster des Eco-Modus werden bei jedem Abfragezyklus gelesen, sodass eine Änderung, die anderswo vorgenommen wird, zum Beispiel in der GoodWe-App, innerhalb eines `pollCycle` in den Datenpunkten erscheint.

### Zeitfenster des Eco-Modus

Wechselrichter mit ARM-Firmware vor 19 speichern vier Eco-Modus-Zeitslots in den Registern 47515-47530. Jeder Slot `Settings.EcoMode.SlotN` hat die Datenpunkte `Start` und `End` ("HH:MM", leer, solange der Slot keine Zeit hat), `Power` (% der Nennleistung; negativ lädt den Akku aus dem Netz, positiv entlädt ihn), `Days` (Bit 0 Sonntag bis Bit 6 Samstag, 127 jeden Tag) und `Enabled` (0 aus, 1 an). Bei eingeschalteter Inverter-Steuerung können `Enabled` und `Power` direkt geschrieben werden, zum Beispiel von einem Schalter oder einem Schieberegler, und der ganze Slot über seinen JSON-Datenpunkt `Json`:

```json
{"start":"02:00","end":"05:00","power":-100,"days":127,"enabled":true}
```

Ein partielles Objekt genügt: `{"enabled":false}` behält die anderen Felder bei. Der Adapter liest den Slot, ersetzt die Felder, die Sie geschrieben haben, und sendet alle vier Register in einer einzigen Anfrage, damit der Wechselrichter nie einen halb geänderten Slot hält. Danach liest er den Slot zurück. Ein leerer Text in `""` als Start oder Ende entfernt die Zeit aus dem Slot, so wie die SolarGo-App unbenutzte Slots belässt, zum Beispiel `{"start":"","end":"","enabled":false}`. Ein Schreibvorgang wird abgelehnt bei unbekannten Feldern, bei Zeiten, die weder "HH:MM" zwischen 00:00 und 23:59 noch `""` sind, bei einer Leistung außerhalb von -100 bis 100, bei Tagen außerhalb von 0-127, bei einem `enabled`, der weder `true` noch `false` ist, und bei einem Slot, der ohne Start- und Endzeit oder ohne jeden Tag aktiviert würde.

Ein Schreibvorgang auf `Enabled` oder `Power` entspricht einem partiellen JSON mit genau diesem einen Feld: `Enabled` = 0 bewirkt dasselbe wie `{"enabled":false}`. `Enabled` akzeptiert 0, 1, `true` und `false`, `Power` eine ganze Zahl von -100 bis 100. Beide akzeptieren diese Werte auch als Text. Alles andere wird abgelehnt und nicht begrenzt. `Start`, `End` und `Days` bleiben nur lesbar, weil Start und Ende nur gemeinsam Sinn ergeben.

Ein Slot wirkt nur, solange der Arbeitsmodus Eco (3) ist. Um die Batterie zum Beispiel nachts aus dem Netz zu laden, schreiben Sie einen Slot mit negativer Leistung und setzen danach `WorkMode` = 3. Ein Wechsel auf Allgemein schaltet den aktiven Slot auf ARM 17 aus (siehe [Inverter-Steuerung](#inverter-control)). Schalten Sie ihn wieder ein, bevor der nächste Wechsel auf Eco erfolgt.

Firmware ab ARM 19 hält ihre Slots in den Registern 47547-47570, sechs Register pro Slot. Der Adapter prüft dies einmal pro Verbindung und liest die Slots von dort in dieselben Datenpunkte, sodass ein Skript auf beiden Varianten funktioniert. Diese Slots füllen drei weitere nur lesbare Datenpunkte, die auf jeder Firmware existieren, vor ARM 19 aber leer bleiben: `Type` (0 Eco-Modus, 1 Trockenkontakt-Last, 2 Trockenkontakt-Smart-Last, 3 Peak Shaving, 4 Backup-Modus, 5 Smart Charge, 6 Eco-Modus auf der Plattform 745, 85 nicht gesetzt), `Soc` (%) und `Months` (Bit 0 Januar bis Bit 11 Dezember; 0 und 4095 jeden Monat). `Power` ist in % für einen Eco-Slot. `Enabled` ist 1 für einen eingeschalteten Slot jeden Typs, und der JSON-Datenpunkt enthält außerdem `type`, `soc` und `months`:

```json
{"start":"00:00","end":"23:59","power":-50,"days":127,"enabled":true,"type":0,"soc":80,"months":0}
```

Auf dieser Firmware nimmt der JSON-Datenpunkt ebenfalls `soc` (0-100) und `months` (0-4095) auf, und der Slot wird genauso geschrieben, alle sechs Register in einer einzigen Anfrage. Geschrieben wird nur ein Eco-Modus-Slot (Typ 0) oder ein Slot, der nie gesetzt wurde (85), und zwar immer als Eco-Modus-Slot. `type` darf gesendet werden, aber nur als 0. Ein Schreibvorgang auf einen Slot eines anderen Typs wird abgelehnt, weil er einen Peak-Shaving-, Trockenkontakt-, Backup- oder Smart-Charge-Slot ersetzen würde, der in der SolarGo-App gesetzt wurde. Typ 6 wird ebenfalls abgelehnt: Er skaliert die Leistung anders, und bisher hat kein ET-Wechselrichter ihn gezeigt.

Jeder Slot-Schreibvorgang prüft die Firmware erneut, sodass ein Firmware-Update keinen Neustart des Adapters erfordert.

### Risiko

GoodWe dokumentiert seine beschreibbaren Register nicht. Die Steuerung ist standardmäßig deaktiviert, und die Aktivierung erfolgt auf eigenes Risiko: Ein falscher Wert verändert die Wechselrichtereinstellungen, die der Adapter nicht wiederherstellen kann. Lassen Sie die Steuerung deaktiviert, wenn Sie nur Daten lesen möchten.

## Fehlerbehebung

### Health-Seite im Admin

Admin 8.4.0 und neuer haben eine Seite "Health", auf der die Adapter nach ihren Problemen abgefragt werden. Der Adapter listet dort auf, was gerade nicht in Ordnung ist, basierend auf seiner letzten Abfrage und ohne eine zusätzliche Anfrage an den Wechselrichter:

- eine fehlende oder unbrauchbare IP-Adresse des Wechselrichters in den Instanzeinstellungen, mit dem Grund (Bereich "Configuration");
- ein aktiver Wechselrichterfehler von `RunningData.ErrorMessage`, mit den Namen aus `RunningData.ErrorMessageActive` (Bereich "Devices"). Solange `RunningData.WorkMode` im Inselbetrieb ist, wird das fehlende Netz ("Utility Loss") als Betriebsmodus betrachtet und nicht gemeldet;
- ein aktiver Batteriealarm von `BMSInfo.ErrorCode`, mit den Namen aus `BMSInfo.ErrorCodeActive` (Bereich "Devices").

Alle diese Meldungen sind Fehler, daher löst Admin auch seine Benachrichtigung über neue Fehler aus. Ein Eintrag verschwindet von selbst, sobald das Problem behoben ist. Solange der Wechselrichter nicht antwortet, meldet der Adapter keine Fehler, da seine Werte veraltet sein könnten; den Verbindungsverlust meldet Admin selbst. Ältere Admin-Versionen fragen nicht ab, dort ändert sich nichts.

### Wechselrichter nicht gefunden oder nicht erreichbar

Der Adapter kommuniziert direkt mit dem Wechselrichter, ohne die GoodWe-Cloud: über UDP-Port 8899 oder über Modbus TCP auf Port 502, wenn `transport` Ist `tcp` Falls die Suche nichts ergibt oder die IP-Prüfung fehlschlägt, gehen Sie die folgenden Punkte durch:

- Der Wechselrichter ist ein Gerät der Serien ET, EH, BH oder BT. Andere Serien unterstützen dieses Protokoll nicht.
- Das WLAN- oder LAN-Modul des Wechselrichters ist mit Ihrem Netzwerk verbunden und wird vom Router mit einer IP-Adresse angezeigt. Reservieren Sie diese Adresse im Router, damit sie sich nicht ändert.
- ioBroker kann diese Adresse erreichen. Ein WLAN-Repeater, ein Gastnetzwerk, ein separates VLAN oder eine Firewall zwischen ioBroker und dem Wechselrichter blockiert die UDP-Pakete.
- Der Wechselrichter verfügt über einen WiFi/LAN-Dongle 2.0: Wählen Sie unter „Verbindung“ die Option Modbus TCP.
- Die Suche durchsucht nur die /24-Netzwerke des ioBroker-Hosts. Wenn ioBroker in Docker oder einer VM mit eigenem Netzwerk ausgeführt wird, geben Sie das Inverter-Netzwerk unter „Discovery-Subnetz“ ein (z. B. `192.168.178.0`) oder geben Sie die IP-Adresse direkt ein und verwenden Sie "Wechselrichter-IP validieren".

### Optionale Registergruppen

Optionale Registergruppen hängen vom Wechselrichtermodell, der Firmware und der angeschlossenen Hardware ab. Wird eine Gruppe nicht unterstützt, pausiert der Adapter diese nach einem fehlgeschlagenen Lesevorgang für eine Stunde und hält die Hauptverbindung aktiv. Eine Wiederherstellung der Verbindung nach einem Verbindungsverlust beendet die Pause, sodass eine Gruppe, deren Lesevorgang nur aufgrund der Abwesenheit des Wechselrichters fehlgeschlagen ist, sofort wieder gelesen wird.

Bekannte modellabhängige Gruppen:

- `pollBmsDetail`: wird oft nicht unterstützt, es sei denn, das BMS stellt Detailregister bereit.
- `pollPowerLimit` Wird häufig nicht unterstützt auf Geräten, die keine Telemetriedaten zur Leistungsbegrenzung bereitstellen.
- `pollCeiAutoTest`: kann Werte für Geräte/Firmware bereitstellen, die CEI-Autotestdaten unterstützen.

Falls in den Protokollen optionale Register-Timeouts angezeigt werden, deaktivieren Sie die entsprechende Gruppe in den erweiterten Einstellungen. Deaktivierte optionale Registerzustände werden beim Start des Adapters entfernt.

Bei instabilen Netzwerkverbindungen `timeoutMs` niedrig und erhöhen `retries` Stattdessen beantwortet der Wechselrichter eine erfolgreiche Anfrage innerhalb von Millisekunden. Ein langes Timeout führt daher nicht dazu, dass ein verlorenes Paket ankommt – es blockiert lediglich die Anfragewarteschlange bis zu deren Ablauf. Ein Wert um 2000 mit zwei Wiederholungsversuchen stellt eine verlorene Antwort innerhalb von zwei Sekunden wieder her, anstatt ein zehnsekündiges Timeout abzuwarten.

Wiederkehrend `retry` Meldungen auf Debug-Ebene bedeuten, dass einzelne UDP-Antworten verloren gehen. Je größer die Registergruppe, desto häufiger ist sie betroffen, beispielsweise eine Gruppe wie `RunningData` Das erste Signal erscheint. Wenn sie sich jede Minute zur gleichen Sekunde häufen, ist periodisch etwas außerhalb des Adapters auf dem Wechselrichter ausgelastet – üblicherweise der Cloud-Upload des WLAN-Moduls. Solange kein `timed out` Nach einer Warnung konnte die Anfrage beim erneuten Versuch erfolgreich abgeschlossen werden, ohne dass Daten verloren gingen. Durch die Verkabelung des Wechselrichters mit LAN anstelle von WLAN wird die Ursache behoben; die Deaktivierung optionaler Registergruppen reduziert die Anzahl der möglichen Anfragen.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.5.0 (2026-12-19)
- Modbus TCP is no longer marked as experimental: users have confirmed it on the WiFi/LAN dongle 2.0 (#59).
- A missing or unusable inverter address, active inverter faults and battery alarms show on the page "Health" of admin 8.4.0 and later.
- An unusable inverter address is logged as an error with the reason, no longer as a missing address.

### 1.4.0 (2026-11-26)
- The battery discharge current can be written when inverter control is on, so a script can restore a lower limit after a reboot of the inverter (#60).
- The work mode can be written when inverter control is on, limited to general and eco. Like the SolarGo app, the adapter first sets the EMS mode to auto (#61).
- Added the four eco mode time slots, on ARM firmware 19 and newer with type, SoC and months. With inverter control on, a whole slot can be written as JSON, and its on/off switch and power on their own (#61).
- A switch to general also switches the active eco mode time slot off, so it no longer keeps charging the battery on ARM 17 (#61).
- The work mode and the eco mode time slots are read on every poll cycle; with inverter control on even when the settings are not polled.

### 1.3.0 (2026-10-27)
- Added Modbus TCP on port 502 as a second, experimental connection for the GoodWe WiFi/LAN dongle 2.0, which does not answer the UDP protocol on port 8899 when it is connected by LAN. Choose it under "Connection" in the basic settings; UDP stays the default. The inverter search uses the selected connection (#59).
- The depth of discharge (on and off grid) and the battery charge current can be written when inverter control is on. The depth of discharge is written as the SolarGo app shows it; the adapter converts it into the reserve the inverter stores. The depth of discharge is limited to 95 %, the charge current to 100 A.
- Added the read-only states `Settings.WorkMode` (work mode set in the SolarGo app) and `Settings.LoadControl.*` (load control output), read with `pollSettings` in the slot of the optional groups. Inverters with older firmware may not offer the load control registers.
- Fixed a rejected register read failing the next request as well: the inverter repeats its rejection about 250 ms later, and the next request took it as its own answer. On an inverter without the EMS registers this could pause the following optional group for an hour.

### 1.2.1 (2026-10-25)
- Temperature states now carry the unit `°C` instead of `C`, so charts, widgets and the type detector show and recognise them as temperatures.
- States created by older versions get their unit and specific role on the next start: many still had no unit and the generic role `value`, so voltage, current, power and temperature were not recognised. Only a missing unit, the unit `C` and the role `value` are replaced; a unit or role you set by hand is kept, and writable control states are left alone.
- When the search finds no inverter or the IP check fails, the settings page now says what to check, and the README has a new troubleshooting section for it (reported in the forum).
- Fixed the smart meter values in `ExtComData`: `EnergyTotalSell` and `EnergyTotalBuy` were 100 times too high, the power factors (`PowerFactor`, `L1/L2/L3.PowerFactor`) were 10 times too high and showed values around 650 when negative, and a negative `TotalReactivePower` showed as about 65000 var. The adapter followed the GoodWe protocol document here, but the meter sends the energy in Wh and signed values. Charts and history of these states jump at the update.
- Fixed battery temperatures below 0 °C showing as about 6550 °C (`BMSInfo.PackTemperature`, and `BMSInfo.MaximumCellTemperature`/`MinimumCellTemperature` with the extended BMS data).
- Fixed `Settings.Battery.DischargeDepth` and `DischargeDepthOffline`: they showed the remaining reserve (for example 5 %) instead of the depth of discharge the SolarGo app shows (95 %).
- `RunningData.DiagStatusActive` now also shows bit 30 of the diagnostic status, `BMSEmergencyCharging`, which newer firmware sets.

### 1.2.0 (2026-09-14)
- Added the battery settings (registers 45350-45358) and the EMS settings (registers 47509-47512) as new `Settings.*` states, enabled with the new `pollSettings` option and read on every poll cycle.
- Added optional inverter control: with the new `enableControl` option the states `Settings.EmsMode`, `Settings.EmsPowerLimit`, `Settings.GridExportEnabled` and `Settings.GridExportLimit` become writable and are sent to the inverter as single register writes. Only these four registers are ever written: limit values are clamped to the range the adapter allows, mode values outside the list in this README are refused, numbers written as text are accepted, a write while the inverter is offline is refused, a value the inverter already holds is not written again, and the register group is read back after every write. While control is on, the EMS settings stay polled whatever `pollSettings` and `pollExtended` say. Control is off by default.
- Fixed optional register groups pausing for an hour after a connection loss. A group whose read failed only because the inverter was gone is read again right after the reconnect, and a poll cycle whose live data got no answer stops there instead of running the remaining reads into their timeouts as well.
- Fixed UDP answers being discarded when the inverter pads them into a larger datagram (the 257 byte running data frame arrives in 1024 bytes). The frame check read the checksum from the end of the datagram, so every padded answer ran into a timeout and a retry. On a live inverter the running data retries dropped from 1.57 % to 0.46 %.
- The network discovery scans at most four subnets, starting with the one of the configured inverter address. Container bridges and VPN adapters no longer turn a scan into thousands of probes.
- A register the inverter rejects is reported as a Modbus exception right away instead of running into the full timeout of every retry.
- Reworked the poll cycle to cut the UDP traffic to the inverter. `pollCycle` now means the interval of the live data (`RunningData`, `ExtComData`, `BMSInfo`) and accepts values from 2 seconds, where it started at 10 before. The optional register groups other than the settings no longer run all at once every cycle but share one slot that is served round robin roughly every 30 seconds, and the static `DeviceInfo` is read once per connection instead of every cycle. With the default settings this is 32 register requests per minute instead of 54, and every request that is not sent is one whose answer cannot get lost. The small `BMSInfo` read now goes first in every cycle, because the first request after the idle gap loses the most answers.

## License
MIT License

Copyright (c) 2023 Thomas Schönberger <SchoenbergerThomas@freenet.de>  
Copyright (c) 2025-2026 typhosj <typhosj@gmx.de>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.