---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.satellite-display/README.md
title: ioBroker.satellite-display
hash: Gfi/fUrEYIRFZTxGaIgy5I5Ab8KsjuDSZWInCO5mGwg=
---
![Logo](../../../en/adapterref/iobroker.satellite-display/admin/satellite-display.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.satellite-display.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.satellite-display.svg)
![Lizenz](https://img.shields.io/github/license/sadam6752-tech/ioBroker.satellite-display.svg)
![NPM](https://nodei.co/npm/iobroker.satellite-display.png?downloads=true)
![Testen und Release](https://github.com/sadam6752-tech/ioBroker.satellite-display/workflows/Test%20and%20Release/badge.svg)

# IoBroker.satellite-display
Kachelseiten auf dem Touchdisplay von ESPHome-Sprachsatelliten, gefüllt aus ioBroker: Werte, Messanzeigen, Diagramme, Schalter, Dimmer und Schaltflächen, jeweils an einen Datenpunkt gebunden. Eine Berührung eines Schalters, eines Dimmers oder einer Schaltfläche schreibt den Datenpunkt.

Er ist für den [Waveshare ESP32-S3-AUDIO Sprachsatellit](https://github.com/sadam6752-tech/esphome-waveshare-esp32-s3-audio-va) mit dem [Waveshare 2.8inch Kapazitives Touch-LCD](https://www.waveshare.com/wiki/2.8inch_Capacitive_Touch_LCD) gedacht (Firmware **2.0.0** oder neuer). Die Sprachfunktion des Satelliten bleibt bei [ioBroker.assistant](https://github.com/ioBroker/ioBroker.assistant): Dieser Adapter baut daneben eine eigene Verbindung zur ESPHome Native API auf und übernimmt nur die Anzeige.

Ein Display ohne Sprachausgabe funktioniert ebenfalls: Das Firmware-Repository enthält `panel-lcd2.yaml` für das [Waveshare ESP32-S3-Touch-LCD-2](https://www.waveshare.com/wiki/ESP32-S3-Touch-LCD-2), ein 2-Zoll-Kachel-Display mit denselben Kachelseiten und derselben Bildschirmsperre. Fügen Sie es wie einen Satelliten hinzu (IP-Adresse, Port 6053).

```
ioBroker states  ──▶  satellite-display  ──▶  satellite (tile pages)
       ▲                                           │
       └──────────────  a touch on a tile  ◀───────┘
```

## Kacheln
Jeder Satellit hat bis zu 4 Seiten. Eine Seite ist ein Raster aus 2 Spalten × 4 Zeilen auf dem 320 × 240 Bildschirm und enthält bis zu 8 Kacheln. Wischen Sie von der Uhr aus nach links, um dorthin zu gelangen. Eine Seite ohne Kacheln wird übersprungen.

| Größe      | Zellen | Pixel    |
| ---------- | ----- | --------- |
| klein      | 1 × 1 | 151 × 52  |
| Quadrat | 1 × 2 | 151 × 111 |
| breit | 2 × 1 | 308 × 52  |
| groß      | 2 × 2 | 308 × 111 |
| hoch       | 1 × 4 | 151 × 228 |
| gesamte Seite | 2 × 4 | 308 × 228 |

Tall und whole page sind nur für ein Thermostat gedacht und benötigen die Satellite-Firmware 2.6.2 (tall) bzw. 2.6.0 (whole page). Eine ältere Version lehnt die Kachel ab. Auf dem 1,54"-Display (240 × 240) sind die Zellen 111 px breit. Eine tall-Kachel hat daher 111 × 228 und die whole-page-Kachel 228 × 228.

| Art | Zeigt | Größen | Berührung |
| ---------------- | --------------------------------------------------------------------------------- | ------------------------- | ---------------------------------- |
| Wert            | Name, Zahl mit Einheit oder ein Text                                                 | alle                       | -                                  |
| Gauge            | Name, Bogen vom Skalenanfang bis zum Skalenende, Zahl                                 | quadratisch, groß             | -                                  |
| Wert mit Balken   | Name, Nummer, Balken entlang der Skala                                            | alle                      | -                                  |
| Wert mit Diagramm | Name, Nummer, Linie der letzten 60 Werte | klein, breit, groß | - |
| Schalter | Name, Umschalten; die Kachel leuchtet auf, wenn eingeschaltet | klein, quadratisch, breit | schaltet den Datenpunkt um |
| Dimmer           | name, toggle, slider, percent                                                     | wide, large               | toggle und slider schreiben die Datenpunkte |
| Button           | Icon, Name                                                                        | klein, quadratisch, breit       | schreibt `true` in den Datenpunkt         |
| Thermostat       | Name, Bogen mit der aktuellen Temperatur, − Zielwert +, ein Punkt für das Heizungsrelais   | quadratisch, hoch, groß, Seite | Mit − und + wird der Zielwert eingestellt           |
| Gruppe | bis zu 4 Werte in einer Kachel, jeweils mit ihrem Namen: Zeilen bei hoher, Spalten bei flacher Kachel | alle | - |
| Tank             | Name, ein Tank, der entlang der Skala gefüllt wird, der Wert, optional ein zweiter Betrag (Liter) | quadratisch, groß                  | -                                  |
| Batterie | name, eine Batterie, die entlang der Skala gefüllt wird, ein Bolzen während des Ladens, optional die Leistung | alle | - |
| Status           | Icon, Name, ein Wert oder ein Text; Icon und Kachel leuchten, wenn eingeschaltet            | small, square, wide       | -                                  |
| Radio            | ein Sender von ioBroker.webradio, „now playing“ oder stop, next, sleep, volume       | klein, quadratisch, breit       | spielt, stoppt, wechselt (siehe unten)    |

**Radio-Kacheln** steuern [ioBroker.webradio](https://github.com/sadam6752-tech/ioBroker.webradio) (0.0.5 oder neuer) über dessen Datenpunkte, ohne eigene Datenpunkte zur Auswahl zu haben. Die Funktion der Kachel:

- **Einen Sender abspielen**: einer der Favoriten von Webradio. Ein Antippen spielt ihn ab, ein erneutes Antippen stoppt ihn; die Kachel leuchtet auf

hoch, während dieser Sender spielt.

- **Aktuelle Wiedergabe**: der Titel, den der Sender übermittelt, sonst der Sender; leuchtet, solange etwas wiedergegeben wird.
- **Stopp**, **nächster Sender**, **vorheriger Sender** (über die Favoriten), **lauter** / **leiser** (jeweils um 10 % pro Antippen),

**Sleep-Timer** (bei jedem Antippen: 15, 30, 60 Minuten, aus).

Der Player ist das Display selbst, wenn die Kachel keinen nennt: webradio findet ein Panel über dessen eigenen Player (`satellites.<name>.media.url`) und einen Voice-Satellite über dessen Player in ioBroker.assistant. Eine Kachel kann auch einen anderen Player von webradio steuern, z. B. ein Panel in der Küche, das das Radio im Wohnzimmer schaltet. Ein Tablet spielt selbst nichts ab, daher nennen seine Radio-Kacheln einen Player. Sie werden als Schalter-, Status- oder Button-Kachel dargestellt, sodass ein Satellit keine neue Firmware benötigt (Now Playing benötigt als Status-Kachel 2.4.0). Der Editor bietet die Sender und Player von webradio an; Name und Icon werden automatisch übernommen.

Vier weitere Arten werden **nur auf Tablets** gezeichnet (die Web-App und die ioBroker Visu-App; ein Satellit lässt sie mit einer Warnung aus). Ein Tablet hat dafür zwei weitere Größen: 3 × 2 und 4 × 3 Zellen.

| Art          | Zeigt                                                                                                | Bei Berührung                         |
| ------------- | ---------------------------------------------------------------------------------------------------- | ------------------------------------- |
| Karte | OpenStreetMap mit dem Boot, seinem Kurs und seiner Spur; optional AIS-Ziele, Ankerkreis, Seezeichen | verschieben, Pinch-Geste, + −, zurück zum Boot     |
| Energiefluss   | Solar, Batterie, Netz und Verbrauch rund um den Wechselrichter, Punkte laufen mit der Leistung                | -                                     |
| Verlaufsdiagramm | bis zu 4 Reihen über Stunden oder Tage aus dem history-Adapter, mit Achsen | den Zeitraum; ein Finger zeigt die Werte an |
| Kamera        | das Bild einer Kamera, alle paar Sekunden aktualisiert, oder deren Livestream (MJPEG)                     | das Bild auf dem gesamten Bildschirm       |

## Einstellungen
1. **Satelliten:** Name (Raum), IP-Adresse und API-Port (6053) jedes Satelliten. Ein API-Verschlüsselungsschlüssel wird nur benötigt

wenn Sie die Firmware mit einer solchen selbst erstellt haben; die fertige Firmware enthält keine.

2. **Tiles:** ein grafischer Editor. Wählen Sie den Satelliten und die Seite aus; die Vorschau zeigt den Bildschirm mit dem aktuellen

Klicken Sie auf eine freie Zelle, um eine Kachel hinzuzufügen. Ziehen Sie eine Kachel auf eine freie Zelle, um sie zu verschieben, oder auf eine andere Kachel, um beide zu tauschen. Klicken Sie auf eine Kachel, um sie rechts zu bearbeiten: Art, Größe, Datenpunkt (mit dem Objektbrowser des Admins), Name, Einheit, Icon und Skalierung. Die Auswahl eines Datenpunkts übernimmt dessen Namen und Einheit; beides können Sie ändern. Name, Einheit und Skalierung dürfen auch leer bleiben, dann stammen sie aus dem Objekt des Datenpunkts. Mit "Seite kopieren" kopieren Sie die Seite auf eine andere Seite oder einen anderen Satelliten. Mit Strg+Z machen Sie die letzten Änderungen rückgängig. "Auf dem Satelliten anzeigen" zeigt die Kacheln des Editors ohne Speichern auf dem Satelliten an, damit Sie Größen und Positionen ausprobieren können (die Instanz muss dafür laufen). Eine Kachel, die der Adapter auslassen würde, wird rot markiert, zusammen mit dem Grund: eine Größe, die es für ihre Art nicht gibt, ein Thermostat ohne Sollwert oder mehr als acht Kacheln auf einer Seite.

3. **Diagramme (optional):** ein History-Adapter (history, sql, influxdb). Ein Diagramm beginnt dann mit den letzten Stunden seiner

Datenpunkt statt leer.

Details zu den Arten:

- **Schalter:** liest den Datenpunkt als ein/aus (`true`, eine Zahl ungleich 0, `"on"` …) und schreibt den Typ des Datenpunkts

(`true`/`false`, `1`/`0`).

- **Dimmer:** der Datenpunkt ist der Pegel, 0-100 oder der Bereich seines Objekts (`min`/`max`, z. B. 0-1 oder 0-255); der Schieberegler

schreibt den Level, wenn er losgelassen wird. Der zweite Datenpunkt ist der Ein-/Aus-Zustand. Ohne zweiten Datenpunkt bedeutet ein Level von 0 "aus", und beim Einschalten wird der zuletzt eingestellte Level wiederhergestellt.

- **Button:** schreibt `true` (oder `1` bei einem Datenpunkt vom Typ Zahl), z. B. in eine Szene oder einen Skript-Trigger.
- **Farben:** der Reiter **Erscheinungsbild** legt die Hauptfarbe aller Kacheln fest (Wert, Bogen, Balken, Linie, Schalter); eine Kachel kann

hat eine eigene Hauptfarbe und einen eigenen Hintergrund. Ein **Hintergrund-Datenpunkt** färbt die Kachel anhand eines anderen Datenpunkts: Solange dieser eingeschaltet ist (`true`, eine Zahl ungleich 0), übernimmt die Kachel die gewählte Farbe. Ein Datenpunkt, der eine Farbe enthält (`#7F1D1D`), liefert diese Farbe, z. B. aus einem Skript. Ein Schwellenwert färbt die Kachel weiterhin rot. Für den Hintergrund wird die Satelliten-Firmware **2.0.4** benötigt (die Hauptfarbe funktioniert ab 2.0.3).

- **Icons:** jede Art kann ein Icon anzeigen. Eine kleine (1 × 1) oder breite Kachel zeigt es links in der Mitte, eine große oben.

links; die quadratischen Kacheln (1 × 2) behalten ihr Layout. "Only the icon" setzt es an die Stelle des Namens. Ein kleiner oder breiter Schalter mit Symbol und Namen hat keinen Umschalter: Die gesamte Kachel ist der Schalter und leuchtet, wenn er eingeschaltet ist; mit nur dem Symbol behält er den Umschalter. "The whole tile switches" legt dies für jeden Schalter fest, auch für den quadratischen. Benötigt die Satelliten-Firmware **2.0.4**.

- **Schwellenwerte:** Wert-, Anzeige-, Balken-, Diagramm-, Thermostat-, Gruppen-, Tank- und Batterie-Kacheln haben "Red below" und "Red above": jenseits davon die

Wert und dessen Bogen, Balken oder Linie werden rot, z. B. bei einem Akkustand unter 20 %. Dafür wird die Satelliten-Firmware **2.0.3** benötigt; eine ältere Version behält die Farben bei.

- **Thermostat:** drei Zustände: die aktuelle Temperatur (der Bogen), die Zieltemperatur (eingegeben über − und +)

und optional das Heizungsrelais (der Punkt: grün für ein, grau für aus). Mit den Tasten − und + wird das Ziel auf dem Bildschirm sofort um die Schrittweite geändert (0,5, sofern nicht anders eingestellt). Eine Sekunde nach dem letzten Tastendruck schreibt der Adapter den Wert. Skala und Grenzen des Ziels stammen aus dem Objekt der Zieltemperatur (`min`/`max`), andernfalls 5-30. Es wird die Satelliten-Firmware **2.0.1** benötigt. Eine ältere Firmware wird im Log gemeldet, und die Kachel wird weggelassen.

- **Gruppe, Tank, Batterie, Status:** benötigt die Satelliten-Firmware **2.4.0**; im Log wird eine ältere Firmware gemeldet

und die Kachel wird weggelassen (ein Tablet hat sie immer).

Eine Gruppe zeigt die Datenpunkte 1-4 an, jeweils mit eigenem Namen und eigener Einheit (leer: die des Objekts) und den Nachkommastellen von

die Kachel; der Titel ist eine optionale Überschrift über den Zeilen einer hohen Gruppe. Die Schwellenwerte färben jede Zeile ein.

- Ein Tank zeigt seinen Füllstand entlang der Skala an (leer: der des Objekts, sonst 0-100) und optional einen zweiten Datenpunkt

darunter, z. B. die Liter. Die Schwellenwerte färben die Füllung ein.

- Eine Batterie zeigt ihren Ladezustand und optional die Leistung (zweiter Datenpunkt) an. Das Blitzsymbol wird angezeigt, während sie lädt:

aus einem eigenen Datenpunkt (dritter Zustand), wenn gesetzt, sonst solange die Leistung positiv ist. Grün, sofern nicht eine Farbe oder ein Schwellenwert etwas anderes vorgibt.

- Ein Status leuchtet auf, solange sein Datenpunkt eingeschaltet ist (`true`, eine Zahl ungleich 0, "on" …) und zeigt den Text von

`common.states`, an/aus, oder die Zahl mit ihrer Einheit.

- **Map** (Tablet): Breitengrad und Längengrad (erforderlich), Kurs oder Richtung in Grad und die Geschwindigkeit in Knoten

(optional). Der Adapter zeichnet den Track auf (ein Punkt alle 20 m, die Stunden der Kachel, standardmäßig 24), auch während das Tablet abwesend ist, und behält ihn über einen Neustart hinweg bei. Mit der Instanz von ioBroker.nmea (z. B. `nmea.0`) zeigt die Karte die AIS-Ziele in der Umgebung (die nächsten 100, ohne das eigene Boot) und den Kreis des Ankeralarms. Kacheln von OpenStreetMap, wie es [Richtlinie zur Verwendung von Kacheln](https://operations.osmfoundation.org/policies/tiles/) für eine leichte Nutzung mit angezeigter Quellenangabe erlaubt; andere Kachelserver können eingestellt werden (`{z}/{x}/{y}`), und die Seezeichen von OpenSeaMap können eingeschaltet werden.

- **Energiefluss** (Tablet): Solarleistung, Batterieleistung (positiv = Laden), Netz- oder Landstromleistung (positiv =

belegt), Verbrauch und Ladezustand der Batterie, jeweils optional. Eine Leistung in kW wird in W umgerechnet; ohne eigenen Datenpunkt wird der Verbrauch berechnet (Solar + Netz - Batterie).

- **History-Diagramm** (Tablet): der Verlauf jeder Datenreihe aus der history-Instanz des Tabs Charts

(history, sql oder influxdb), 300 Punkte, wird alle 10 Minuten und beim Umschalten des Zeitraums auf dem Tablet erneut gelesen (1 h, 6 h, 24 h, 7 d, 30 d). Reihen mit zwei Einheiten erhalten jeweils eine eigene Achse.

- **Kamera** (Tablet): die Adresse eines Bildes (z. B. Frigate `http://…:5000/api/<camera>/latest.jpg?h=480`) oder von

einen MJPEG-Stream (`…/api/<camera>?fps=5&h=480`, Aktualisierung 0) oder einen Datenpunkt, der eine solche Adresse enthält (auch eine `data:image/…`-URL). Der Adapter ruft das Bild ab und übergibt es an das Tablet: Die Adresse mit Benutzer und Passwort verlässt ioBroker niemals. Ein Bild wird nur abgerufen, solange seine Seite angezeigt wird; pro Tablet sind höchstens 4 Live-Streams möglich.

- Ein Wert, der keine Zahl ist (Text, `true`/`false`), wird auf einer Wertkachel als Text angezeigt. Wenn das Objekt des Datenpunkts

`common.states` (z. B. `0: Aus, 1: Heizen, 2: Kühlen`), zeigt die Werte-Kachel anstelle der Zahl diesen Text an.

Der Schalter und der Schieberegler ändern sich auf dem Bildschirm gleichzeitig. Wenn das Gerät nicht folgt, zeigt die Kachel nach drei Sekunden wieder den tatsächlichen Zustand an.

Bildschirmsperre
Ein Satellit kann mit einer PIN aus 4 bis 6 Ziffern gesperrt werden (Tab **Satellites**: "Screen lock" und "PIN"). Solange er gesperrt ist, zeigt das Display nur die Uhr und das Datum sowie ein Schloss-Symbol anstelle des Zahnrads. Die Seiten mit Kacheln, die Systemseite und die Einstellungen sind nicht erreichbar, und der Satellit reagiert nicht auf das Weckwort. Ansagen, Alarme, Timer und Musik werden weiterhin abgespielt. Eine Berührung öffnet ein Tastenfeld; die PIN wird sofort geprüft, sobald alle Ziffern eingegeben sind. Nach 5 falschen PINs in Folge wartet das Tastenfeld eine Minute; ohne Eingabe schließt es sich nach 30 Sekunden.

Der Reiter **Authentication** legt fest, wann ein entsperrter Satellit wieder verriegelt wird: nach einigen Minuten ohne Berührung, wenn das Display von selbst zur Uhr zurückkehrt, oder nur von Hand. Das offene Schloss neben dem Zahnrad verriegelt in allen Modi sofort. Der Datenpunkt `satellites.<name>.locked` zeigt den Verriegelungszustand an und verriegelt oder entriegelt ihn über ioBroker (z. B. nachts oder mit der Alarmanlage). `satellites.<name>.failedPins` zählt die falschen PINs.

Die PIN verlässt ioBroker nicht: Der Satellit erhält deren SHA-256-Hash und speichert ihn in seinem Flash-Speicher, sodass die Sperre auch nach einem Neustart und ohne ioBroker funktioniert. Benötigt wird die Satelliten-Firmware **2.1.0**.

**Tablets** (Reiter **Tablets**: „Screen lock“ und „PIN“) sperren auf dieselbe Weise und folgen demselben Reiter **Authentication**: „when the display goes back to the clock“ ist der Moment, in dem ihre Uhrenseite erscheint (eine Minute ohne Berührung, wenn die Uhr aus ist), und die Sperre in ihrer Leiste sperrt sofort. Ein gesperrtes Tablet mit Uhrenseite zeigt zuerst die Uhr und nach einer Berührung das Tastenfeld. Ihre Zustände sind `tablets.<name>.locked` und `tablets.<name>.failedPins`. Ein Tablet prüft die PIN in seinem Browser: Das hält Kinder und Gäste fern, schützt aber nicht vor jemandem, der sich mit den Entwicklerwerkzeugen eines Browsers auskennt (ein Satellit prüft die PIN in seiner Firmware).

## Tablets (Web-App, standardmäßig deaktiviert)
Ein Android- oder iOS-Tablet kann Kacheln wie bei Satellite ohne Sprachausgabe anzeigen: Der Adapter stellt eine Web-App (PWA) bereit, und das Tablet hält eine Verbindung zu ihr aufrecht. Nichts davon läuft, solange es nicht eingeschaltet ist: Ohne die Checkbox öffnet der Adapter keinen Port und erstellt keine Objekte für Tablets.

1. Tab **Tablets**: Aktivieren Sie "Tablets with the web app (PWA)", wählen Sie den Port (Standard 8094) und geben Sie eine Zeile pro

Tablet: seine Bildschirmgröße in Pixeln (z. B. ein iPad 2048 x 1536 im Querformat, 1536 x 2048 im Hochformat: der Kachel-Editor zeichnet das Tablet in dieser Form) und sein Raster, Spalten x Zeilen einer Seite, sowie die Anzahl der Seiten (ein 10"-Tablet im Querformat: 4 x 3).

2. Speichern Sie, und drücken Sie dann auf "Show links and QR codes": Jedes Tablet hat einen eigenen Link mit einem Zugangsschlüssel, als Text und als

QR-Code.

3. Richten Sie die Kamera des Tablets auf den Code (oder öffnen Sie dort den Link) und fügen Sie die Seite dem Startbildschirm hinzu. Die Seite startet im Vollbildmodus und hält den Bildschirm eingeschaltet (wo

der Browser es erlaubt) und verbindet sich von selbst wieder, nachdem das Tablet im Ruhezustand war.

<b>Kopplung mit der ioBroker-Visu-App (Android)</b>: Anstatt eine Zeile von Hand anzulegen, schalten Sie die Web-App ein, speichern und drücken auf "Pair a tablet". Der angezeigte QR-Code ist ein einmaliger Link, der 10 Minuten gültig ist. In der ioBroker-Visu-App auf dem Tablet (Einstellungen, Reiter App, satellite-display, "Scan") scannt das Tablet ihn, sendet seinen Namen und seine Bildschirmgröße in CSS-Pixeln (z. B. 1280 x 800 für ein 10-Zoll-Tablet im Querformat), und der Adapter trägt es als neue Zeile ein - ein Bildschirm im Hochformat mit gedrehtem Raster, 3 x 4 - speichert die Einstellungen und startet neu; die App erhält den Link des Tablets und verbindet sich. Die Einstellungsseite lädt sich von selbst neu, um die neue Zeile anzuzeigen (sofern sie nicht ungespeicherte Änderungen enthält). Danach legen Sie die Kacheln für das Tablet im Kachel-Editor an. Ein Name, den ein Satellit oder ein Tablet bereits hat, erhält eine Nummer. Der Kopplungslink erklärt sich, wenn er im Browser geöffnet wird, nur selbst: Ein Browser kann nicht koppeln.

Eine Kachel benennt ihr Tablet im Feld "satellite" wie ein Satellit. Die Befehle für einen KI-Agenten (unten) platzieren Kacheln auf einem Tablet auf die gleiche Weise, und `getTiles` benennt das Raster aller Anzeigen. Die Bildschirmsperre mit PIN (Reiter **Tablets**, "Screen lock") funktioniert wie bei einem Satelliten; das Tablet prüft die PIN selbst.

- **HTTPS**: Ein Browser installiert die Web-App und lässt den Bildschirm nur bei einem sicheren Ursprung eingeschaltet, unter iOS immer. Switch

bei "Use HTTPS" ein Zertifikat aus der ioBroker-Sammlung (Admin > Einstellungen > Zertifikate) auswählen, dasselbe Paar, das auch der Web-Adapter verwendet. Ist HTTPS aktiv und das Zertifikat kann nicht geladen werden, bleibt die Web-App deaktiviert (es wird nicht auf HTTP zurückgefallen). Ohne HTTPS funktioniert die Seite weiterhin in einem Browser oder einer Kiosk-App, ohne dass eine Installation nötig ist.

- **iOS** trennt die Verbindung, wenn der Bildschirm dunkel wird; die Seite verbindet sich erneut, sobald sie wieder angezeigt wird. Für ein Panel auf

Verwenden Sie an der Wand den Geführten Zugriff und lassen Sie das Display in den Einstellungen des iPads eingeschaltet.

- Der **Zugriffsschlüssel** wird im Objekt `tablets.<name>` gespeichert und bleibt nach Neustarts gleich. Wer kennt den Link

kann die Kacheln dieses Tablets sehen und schalten, sonst nichts. Entfernen Sie die Zeile des Tablets (oder schalten Sie die Web-App aus), um den Link ungültig zu machen. Eine neue Zeile erhält einen neuen Schlüssel, und ein Tablet mit altem Link meldet, dass sein Link veraltet ist.
"New link" auf der Karte eines Tablets vergibt sofort einen neuen Schlüssel (etwa wenn der Link in falsche Hände geraten ist oder das Tablet weitergegeben wird). Der alte Link funktioniert dann nicht mehr, auch nicht auf dem Startbildschirm des Tablets.

- **Umbenennen** eines Tablets oder Satelliten in den Einstellungen bleibt dasselbe Gerät: Beim nächsten Start findet der Adapter es

Wenn ein Name wegfällt und ein neuer hinzukommt, erhält das Tablet seinen alten Zugriffsschlüssel (sein Link funktioniert weiterhin), und die Kacheln werden dem neuen Namen zugeordnet. Wenn mehrere Geräte einer Art gleichzeitig geändert wurden, zeigt der Kachel-Editor die Kacheln eines alten Namens mit "Move to ..." und "Delete these tiles" an.

- Der Port ist in der Registry der belegten Ressourcen des js-controller 8 eingetragen, sodass der Admin ihn als belegt anzeigen kann.
- Der Kachel-Editor von admin zeigt die Tablets neben den Satelliten, jeweils im Raster des Satelliten an.
- **Seiten**: Ein Wischen blättert die Seite um, ebenso ein Tippen auf einen Punkt in der Leiste (nötig auf einer Seite, die eine Karte ausfüllt, wo ein

Wischen verschiebt die Karte). Nach einer Minute ohne Berührung kehrt das Tablet zu seiner ersten Seite zurück.

- **Uhr im Leerlauf** (Reiter **Tablets**, standardmäßig deaktiviert): Nach den eingestellten Minuten ohne Berührung zeigen die Tablets die

Uhrzeit und Datum, so wie ein Satellit seine Uhr anzeigt. Eine Berührung zeigt das Tastenfeld der Bildschirmsperre oder die Kacheln, wenn das Tablet nicht gesperrt ist. Mit dem Sperrmodus "when the display goes back to the clock" sperrt sich das Tablet, wenn seine Uhr erscheint.

- **Seitentitel**: Eine Seite eines Tablets kann einen Titel haben (z. B. "Heizung"), der im Kachel-Editor neben der Seite festgelegt wird

Schaltflächen oder durch einen KI-Agenten (`setPageTitle`). Die Leiste des Tablets zeigt es neben dem Namen des Tablets an, solange diese Seite angezeigt wird; das Tastenfeld der Bildschirmsperre zeigt nur den Namen. Satelliten haben dafür keinen Platz.

## Geräte (Device Manager)
Der Reiter **Devices** zeigt jeden Satelliten und jedes Tablet der Instanz als Karte im ioBroker Device Manager (`@iobroker/dm-utils`). Admin kann den Device Manager außerdem in der linken Seitenleiste platzieren. Die Einstellungen bleiben in den Reitern Satellites und Tablets: Dort können Anzeigen hinzugefügt, entfernt und umbenannt werden. Der Reiter funktioniert, solange die Instanz läuft.

- **Card**: die Verbindung (aus `connected`), die Adresse eines Satelliten, die Art der Anzeige.
- **Bedienelemente** (die Schaltfläche mit den Schiebereglern auf der Karte), nur das, was das Display bietet: die Bildschirmsperre (mit PIN), die

Helligkeit des Displays und Lautstärke des Players. Bei einem Voice-Satellit gehört der Player zu ioBroker.assistant: Der Lautstärkeregler schreibt die Lautstärke dieses Players (ermittelt über die Adresse des Satelliten, angezeigt als 0-100 %).

- **Aktionen**: "Send the tiles again" auf jeder Karte; auf einem Tablet, während die Web-App läuft, "Link and QR code" und "New

link" (fragt zuerst nach; der alte Link funktioniert sofort nicht mehr, auch auf dem Startbildschirm des Tablets).

- **Firmware-Update** (Satelliten mit einem Release-Build der Firmware, der die Update-Entität "Firmware" besitzt): der

Die Karte zeigt die installierte Version und, wenn die Release-Seiten eine neuere anbieten, das Update-Zeichen mit dieser Version. "Firmware aktualisieren" (oder ein Klick auf das Zeichen) fragt zuerst nach. Dann lädt der Satellit die Firmware selbst von den Release-Seiten, schreibt sie und startet neu. Ein Dialog zeigt den Fortschritt, bis der Satellit mit der neuen Version wieder da ist. Der Satellit sucht alle 6 Stunden nach einer neuen Version; `firmware.check` sucht sofort. Während der Installation liest der Adapter das Log des Satelliten: Seine Zeilen zum Download und zum Flashen landen im ioBroker-Log, und schlägt das Update fehl, nennt der Dialog den Fehler, den der Satellit geschrieben hat.

- **Details** (Menü der Kachel): Raster und Seiten, die Anzahl der Kacheln, die Firmware und die angebotene Version einer

Satellit und der Link mit dem QR-Code eines Tablets.

- **Links der Tablets** in der Leiste über den Karten: die QR-Codes aller Tablets in einem Dialog.
- **Tablet koppeln** in der Leiste oberhalb der Karten, während die Web-App läuft: den einmaligen QR-Code der Kopplung (siehe

Tablets).

## Befehle (z. B. für einen KI-Agenten)
Die Kacheln können auch mit `sendTo('satellite-display.0', command, message)` geändert werden, z. B. durch ioBroker.pi-agent („füge einen schmalen Schalter für das Licht im Wohnzimmer zum Display von Gast hinzu“). Die Antworten sind kurze JSON-Dokumente. Ein Fehler nennt, was abgefragt werden muss (welcher Satellit, welche Seite, wenn alle voll sind).

| Befehl        | Nachricht                                                                                    | Funktion                                                                                                                                              |
| -------------- | -------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `help` | - | beschreibt die Befehle, Arten, Größen, Symbole und das Raster: `{help, commands: [{command, write}]}`, `write` = ändert die Kacheln |
| `addTile` | `{satellite, type, state, size?, icon?, label?, unit?, state2?, state3?, page?, col?, row?}` | fügt eine Kachel hinzu, ohne Platz in der ersten freien Zelle; gibt zurück, wohin sie gesetzt wurde (eine Gruppe akzeptiert außerdem `state4`, `title`, `label2`-`label4`, `unit2`-`unit4`) |
| `updateTile`   | `{id, ...fields}`                                                                            | ändert eine Kachel                                                                                                                                    |
| `moveTile` | `{id, page, col?, row?}` | verschiebt eine Kachel, ohne `col`/`row` in die erste freie Zelle der Seite |
| `removeTile`   | `{id}`                                                                                       | entfernt eine Kachel                                                                                                                                  |
| `setPageTitle` | `{satellite, page, title}` | der Titel einer Seite eines Tablets, der in dessen Titelleiste angezeigt wird; ein leerer Wert entfernt ihn |
| `setPageTitle` | `{satellite, page, title}` | der Titel einer Seite eines Tablets, der in dessen Leiste angezeigt wird; ein leerer Wert entfernt ihn |

Eine Änderung wird in den Einstellungen der Instanz gespeichert, die daraufhin neu startet und die Kacheln sendet (einige Sekunden). Bei ioBroker.pi-agent benötigt die Instanz in den Schreibberechtigungen die Option "Write allowed".

## Datenpunkte
| Datenpunkt                                                      | Bedeutung                                                                                                   |
| --------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `info.connection`                                               | alle Satelliten sind verbunden und haben ihre Kacheln (nur bei Tablets: die Web-App läuft)                     |
| `satellites.<name>.lastTouch`                                   | der letzte Tipp auf einer Kachel als JSON (`page`, `slot`, `input`, `value`, `ts`)                                  |
| `satellites.<name>.resend`                                      | Schaltfläche: sendet alle Kacheln erneut                                                                    |
| `satellites.<name>.locked`                                      | der Bildschirm ist gesperrt; schreiben Sie `true` / `false`, um zu sperren oder zu entsperren (nur mit einer Bildschirmsperre)                    |
| `satellites.<name>.failedPins`                                  | falsche PINs hintereinander auf dem Display (nur mit Bildschirmsperre)                                                |
| `satellites.<name>.media.url`                                   | Diese Stream-URL abspielen (wird nur mit einem Player angezeigt, z. B. dem Tile-Panel mit einem I2S-Verstärker); leer = stoppen |
| `satellites.<name>.media.volume`                                | Lautstärke 0-100 %                                                                                              |
| `satellites.<name>.media.title`                                 | Titel, der in der Titelleiste der Uhr angezeigt wird, während sie abspielt (z. B. der Sender)                                       |
| `satellites.<name>.media.stop`                                  | Schaltfläche: Wiedergabe stoppen                                                                            |
| `satellites.<name>.media.state`                                 | `play` (auch während der Ankündigung), `pause` oder `stop`                                                         |
| `satellites.<name>.brightness`                                  | Helligkeit des Displays 0-100 %, 0 = dunkel (nur Displays, die sie von ioBroker beziehen, z. B. das Kachel-Panel) |
| `satellites.<name>.firmware.version`, `.latest` | installierte Firmware und die neueste auf den Release-Seiten (nur Firmware mit der Update-Entität) |
| `satellites.<name>.firmware.available`                          | eine neuere Firmware wird angeboten                                                                         |
| `satellites.<name>.firmware.updating`, `.progress`              | ob der Satellit jetzt ein Update installiert und wie weit (0-100 %, sofern die Firmware es meldet)                   |
| `satellites.<name>.firmware.check`                              | Schaltfläche: Jetzt nach einer neuen Firmware suchen                                                                         |
| `satellites.<name>.firmware.install`                            | Schaltfläche: die angebotene Firmware installieren (der Satellit startet neu)                               |
| `tablets.<name>.connected`                                      | dieses Tablet ist verbunden und hat seine Kacheln (ein schlafendes Tablet nicht)                                       |
| `tablets.<name>.lastTouch`, `.resend`, `.locked`, `.failedPins` | wie für einen Satelliten |
| `tablets.<name>.lastTouch`, `.resend`, `.locked`, `.failedPins` | wie bei einem Satelliten                                                                                          |

Der Satellit speichert kein Layout: Nach einem Neustart oder einem Verbindungsverlust sendet der Adapter alle Kacheln und deren Werte von selbst erneut.

Hinweise
- Die kleinen Balken- und Diagramm-Kacheln (1 × 1) benötigen die Satelliten-Firmware **2.0.2**; eine ältere Version lässt sie leer und

schreibt eine Warnung in das eigene Log.

- Die Satelliten-Firmware muss **2.0.0** oder neuer sein; eine ältere Firmware wird im Log gemeldet ("tile pages need the

Satelliten-Firmware 2.0.0").

- Das Format zwischen Adapter und Firmware ist beschrieben in

  [docs/TILES.md der Firmware](https://github.com/sadam6752-tech/esphome-waveshare-esp32-s3-audio-va/blob/main/docs/TILES.md).

- Die Symbole sind ein fester Satz, der in die Firmware eingebaut ist; die Einstellungen bieten genau diese Liste an.
- Die Web-App der Tablets verwendet dieselben Icons aus den [Material Design Icons](https://pictogrammers.com) 7.4.47

(Apache License 2.0), generiert in `www/icons.js` von `tools/build-icons.js`.

Ein Satellit oder Tablet, das in den Einstellungen entfernt oder umbenannt wird, nimmt seine Objekte mit, außer Datenpunkte, die

Einstellungen anderer Adapter (History, InfluxDB, SQL ...): Diese bleiben bei den darüberliegenden Ordnern, und das Protokoll nennt sie. Entfernen Sie diese Einstellungen und löschen Sie die Objekte von Hand, wenn die Daten nicht mehr benötigt werden. Dasselbe gilt für `locked` und `failedPins`, wenn die Bildschirmsperre ausgeschaltet wird, und für `tablets.*`, wenn die Web-App deaktiviert ist.

Nach einem Update des Adapters die Admin-Seite einmal neu laden (F5): Eine geöffnete Admin-Oberfläche behält den alten Kachel-Editor im Speicher.

## Changelog

Older changes: CHANGELOG_OLD.md

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.4.4 (2026-11-27)

- (sadam6752-tech) A thermostat can take the whole page of a satellite (size `f`, 2 × 4 cells, satellite firmware 2.6.0):
  a big arc with the temperature and − target + along the bottom; the tile editor offers it for a thermostat and draws
  it, the commands `addTile`/`updateTile` take it. On a tablet `f` stays 4 × 3 cells for every kind
- (sadam6752-tech) A thermostat also comes tall (size `t`, 1 × 4 cells: one column over the whole page, satellite
  firmware 2.6.2): the arc with the temperature at the top, the target under it, − and + below
- (sadam6752-tech) Firmware update from the tab Devices: the card of a satellite shows its firmware version and a newer
  one from the release pages; "Update the firmware" starts the installation on the satellite and follows it until the
  satellite is back. New states `satellites.<name>.firmware.*` (version, offered version, progress, check, install)
- (sadam6752-tech) The card of a voice satellite has a volume slider too: it sets the volume of its player in
  ioBroker.assistant
- (sadam6752-tech) Radio tiles for ioBroker.webradio on satellites and tablets: play a station (a touch plays, a second
  stops), now playing, stop, next, previous, sleep timer, louder, quieter; the player is the display itself or any
  player of webradio. The editor offers the stations and players, the commands `addTile`/`updateTile` take them
- (sadam6752-tech) The timers of the adapter instead of plain `setTimeout` (repository checker S5005)

### 0.4.3 (2026-11-20)

- (sadam6752-tech) The text above the Devices tab has all size attributes (checker W5507)

### 0.4.2 (2026-11-19)

- (sadam6752-tech) The adapter declares that it answers `help` (`common.supportedMessages.help`, js-controller PR #3638), and the answer lists the commands with whether they change something (`commands: [{command, write}]`), so agents such as ioBroker.pi-agent find and use them

### 0.4.1 (2026-11-17)

- (GermanBluefox) "Pair a tablet" (tab Tablets and Device Manager): a one-time QR code that the ioBroker Visu app scans;
  the tablet enters itself in the settings with its name and screen size and gets its link
- (GermanBluefox) The web app of the tablets runs without a tablet entered too, so that one can pair itself
- (GermanBluefox) The links and QR codes of the tablets name the LAN address of the host, no longer the first address of
  its list, which was the one of Tailscale (100.x) on a host with Tailscale
- (GermanBluefox) Four new tile types, on the satellites (firmware 2.4.0) and the tablets: group (up to four values
  in one tile), tank (fill level, optional litres), battery (charge, bolt while charging, optional power) and status
  (an icon that lights up while on); the tile editor draws them, the commands `addTile`/`updateTile` take them
- (GermanBluefox) Tablet web app: the name of a value tile is no longer bold, and the toggle of a wide switch sits in
  the middle of its line instead of half cut off at the bottom edge
- (GermanBluefox) Four tile types for tablets only: map (OpenStreetMap with the boat, its track, AIS targets and the
  anchor circle of ioBroker.nmea, seamarks of OpenSeaMap), energy flow (solar, battery, grid, consumption), history
  chart (up to four series with axes, the period switched on the tablet) and camera (a picture or an MJPEG stream,
  fetched by the adapter, so the address with its password stays in ioBroker); two more sizes on a tablet, 3 × 2 and
  4 × 3
- (GermanBluefox) Tablet web app: a tap on a page dot in the bar goes to that page

### 0.4.0 (2026-11-16)

- (sadam6752-tech) New tab Devices with the ioBroker Device Manager: every satellite and tablet as a card with its
  connection, screen lock, brightness and volume, "Send the tiles again", and for a tablet the link with the QR code
  and "New link"; the details show grid, pages and tiles, the bar above the cards the links of all tablets

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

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