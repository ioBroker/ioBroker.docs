---
chapters: {"pages":{"en/adapterref/iobroker.heiko/README.md":{"title":{"en":"HEIKO user guide"},"content":"en/adapterref/iobroker.heiko/README.md"},"en/adapterref/iobroker.heiko/controls.md":{"title":{"en":"Controls And State Semantics"},"content":"en/adapterref/iobroker.heiko/controls.md"},"en/adapterref/iobroker.heiko/migration.md":{"title":{"en":"Settings migration in 0.15.0"},"content":"en/adapterref/iobroker.heiko/migration.md"},"en/adapterref/iobroker.heiko/guide.md":{"title":{"en":"HEIKO · Setup and troubleshooting"},"content":"en/adapterref/iobroker.heiko/guide.md"},"en/adapterref/iobroker.heiko/operations.md":{"title":{"en":"Installation And Operations"},"content":"en/adapterref/iobroker.heiko/operations.md"},"en/adapterref/iobroker.heiko/validation.md":{"title":{"en":"Validation And Evidence"},"content":"en/adapterref/iobroker.heiko/validation.md"},"en/adapterref/iobroker.heiko/MAPPING.md":{"title":{"en":"HEIKO W600 protocol and state mapping"},"content":"en/adapterref/iobroker.heiko/MAPPING.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.heiko/MAPPING.md
title: HEIKO W600-Protokoll und Datenpunkt-Zuordnung
hash: g2BBmiGCsfvkfgGZ3b7Hth8o/k7g2c73iPpS/P0r/CY=
---
# HEIKO W600-Protokoll und Zustandszuordnung

Dieses Dokument beschreibt die Implementierung in diesem ioBroker-Adapter. Es handelt sich nicht um eine Home-Assistant-Spezifikation.

## Umfang und Belege

Der Adapter dokumentiert das W600-TCP-Frame-Format, das für eine historische HEIKO-THERMAL-12-Installation gemeldet wurde. Die genaue Firmware des Reglers bzw. des W600 ist nicht gesichert, und dies ist keine verifizierte Kompatibilitätsmatrix für andere Modelle, Firmware-Stände oder optionale Sensoren. Der Standard-Endpunkt des Geräteservers ist `www.myheatpump.com:18899`.

Die Zuordnung wurde aus den Definitionen im Adapterquelltext, einem offiziellen MyHeatPump-Einstellungsformular und historischen Hardwarebeobachtungen abgeleitet. Die historische Aufzeichnung umfasste passive W600-Frames und Vergleiche mit dem Display in den Betriebszuständen Inaktiv, Heizen und Kühlen. Daraus folgt nicht, dass derzeit Hardware angeschlossen ist oder dass Release `0.13.0` physisch validiert wurde. Exakte Installations-IPs, MAC-Adressen, Seriennummern, Zeitstempel, Messwerte und Logs wurden aus dieser bereinigten Fassung entfernt.

Für `0.13.0` wurde die lokale Integrationssuite gegen simulierte Loopback-Endpunkte bestanden; sie hat kein physisches Wärmepumpengerät und keinen Live-Cloud-Dienst geprüft. Laufzeit, Testanzahl, Prüfumfang und Grenzen sind im [Validierungsleitfaden](/#/docs/adapterref/iobroker.heiko/validation.md) beschrieben. Quellverweise: [Frame-Protokoll](https://github.com/Zorax24/ioBroker.heiko/blob/main/src/lib/protocol.ts), [Adapterimplementierung](https://github.com/Zorax24/ioBroker.heiko/blob/main/src/main.ts), [Parameterkatalog](https://github.com/Zorax24/ioBroker.heiko/blob/main/src/lib/parameter-catalog-data.ts) und [Objektdefinitionen](https://github.com/Zorax24/ioBroker.heiko/blob/main/src/lib/definition.ts).

## Frame-Format

| Richtung                                                       | Kopfzeile | CRC-Startwert | Zweck                                                                   |
| -------------------------------------------------------------- | --------- | ------------: | ----------------------------------------------------------------------- |
| Gerät/W600 zu Upstream                                         | `AA55`    |      `0x40FD` | Telemetrie- und Gerätframes                                             |
| Upstream zu Gerät, einschließlich vom Adapter erzeugter Frames | `55AA`    |      `0xBF02` | Cloud-Befehle, ACK-/Anfrage-Frames und direkte Parameterschreibvorgänge |

Frames verwenden eine Little-Endian-16-Bit-Länge ab Byte-Offset 10, gefolgt von einem Befehlsbyte, Nutzdaten, einem Little-Endian-CRC16 und dem Endbyte `0x3A`. Die CRC-Berechnung verwendet den richtungsspezifischen Startwert aus der obigen Tabelle.

- CMD `0x01`: zehn Präfixbytes, gefolgt von 43 Little-Endian-Float32-Werten. Der erste Float beginnt bei Nutzdaten-Offset 10.
- CMD `0x02`: zwei Präfixbytes, gefolgt von 138 Little-Endian-Float32-Werten. Der erste Float beginnt bei Nutzdaten-Offset 2.
- Nicht verfügbare Werte `-99`, NaN und nicht endliche Zahlen werden zu null normalisiert. Sie werden nicht in null umgewandelt.
- Direkte Parameter-Nutzdaten für CMD `0x05`: `uint16le(parameterIndex) + float32le(value)` (sechs Byte).
- Vom Adapter erzeugte ACK-/Anfrage-Frames umfassen CMD `0x03` ACK Echtzeit, `0x04` ACK Einstellungen, `0x06` Echtzeitanfrage und `0x07` Einstellungsanfrage. Die reservierten CMD `0x08` und `0x09` sind standardmäßig deaktiviert. Ihre Wirkung ist nicht dokumentiert.

## Bestätigte CMD01-Werte

Die `parNN`-Bezeichnungen unten beziehen sich auf die Feldnamen des Protokolls bzw. des Formulars. Es handelt sich nicht um private Gerätekennungen.

| Protokollfeld | ioBroker-Zustand                                    | Bedeutung                                                                                             | Einheit         |
| ------------- | --------------------------------------------------- | ----------------------------------------------------------------------------------------------------- | --------------- |
| `par01`       | `status.activeFunctionCode`                         | Funktionscode: 0 inaktiv, 2 Heizen, 3 Kühlen                                                          | -               |
| `par04`       | `realtime.Tuo`                                      | Vorlauftemperatur des Wärmepumpenwasser-Austritts                                                     | °C              |
| `par05`       | `realtime.Tui`                                      | Rücklauftemperatur des Wärmepumpenwasser-Eintritts                                                    | °C              |
| `par06`       | `realtime.Tup`                                      | Temperatur des Plattenwärmetauschers / der Flüssigkeitsleitung                                        | °C              |
| `par07`       | `realtime.Tw`                                       | Warmwassertemperatur; der Datenpunkt erscheint nur, wenn der Wert verfügbar ist                       | °C              |
| `par08`       | `realtime.Tc`                                       | Regeltemperatur des Heiz-/Kühlwassers bzw. Pufferspeichers                                            | °C              |
| `par09`       | `realtime.Tv1`                                      | Temperatur Mischerkreis 1                                                                             | °C              |
| `par10`       | `realtime.Tv2`                                      | Temperatur Mischerkreis 2; der Datenpunkt erscheint nur, wenn der Wert verfügbar ist                  | °C              |
| `par11`       | `realtime.Tr`                                       | Raumfühlertemperatur                                                                                  | °C              |
| `par12`       | `realtime.P0Pwm`                                    | PWM-Signal der Umwälzpumpe P0                                                                         | V               |
| `par13`       | `realtime.mixerValve1Signal`                        | Mischerventil-Ausgang 1                                                                               | V               |
| `par14`       | `realtime.mixerValve2Signal`                        | Mischerventil-Ausgang 2                                                                               | V               |
| `par15`       | `status.flowSwitchActive`                           | Durchflussschalter-Zustand                                                                            | boolescher Wert |
| `par20`       | `realtime.Frequency`                                | Ist-Frequenz des Verdichters                                                                          | Hz              |
| `par21`       | `realtime.ValveOp`                                  | Position des elektronischen Expansionsventils                                                         | Schritte        |
| `par22`       | `realtime.Pd`                                       | Hochdruck / Verflüssigungsdruck                                                                       | bar             |
| `par23`       | `realtime.Ps`                                       | Niederdruck / Saugdruck                                                                               | bar             |
| `par24`       | `realtime.Ta`                                       | Außentemperatur                                                                                       | °C              |
| `par25`       | `realtime.Td`                                       | Heißgastemperatur am Verdichteraustritt                                                               | °C              |
| `par26`       | `realtime.Ts`                                       | Sauggastemperatur am Verdichtereintritt                                                               | °C              |
| `par27`       | `realtime.Tp`                                       | Temperatur des Außenwärmetauschers                                                                    | °C              |
| `par28`       | `realtime.Fan1`                                     | Drehzahl Außenlüfter 1                                                                                | U/min           |
| `par29`       | `realtime.Fan2`                                     | Drehzahl Außenlüfter 2                                                                                | U/min           |
| `par30`       | `realtime.Current`                                  | Elektrischer Strom                                                                                    | A               |
| `par31`       | `realtime.Voltage`                                  | Versorgungs-/Wechselrichterspannung                                                                   | V               |
| `par32`       | `status.defrostActive`                              | Abtaustatus                                                                                           | boolescher Wert |
| `par33`       | `status.pumpP0Running`                              | Zustand Pumpe P0                                                                                      | boolescher Wert |
| `par34`       | `status.pumpP1Running`                              | Zustand Pumpe P1                                                                                      | boolescher Wert |
| `par35`       | `status.pumpP2Running`                              | Zustand Pumpe P2                                                                                      | boolescher Wert |
| `par36`       | `realtime.Setpoint`, `status.effectiveFlowSetpoint` | Derzeit wirksamer Vorlauf-Sollwert für Heizen/Kühlen; wird berechnet, solange die Heizkurve aktiv ist | °C              |
| `par37`       | `realtime.softwareVersion`                          | Numerische Softwareversion des Reglers                                                                | -               |
| `par38`       | `realtime.calculatedCompressorSpeed`                | Berechneter Verdichterdrehzahl-Wert; keine Frequenz in Hz                                             | -               |
| `par39`       | `realtime.suctionSuperheat`                         | Sauggas-Überhitzung                                                                                   | K               |
| `par40`       | `realtime.dischargeSuperheat`                       | Heißgas-Überhitzung                                                                                   | K               |
| `par41`       | `realtime.auxiliaryHeaterRuntime`                   | Laufzeit des Zusatzheizers                                                                            | m (Minuten)     |
| `par42`       | `realtime.heatingBackupHeaterRuntime`               | Laufzeit der Heizungs-Ersatzwärmequelle                                                               | m (Minuten)     |
| `par43`       | `realtime.dhwBackupHeaterRuntime`                   | Laufzeit der Ersatzwärmequelle für Warmwasser                                                         | m (Minuten)     |

`status.compressorDemand` wird aus `par01 != 0` abgeleitet. Er stellt einen von null verschiedenen Aktivitäts- bzw. Funktionscode des Reglers dar; er ist keine physische Freigabe zum Verdichterstart, kein Zustand eines Startrelais und keine Relaisrückmeldung. `status.compressorRunning` wird davon getrennt aus dem gemeldeten `realtime.Frequency > 0` abgeleitet. Keiner der beiden Zustände belegt eine elektrische Ausgabe oder eine tatsächliche Motordrehung. Die Statuszustände von Lüftern und Pumpen werden aus ihren zugeordneten Drehzahlen bzw. Zuständen abgeleitet.

Das zehnbyteige CMD01-Präfix wird nur als `diagnostics.cmd01PrefixHex` bereitgestellt. Die frühere, nicht verifizierte Interpretation von Präfix und Registern wurde in Adapterversion 0.6.0 entfernt. Für Modbus-Register `542`-`545` oder den Fehlercode `S10` wird kein Decoder beansprucht. Unbekannte Positionen verbleiben in `realtime.rawJson`, werden aber nicht als vermutete Zustände interpretiert.

## Bestätigte CMD02-Werte

| CMD02-Zustand               | Kompakter ioBroker-Datenpunkt                         | Bedeutung                                                     |
| --------------------------- | ----------------------------------------------------- | ------------------------------------------------------------- |
| `setting_000`               | `settings.systemEnabled`                              | Hauptsystem aktiviert                                         |
| `setting_003`               | `settings.selectedMode`                               | 0 Bereitschaft, 1 Heizen, 2 Kühlen, 3 Warmwasser, 4 Automatik |
| `setting_005`               | `settings.dhwEnabled`                                 | Warmwasserfunktion aktiviert                                  |
| `setting_006`               | `settings.heatingEnabled`                             | Heizfunktion aktiviert                                        |
| `setting_007`               | `settings.coolingEnabled`                             | Kühlfunktion aktiviert                                        |
| `setting_022`               | `settings.constantCoolingTarget`                      | Konstanter Kühl-Sollwert                                      |
| `setting_024`-`setting_028` | `settings.heatingCurve.outdoorPoint1`-`outdoorPoint5` | Stützpunkte der Außentemperatur für die Heizkurve             |
| `setting_029`-`setting_033` | `settings.heatingCurve.flowTarget1`-`flowTarget5`     | Vorlauf-Sollwerte an den Stützpunkten                         |
| `setting_037`               | `settings.constantHeatingTarget`                      | Fester Vorlauf-Sollwert für das Heizen ohne Heizkurve         |

Der Quellkatalog enthält 128 offizielle Einstellungsformular-Felder, die CMD02-Positionen zugeordnet sind. 125 davon sind beschreibbar, drei Versionsfelder sind schreibgeschützt. Neue Instanzen verwenden `confirmedSettings.<section>.parNNN` mit stabilen englischen Abschnittsschlüsseln und der mit Nullen aufgefüllten Formularnummer. Beispielsweise wird `confirmedSettings.circuit1.par023` auf den Einstellungsindex 22 abgebildet. Version 0.15.0 migriert bestehende `Einstellungen.*`-Objekte. Siehe die [vollständige ID-Tabelle](/#/docs/adapterref/iobroker.heiko/migration.md). Eine Instanz stellt nur einen beschreibbaren Baum bereit. `settings.rawJson` behält alle 138 Wire-Werte bei. Die technischen Namen `parN`, CMD02-Indizes, Abschnitte, Grenzwerte, Auswahloptionen und die Konfidenz sind in den Objekt-Metadaten verfügbar. Ein gemeldeter Vergleich von `0.12.3` mit dem `0.13.0`-Katalog ergab, dass alle 128 Felder und 125 Schreibbarkeits-Flags unverändert sind. Das gilt für IDs, Indizes, Typen, Seiten/Steuerelemente, Integer-/Min-/Max-Einschränkungen und numerische Auswahlcodes.

Das Sprachfeld `par5` entsprach nicht seiner angenommenen CMD02-Position. `par137` ist unbenannt, und `par190` liegt außerhalb des Pakets. Diese werden nicht als bestätigte benannte Parameter bereitgestellt. Die Versionsfelder `par2`, `par3` und `par138` sind schreibgeschützt. Andere nicht bestätigte Wire-Positionen bleiben nur als Rohdaten verfügbar.

## Bestätigte Steuerungszuordnung

| ioBroker-Zustand           | Herstellerfeld / CMD02-Position | Direkter W600-CMD05-Parameter | Direkt akzeptierter Wert                                                                             |
| -------------------------- | ------------------------------- | ----------------------------: | ---------------------------------------------------------------------------------------------------- |
| `control.power`            | `par1` / `setting_000`          |                           `0` | Aus/Ein, kodiert als 0/1                                                                             |
| `control.mode`             | `par4` / `setting_003`          |                           `3` | 0 Standby, 1 Warmwasser, 2 Heizen, 3 Kühlen, 4 Automatik in der öffentlichen Modusliste von ioBroker |
| `control.coolingSetpoint`  | `par23` / `setting_022`         |                          `22` | Ganze Grad `16`-`24 °C`                                                                              |
| `control.heatingSetpoint`  | `par38` / `setting_037`         |                          `37` | Ganze Grad `20`-`60 °C`                                                                              |
| `control.hotWaterSetpoint` | `par55` / `setting_054`         |                          `54` | Ganze Grad `25`-`75 °C`                                                                              |

`directWritesEnabled` und `cloudWritesEnabled` steuern nur Schreibvorgänge, die vom Adapter ausgelöst werden. Die transparente Bridge kann weiterhin vom Hersteller stammende CMD05-Frames weiterleiten, solange eine der beiden Optionen auf false steht. Diese Optionen sind keine Firewall- oder Transportfilter.

Direkte und Expert-Schreibvorgänge erfordern genau eine aktive W600-Sitzung. Ein direkter Schreibvorgang gilt nur dann als bestätigt, wenn ein vollständiger, CRC-gültiger CMD02-Wert nach dem Schreibvorgang in derselben Sitzung der Anfrage entspricht. Teilweise bzw. vor dem Schreibvorgang empfangene CMD02-Frames, Frames aus einer anderen Sitzung und Frames mit ungültiger CRC können ihn nicht bestätigen. Die lokale Integrationssuite prüfte mit simulierten Endpunkten die Zurückweisung bei CRC-Fehlern, die Sequenzbindung, die übereinstimmende Rücklesung, die Zurückweisung bei mehrdeutiger Sitzung und die Aktualisierung der Bereitschaft nach einem Wiederverbinden. Verwenden Sie pro Wärmepumpe eine Adapterinstanz. Mehrere W600-Clients teilen sich den Telemetrie-Namensraum der Instanz, während direkte Schreibvorgänge abgelehnt werden, sofern die Sitzung nicht eindeutig ist. Dies ist ein Nachweis auf Software- und Protokollebene, keine Abnahme der physischen Steuerung.

Cloud-Steuerelemente verwenden die HTTPS-API von MyHeatPump sowie dynamisch ermittelte Datenpunkt-IDs der Geräte, Modusoptionen und Sollwertgrenzen. Diese sind unabhängig vom lokalen CMD05-Pfad. Cloud-Schreibvorgänge erfordern `control.deviceOnline === true`. `control.available` kann auch dann true sein, wenn der Online-Status unbekannt ist. Ist die W600-Bridge aktiviert, erfordern Cloud-Schreibvorgänge zusätzlich eine aktive Upstream-Verbindung. Die lokale Integrationssuite verwendete synthetische Cloud-Antworten. Ein Live-Cloud-Dienst bzw. ein Live-Konto wurde nicht getestet.

`command.republishCachedData` sendet beibehaltene `frames.cmd_01` und `frames.cmd_02`. Dafür sind `retainRawFrames=true`, vollständige, CRC-gültige zwischengespeicherte Frames, genau eine aktive W600-Sitzung, eine aktive Upstream-Verbindung und ein passender aktueller Modulkontext erforderlich. Zwischengespeicherte Daten können veraltet sein und sind keine aktuelle Messung. Der Befehl ist nicht verfügbar, wenn die Aufbewahrung von Roh-Frames deaktiviert ist.

## Bewusst nicht abgeleitet

- Das CMD01-Präfix wird nicht als Fehler- oder Statusregister behandelt.
- Unbekannte CMD01-Werte erhalten keine erratenen Objekte.
- Nicht zugeordnete CMD02-Felder erhalten keine benannten Datenpunkte und keine Schreibzuordnungen.
- Cloud-Anzeigewerte für nicht zugehörige Messungen werden keine erfundenen CMD01-Positionen zugewiesen.
- Fehlercodes werden aus der aktuellen Frame-Zuordnung nicht dekodiert.
- `-99`, NaN, null und nicht endliche Werte bleiben nicht verfügbar und werden nicht als Null behandelt.

## Historische im Vergleich zu aktuellen Nachweisen

Frühere Hardware-Beobachtungen belegten eine Übereinstimmung zwischen ausgewählten CMD01-Werten und der offiziellen Anzeige, einschließlich der Verläufe für inaktiv, Heizen und Kühlen. Die offizielle Einstellungsseite wurde schreibgeschützt mit CMD02-Werten verglichen. Die historische Installation wurde als HEIKO THERMAL 12 gemeldet, die genaue Firmware von Regler bzw. W600 ist jedoch nicht festgestellt. Diese Beobachtungen belegen keine Kompatibilität mit jedem Gerät oder optionalen Sensor und sind keine aktuelle physische Validierung von `0.13.0`.

Die lokale `0.13.0`-Software- und Paketsuite wurde unter Windows mit simulierten Loopback-Endpunkten für W600 und Upstream bestanden. Die aktuelle Laufzeitmatrix und die Testgrenzen sind in [docs/validation.md](/#/docs/adapterref/iobroker.heiko/validation.md) dokumentiert. Es wird kein Live-Gerät, keine aktuelle Wärmepumpen-Telemetrie und keine physische Ansteuerung beansprucht. Herstellerinformationen zu den Produkten sind bei [HEIKO](https://heiko.pl/en/kategoria-produktu/heat-pumps/) verfügbar. Der Endpunkt `www.myheatpump.com:18899` wird aus dem dokumentierten Bridge-Protokoll des Adapters übernommen. Herstellernamen und Protokollkonstanten kennzeichnen Interoperabilitätsziele und implizieren keine Billigung. Siehe [THIRD\_PARTY\_NOTICES.md](https://github.com/Zorax24/ioBroker.heiko/blob/main/THIRD_PARTY_NOTICES.md) für Hinweise zu Assets und Quellen sowie [LICENSE](https://github.com/Zorax24/ioBroker.heiko/blob/main/LICENSE) für die bestehende MIT-Lizenz und den Copyright-Hinweis.