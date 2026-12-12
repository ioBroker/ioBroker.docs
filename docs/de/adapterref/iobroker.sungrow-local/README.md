---
chapters: {"pages":{"en/adapterref/iobroker.sungrow-local/README.md":{"title":{"en":"ioBroker.sungrow-local"},"content":"en/adapterref/iobroker.sungrow-local/README.md"},"en/adapterref/iobroker.sungrow-local/README_de.md":{"title":{"en":"ioBroker.sungrow-local – Kurzbeschreibung auf Deutsch"},"content":"en/adapterref/iobroker.sungrow-local/README_de.md"},"en/adapterref/iobroker.sungrow-local/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.sungrow-local"},"content":"en/adapterref/iobroker.sungrow-local/vis-templates/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sungrow-local/README.md
title: ioBroker.sungrow-local
hash: Tb2AOBfgnIooy3R/S1bnG4NfUNIM1miDKP3O1aKdS28=
---
![Logo](../../../en/adapterref/iobroker.sungrow-local/admin/sungrow-local.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.sungrow-local.svg)
![Testen und Release](https://github.com/SmarthomeElektroniker/ioBroker.sungrow-local/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.sungrow-local

_Lesen Sie dies in einer anderen Sprache: [Deutsche Kurzbeschreibung](/#/docs/adapterref/iobroker.sungrow-local/README_de.md) ._

Verbindet einen **Sungrow-Hybrid-Wechselrichter** (entwickelt mit einem SH20T) und dessen **Batterie** (Serie SBH, z. B. SBH400) über das Kommunikationsmodul **WiNet-S2** per **Modbus TCP** mit ioBroker - lokal, ohne iSolarCloud.

Hersteller: [Sungrow Power Supply Co., Ltd.](https://www.sungrowpower.com/en) - Hybrid-Wechselrichter der Serie SH (z. B. SH-RT), Batterien und das Kommunikationsmodul WiNet-S2: [Produktübersicht](https://en.sungrowpower.com/products).
Dieser Adapter ist ein unabhängiges Projekt (siehe [Marke](#trademark)).

Der Adapter wurde als Ersatz für eine generische `ioBroker.modbus`-Instanz entwickelt, die dieselben Register auslas. Er behält die Datenpunkt-IDs einer solchen Instanz bei, sodass bestehende Skripte, Visualisierungen und Verlaufseinstellungen durch einfaches Textersetzen übernommen werden können (siehe [Migration](#migration-from-iobrokermodbus)).

## Warum ein weiterer Modbus-Adapter?

Das WiNet-S2 ist ein Modbus-TCP-↔-RTU-Gateway: Jede Anfrage landet auf einem gemeinsamen RS485-Bus, der von Wechselrichter (Unit 1) und Batterie (Unit 2) genutzt wird. Die Batterie ist langsam - das WiNet gibt ihr ein _Befehlsintervall_ von 5000 ms, während dieser Zeit ist der Bus blockiert. Mit einer generischen Modbus-Instanz führt das zu:

- einem Abfrageintervall für alles - entweder sind die Leistungswerte langsam oder die Batterieanfragen laufen in Zeitüberschreitungen,
- jede Zeitüberschreitung bricht die gesamte TCP-Verbindung ab; nach dem Wiederverbinden fehlen alle PV-Werte etwa eine Minute lang,
- Schreibvorgänge, die auf den blockierten Bus treffen, werden verworfen und sehen so aus, als hätte der Wechselrichter sie ignoriert.

## Merkmale

- **Genau eine TCP-Verbindung** zum WiNet-S2. Alle Anfragen werden in eine Warteschlange gestellt und strikt nacheinander gesendet, mit einer konfigurierbaren Mindestpause dazwischen.
- **Abfragegruppen** mit eigenem Intervall, eigenem Anfrage-Timeout und optionaler Pause nach jeder Anfrage. Standardwerte (auf einer Referenzinstallation gemessen): `live` 5 s, `energy` 60 s, `control` 60 s, `battery` 120 s mit Timeout 15000 ms und einer Pause von 5000 ms. Kürzere Werte werden in der Admin-Oberfläche rot markiert (nur als Warnung). Blöcke werden wie bei ioBroker.modbus gebildet (maximale Blockgröße / maximale Lücke), jedoch pro Gruppe.
- **Ein Timeout betrifft nur den eigenen Block.** Die Verbindung wird erst nach N aufeinanderfolgenden Fehlern (Standard 3) oder wenn das Gateway den Socket schließt neu aufgebaut; erst dann wird `info.connection` zu `false`. Modbus-Exceptions zählen als Antwort.
- **Priorisierte Schreibvorgänge:** Haltende Register werden vor der nächsten Leseanfrage geschrieben (FC6; mit _Write-Multiple-Registers nicht verwenden_ auch bei 32-Bit-Werten) und sofort zurückgelesen. `ack=true` wird nur mit dem bestätigten Wert gesetzt - auch dann, wenn derselbe Wert erneut geschrieben wurde.
- **Nur-Lese-Modus** (Schreibvorgänge ablehnen und den Datenpunkt zurücksetzen), z. B. für die ersten Tage nach einer Migration.
- **Unveränderte Schreibvorgänge überspringen** (standardmäßig aktiv, ab 0.6.0): Ein Befehl, dessen Wert das Gerät bereits meldet (gleicher Rohwert nach Faktor/Offset, abgefragtes Register, Wert nicht älter als zwei Abfrageintervalle + 10 s), wird nicht über das WiNet gesendet; der Datenpunkt wird trotzdem mit `ack=true` bestätigt. Sungrow rät davon ab, RW-Register über das WiNet häufig zu beschreiben.
- **Schreibzähler pro Register** (ab 0.6.0) unter `info.write.registers.<register>.*` (Befehle und bestätigte Schreibvorgänge, heute und insgesamt) sowie eine Warnung pro Register und Tag bei mehr als N Befehlen (Standard 50) - Skripte, die ständig schreiben, werden so sichtbar.
- **Batteriesteuerung und Wallbox-Register** (ab 0.6.0, experimentell, **standardmäßig deaktiviert**) - siehe [Batteriesteuerung](#battery-control-experimental) und [Wallbox](#wallbox-experimental).
- **Klartext und Grenzwerte** pro Register (`states` als `value:text;value:text`, `min`, `max`). Ein Schreibvorgang außerhalb dieser Grenzen wird als Warnung protokolliert und trotzdem gesendet.
- **Diagnose pro Gruppe** unter `info.groups.<group>.*`: Antwortzeit, letzter Erfolg, letzter Fehler, Anfragen/Timeouts/Fehler/übersprungene Runden heute sowie Timeouts/Fehler insgesamt; Schreibvorgänge unter `info.write.*`.
- **Heartbeat** pro Gruppe: `lastRound` (Zeitstempel jeder vollständigen Runde, auch ohne Wertänderungen), `roundDuration` und `lastRoundText`, außerdem `info.lastValueUpdate`. Registerwerte werden nur bei Änderung geschrieben, daher ist ein alter Zeitstempel an einem Register kein Fehler - ein hängender Bus zeigt sich in `lastRound`.
- **Status-Tab** in den Instanzeinstellungen mit Verbindungsstatus, Heartbeat, Antwortzeit und Zählern pro Gruppe.
- **Registervorlage:** Neben den standardmäßig gelesenen Registern enthalten die Tabellen mehr als 200 weitere bekannte Sungrow-Register (nicht angehakt). Haken Sie eine Zeile an, um sie zu lesen - sie wird den Anfrageblöcken ihrer Gruppe hinzugefügt, ohne zusätzliche Verbindung. Eigene Register können weiterhin hinzugefügt werden.
- **Umrechnungshilfe**-Tab: Adressen in allen Schreibweisen, Datentyp, Vorzeichen, Wortreihenfolge und Faktor werden erklärt, Rohwerte werden auf jede übliche Weise dekodiert, Plausibilitätswarnungen und optional ein einzelnes Testlesen des Registers.
- **Gerätemanager-Karten** (Admin → _Geräte_): Wechselrichter, Batterie und Netzzähler mit den wichtigsten Werten, Live-Richtung (Laden/Entladen, Bezug/Einspeisung) und Störungsanzeige - nur lesend, die Karten schreiben nie.

## Anforderungen

- Sungrow-Hybrid-Wechselrichter mit Kommunikationsmodul **WiNet-S2** und aktiviertem Modbus TCP (Port 502).
- Das WiNet-S2 besitzt eine **IP-Erlaubnisliste für Modbus TCP**. Ein Client, der nicht auf dieser Liste steht, wird zunächst verbunden und dann bei der ersten Anfrage zurückgesetzt (`ECONNRESET`) - das sieht wie ein Netzwerkproblem aus. Fügen Sie die IP-Adresse des ioBroker-Hosts (so wie sie das WiNet sieht, also nach NAT) in der Weboberfläche des WiNet hinzu. Laut Nutzerberichten hat das ältere **WiNet-S** (ohne Suffix) keine solche Liste und akzeptiert zudem mehrere Modbus-Clients gleichzeitig.
- Es sollte immer nur ein Modbus-Client gleichzeitig mit dem WiNet kommunizieren. Deaktivieren Sie andere Modbus-Instanzen, die dasselbe Gateway abfragen, bevor Sie diesen Adapter aktivieren.
- js-controller >= 6.0.11, **admin >= 8.2.0** (die Konfigurationsseite verwendet React-Komponenten des Admins), Node.js >= 22.

## Konfiguration

Die Konfigurationsseite hat sechs Reiter. Alles funktioniert mit Maus, Tastatur und Touch; Drag & Drop ist immer optional (für jede Aktion gibt es eine Schaltfläche).

1. **Übersicht** - Ampeln für Instanz, Verbindung, letzte Werte und jede Abfragegruppe (letzte Runde, Rundendauer, Timeouts/Fehler/übersprungene Runden heute) sowie Live-Kacheln: PV-Leistung, Batterieleistung mit Richtung (Vorzeichen des Batteriestroms `43021`), Batteriestand, Netz (`35601`, + Bezug / − Einspeisung), Hausverbrauch (berechnet: AC-Ausgang `43034` + Netz; nicht begrenzt - ein nicht gemessener Erzeuger im Hausnetz wird als "nicht ausgleichbar" angezeigt) und jeder beliebige andere Registerwert. Kacheln können hinzugefügt, entfernt und sortiert werden. Bei einer neuen Instanz (noch keine Adresse) öffnet sich hier der **Einrichtungsassistent**: Gateway-Adresse, Verbindungstest (Gerätetypcode → Modell, Seriennummer, Batterie am Wechselrichter, SBH-Batterie an Unit 2) und ein Profil _Basic / Battery / Extended_ mit einer Vorschau der Buslast.
2. **Register** - der Registerkatalog nach Themen (PV, Batterie, Netz, Wechselrichter, Steuerung, Info, Eigene) mit Suche. Ein Register aktivieren Sie per Klick (in seine Standardgruppe, Pfeil = andere Gruppe) oder indem Sie es in eine Abfragegruppe ziehen. Jede Gruppe ist eine Spalte mit ihrem Intervall und den Anfragen, die sie sendet. Die **Buslast-Anzeige** (pro Gruppe und gesamt) wird aus der echten Blockbildung des Adapters berechnet und zeigt _warum_ ein Register eine weitere Anfrage kostet ("+1 Anfrage, weil 13050 nicht neben den anderen liegt"). **Eigene Register**: Adresse in beliebiger Notation (Sungrow-Dokument ab 1, Protokoll ab 0, Spalte 30001/40001, Modicon) mit Warnung bei Off-by-one und einem Testlesen vor dem Speichern.
3. **Steuerung** - die beschreibbaren Haltregister. Das Schreiben wird **pro Register freigegeben** (neu in 0.4.0; bestehende Installationen behalten ihre angehakten Register als beschreibbar), Wertebereich (Min/Max oder Wertetabelle), Verhalten außerhalb des Bereichs (warnen oder ablehnen), der Schreibschutz als Hauptschalter sowie das Protokoll der letzten Schreibbefehle (`info.write.log`).
4. **Verbindung** - Adresse und Port des WiNet-S2; _Erweitert_ (eingeklappt): Pausen, Wiederverbindungsverhalten, Schreib-Timeout/Wiederholungen, Blockbildung, Nachkommastellen und die für die Lastanzeigen verwendete Buskapazität.
5. **Werkzeuge** - Umrechnungshilfe (siehe unten) und Diagnose aller Gruppen in einer Tabelle.
6. **Experte** - die einfachen Tabellen (Gruppen, Eingangs- und Haltregister) für Massenänderungen.

### Buslastmodell

Das Gateway verarbeitet über einen längeren Zeitraum etwa **1,25 Anfragen pro Sekunde** (gemessen an der Referenzinstallation SH20T + SBH400 hinter einem WiNet-S2): `live` 5 s + `energy` 60 s + `control` 60 s + `battery` 120 s (1,14 Anfragen/s) lief stabil, `live` 3 s (1,81/s) führte zu übersprungenen Runden und `battery` 60 s erzeugte Timeouts. Eine Anfrage an ein langsames Buskgerät blockiert den Bus zusätzlich für seine Pause (SBH-Batterie: 5 s). Last = Anfragen pro Sekunde / Kapazität + Pausenanteil; grün unter 80 %, gelb bis 100 % (voll ausgelastet), rot darüber. Eine Gruppe, deren Intervall kürzer ist als die Pause einer anderen Gruppe, überspringt Runden. Die Kapazität lässt sich unter _Verbindung → Erweitert_ ändern.

## Registervorlage

Die Registertabellen enthalten jedes Register, das dieser Adapter kennt; **angehakte** werden gelesen:

- **Standardmäßig angehakt** sind genau die Register der früheren Versionen - ein Update ändert daher nichts an den gelesenen Werten und an keiner Datenpunkt-ID.
- **Nicht angehakt** sind die weiteren bekannten Register (seit 0.6.0: 120 Eingangs- und 86 Haltregister, einschließlich der Wallbox-Zeilen): Gerätetyp (mit Modellnamen), Seriennummer und Firmware-Versionen, MPPT 4, vorzeichenbehaftete Batterieleistung und -strom (neuere Firmware), genaue Netzfrequenz, Spannungen/Ströme/Summen des Energiezählers, monatliche PV-Erträge, Alarm- und Fehlercodes, Batteriestrom und -temperatur der SBH (Unit 2), Systemuhr, Einspeisebegrenzung, Lastanpassung, Lade-/Entladeleistungsgrenzen der Batterie, erzwungenes Laden und mehr. Beschreibbare Zeilen erhalten Klartext (`states`) oder Grenzwerte.
- Haken Sie eine Zeile an und speichern Sie: Das Register wird den Anfrageblöcken seiner Gruppe hinzugefügt (z. B. liegen Batteriestrom und -temperatur von Unit 2 innerhalb der bestehenden Batterieanfrage - keine zusätzliche Anfrage). Selten wechselnde Werte liegen in der Gruppe `info` (einmal pro Stunde).
- **Das Abhaken** eines Registers, das zuvor gelesen wurde, entfernt dessen Datenpunkt - **es sei denn, es hat eigene Einstellungen** (Historie, InfluxDB, SQL ... seit 0.6.0): Dann bleibt das Objekt mit `native.orphaned = true` bestehen, erhält keine Werte mehr, und bei jedem Start erscheint eine Warnung mit dessen Namen. Entfernen Sie die Einstellungen (oder das Objekt) manuell, wenn die aufgezeichneten Daten nicht mehr benötigt werden. Erneutes Anhaken des Registers entfernt die Markierung.
- Bestehende Installationen erhalten die Vorlage einmalig beim ersten Start von 0.3.0 (die Instanz startet dabei einmal neu); von Ihnen selbst konfigurierte Zeilen haben immer Vorrang - eine Vorlagenzeile, die sich mit einem Ihrer Register überschneidet, wird nicht hinzugefügt.
- Die Spalte _Quelle / Hinweis_ zeigt, woher eine Zeile stammt:
  - **HA mkaiser (MIT)** - [Sungrow-SHx-Inverter-Modbus-Home-Assistant](https://github.com/mkaiser/Sungrow-SHx-Inverter-Modbus-Home-Assistant) von Martin Kaiser, MIT-Lizenz, © 2025 Martin Kaiser. Registeradressen, Datentypen, Skalierungen und die Wertetabellen (Gerätetypcodes, Ein-/Aus-Codes, EMS- und Lastanpassungsmodi) wurden übernommen aus `modbus_sungrow.yaml`.
  - **Referenzliste** - Registerliste der Referenzinstallation (SH20T + SBH400 über WiNet-S2), am Gerät geprüft; teilweise mit Hinweisen (z. B. monatliche Erträge: Faktor 0,1 gemessen, das Dokument nennt 1).
- Netzcode-Parameter (LVRT/HVRT, Frequenz-/Spannungsschutz, Blindleistungskennlinien) sind bewusst nicht Teil der Vorlage – sie sind Installateur-Einstellungen ohne dokumentierte Skalierung.

## Geräteerkennung und Registervorschlag (0.7.0)

Nach der Verbindung liest der Adapter den **Gerätetypcode** (Sungrow-Dokument-Register 5000) sowie einige weitere Register (nur lesend, einmal pro Start; erneut über _Erneut erkennen_ auf dem Reiter _Übersicht_) und zeigt das Ergebnis im Abschnitt **Gerät** und in `info.device.*` an:

| Familie          | Modelle (Beispiele)                  | Auslesung                                       | Schreiben                                                  |
| ---------------- | ------------------------------------ | ----------------------------------------------- | ---------------------------------------------------------- |
| SH-T             | SH5T … SH25T                         | Hybrid-Register                                 | ja (freigegebene Register, Batteriesteuerung, Wallbox-EMS) |
| SH-RT            | SH5.0RT … SH10RT (-20, -V112, -V122) | Hybrid-Register, 2 MPPT                         | Ja                                                         |
| SH-RS            | SH3.0RS … SH10RS                     | Hybrid-Register ohne 13001, 13018, 13200 ff.    | Ja                                                         |
| MG-RL            | MG5RL, MG6RL, MG8RL, MG10RL          | ohne 13088–13090, 33208 ff., 13200 ff.          | ja, **keine Zwangsladung**                                 |
| SH…K             | SH3K6, SH4K6, SH5K (ältere)          | wie Hybride (nicht im Protokoll V1.1.11)        | **gesperrt**                                               |
| SG-RS / SG-RT    | SG3.0RS … SG10RS, SG3.0RT … SG25RT   | SG-Register 5000 ff. (17 SG-Zeilen der Vorlage) | **gesperrt**                                               |
| SG-CX / KTL / HX | SG33CX, SG110CX, SG30KTL-M …         | SG-Register, keine Zählerregister               | **gesperrt**                                               |
| unbekannt        | Code nicht in der Tabelle            | alles angeboten                                 | **gesperrt**, bis eine Familie gewählt ist                 |

Quellen: Sungrow _Communication Protocol of Residential Hybrid Inverter_ V1.1.11 (Modelltabelle und die Hinweise "not supported" je Register) sowie das Sungrow-Protokoll der SG-Stringwechselrichter V1.1.85 (232 Typcodes in `lib/typeCodes.json`, ältere Modelle aus SunGather und mkaiser).

**Zubehör:** Batterie (Spannung/Füllstand am Wechselrichter; Sungrow SBH/SBR an Unit 2 mit dem Modell aus der BMS-Software und der Kapazität), Smart Meter am Wechselrichter (Zählerleistung 5601 / SG 5083 oder Zählerspannung liefern einen Wert), Wallbox (Unit-3-Register konfiguriert), EMS-Modus (13050). Die Protokolle haben kein Register für den Batterietyp.

**Registervorschlag:** _Vorschlag übernehmen_ setzt die Häkchen bei den Vorlagen-Registern des gewählten Profils (_Basis / Batterie / Erweitert_), die das Gerät unterstützt und deren Zubehör vorhanden ist; die übrigen werden entfernt, eigene Register bleiben erhalten. Auf dem Reiter _Register_ sind Register, die nicht passen, mit dem Grund ("passt nicht") ausgegraut, lassen sich aber trotzdem anhaken. SG: Gesamtertrag `35144` (0,1 kWh) statt `35004` (1 kWh bei SG), Netzfrequenz `35148` (0,01 Hz), Zähler `35083`, Last `35091`. Die Karten und die Übersichtskacheln verwenden die SG-Adressen (PV 5017, AC 5031, Netz 5083, Haus 5091).

> **SG-Nutzer mit Statistiken zum alten Gesamtertrag:** Wenn eine Historie-, InfluxDB/SQL- oder SourceAnalytix-Einstellung an `35004_…` (Gesamtertrag) hing, wandert sie nicht von selbst mit – der Ertrag steht nun im neuen Datenpunkt `35144_…`. Verschieben Sie die Einstellung auf den neuen Datenpunkt und nutzen Sie, um die aufgezeichneten Daten fortzuführen, die Option `aliasId` des Historie-Adapters oder übertragen Sie die Werte in SourceAnalytix. Hybridwechselrichter (SH-Serie) behalten `35004` unverändert bei.

**Ihre Auswahl gewinnt:** Familie, Batterie, Smart Meter und Wallbox können von Hand eingestellt werden (Einstellungen `deviceFamily`, `deviceBattery`, `deviceMeter`, `deviceWallbox`, Standard `auto`). Der Adapter ändert sie nie; weichen sie von der Erkennung ab, weisen Abschnitt und Protokoll darauf hin.

**Schreibsperre:** Ein Schreibbefehl (Registertabellen, Batteriesteuerung, Wallbox-EMS) wird nur ausgeführt, wenn die Familie das Register laut Protokoll unterstützt. SG, SH…K und unbekannte Geräte werden nie beschrieben; ein Gerät, das sich als SG-Stringwechselrichter meldet, wird auch dann nicht beschrieben, wenn eine Hybrid-Familie gewählt ist. Abgelehnte Befehle werden protokolliert (`… not supported by MG5-10RL …`) und erscheinen im Schreibprotokoll als "nicht für dieses Gerät". Erlaubt ist nur die automatische Rückkehr der Batteriesteuerung auf _normal_ (Wiederherstellung dessen, was der Adapter zuvor geschrieben hat), solange das Gerät noch nicht erkannt ist. Beim allerersten Start (vorher nichts erkannt, Familie _automatisch_) wartet ein Registerbefehl, der vor der Erkennung eintrifft, bis zu 60 s auf sie und wird danach geschrieben oder abgelehnt.

**"Kein Wert":** Sungrow-Geräte antworten auf Register, die ein Modell nicht unterstützt, mit 0xFFFF (U16), 0xFFFFFFFF (U32), 0x7FFF (S16) oder 0x7FFFFFFF (S32). Ein solcher Wert wird zu `null` (z. B. MPPT 3 eines SH-RT statt 6553,5 V); Einstellung `noValueAsNull` (standardmäßig aktiv). Ein Rohwert, der in der Wertetabelle der Zeile aufgeführt ist, bleibt ein Wert.

## Umrechnungshilfe

Sungrow-Dokumente, Home-Assistant-Konfigurationen und Modbus-Tools zählen Adressen unterschiedlich und beschreiben Datentypen auf verschiedene Weise. Der Reiter **Umrechnungshilfe** stellt ein Register in allen Schreibweisen dar:

| Schreibweise                                                       | Batteriestand | Max SoC       | Regel                         | Verwendet von                                                                                                                                                                                             |
| ------------------------------------------------------------------ | ------------- | ------------- | ----------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Sungrow-Dokument, Spalte _Register_ (zählt ab 1)                   | input 13023   | holding 13058 | –                             | Sungrow-PDF, SunGather, openHAB-Binding (beide subtrahieren 1 vor dem Senden)                                                                                                                             |
| Protokolladresse (zählt ab 0, wird auf dem Bus gesendet)           | 13022         | 13057         | Dokument − 1                  | Registerlisten "Adresse inkl. Offset", Home Assistant / mkaiser `address: 13022  # reg 13023`, evcc, Loxone, ioBroker.modbus **ohne** Aliase (die übliche Forum-Anleitung, IDs wie `13022_Battery_level`) |
| Spalte _Adresse_ dieses Adapters = ioBroker.modbus **mit** Aliasen | 43023         | 53058         | Protokoll + 30001 / + 40001   | dieser Adapter                                                                                                                                                                                            |
| Modicon, 6-stellig                                                 | 313023        | 413058        | Protokoll + 300001 / + 400001 | Modbus-Tools                                                                                                                                                                                              |

- **Die Nummer ist …:** Wählen Sie die Quelle Ihrer Nummer oder _automatisch erkennen_: Spalte (input ≥ 30001, holding ≥ 40001) und 6-stellige Modicon-Nummern sind eindeutig; eine kleinere Nummer kann ab 0 oder ab 1 zählen – die Hilfe zeigt dann beide Lesarten mit dem Register, das dieser Adapter dort kennt, und liest nichts.
- **Bekannte Register und Off-by-one:** Der Helfer benennt das Register Ihrer Tabellen an der Adresse und die Nachbarn, die Sie erhalten, wenn Sie ab 0 statt ab 1 zählen (Spalte 43022 ist _Batterieleistung_, 43023 _Batteriestand_).
- **Datentypen:** 16 Bit `U16` (nie negativ) oder `S16` (Leistung, Strom, Temperatur - Rohwerte über 32767 sind negativ). 32-Bit-Werte belegen zwei Register, und Sungrow sendet das **niederwertige Wort zuerst**: `uint32sw` / `int32sw`. Die Typliste in den Tabellen zeigt diese Erklärungen.
- **Faktor:** Sungrow gibt die Auflösung an, z. B. "0,1 kWh" bedeutet Faktor 0.1. Wert = Rohwert × Faktor + Offset.
- **Rohwerte:** Geben Sie sie ein (`950`, `0x03B6`, `4464 1` für 32 Bit) oder aktivieren Sie _Vom Gerät lesen_: Der Adapter liest das Register einmal über seine Verbindung (eingereiht wie jede andere Anfrage, höchstens alle 5 s, nur FC4/FC3 - niemals ein Schreibzugriff).
- **Ausgabe:** alle Adressen und die resultierende Datenpunkt-ID, der Wert des ausgewählten Typs, dieselben Rohwörter als U16/S16/U32/S32 in beiden Wortreihenfolgen, Warnungen (`0xFFFF` = kein Wert, Vorzeichen, Wortreihenfolge, unplausibler Wert mit besserem Faktor) und die Zeile, die in die Registertabelle einzutragen ist.
- Wird ein Register nach einem Start zum ersten Mal gelesen, wird sein Wert gegen einen plausiblen Bereich je Einheit (V, A, W, kWh, %, °C, Hz) geprüft; ein unplausibler erster Wert wird als Hinweis (info) protokolliert.

## Objekte

| AUSWEIS                                                                                                | Inhalt                                                                                                                                                                                                                                                                  |
| ------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `inputRegisters.<unit>.<address>_<name>`                                                               | Eingangsregister (nur lesbar)                                                                                                                                                                                                                                           |
| `holdingRegisters.<unit>.<address>_<name>`                                                             | Haltregister (beschreibbar, sofern der Nur-Lese-Modus nicht aktiviert ist)                                                                                                                                                                                              |
| `info.connection`, `info.reconnects`, `info.lastReconnect`, `info.queueLength`, `info.lastValueUpdate` | Verbindung                                                                                                                                                                                                                                                              |
| `info.groups.<group>.*`                                                                                | Diagnose und Heartbeat je Abfragegruppe (Standardwerte: `live`, `energy`, `control`, `battery`, `info`)                                                                                                                                                                 |
| `info.write.*`                                                                                         | Diagnose der Schreibvorgänge                                                                                                                                                                                                                                            |
| `info.write.registers.<register>.*`                                                                    | Schreibbefehle und bestätigte Schreibvorgänge je freigegebenem Register (heute/gesamt)                                                                                                                                                                                  |
| `info.device.*`                                                                                        | Geräteerkennung (0.7.0): `typeCode`, `model`, `family` (verwendet), `detectedFamily`, `familySource`, `mppt`, `nominalPower`, `battery`, `batteryModel`, `batteryCapacity`, `meter`, `wallbox`, `emsMode`, `writeLock`, `mismatch`, `lastDetection`, `detection` (JSON) |
| `control.battery.*`                                                                                    | Batteriesteuerung (nur bei Aktivierung): `mode`, `minutes`, `targetSoc`, `active`, `until`, `lastResult`                                                                                                                                                                |

`<address>` ist die Spalte _Adresse_ in der Alias-Notation von ioBroker.modbus: Eingangsregister = 30001 + Protokolladresse, Haltregister = 40001 + Protokolladresse - also Sungrow-Dokumentnummer + 30000 bzw. + 40000 (Batteriestand: Dokument 13023, Protokoll 13022, ID `43023_…`). `<name>` ist die Spalte _Name_, in der Leerzeichen und Punkte durch `_` ersetzt sind. Die Spalte _Beschreibung_ wird zum Objektnamen.

## Batteriesteuerung (experimentell)

**Standardmäßig deaktiviert.** Aktivieren Sie sie im Reiter _Steuerung_. Dann akzeptiert `control.battery.mode` drei Modi; der Adapter schreibt die benötigten Register selbst (sie müssen nicht angehakt sein) über den normalen Schreibweg (Schreiben vor dem nächsten Lesen, Bestätigungslesevorgang):

| Modus    | Geschriebene Register (Sungrow-Dokumentnummern)                                                                                                      | Wirkung                                               |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------- |
| `normal` | Zwangsladefenster aus (33208 = 0x55), Befehl stoppen (13051 = 0xCC), EMS-Modus Eigenverbrauch (13050 = 0)                                            | Normalbetrieb                                         |
| `hold`   | Fenster aus, Befehl stoppen, EMS-Zwangsmodus (13050 = 2)                                                                                             | Die Batterie lädt und entlädt nicht                   |
| `charge` | Befehl stoppen, Eigenverbrauch, Zwangsladefenster 1 ab jetzt für `minutes` bis `targetSoc` (33209–33214), Fenster zuletzt einschalten (33208 = 0xAA) | Der Wechselrichter lädt in seinem eigenen Zeitfenster |

Sicherheit:

- `hold` und `charge` enden nach `minutes` (1 … _maximale Dauer_, Standard 240 min); danach kehrt der Adapter zu `normal` zurück. Das Ende wird in `control.battery.until` gespeichert: Nach einem Neustart des Adapters kehrt ein abgelaufener Modus unmittelbar nach der Verbindung zu `normal` zurück. Das Ladefenster endet spätestens um 23:59 und wird vom Wechselrichter selbst beendet - es werden keine wiederholten Befehle gesendet.
- Mindestpause zwischen zwei Änderungen (Standard 60 s) und maximal Halte-/Ladebefehle pro Tag (Standard 12); `normal` ist immer erlaubt. Solange die Instanz schreibgeschützt ist, wird nichts geschrieben.
- Kann ein Register von `hold`/`charge` nicht geschrieben oder bestätigt werden, kehrt der Adapter zu `normal` zurück.
- **Solange der Adapter gestoppt ist, kehrt nichts zum Normalbetrieb zurück** - `hold` (Zwangsmodus) bleibt im Wechselrichter aktiv, bis der Adapter wieder läuft.
- Das Zwangsladefenster ist eine Tageszeit der **Uhr des Wechselrichters** (prüfen Sie sie: Sungrow-Dokument 5000 ff.). Einige Firmware-Versionen ignorieren es, und ein maximaler SoC (13058/33031) unterhalb des Zielniveaus begrenzt die Ladung. Die Register stammen aus dem Sungrow-Protokoll V1.1.11 und der Referenzliste; **das Schreiben wurde nur gegen einen simulierten WiNet getestet**, nicht an einem echten Wechselrichter.

## Wallbox (experimentell)

Template-Version 8 fügt die Sungrow-AC-Wallbox (AC007/AC011E/AC22E) hinzu – alle Zeilen sind **nicht angehakt**:

- **Messwerte** (Input-Register 21299–21316: Gesamt- und Sitzungsenergie, Spannung/Strom je Phase, Ladeleistung, Startmodus, Ladestatus) über die **Weiterleitung des WiNet-S2**: Die Unit ist die _weitergeleitete Modbus-ID_ der Wallbox in der Geräteliste des WiNet (häufig 2 oder 3; das Template verwendet 3 – ändern Sie die Unit-Spalte, falls Ihre Liste etwas anderes zeigt; Unit 2 ist häufig der Batteriespeicher). Gruppe `energy` (60 s).
- **EMS-Register am Wechselrichter** (Holding, Unit 1, Sungrow-Protokolladressen 33539–33549, IDs `73540_…` –
  `73550_…`): Ladefreigabe (0x55/0xAA), Lademodus (0xA0 schnell, 0xA1 PV-Überschuss, 0xA2 Menge und Frist, 0xA3 benutzerdefiniert), Menge (0,1 kWh), Stromstärke (0,1 A), PV-Überschuss mit/ohne Netzbezug sowie drei 32-Bit-Zeitwerte (Frist, Start, Ende) als **Rohwerte: Ihr Zeitformat ist nicht geklärt** (eine Quelle nennt Unix-Zeit, eine andere nicht). Schreiben Sie zuerst den Modus, dann die Werte, die davon abhängen.
- Zum Schreiben dieser EMS-Register muss der Schalter **"Wallbox EMS registers"** (Reiter _Control_, standardmäßig aus) **zusätzlich** zur Freigabe pro Register aktiviert sein.
- Laut der [Dokumentation von ha-modbus-manager](https://github.com/TCzerny/ha-modbus-manager) spiegelt der Wechselrichter nur diese EMS-Register, und nur wenn eine Wallbox an seinem RS485 angeschlossen ist; größere SH-T-Hybride mit einer AC22E benötigen in der Regel den iHomeManager. Quellen: TCzerny/ha-modbus-manager (MIT) und Forenbeiträge; **nicht an einer echten Wallbox getestet**.

## Migration von ioBroker.modbus

Die IDs, Namen, Einheiten, Faktoren, Datentypen und Rollen sind genau wie im ioBroker.modbus aufgebaut (mit aktiviertem _Multi-Device-ID_). Die Registertabellen einer bestehenden Instanz lassen sich daher in diesen Adapter kopieren, und alle Datenpunkt-IDs bleiben gleich – abgesehen vom Instanz-Präfix (`modbus.N.` → `sungrow-local.0.`). Das gilt auch für Instanzen mit aktivierten _Aliasen_. Die meisten Sungrow-Anleitungen für ioBroker.modbus deaktivieren Aliase **nicht** und tragen Protokolladressen ein (IDs wie `13022_Battery_level`): Addieren Sie 30001 (Input) bzw. 40001 (Holding) zu diesen Adressen – die IDs ändern sich dann (`13022_…` → `43023_…`), Skripte und Verlaufsdaten müssen angepasst werden.

Eine Ausnahme seit 0.4.3: Zeichen außerhalb von `[A-Za-z0-9_-]` (seit 0.5.0 auch das Komma) in der Namensspalte werden durch `_` ersetzt (Umlaute werden transliteriert), wie ioBroker es für Objekt-IDs empfiehlt. ioBroker.modbus behält z. B. das `/` von `53051_Charge/discharge_command` bei; hier lautet die ID `53051_Charge_discharge_command`. Ersetzen Sie auch diese IDs.

Empfohlene Reihenfolge: Sichern Sie zuerst; stellen Sie Skripte und Watchdogs auf die neue Instanz um; deaktivieren Sie die alte Modbus-Instanz (das WiNet sollte nur einen Client sehen); tragen Sie den Host ein und aktivieren Sie diesen Adapter (zunächst nur lesend); vergleichen Sie die Werte; erst danach erlauben Sie Schreibzugriffe. Verlaufsdaten der alten Datenpunkte können mit der `aliasId`-Einstellung des History-Adapters fortgeführt werden.

## Unterschied zu anderen Adaptern

- **ioBroker.modbus** ist der generische Modbus-Adapter und die Grundlage, mit der dieser Adapter kompatibel ist. Er ist die richtige Wahl für jedes andere Modbus-Gerät. `sungrow-local` ergänzt nur, was das WiNet-S2 benötigt: Abfrageintervalle je Gruppe, Timeouts, die die Verbindung nicht abbrechen, priorisierte und bestätigte Schreibvorgänge sowie Diagnosefunktionen.
- Zum Zeitpunkt der Erstellung gibt es im ioBroker-Repository **keinen eigenen Sungrow-Adapter**; andere Lösungen nutzen die iSolarCloud (Internet) oder die WebSocket-API des WiNet. Dieser Adapter verwendet ausschließlich die dokumentierte lokale Modbus-TCP-Schnittstelle.

## Verwendung der Werte in evcc (oder anderer Software)

evcc besitzt ein eigenes Sungrow-Template, öffnet dabei aber einen **zweiten Modbus-Client** am WiNet-S2. Das WiNet verarbeitet zuverlässig nur einen Client (ein gemeinsamer RS485-Bus, langsame Batterieeinheit) – zwei Clients kollidieren und verursachen Timeouts bei beiden. Lassen Sie evcc stattdessen die Werte lesen, die dieser Adapter bereits über ioBroker abgefragt hat:

- **simple-api-Adapter** (HTTP, Standardport 8087): `http://<iobroker>:8087/getPlainValue/<state ID>` liefert den reinen Wert zurück.
- **MQTT-Adapter**: veröffentlicht die Datenpunkte als Topics (z. B. `sungrow-local/0/inputRegisters/1/35601_power_total-EnergyMeter`); evcc liest sie mit `source: mqtt` aus.

Beispiel mit simple-api (evcc-Custom-Meter; die genaue Syntax entnehmen Sie der evcc-Dokumentation Ihrer Version):

```yaml
meters:
  - name: grid
    type: custom
    power: # + = import, - = feed-in
      source: http
      uri: http://192.168.1.10:8087/getPlainValue/sungrow-local.0.inputRegisters.1.35601_power_total-EnergyMeter
  - name: pv
    type: custom
    power:
      source: http
      uri: http://192.168.1.10:8087/getPlainValue/sungrow-local.0.inputRegisters.1.35017_Total_DC_Power
  - name: battery
    type: custom
    power: # + = discharging, - = charging (tick the template row 35214 "Battery power signed")
      source: http
      uri: http://192.168.1.10:8087/getPlainValue/sungrow-local.0.inputRegisters.1.35214_Battery_power_signed
    soc:
      source: http
      uri: http://192.168.1.10:8087/getPlainValue/sungrow-local.0.inputRegisters.1.43023_Battery_level
```

Strompreise sind nicht Teil dieses Adapters: evcc, tibberlink, ein Spotpreis-Adapter oder ein Skript stellen sie bereit.

## Visualisierung (vis Templates)

Der Ordner [`vis-templates/`](https://github.com/SmarthomeElektroniker/ioBroker.sungrow-local/blob/main/vis-templates/) enthält fertige **vis 1**-Ansichten (animierter Energiefluss, Batterie, Wechselrichter & Netz, Adapter-Diagnose) sowie ein Batteriesymbol-Widget in zwei Farben. Sie verwenden ausschließlich Datenpunkte von `sungrow-local.0` – keine Skripte, keine anderen Adapter. Importanleitung: [vis-templates/README.md](/#/docs/adapterref/iobroker.sungrow-local/vis-templates/README.md).

## Anmerkungen

- `35016` ist der Strom von MPPT 3. Bis Version 0.3.0 hieß die Standardzeile "MPPT 2 Current" (aus einer alten Modbus-Konfiguration übernommen). Neue Installationen verwenden `35016_MPPT_3_Current`; bestehende Installationen behalten `35016_MPPT_2_Current`, bis die Zeile in der Registertabelle umbenannt wird (das alte Objekt kann danach gelöscht werden).
- `43001` (Betriebszustand) ist ein Bitfeld, und `43030` (Netzzustand) ist nicht eindeutig dokumentiert – beide werden als Zahlen ohne Klartext angezeigt (`43030` unskaliert, Faktor 1).
- Der obere Grenzwert von 20000 W für `53052` (Lade-/Entladeleistung) ist eine Annahme für einen SH20T; passen Sie ihn bei anderen Modellen an.
- `43008` (Lastleistung) wird als `int32sw` gelesen, und die Phasenströme `43031`-`43033` als `int16be` (vorzeichenbehaftet, wie im Sungrow-Protokoll). Bis Version 0.3.0 waren sie vorzeichenlos, und `43030` hatte den Faktor 0,1. Bestehende Instanzen werden beim ersten Start einmalig korrigiert, sofern die Zeile nicht von Hand geändert wurde. Die IDs bleiben gleich.
- `43022` (Batterieleistung) ist ein Betrag ohne Vorzeichen. Die Richtung ergibt sich aus dem Vorzeichen von `43021` (Batteriestrom) oder aus der Vorlagenzeile `35214` _Battery power signed_ (Register 5214, neuere Firmware), die die Richtung angibt.
- `43023` (Batteriestand) ist der nutzbare Stand zwischen minimalem und maximalem SoC; der eigene Stand der Batterie ist `40744` (Einheit 2). Beide stimmen `40744 ≈ min SoC + 43023 × (max SoC − min SoC) / 100` überein, solange der Stand innerhalb des Fensters liegt.
- **Antworten, die nur aus Nullen bestehen, sind Lesefehler.** Der WiNet-S2 antwortet auf eine Abfrage der Batterie (Einheit 2) manchmal mit der richtigen Länge, aber nur mit 0-Wörtern: SoC 0 %, Spannung 0 V, Summen 0 kWh und eine leere Softwareversion für eine Runde (etwa dreimal am Tag an der Referenzinstallation, während `43023` 86,8 % anzeigte). Ab Version 0.6.1 wird eine solche Antwort eines Eingangsregister-Blocks mit mindestens 4 Registern zurückgehalten: Die Zustände behalten ihren letzten Wert, die Anfrage wird in `info.groups.<group>.errorsToday` mit dem Text in `lastError` gezählt und im Log erscheint eine Infozeile. Nur die dritte reine Null-Antwort in Folge wird übernommen (ein Block, der tatsächlich 0 ist, z. B. PV-Werte in der Nacht, wird einmal um zwei Runden verzögert). Ebenso wird eine Zahl außerhalb von min … max ihrer Zeile - oder außerhalb von 0 … 100 bei der Einheit `%`, wenn die Zeile keine eigenen Grenzen hat - nur veröffentlicht, wenn sie dreimal in Folge auftritt. Die Anzahl lässt sich mit der Instanzeinstellung `plausibilityConfirm` ändern (`0` oder `1` = Haken entfernen).

## Tests

```
npm test                                         # package check + unit tests (incl. simulated WiNet-S2)
IOB_CONTROLLER=latest npm run test:integration
npm run lint
```

`test/fakeWinet.js` simuliert den WiNet-S2: ein gemeinsamer Bus, Latenz und Befehlsintervall pro Einheit, verschluckte Anfragen, verspätete Antworten, Totalausfall und Verbindungsabbruch.

## Warenzeichen

Sungrow, WiNet und iSolarCloud sind Marken der Sungrow Power Supply Co., Ltd. Dieser Adapter ist ein unabhängiges Projekt und weder mit Sungrow verbunden noch von Sungrow unterstützt.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- README: note for SG users whose statistics (history, InfluxDB/SQL, SourceAnalytix) were attached to the old total
  yield `35004` – the value is now in `35144`. Thanks to Alex1808 for the hint.
### 0.7.2 (2026-12-04)

- **Log – ticked but not polled registers are named:** ticked registers that are not polled for the detected
  device are now named with the reason, one info line per reason with address and name as in the register table
  (e.g. `Ticked but not polled - not in the SG protocol (hybrid inverters only): 43034 …`). Logged once after the
  start and again only when the set changes. Suggested by Alex1808 in the forum, thanks!

### 0.7.1 (2026-12-03)

- **Bugfix – SG string inverters no longer poll hybrid registers:** a detected SG string inverter (e.g. the
  SG8.0RT of forum thread 85867) does not have the hybrid registers (43000 ff. / FC4 13028–13046) and answered
  them with *illegal data address* (Modbus exception 2), which left the live and energy groups without data. The
  poll now follows the detected device: registers the device does not have are skipped, the stored register
  tables are not changed, and nothing is skipped while the device is not yet detected. Registers an SG inverter
  really has (incl. the four below) stay polled.
- **More SG string-inverter registers (read only):** four registers from a field report of an SG8.0RT
  (WiNet-S, forum thread 85867) – total running time (5006), detailed work state 2 (5081), daily running
  time (5113) and the DC bus voltage (5147). They are offered to the SG string-inverter families
  (SG-RS/RT and SG-CX/KTL) because they belong to the SG protocol, not just to the SG8.0RT; unticked by
  default (opt-in). The remaining values from the report (daily/total yield, temperature, MPPT, phase
  voltages, reactive power, power factor, grid frequency) are already covered by existing rows.

### 0.7.0 (2026-11-29)

- **Device detection:** the device type code (register 5000) names model and family (SH-T, SH-RT, SH-RS, MG-RL,
  older SH…K, SG-RS/RT, SG-CX/KTL; 232 codes), plus battery (at the inverter / Sungrow SBH/SBR at unit 2), smart
  meter, wallbox and EMS mode – a few reads once per start, shown in the new section *Device* (tab *Overview*) and
  in `info.device.*`.
- **Register offer per device:** *Apply proposal* ticks only the registers the device supports (hybrid protocol
  V1.1.11, SG protocol V1.1.85) and whose accessory is there; registers that do not fit are greyed with the reason
  on the tab *Registers* and can still be ticked. Family and accessories can be chosen by hand – the choice is
  saved, never replaced by the adapter, and a difference to the detection is shown.
- **Write lock:** writing (released registers, battery control, wallbox EMS) only when the family supports the
  register; SG, older SH…K and unknown devices are never written; MG5-10RL without forced charging. Clear log and
  write-log entries.
- **SG string inverters (read only):** 17 new template rows (template v9) – total active power 5031, meter 5083 ff.,
  load 5091, feed-in/import energies 5093–5099, total yield 5144 (0.1 kWh; 5004 counts in 1 kWh on SG), grid
  frequency 5148, phase currents, work state, insulation resistance. Cards and overview tiles use the SG addresses.
- **"No value" answers** (0xFFFF / 0x7FFF / 0xFFFFFFFF / 0x7FFFFFFF) become `null` instead of e.g. 6553.5 V
  (setting `noValueAsNull`, default on).
- Setup wizard: shows the detected family and uses the same proposal.
- First start after the update (no detection stored yet, family "automatic"): a write command that comes before
  the detection waits for it (at most 60 s) instead of being rejected.
- Title and description no longer limited to WiNet-S2/hybrid inverters: "Sungrow local" – Sungrow inverters
  locally via Modbus TCP (11 languages). The Modbus IP whitelist hint only for the WiNet-S2 (the WiNet-S has none).

### 0.6.1 (2026-11-25)

- **All-zero answers of the battery are no longer published as values.** The WiNet-S2 sometimes answers the
  battery block (unit 2) with the right length but only 0 words – SoC `40744` 0 % while `43023` showed 86.8 %;
  at the reference installation 52 times in 16 days, mostly not near a timeout. Scripts that switch on the
  SoC reacted to it. An all-zero answer of an input-register block (from 4 registers) is now held back as a read
  error (old values stay, `errorsToday`/`lastError`, info log) and only taken over the third time in a row.
- A value outside min … max of its row (or outside 0 … 100 for `%`) is published only the third time in a row.
- Setting `plausibilityConfirm` (default 3, `0`/`1` = off); test of the simulated WiNet with all-zero answers.

### 0.6.0 (2026-11-14)

- **Review fixes (Bluefox, forum thread 85824):** async work that is not awaited (setState from poller events,
  restoring rejected commands, reconnects) can no longer end in an unhandled promise rejection – js-controller
  restarted the instance on those, e.g. while the adapter stopped. Errors are logged on debug level while stopping,
  otherwise as error at most once per task and minute; a failing start is logged and restarts the instance.
  eslint `no-floating-promises` guards the adapter code.
- **Review fixes:** unticked registers, legacy IDs and diagnostics of inactive groups are no longer deleted when
  they have custom settings (history, InfluxDB, SQL): the object stays, marked `native.orphaned`, with a warning.
- **Skip unchanged writes** (default on) and **write counters per register** with a warning above N commands a day.
- Value tables of hex codes (0x55/0xAA/0xBB/0xCC/0xA0–0xA3) show the code.
- README: evcc reads the values through simple-api or MQTT instead of a second Modbus client.
- **Experimental, off by default:** battery control (`control.battery.*`: normal/hold/charge with time limit and
  return to normal) and the Sungrow wallbox (template v8: readings via the WiNet forwarding, EMS registers
  33539–33549 locked behind an own switch; time format of the 32-bit times not clarified).

### 0.5.1 (2026-11-12)

- **Value tables in all 11 languages:** the operating state (43000) and the output type (35002) of the template
  are translated like the control registers (type codes and model names stay as they are). `common.states` only
  takes plain texts, so the translation goes by the raw value: the objects carry the system language, the cards
  of the device manager and the overview tiles show the texts (e.g. EMS mode, operating state) in the language.
  Own texts in the `states` column are never replaced.
- Wording of some card texts (de: battery state of health, pl: feed-in to the grid, uk/ru: idle).

### 0.5.0 (2026-11-12)

- **English names of the default poll groups:** `akku` → `battery`, `energie` → `energy`, `steuerung` → `control`
  (`live` and `info` stay). The group name is part of the diagnostic IDs (`info.groups.<group>.*`). Existing
  instances are migrated once on the first start (template version 7): the groups and the register rows of these
  groups are renamed, the objects `info.groups.akku/energie/steuerung.*` move to the new names with their values
  (counters go on), custom settings (history/sql/influxdb with `aliasId` = old ID) and rooms/functions; the old
  objects are deleted. Groups you named yourself are not touched; if a group with the new name exists already, the
  old group keeps its name (warning in the log). **Switch scripts and visualisations that use
  `info.groups.akku`, `info.groups.energie` or `info.groups.steuerung`** (the log lists them). Register IDs do not
  change. The vis templates use the new IDs.
- English default descriptions of the poll groups (they are part of the channel names). Existing descriptions are
  only replaced while they are still the German default text of earlier versions.
- State IDs no longer contain commas (`,` is in the forbidden characters of the js-controller). No default or
  template register has a comma in its name; objects of an own register with a comma move to the new ID like in
  0.4.3.
- Device manager support (`@iobroker/dm-utils`): read-only cards for the running operation. Directly on the card:
  *Inverter* PV power, PV yield today and total, backup output power; *Battery* (if a battery register is
  configured) state of charge (card status), power and voltage, manufacturer and model from the BMS (software
  version 40721 of unit 2 + capacity 43039, e.g. Sungrow SBH400; nothing is guessed for other batteries);
  *Grid meter* (if 35601 is configured) grid power, import and feed-in today and total. Live direction indicators
  (battery: sign of 43021 / 35214, + discharging, − charging; grid: 35601, + import, − feed-in) and the fault
  indicator (43052) on the inverter with the tooltip "No fault" / "Fault: …". A value whose register is not ticked is left out. The control dialog of a
  card shows more (AC output, house consumption, temperatures, health, backup reserve, min./max. SoC, EMS mode if
  polled). No actions, no configuration and no writing from the cards.
- README: link to the manufacturer and its product overview.

### 0.4.3 (2026-10-25)

- State IDs only contain the characters recommended by ioBroker (`[A-Za-z0-9_,-]`): other characters of the
  name column (e.g. `/`) become `_`, umlauts are transliterated. Affected defaults:
  `holdingRegisters.1.53051_Charge_discharge_command`, `53052_Charge_discharge_power`,
  `70230_Manual_Scanning_-_ON_OFF`, `72535_Zustand_Netzanschluss_-_ON_OFF`. Existing objects are migrated on the
  first start: custom settings (history/sql/influxdb with `aliasId` = old ID, so the recorded data goes on), the
  last value and the rooms/functions move to the new ID, the old object is deleted. **Switch scripts and
  visualisations to the new IDs** (the log lists them).
- The role `level.mode` of older configurations (not in the ioBroker role list) becomes `level` (template v6).
- vis template *Akku*: register 53051 is labelled "Zwangsbefehl (nur im Zwangsmodus)" - it only acts in the EMS
  forced mode.
- Poller: no variable named `wait` (repository checker W5051); the pause between requests stays on the adapter
  timers, because stopping must end it immediately.

### 0.4.2 (2026-10-25)

- When stopping, the connection is closed without waiting (no plain timer during shutdown).
- Admin: sizes for large screens in the tab *Tools*; Dutch text completed.
- README: formula of the house consumption tile (AC output 43034 + grid).

### 0.4.1 (2026-10-25)

- Register objects are created without a default value: before the first read there is no state
  (previously 0 with ack=true, so scripts could react on e.g. SoC 0 % at adapter start). The default value
  is removed from existing objects; IDs, custom settings and values stay.
- Debug log line for every incoming command.
- Tests: the EMS command test waits until the adapter is ready (was flaky on slow Windows CI runners).

### 0.4.0 (2026-10-25)

- New configuration page with React components (admin >= 8.2): overview with traffic lights and live tiles,
  register catalog by topic with search, drag & drop into poll groups and a live bus load per group and in
  total (from the real block building, with the reason for every extra request), own registers in any address
  notation with test read, setup wizard (connection test, model detection, profile), tab *Control*, tab
  *Tools* with conversion helper and diagnostics, tab *Expert* with the plain tables.
- Register catalog: 187 further known registers (109 input, 78 holding: Sungrow protocol V1.1.11, register list
  of the reference installation, Home Assistant integration by mkaiser), every register with a name and a
  description in 11 languages; object names are translated as long as the description column is unchanged.
- Writing is released per holding register (`allowWrite`); a write to a register that is not released is
  rejected and the device value restored. Existing installations keep their ticked registers writable
  (template version 3). New option: reject values outside the range instead of only warning.
- Write log `info.write.log` (last 25 write commands with result).
- A too short answer (fewer registers than requested) discards the whole block and counts as an answer, not as a
  connection error.
- Messages for the admin: `probe` (test read, FC3/FC4 only), `wizardTest`, `analyse`.
- Value tables of writable registers (EMS mode, charge/discharge command, backup, load control, forced charging,
  on/off switches – 24 registers) in 11 languages: the states appear as a selection in admin/vis/apps, the tab
  *Control* offers them as a menu with a short explanation per mode and writes only after a confirmation. With
  "reject" a value outside the table is not written (template version 4 adds missing tables; own texts stay).
- Uniform register names (one term per quantity; "(from inverter)" / "(from BMS)" / "(from meter)" where the same
  quantity comes from two sources; pairs are shown next to each other). IDs do not change; object names follow the
  catalog as long as the description column still holds a former default text.
- Nearly constant values (nominal power, battery health, battery capacity, installed PV power, battery net capacity,
  rated load power) are read in the group `info` (hourly); existing instances move them once if the row still has the
  default group (template version 5).
- Read test of every template register on an SH20T behind a WiNet-S2: 67 addresses are rejected there ("illegal data
  address") and are marked in the catalog; the log explains a request that fails for this reason.
- Fix: battery direction. A positive battery current (43021) means **discharging** (verified with 4 days of history
  and raw reads); the overview and the vis templates showed it inverted. House consumption = AC output (43034) +
  meter (35601); a result clearly below zero (a generator the inverter does not measure) is shown as
  "not balanceable" instead of 0 W.

### 0.3.0 (2026-10-24)

- Register template: 100 further known registers (74 input, 26 holding) from the Home Assistant integration by
  mkaiser (MIT) and the register list of the reference installation, unticked in the register tables; existing
  installations get them once on the first start (one restart). Nothing that was read before changes.
- New column *Read* (tick) and *Source / note*; readable data type names, factor choice with examples.
- New tab *Conversion helper*: addresses in all notations (Sungrow document from 1, protocol address from 0 as in
  register lists / Home Assistant / evcc / ioBroker.modbus without aliases, column of this adapter, 6-digit
  Modicon) with automatic detection where unambiguous, the known register at the address and its off-by-one
  neighbours, interpretations of raw words, warnings, single test read (read only).
- New poll group `info` (3600 s) for device information; diagnostics only for groups that read registers.
- Hint in the log when the first value of a register is implausible for its unit.
- Fix: the round duration after a reconnect no longer contains the time without connection (was 26 640 904 ms
  after a night without gateway).
- Fix: no more warning "setTimeout called, but adapter is shutting down" when the instance stops.
- Fix: `43008` load power is signed (`int32sw`), phase currents `43031`–`43033` are signed (`int16be`), `43030`
  grid state is unscaled (factor 1). Existing instances get the correction once (template version 2) unless
  the row was edited.

### 0.2.1 (2026-10-23)

- First public release (functionally the same as 0.2.0): published on GitHub and npm.
- Default register tables in English (object names and plain texts), no default room.
- Control registers with plain text use the role `level` (`level.mode` is not a valid role).
- Admin UI translated into all languages.
- Every level of the state IDs exists as an object: a folder per register type and a device per Modbus unit
  (`inputRegisters.1`, `inputRegisters.2`, …); the state IDs are unchanged.

Older entries (versions before the first public release) are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Immanuel <github@freitag.online>

Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated
documentation files (the "Software"), to deal in the Software without restriction, including without limitation
the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and
to permit persons to whom the Software is furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all copies or substantial portions of
the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO
THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF
CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS
IN THE SOFTWARE.