---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.nmea/README.md
title: ioBroker.nmea
hash: Up/u3aKNAJVf9LJWRwlDDk2CwbYDQwaB+CVVNnLd5r4=
---
![Logo](../../../en/adapterref/iobroker.nmea/admin/nmea.png)

# ioBroker.nmea

Dieser Adapter ermöglicht die Verbindung von ioBroker mit dem NMEA-2000 Yachtbus.

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Um diesen Adapter zu verwenden, benötigen Sie eine Hardware, die den NMEA-2000-Bus lesen und in ein serielles Signal umwandeln kann:

- [Actisense NGT-1 (USB)](https://actisense.com/products/ngt-1-nmea-2000-to-pc-interface/)
- [Actisense NGX1-USB (USB)](https://actisense.com/products/nmea-2000-gateway-ngx-1/)
- oder [Raspberry Pi mit PiCAN-M](https://www.skpang.co.uk/collections/hats/products/copy-of-pican-m-with-can-bus-micro-c-and-rs422-connector-no-smps)
- [Yachtgeräte YDWG-02/03](https://www.yachtd.com/products/wifi_gateway.html)
- [Yachtgeräte YDEN-02/03](https://www.yachtd.com/products/ethernet_gateway.html)
- oder einen [Orca Core](https://getorca.com/orca-core), über das Netzwerk und nur zum Lesen, siehe [unten](#orca-core)

PiCAN-M ist mit Raspberry Pi 4 und [5](https://copperhilltech.com/blog/testing-pican-can-bus-hats-with-the-raspberry-pi-5/) kompatibel.

![Widgets](../../../en/adapterref/iobroker.nmea/img/widgetExamples.png)

Das Widget „NMEA Complex“ wird viermal in einer vis-2-Ansicht angezeigt, wobei jede Instanz eine Anzeige enthält: Wind, Kompass, Ruder und Autopilot.

![Vis-2-Widgets: Wind, Kompass, Ruder, Autopilot](../../../en/adapterref/iobroker.nmea/img/vis2-widget-instruments.png)

[YouTube-Erklärung](https://youtu.be/flp_-mypbRU?si=k0lp95OukQ88LBxj)

## So verwenden Sie es auf Raspberry Pi mit PiCAN-M

Das PiCAN M ist eine kompakte Erweiterungsplatine für den Raspberry Pi 3/4. Sie ermöglicht den Anschluss von NMEA2000- und NMEA0183-Netzwerken an einen Raspberry Pi. Die Platine kann über eine externe 12-V-Quelle mit Strom versorgt werden. Alternativ bietet sie die Möglichkeit, den Raspberry Pi in Verbindung mit dem PiCAN-M-Board direkt über den NMEA2000-Bus mit Strom zu versorgen.

**Der PiCAN-M verfügt nicht über einen ausreichenden Verpolungsschutz für die 12-V-Versorgungsspannung. Bei externem Betrieb mit 12 V muss daher eine 1-A-Sicherung in die Stromversorgungsleitung eingebaut werden.**

Aufgrund des hohen Strombedarfs des Raspberry Pi empfehlen wir, ihn über eine externe Stromquelle (mindestens 3 A) mit Strom zu versorgen. Die Stromversorgung über NMEA2000 und USB kann problemlos parallel erfolgen.

### Installation

Weitere Einzelheiten finden Sie in Kapitel 3 des [PiCAN-M-Benutzerhandbuchs](img/pican-m_UGB_10.pdf) , hier jedoch eine kurze Zusammenfassung:

Datei bearbeiten `/boot/config.txt` (mit `sudo nano /boot/config.txt`) und fügen Sie die folgenden Zeilen am Ende der Datei hinzu:

```
enable_uart=1
dtparam=i2c_arm=on
dtparam=spi=on
dtoverlay=mcp2515-can0,oscillator=16000000,interrupt=25 
```

Ausgaben auf der UART-Konsole deaktivieren:

- Starten Sie in der Befehlszeile `sudo raspi-config`
- gehe zu `3 Interface Options`
- geh ot `I5 Serial Port`
- Deaktivieren `shell accessible over serial` Und `serial port hardware enabled`
- Ausgang `raspi-config` und Neustart

Installieren Sie can-utils

```shell
sudo apt-get install can-utils
```

## Actisense NGT-1

Actisense NGT-1 ist unter Windows und Linux ohne zusätzliche Treiber sichtbar. Es wird als serielle Schnittstelle „COMn“ (Windows) bzw. ttyN (unter Linux) erkannt.

## YDEN, YDWG

Aktivieren Sie Server N2 mit TCP-Protokoll und bidirektionalem Modus.

![YDWG](../../../en/adapterref/iobroker.nmea/img/yacht-devices.png)

UDP wäre auch eine Möglichkeit, aber da das Gateway die Daten kontinuierlich in das Netzwerk sendet, könnte der Bus überlastet werden.

## Orca Core

Der Adapter liest einen Orca Core über das Netzwerk auf eine von zwei Arten:

- als einzige Quelle: wählen Sie _Orca Core_ als Hardwaretyp;
- neben einem Gateway: aktivieren Sie _Auch einen Orca Core lesen_. Das Gateway hat Vorrang, und vom Orca Core kommt nur das, was das Gateway nicht innerhalb von 10 Sekunden liefert: ein einzelner Wert, ein Schiff oder alles, wenn das Gateway ausfällt.

Der Orca Core muss sich im selben Netzwerk wie ioBroker befinden. Ohne eine Adresse in den Einstellungen sucht der Adapter danach (mDNS); wird er nicht gefunden, z. B. in einem anderen Subnetz, geben Sie seine IP-Adresse ein. Der Datenpunkt `info.orcaCore` zeigt an, ob er verbunden ist.

Folgende Daten werden verwendet: Position, Satelliten, Kurs und Geschwindigkeit über Grund, Steuerkurs, Missweisung, Drehgeschwindigkeit, Krängung und Stampfen, Wind, Tiefe, Geschwindigkeit durch das Wasser, Wassertemperatur, Ruder, Batterien, Datum und Uhrzeit, Strecke zum Wegpunkt sowie die AIS-Ziele mit ihren Details. Sie landen in denselben Datenpunkten wie die eines Gateways, sodass die Widgets, der Ankeralarm und der Kartenplotter von marine-nav auch mit ihnen funktionieren. Liefern mehrere Geräte denselben Wert, wird der vom Orca Core berechnete übernommen.

- **Der Adapter liest nur.** Der Autopilot, der Medienplayer und die eigenen Werte für den Bus (Seite "Simulieren") benötigen ein Gateway.
- **Vor Anker** kann der Orca Core seine Position halten, obwohl sich das Boot bewegt, bis es etwa 10 m entfernt ist. Der Ankeralarm schlägt dann später an: Bevorzugen Sie die Position eines Gateways oder eine zusätzliche Position.
- Orca veröffentlicht keine Schnittstelle. Sie ist aus den Projekten [signalk-orca-core](https://github.com/trondhindenes/signalk-orca-core) von Trond Hindenes und [OrcaCore2-AnchorWatch](https://github.com/tvangaalen/OrcaCore2-AnchorWatch) von tvangaalen bekannt, und ein Update des Orca Core kann sie ändern. Werte, die der Adapter nicht kennt, stehen im Log mit der Stufe `debug`.

## Todo

- Kodierungscode
- AIS
- Finden Sie heraus, warum Daten von Adresse 100 gesendet wurden
- Integration von [iKonvert NMEA 2000](https://digitalyachtamerica.com/product/ikonvert-usb/)
- Integration von [Shipmodul MiniPlex-3-N2K](https://www.shipmodul.com/products.html)

## Datensimulation

Sie können die Daten externer Sensoren an den NMEA2000-Bus anschließen. Tatsächlich können Sie aber nur Umgebungsdaten wie Temperatur, Luftfeuchtigkeit und Druck simulieren.

Mit der Flagge `Combined environment` Sie können die PGN-Nummer definieren, die für Temperatur, Luftfeuchtigkeit und Druck verwendet wird:

- Wenn Sie die Markierung deaktivieren `Combined environment` Für die Temperatur wird PGN 130314, für die Luftfeuchtigkeit PGN 130313 und für den Druck PGN 130314 verwendet.
- Wenn Sie die Flagge auswählen `Combined environment` Daher werden alle drei Werte in PGN 130311 zusammen mit anderen möglichen Umweltwerten gesendet.

## Zeitzone

Es besteht die Möglichkeit, die Zeitzone anhand der GPS-Koordinaten einzustellen. Dazu muss die entsprechende Option in den Adaptereinstellungen aktiviert und zugelassen werden. `iobroker` Benutzer die Befehlsausführung: `sudo visudo`

```
iobroker ALL=(ALL) timedatectl set-timezone
```

## Autopilot

Tatsächlich wird nur ein Autopilot unterstützt: Raymarine.

Die Entwicklung von Simrad/navico/B\&G ist noch nicht abgeschlossen.

### Ist es eingeschaltet?

`autoPilot.available` ist `true`, solange der Autopilot sendet und lenken kann. Der Kompass eines Raymarine Evolution Autopiloten bezieht seinen Strom vom Bus und läuft mit "Standby" weiter, während der Antrieb ausgeschaltet ist. nmea erkennt dies am Ruderwinkel, der dann fehlt. Solange der Bus still ist, behält der Datenpunkt seinen letzten Wert.

### Winddatumsanzeige

Bei Raymarine-Geräten, die das „Pilot Wind Datum“ (PGN 65345) veröffentlichen, speichert der Adapter den Rohwinkel in Radiant unter `seatalkPilotWindDatum.windDatum` (Dies ist der Standardwert, den der Autopilot beim Ändern des Windwinkels zurückliest, daher muss er im Bogenmaß angegeben werden).

Zusätzlich gibt es einen schreibgeschützten Komfortzustand `seatalkPilotWindDatum.windDatumDisplay` wird erstellt. Es zeigt den Winkel genau so an wie der Raymarine-Pilotenkopf:

- `0…180°` → Steuerbord, `180…360°` → Hafen,
- jeweils als ein `≤180°` Wert plus ein sprachabhängiger Seitenbuchstabe (z. B. ein Datum von `230°` wird angezeigt als `130°P` auf Englisch und `130°B` (auf Deutsch). `0°` (direkt voraus) und `180°` (tot achtern) ohne Begleitschreiben.

Verwenden `windDatumDisplay` zur Visualisierung und `windDatum` für Berechnungen/Automatisierung.

## Webkomponenten

Neben den vis-2-Widgets und den Geräte-Widgets bietet der Adapter Web-Komponenten für Aura und andere Hosts an (`common.webComponents`, `admin/webcomponents/`). Jede davon ist ein einzelnes Modul und zeigt dasselbe wie das zugehörige native Widget.
Der Kartenplotter befindet sich im Adapter [marine-nav](https://github.com/ioSofting/ioBroker.marine-nav), der das Boot von nmea anzeigt:

| Etikett                    | Shows                                                                                                                | Einstellungen                                                                       |
| -------------------------- | -------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------- |
| `iob-nmea-wind`            | Windinstrumente: scheinbarer und wahrer Wind, Kurs, COG, Strömung und Drift, AWS, TWS, STW, SOG                      | Beispiel: Winddrehungsverlauf, Amwindzone, Geschwindigkeitseinheit, Segeltrimm      |
| `iob-nmea-history-chart`   | Live-Diagramm eines Zustands mit Min-/Avg-/Max-Linien, gefüllt aus der Standard-Verlaufsinstanz                      | Zustand, Beschriftung, Einheit, Zeitfenster, Y-Achse, Linien, Dezimalstellen, Farbe |
| `iob-nmea-autopilot`       | Autopilotmodus, Kurs fixiert, Seitenruder und die Tasten zum Steuern (größere Änderungen erfordern eine Bestätigung) | Beispiel: AWA, Ruderstange                                                          |
| `iob-nmea-ais-radar`       | AIS-Ziele rund um das eigene Boot auf einer Seekarte, mit Spuren und COG-Vektoren                                    | Instanz, Bereich, ausblenden nach, Vektoren, Kurs nach oben, eigene MMSI            |
| `iob-nmea-anchor-position` | Anker, Boot, Schwenkkreis, Kurs und Ankeralarm auf einer Karte; im Dialog werden Anker und Alarm eingestellt.        | Beispiele: Anker-/Bootsposition, Kettenlänge, Tiefe beim Absetzen, Kartenstil       |
| `iob-nmea-instrument`      | Bis zu vier Werte wie bei einem Schiffsinstrument, jeweils einer nach dem anderen                                    | pro Wert: Bundesstaat, Name, Einheit, Ziffern, Farbe, Pluszeichen, Blinken ändern   |
| `iob-nmea-compass`         | Kompass mit Kurs über Grund, wahrer Windrichtung und Ruder (das "Navigationsfenster" des vis-2-Widgets "Komplex")    | zum Beispiel Ruder                                                                  |
| `iob-nmea-rudder`          | Ruderwinkelanzeige mit Zoomfunktion für kleine Winkel (das Fenster „Ruder“ des vis-2-Widgets „Complex“)              | Instanz, voller Bereich, Zoomschwelle, Hysterese                                    |

Die Quellen sind in `src-webcomponents/`; `npm run build:wc` baut sie.

## Verwendete Datenpunkte

admin fragt jede Instanz mit der Nachricht `getStateUsages` ab, welche Datenpunkte sie verwendet, und zeigt sie im Objektbrowser (Reiter "Verwendung") sowie vor dem Löschen eines Objekts an. nmea nennt die fremden Datenpunkte in seinen Einstellungen: die Quellen der Simulation (lesend; nicht aktiv, solange die Simulation aus ist), die Hilfsposition des Ankeralarms (lesend, ihre Änderung wird gegen den Alarmradius geprüft) und die Kettenlänge des Ankerwächters (lesend, ihre Änderung protokolliert das Ausbringen und die Position auf Grund; auf 0 gesetzt, wenn sich das Boot mit ausgebrachter Kette bewegt).

## Das eigene Boot im AIS

Der eigene AIS-Transponder ist ebenfalls auf dem Bus und meldet das Boot wie jedes andere Schiff. nmea erkennt ihn und ignoriert seine Meldungen: Das Boot ist kein AIS-Ziel, weder in den Objekten noch auf der Karte, im Radar oder in Signal K. Erscheint es dennoch, tragen Sie seine MMSI in die Einstellungen ein.

Der Name, die MMSI und das Rufzeichen des Bootes stehen in `info.boatName`, `info.mmsi` und `info.callSign`: aus den Einstellungen oder, wenn ein Feld dort leer ist, aus dem Transponder. Der Kartenplotter von marine-nav zeigt den Namen über seinen Instrumenten an, und Signal K gibt sie an andere Programme weiter.

Was das Boot ist, kommt ebenfalls von dort:

| Zustand                    | Inhalt                                                                                                                                                                                               |
| -------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.boatType`            | `sail` oder `motor`                                                                                                                                                                                  |
| `info.catamaran`           | `true` für Boote mit zwei Rümpfen, bei Segel- oder Motorbooten. Wenn die Einstellungen es nicht angeben: AIS kennt keine Katamarane, aber eine Yacht, die fast halb so breit wie lang ist, ist einer |
| `info.length`, `info.beam` | M                                                                                                                                                                                                    |
| `info.draft`               | m. Nur Transponder der Klasse A senden ihn, daher muss er meist in den Einstellungen eingetragen werden                                                                                              |

Ein unbekannter Wert wird als `null` angezeigt.

## Ersatzwerte

Fällt unterwegs ein Sensor aus oder ist das Gateway gar nicht erreichbar, kann nmea mit Werten von anderer Stelle weiterarbeiten: dem Wind eines Wetterdienstes, der Position, dem Kurs und der Geschwindigkeit eines zweiten GPS und so weiter. Schalten Sie dies in den Einstellungen auf dem Reiter "Ersatzwerte" ein und tragen Sie ein, woher die Werte kommen. Hat ein Wert mehrere Quellen, wird die erste mit einem aktuellen Wert verwendet.

| Wert                           | Zustand                      | Ohne eigene Quelle                                           |
| ------------------------------ | ---------------------------- | ------------------------------------------------------------ |
| Scheinbare Windgeschwindigkeit | `windData.windSpeedApparent` | aus dem wahren Wind berechnet                                |
| Scheinbarer Windwinkel         | `windData.windAngleApparent` | aus dem wahren Wind berechnet                                |
| Wahre Windgeschwindigkeit      | `windData.windSpeedTrue`     | aus dem scheinbaren Wind berechnet                           |
| Wahre Windrichtung             | `windData.windDirectionTrue` | aus dem scheinbaren Wind berechnet                           |
| Kurs (rechtweisend)            | `vesselHeading.headingTrue`  | Kompass des Autopiloten, sonst der Kurs über Grund ab 1,5 kn |
| Kurs über Grund                | `cogSogRapidUpdate.cogTrue`  | Kurs, ab 1,5 kn durchs Wasser                                |
| Geschwindigkeit über Grund     | `cogSogRapidUpdate.sog`      | Geschwindigkeit durchs Wasser                                |
| Geschwindigkeit durchs Wasser  | `speed.speedWaterReferenced` | Geschwindigkeit über Grund                                   |
| Wassertiefe                    | `waterDepth.waterDepthTrue`  | keiner                                                       |
| Position                       | `gnssPositionData.*`         | Hilfsposition des Ankeralarms                                |

Ein Windmesser an Bord, z. B. eine Wetterstation, misst den scheinbaren Wind: Tragen Sie ihn als "Scheinbare Windgeschwindigkeit" und "Scheinbarer Windwinkel" ein (vom Bug aus: 0° ist voraus, Backbord ist negativ oder über 180°). Ein Wetterdienst kennt den wahren Wind. nmea berechnet den jeweils anderen mit Kurs und Geschwindigkeit des Bootes. Sind beide vorhanden, wird der an Bord gemessene Wind verwendet, und der Wetterdienst nur, solange der Windmesser keinen aktuellen Wert hat. Ohne Kurs lässt sich die wahre Windrichtung nicht berechnen und stammt weiterhin vom Wetterdienst.

Werte ohne eigene Quelle werden nur auf einem Boot ersetzt, das den Sensor zuvor bereits hatte.

- Ein Wert wird ersetzt, wenn der Bus ihn 10 Sekunden lang nicht geliefert hat (einstellbar), und der gemessene Wert wird wieder verwendet, sobald er zurück ist.
- Die Ersatzwerte werden in dieselben Datenpunkte geschrieben wie die gemessenen Werte, mit der Qualität `0x40` (Ersatzwert einer Instanz). So zeigt jede Visualisierung sie an. Die Web-Komponenten für Wind, Kompass und einzelne Werte sowie der Kartenplotter von marine-nav kennzeichnen sie mit `≈`.
- Ein Wert einer Quelle wird 5 Minuten lang verwendet, der des wahren Windes 2 Stunden, weil ein Wetterdienst ihn nur selten aktualisiert. Die Dauer lässt sich für jede Quelle einstellen. Die Einheit einer Geschwindigkeit stammt aus dem Datenpunkt oder aus den Einstellungen (kn, m/s, km/h, mph, bft).
- Die Einstellungen zeigen unter jedem Datenpunkt seinen aktuellen Wert und wie lange er zuletzt aktualisiert wurde. Ein falscher Datenpunkt oder einer, der zu alt ist, um verwendet zu werden, fällt sofort auf.
- Gibt es keinen Ersatzwert, wird der Datenpunkt `null` mit der Qualität `0x82` (Sensor nicht verbunden). Nur die zuletzt bekannte Position bleibt erhalten.
- `substitute.active` zeigt an, ob ein Ersatzwert verwendet wird, und `substitute.values` listet alle fehlenden Werte mit ihrer Quelle und seit wann sie fehlen auf.
- Ersatzwerte werden niemals an den Bus oder an den Signal-K-Server gesendet, und der Autopilot steuert nicht anhand dieser Werte.

**Der Wind eines Wetterdienstes ist eine Vorhersage für das Gebiet und keine Messung am Boot. Böen und lokale Effekte fehlen.**

## Systemzustand

admin (8.4 oder neuer) fragt jede Instanz mit der Nachricht `getHealth` ab, was nicht stimmt, was nur der Adapter weiß, und zeigt es auf seiner Seite "Health" an; ein Fehler wird außerdem als ioBroker-Benachrichtigung gemeldet. Dass der Bus nicht verbunden ist oder ein Datenpunkt der Einstellungen nicht existiert, erkennt admin selbst. nmea meldet:

| Überprüfen           | Schwere | Wann                                                                                                                                                                                                                                 | Was zu tun                                                                                                          |
| -------------------- | ------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------- |
| `anchorPosition`     | Fehler  | die Hilfsposition des Ankeralarms ist keine Position, hat Längen- und Breitengrad in der falschen Reihenfolge oder ist mehr als 1 km von der Position auf dem Bus entfernt                                                           | wählen Sie einen Datenpunkt, der `latitude;longitude` liefert, oder keinen, um die Position des Busses zu verwenden |
| `anchorNotification` | Fehler  | die Instanz, die den Ankeralarm sendet, existiert nicht oder ist ausgeschaltet                                                                                                                                                       | schalten Sie sie ein oder wählen Sie eine andere                                                                    |
| `tankCapacity`       | Warnung | der Füllstand eines Tanks kommt in Litern, aber seine Kapazität ist nicht eingestellt: ein falscher Füllstand wird an den Bus gesendet                                                                                               | geben Sie die Kapazität in der Simulation ein                                                                       |
| `sensorFailed`       | Warnung | der Bus ist verbunden, liefert aber keinen Wert mehr, und ein Ersatzwert wird seit mehr als einer Minute verwendet                                                                                                                   | prüfen Sie den Sensor und sein Kabel                                                                                |
| `substituteSource`   | Warnung | eine Quelle der Ersatzwerte konnte nicht helfen: sie hat keinen brauchbaren Wert, eine unbekannte Geschwindigkeitseinheit, wurde seit einem Tag nicht aktualisiert oder ihre Position ist mehr als 1 km von der auf dem Bus entfernt | wählen Sie einen anderen Datenpunkt oder dessen Einheit                                                             |

Aus einem Skript: `sendTo('nmea.0', 'getHealth', {}, findings => log(JSON.stringify(findings)));`

## Danksagungen

NMEA 2000-Dekodierung durch [canboatjs](https://github.com/canboat/canboatjs) unter Verwendung der [CANboat](https://github.com/canboat/canboat) PGN-Datenbank (Apache-Lizenz 2.0).

<!--
	### **WORK IN PROGRESS**
-->

## Changelog
### **WORK IN PROGRESS**
- (@ioSofting) The data can be read from an Orca Core over the network, instead of a gateway or beside it for everything that the gateway does not deliver
- (@ioSofting) Substitute values: if a sensor fails or the gateway is not connected, the values are taken from other states, e.g. the wind of a weather service or a second GPS
- (@ioSofting) Substitute values: the apparent wind of a wind meter on board can be a source, the true wind is calculated from it; it goes before the wind of a weather service
- (@ioSofting) The settings show below every chosen state its current value and how long ago it was updated (live, details in the tooltip); a state that does not exist is marked
- (@ioSofting) The wind is calculated also without a compass, and at a wind speed of 0
- (@ioSofting) The values of the bus have the right type (number or string) instead of `mixed`, so admin offers the chart for them
- (@ioSofting) nmea reports wrong settings and failed sensors to the page "Health" of admin
- (@ioSofting) The name, the MMSI and the call sign of the boat can be entered in the settings. The own boat is no AIS target anymore, its objects are deleted
- (@ioSofting) nmea knows what the boat is: sailing or motor boat, catamaran, length, beam and draft (`info.*`), from the own AIS transponder or from the settings
- (@ioSofting) The chart plotter with route planner, track and satellite pictures is a new adapter of its own, [marine-nav](https://github.com/ioSofting/ioBroker.marine-nav). It shows the boat, the AIS targets and the autopilot of nmea
- (@ioSofting) Before nmea opens a port, it asks js-controller 8 whether another instance holds it already and names that instance in its own log. If another program holds the port of the SignalK server, the log says so too
- (@ioSofting) Autopilot: the new state `autoPilot.available` tells if it is switched on
- (@ioSofting) The own values (temperature, humidity, pressure, tanks) are sent once every 2 seconds. Before, every start sent them up to 24 times per second, also after the connection was lost, and a Yacht Devices gateway could hang
- (@ioSofting) The settings are translated completely and fit on small and large screens. The timers of the gateways and of the device announcement are the ones of the adapter and end with it
- (@ioSofting) A Yacht Devices gateway that is back does not get at once everything that waited in the meantime
- (@ioSofting) Autopilot: commands are dropped while the gateway is not connected. Before, they were sent when it was back, and the autopilot could take over the helm by itself
- (@ioSofting) Autopilot: after a command `autoPilot.heading` shows the true heading as always, not the magnetic one until the next report of the pilot
- (@ioSofting) devices widgets: a click just beside the gear opens the settings of the tile, not its big dialog

### 3.4.2 (2026-12-17)
- (@GermanBluefox) Commands to the media player, the autopilot and the anchor alarm are confirmed with ack

### 3.4.1 (2026-12-13)
- (@GermanBluefox) devices: the AIS radar widget can be shown as 2×2 tile and over the whole width of the page (one or two rows high; the full width needs devices >= 4.4.3)

### 3.4.0 (2026-12-13)
- (@GermanBluefox) admin shows which states the instance uses (message `getStateUsages`): the sources of the simulation, the auxiliary position of the anchor alarm and the chain length of the anchor tracker

### 3.3.2 (2026-12-13)
- (@GermanBluefox) Signal K: the values of the NMEA 2000 PGNs reach the Signal K server again. The mappers read the fields by their canboat names (`Speed Water Referenced`), but canboatjs delivers them by their ids (`speedWaterReferenced`), so no PGN gave a value. Also fixed: the wind with the references "True (ground referenced to North)", "True (water referenced)" and "True (boat referenced)" (now `angleTrueGround`), the date as ISO date, the fuel rate in m³/s, the tank capacity in m³, the tank types with the names of Signal K (`freshWater`, `wasteWater`, ...), the humidity as `relativeHumidity` and the trim as ratio in `drive.trimState`

### 3.3.1 (2026-12-13)
- (@GermanBluefox) A water depth of more than 11 km in PGN 128267 is no measurement (an echo sounder that finds no bottom sends e.g. 0xFFFFFFFC × 0.01 m = 42 949 672.92 m, which canboat decodes): `waterDepth.depth` and `waterDepth.waterDepthTrue` are set to null instead of 42 949 673 m, and the anchor tracker does not use it

## License
Copyright (c) 2026 ioSofting GmbH <iosofting@gmail.com>

Licensed under [CC BY-NC-ND 4.0](LICENSE) (Creative Commons Attribution-NonCommercial-NoDerivatives 4.0 International).
Commercial use needs a separate permission of the copyright holder.