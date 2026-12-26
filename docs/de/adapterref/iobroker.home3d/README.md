---
chapters: {"pages":{"en/adapterref/iobroker.home3d/README.md":{"title":{"en":"ioBroker.home3d"},"content":"en/adapterref/iobroker.home3d/README.md"},"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md":{"title":{"en":"WinCtrl-Screenshot-Helfer für 3D Home"},"content":"en/adapterref/iobroker.home3d/tools/winctrl-capture/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.home3d/README.md
title: ioBroker.home3d
hash: Ed2MpaCO8+QQ+5WM0xaUq8BtToxpZnvTBO7dIj2jG2Y=
---
![Logo](../../../en/adapterref/iobroker.home3d/admin/home3d.svg)

# ioBroker.home3d

3D-Grundrisseditor und Live-Visualisierung für ioBroker. Die Oberfläche läuft vollständig im **Web-Adapter**, wie
vis-2: kein eigener Server, kein eigener Port, kein eigener Zugangsschlüssel. Ein kleiner Prozess daneben zählt offene
Fenster und Lichter und ermittelt, welche Aufgaben fällig sind, auch wenn kein Browser geöffnet ist; die Oberfläche
funktioniert auch ohne ihn.

## Verwendung

Nach der Installation:

|                                                            | Adresse                                                    |
| ---------------------------------------------------------- | ---------------------------------------------------------- |
| Oberfläche (3D-Ansicht und Editor)                         | `http://<server>:8082/home3d/index.html`                   |
| Kiosk (Wandtablet, ohne die Leisten oben)                  | `http://<server>:8082/home3d/index.html?kiosk`             |
| Nur die 3D-Karte (als iframe in vis)                       | `http://<server>:8082/home3d/index.html?view=card`         |
| Ein anderes Projekt (siehe unten)                          | `http://<server>:8082/home3d/index.html?project=<id>`      |
| Eine feste Qualitätsstufe (niedrig, hoch oder automatisch) | `http://<server>:8082/home3d/index.html?kiosk&quality=low` |

Die ersten beiden Adressen sind auch im Reiter **Instanzen** verlinkt. Die Instanz hat keine Einstellungen.

**Projekte**: Wie bei vis-2 kann es mehrere Projekte geben (etwa ein Haus und ein Boot), jeweils mit eigenen Grundrissen,
Bildern, 3D-Modellen, Wiederherstellungspunkten, Geräten und Einstellungen. Im Editor öffnet **Projekte** diese Projekte, legt sie an, benennt sie um, dupliziert, löscht, exportiert und importiert sie. `?project=<id>` lässt sich mit den anderen Parametern kombinieren
(`?kiosk&project=boat`, `?view=card&project=boat`); ohne diesen Parameter wird das Standardprojekt geöffnet.

1. **Geräte verbinden** öffnet den ioBroker-Objektbaum. Datenpunkte auswählen und übernehmen.
2. Im **Editor** legen Sie Stockwerke, Räume, Türen und Möbel an und ordnen sie den ioBroker-Räumen zu
   (`enum.rooms.*`).
3. In der **3D-Ansicht** öffnen Sie Räume und steuern Geräte.

### Wie die Daten fließen

- **Anmeldung und Berechtigungen** kommen vom Web-Adapter. Ist dort die Authentifizierung aktiviert, melden Sie sich auf der Anmeldeseite von web an.
- **Werte** werden mit `subscribeState` abonniert, und zwar nur für die Datenpunkte, die Geräten zugeordnet sind. Änderungen kommen sofort als Push an, nicht durch Abfragen.
- **Objekte** werden nur für die zugeordneten Datenpunkte gelesen. Der vollständige Objektbaum wird erst geladen, wenn der Dialog "Geräte verbinden" geöffnet wird, und die Werte dort nur für die sichtbaren Zeilen.
- **Schalten** schreibt mit `ack: false` direkt über den Socket. Typ, Bereich (`min`/`max`) und Schreibberechtigung werden vorher geprüft.
- **Speichern**: Grundrisse, Wiederherstellungspunkte, Bilder und Gerätezuordnungen werden als Dateien im Dateispeicher von ioBroker der Instanz `home3d.0` abgelegt, jedes Projekt in seinem Ordner `home3d.0/<id>/` (das Standardprojekt in
  `home3d.0/default/`):
  - `data.json`: Grundrisse, Zuordnungen, Reihenfolge
  - `history/<plan>.json`: bis zu 30 Wiederherstellungspunkte pro Grundriss
  - `images/<image>.<png|jpg|webp|gif>`: Hintergrundbilder
  - `models/<model>.<glb|gltf|obj|stl>`: eigene 3D-Modelle
  - Exportierte Dateien (Grundrisse, Projekte) landen in `home3d.0/exports/`
- Mehrere Browser gleichzeitig: Änderungen an `data.json` werden mit `subscribeFiles` an alle geöffneten Seiten gemeldet.
  Ein Speichern über einen veralteten Stand wird mit "Anderswo inzwischen gespeichert" abgelehnt.

### Den Grundriss prüfen

**⚙ Einstellungen → 🔍 Plan prüfen** listet im Editor, Geschoss für Geschoss, auf, was im Plan fehlerhaft ist oder einen Blick wert ist:

- Räume, die sich überlappen, eine schmale Lücke zueinander haben, keine Fläche besitzen oder deren Umriss sich selbst kreuzt
- Türen und Fenster ohne Wand, breiter als ihr Wandstück oder übereinanderliegend
- Geräte im Plan, die nicht mehr verbunden sind, und verbundene, deren Datenpunkt in ioBroker nicht mehr existiert
- verbundene Geräte, die nirgends im Plan vorkommen, und ein Kontakt, der an zwei Öffnungen verwendet wird
- Räume ohne den gleichnamigen ioBroker-Raum oder mit einem, der nicht mehr existiert
- Möbelstücke, die zweimal an derselben Stelle stehen oder weit außerhalb des Plans liegen, Geschosse, die ineinander ragen

**Zeigen** springt zur Stelle im Plan, und wo es nur eine sinnvolle Korrektur gibt, führt eine Schaltfläche sie aus (**Rückgängig**
macht sie wieder rückgängig). **So lassen** blendet einen Befund aus, der so gewollt ist. Die Prüfung ändert von selbst nichts.

### Planversionen

Unter **⚙ Einstellungen → 💾 Sicherung** speichert der Editor den Plan in seinem aktuellen Zustand unter einem Namen ("Vor dem Umbau", "Offene Küche").
Eine solche Planversion bleibt erhalten, bis sie gelöscht wird, höchstens 50 pro Plan. Daneben wird beim Bearbeiten ein Wiederherstellungspunkt angelegt,
höchstens alle 10 Minuten, sowie vor jeder Wiederherstellung und jedem Import; die letzten 30 bleiben erhalten, und mit 📌 wird einer als Planversion behalten.

**Vergleichen** listet Geschoss für Geschoss auf, was sich vom aktuellen Plan unterscheidet: Räume, Türen und Fenster, Außenbereiche, freistehende Wände, Möbel und Geräte, die neu, entfernt, umbenannt, in Form oder Größe verändert, verschoben oder gedreht wurden, sowie die Wohnfläche vorher und jetzt. **Im Plan zeigen** legt den alten Zustand über den Grundriss: was entfallen ist in Rot, was neu ist in Grün, was geändert wurde in Violett, gestrichelt dort, wo es vorher war. **Wiederherstellen** bringt die Version zurück; der Plan, wie er war, bleibt als Wiederherstellungspunkt erhalten.

### Wohnfläche und der Plan auf Papier

**⚙ Einstellungen → 📐 Wohnfläche** listet die Wohnfläche Raum für Raum und Geschoss für Geschoss auf, berechnet so, wie es die deutsche Wohnflächenverordnung vorsieht: Die Nettofläche eines Raums zählt voll, wo er mindestens 2 m hoch ist, zur Hälfte zwischen 1 m und 2 m unter einer Dachschräge, darunter nicht. Treppen mit mehr als drei Stufen zählen nicht, ebenso wenig die Öffnung, durch die eine Treppe hindurchführt; Balkone und Terrassen zählen ein Viertel. Keller, Garagen, Heizräume und Ähnliches werden anhand ihres Namens ausgenommen. Im Formular eines Raums setzt **Zählt zur Wohnfläche** dies von Hand (voll, zur Hälfte für einen unbeheizten Wintergarten, gar nicht), im Formular eines Balkons oder einer Terrasse ein Viertel, die Hälfte oder gar nicht. Die Seite eines Geschosses zeigt die Summe des Geschosses und die des Hauses.

**Plan drucken / PDF** zeigt jedes Geschoss auf einem eigenen Blatt im Maßstab 1:100 (oder 1:50, 1:200; A4 oder A3): Wände, Türen und Fenster so, wie der Editor sie zeichnet, Treppen, Möbel, die äußeren Maße, die 1-m- und 2-m-Linien unter einer Dachschräge, die Räume mit ihren Flächen und die Tabelle der Wohnflächen. Ein Geschoss, das für das Blatt zu groß ist, erhält den nächsten passenden Maßstab, und das Blatt weist darauf hin. Der Browser druckt es oder speichert es als PDF; der Skalierungsfaktor sollte auf 100 % bleiben.

### Notizen und Aufgaben im Haus

Eine Notiz ist eine Markierung in der 3D-Ansicht, genau dort, wo sie hingehört: am Lüftungsfilter, am Sicherungskasten, über der Heizung. Im Editor wählen Sie per Rechtsklick (oder langen Druck) **Notiz hier**, oder Sie nehmen **Notiz** aus der Möbelbibliothek. Sie hat einen Text und, falls gewünscht, ein Foto, einen Fälligkeitstag und eine Wiederholung ("alle 6 Monate").

Ein Tippen auf die Markierung zeigt Text und Foto. Ab dem Fälligkeitstag ist die Markierung orange, steht auch über dem ganzen Haus und wird unter "Heute im Haushalt" sowie unter "Was ist los?" aufgelistet. **Erledigt** setzt den nächsten Termin, gerechnet ab heute; ohne Wiederholung ist die Aufgabe abgeschlossen. Nur Benutzer, die den Grundriss ändern dürfen, sehen **Erledigt**.

Der Prozess schreibt die fälligen Aufgaben in Datenpunkte, für Skripte und Benachrichtigungen:

| Datenpunkt                          | Inhalt                                                                                |
| ----------------------------------- | ------------------------------------------------------------------------------------- |
| `home3d.0.notes.<project>.due`      | Anzahl der fälligen Aufgaben                                                          |
| `home3d.0.notes.<project>.dueNames` | deren Titel, z. B. `Change the filter (Basement)`, die am längsten überfällige zuerst |
| `home3d.0.notes.<project>.nextDate` | Tag der nächsten Aufgabe, die noch nicht fällig ist, z. B. `2027-06-21`               |
| `home3d.0.notes.<project>.nextName` | deren Titel                                                                           |

### Offene Fenster und Lichter als Datenpunkte

Der Prozess der Instanz schreibt, wie viele Fenster, Türen und Tore offen und wie viele Lichter eingeschaltet sind, für jedes
Projekt und für jedes Geschoss seiner Pläne. Skripte, Benachrichtigungen und andere Visualisierungen können sie ohne geöffneten
Browser nutzen:

| Datenpunkt                                   | Inhalt                                                      |
| -------------------------------------------- | ----------------------------------------------------------- |
| `home3d.0.counts.<project>.open`             | Anzahl der offenen (oder gekippten) Fenster, Türen und Tore |
| `home3d.0.counts.<project>.openNames`        | deren Namen, z. B. `Kitchen window, Bathroom window`        |
| `home3d.0.counts.<project>.lightsOn`         | Anzahl der eingeschalteten Lichter                          |
| `home3d.0.counts.<project>.lightsOnNames`    | deren Namen                                                 |
| `home3d.0.counts.<project>.<plan>.<floor>.*` | dieselben vier Werte für ein Geschoss                       |

Sie werden gezählt wie in "Was ist los?" der 3D-Ansicht: die Sensoren, die an einem Fenster gewählt sind oder über seinen Raum gefunden werden, invertierte ebenfalls, und verbundene Fenster- und Türkontakte, die in keinem Plan vorkommen. Eine Lampe im Plan zählt auch dann als Licht, wenn ein einfacher Schalter sie steuert. `<project>` ist `default` für das Standardprojekt. Gelöschte Geschosse und Projekte verlieren ihre Datenpunkte.

**Nach einem Update von 0.19.0 oder älter** muss ein Administrator die Oberfläche einmal öffnen: ioBroker behält den Startmodus einer bestehenden Instanz bei, und die Oberfläche ändert ihn dann. Neue Installationen starten den Prozess von selbst.

### Die echte Position eines Saugroboters

Ohne weitere Daten fährt der Saugroboter in der 3D-Ansicht simulierte Bahnen durch den Raum, den er reinigt. Schreibt ein Adapter seine echte Position in einen Datenpunkt, fährt der Roboter stattdessen dorthin:

1. Wählen Sie im Editor den Saugroboter aus und dann den Datenpunkt unter **Position (Datenpunkt)**. Er enthält JSON wie
   `{"x":3.42,"y":0,"z":1.85,"reference":"home3d.0/default/main"}` (Rolle `value.coordinates`): `x` und `z` in Metern im
   Grundriss, `y` die Höhe des Fußbodens der Etage, `reference` die Instanz, das Projekt und den Plan, zu denen die Position gehört.
   `y` und `reference` können fehlen.
2. **Richtung in Grad (Datenpunkt)** ist optional (0 = entlang x, 90 = entlang z). Ohne ihn blickt der Roboter in die Richtung, in die er fährt.
3. Während der Roboter in seiner Station steht, verschiebt **Station an die aktuelle Position des Roboters setzen** die Station im Grundriss so, dass beide übereinstimmen, und dreht sie, falls eine Richtung vorhanden ist. Die Änderung lässt sich wie jede andere rückgängig machen.

Umgekehrt zeigt das Formular jedes Saugroboters die **Parkposition des Roboters** im Grundriss (X und Z seiner Mitte in Metern). Ein Adapter, der sie abfragt, kann so seine Karte am Grundriss ausrichten.

Solange der verknüpfte Saugroboter `docked` meldet, steht der Roboter immer genau in seiner Station, auch wenn die gemeldete Position etwas abweicht.

Eine Position, die auf einen anderen Plan verweist, wird ignoriert. Ohne gültige Position bewegt sich der Roboter so, wie er es ohne den Datenpunkt tun würde.

### Die Station eines Saugroboters

Eine Saugroboter-Station ist entweder eine flache Ladestation oder eine hohe Station, die den Roboter entleert und sein Wischpad reinigt. Im Editor schaltet **Modell** beim platzierten Saugroboter zwischen beiden um. Die Lichtleiste über der Nische der Station zeigt ihren Zustand:

| Lichtleiste           | Zustand                                                                                                                           |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| Weiß                  | Der Roboter reinigt oder fährt zurück (`cleaning`, `returning`)                                                                   |
| langsam blinkend weiß | Die Station arbeitet: Der Roboter meldet `emptying`, `washing` oder `drying`, oder **Station arbeitet (Datenpunkt)** zeigt es an  |
| Rot                   | Der Roboter meldet `error`, oder **Störung oder Wartung der Station (Datenpunkt)** zeigt ein Problem an; Rot hat Vorrang vor Weiß |
| aus                   | Laden, geladen, Leerlauf, pausiert, nicht erreichbar oder kein Datenpunkt verknüpft                                               |

Beide Datenpunkte sind optional, für Zustände, die der Roboter nicht selbst meldet (manche sagen nur `docked`, während das Wischpad trocknet). Sie zählen, wenn sie eine andere Zahl als 0 (etwa einen Fehlercode), `true` oder einen Text enthalten. Leere Texte und Wörter wie `ok`, `none` und `off` zählen nicht. Ein Problem, das in Worten gemeldet wird (`Refill the water`), wird ebenfalls als Warnung oben in der 3D-Ansicht und unter "Was gibt es Neues?" angezeigt. Ist im System die reduzierte Bewegung eingestellt, bleibt die Lichtleiste weiß statt zu blinken.

### Eine Warnung bestätigen

Jede Warnung oben in der 3D-Ansicht (Wasser, Rauch, Gas, ein Alarm, ein offenes Fenster bei Regen, ein Stromausfall …) hat daneben ein ✓, ebenso das Banner einer Warnung auf einem anderen Plan. Ein Tipp auf ✓ bestätigt die Warnung: Sie verschwindet auf allen Bildschirmen, der Raum hört auf zu pulsieren, und sie wird aus "Was gibt es Neues?", der Sprachausgabe und der Zählung in der Planauswahl ausgeschlossen. Sie erscheint erst wieder, wenn sie zwischenzeitlich OK war und erneut einen Alarm meldet:

- ein Datenpunkt, der umschaltet (ein Wasser-, Rauch- oder Gassensor, ein Kontakt, eine Alarmanlage): sobald er sich erneut ändert, also auf OK und dann wieder auf Alarm wechselt, auch wenn zwischendurch kein Bildschirm geöffnet war;
- ein Messwert (der pH-Wert eines Pools, ein Füllstand): sobald eine geöffnete 3D-Ansicht sieht, dass die Warnung endet.

Die Bestätigungen werden in `home3d.0.acknowledged` gespeichert (JSON, von den 3D-Ansichten geschrieben). Schreiben Sie `{}`, um alle Warnungen wieder anzuzeigen. Ein Benutzer, der diesen Zustand nicht schreiben darf, bestätigt nur auf dem gerade verwendeten Bildschirm. Die Zeitreise zeigt die Warnungen der Vergangenheit so, wie sie damals waren.

### Berechtigungen

Der angemeldete Benutzer benötigt Leserechte auf die Objekte und Zustände der zugeordneten Datenpunkte, Schreibrechte auf die Zustände, um sie zu schalten, und Schreibrechte auf Dateien, um Grundrisse zu speichern.

## Computermonitor mit WinCtrl

Im Möbel-Editor wählen Sie den Verbindungsdatenpunkt von WinCtrl und einen beschreibbaren Wake-on-LAN-Datenpunkt aus.
Für **Herunterfahren**, **Neustart** und **drei eigene Schaltflächen** geben Sie den Auslöser genau so ein, wie er in WinCtrl eingerichtet ist.
Die drei eigenen Schaltflächen erhalten eine Beschriftung Ihrer Wahl. Nur Aktionsnamen werden an `winctrl.N.command` übergeben, niemals beliebige Shell-Befehle.
Neustart und Herunterfahren fragen vor der Ausführung nach einer Bestätigung.
Die Windows-Berechtigung zum Herunterfahren wird nicht verändert.

Für das Bild auf dem 3D-Monitor können Sie entweder einen **Screenshot-Datenpunkt** mit einer Bild-URL oder Base64 zuweisen oder eine
Screenshot-Aktion verwenden, die über `winctrl.N.response` eine PNG-, JPEG- oder WebP-Data-URL zurückgibt.
Bei zurückgelieferten Werten werden `status=2` und das passende `lastCommand` geprüft; Antworten anderer Schaltflächen ersetzen das Bild nicht.
**Screenshot alle 60 Sekunden anfordern** und dessen Auslöser sind optional und zu Beginn deaktiviert.
Die Anforderung läuft nur in einer geöffneten, sichtbaren und beschreibbaren 3D-Ansicht, während der PC erreichbar ist und WinCtrl im Leerlauf ist.
Die letzte erfolgreiche Aufnahme bleibt sichtbar, während andere Befehle laufen. Dies ist kein Hintergrunddienst.
Für Monitore, die zuvor verknüpft wurden, fügen Sie die Datenpunkte `status`, `response` und `lastCommand` hinzu; wenn WinCtrl neu ausgewählt wird,
werden sie automatisch angeboten.

**Voraussetzung für echte Screenshots:** Die getestete offizielle WinCtrl-Companion-Version hat keinen nativen Screenshot-Block.
Eine geeignete Aktion oder eine andere Bildquelle muss separat eingerichtet werden. Dafür bringt das Update einen eigenen
[TypeScript-Helfer für Windows](/#/docs/adapterref/iobroker.home3d/tools/winctrl-capture/README.md) mit sichtbarer Bildschirmfreigabe und einem Tray-Menü mit. Ohne laufenden
Helfer oder eine andere Screenshot-Quelle werden keine neuen Aufnahmen erstellt.

## Bambu Lab X1C mit AMS

Der X1C zeigt ein AMS mit vier Spulen oberhalb des Druckers. In dessen Geräte-Feldern blendet **AMS auf dem Drucker anzeigen** die Einheit aus oder ein, und **Filamentfarben auswählen** wählt eine Farbe für jede Spule aus oder setzt sie auf den Datenpunkt zurück. Manuelle Farben wirken sich nur auf die Visualisierung aus. Wählen Sie jeden AMS-Farbdatenpunkt einzeln aus, wenn Sie eine andere AMS-Einheit verwenden; die automatische Zuordnung verwendet `ams.ams.0.tray.0..3.tray_color` des ausgewählten Druckers. Die Auswahl des Bambulab `gcode_state` verbindet außerdem diese vier Farben und `ipcam.rtsp_url`. Bei einem bestehenden Drucker wählen Sie diese Datenpunkte in seinen Feldern aus oder wählen den Status-Datenpunkt erneut aus.

Die Kamera-Schaltfläche öffnet den ausgewählten **Livestream-Datenpunkt**. RTSP/RTSPS benötigt einen externen Player wie VLC und einen auf diesem Gerät registrierten Protokollhandler. Für die Wiedergabe innerhalb der Seite geben Sie eine browserkompatible URL des Kamera-Servers an und wählen Browser-Player (zum Beispiel eine go2rtc-Player-Seite), Browser-Video oder MJPEG. Es gelten weiterhin die Unterstützung des Video-Codecs, die Regeln zu gemischten HTTPS-Inhalten und die Einbettungsberechtigungen des Kamera-Servers. Der Stream startet beim Klick und stoppt, wenn der Dialog geschlossen wird. Diese Funktion installiert keinen Kamera-Server.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.25.0 (2026-12-26)

- (bluefox) Robot vacuums: the map of a Dreame (adapter dreame with "Get Map" switched on, `map.mergedCloud`) can be aligned with the floor plan at its dock like that of a Roborock; the instance converts its positions into the plan, on the floor the robot was on while aligning (#20)

### 0.24.0 (2026-12-25)

- (bluefox) Robot vacuums: the map of a Roborock can be aligned with the floor plan at its dock (by the shape of the rooms, or moved, turned, sized and mirrored by hand); the adapter's instance then converts every position from the map into the plan and writes it to `home3d.0.robots`, so the robot drives where it really is (#20)

### 0.23.0 (2026-12-25)

- (bluefox) Boats: a lamp or a light strip over a berth with a tank under it switches again; before, a tap within a metre of the tank opened the tank
- (bluefox) Warnings can be acknowledged with ✓: an acknowledged warning disappears on every screen and shows again only once it was OK and reports an alarm again (new state `home3d.0.acknowledged`)
- (bluefox) `?quality=low` (or `high`, `auto`) in the address fixes the quality level of the 3D view, also in a kiosk browser that forgets its settings on a restart
- (bluefox) Floors at the same height (e.g. a floor of its own for the garden) stay together when the house view pulls the floors apart
- (bluefox) Own 3D objects: the shadow on the floor can be square, round or none
- (ticaki) Furniture builder: kitchen units. A base, wall or tall unit to the millimetre, its front row by row from top to bottom (drawers, doors, flaps, panels, open compartments, an oven, a dishwasher) with their heights, plinth, worktop with overhang and colour, a sink with a draining board or a hob, filler panels. The worktop and the plinth of one unit can go on over and under its neighbours, which then have none of their own, and into a corner. The help describes it step by step. A unit with an oven or a dishwasher shows its running time and "Done!" like the appliances.

### 0.22.0 (2026-12-25)

- (ticaki) Wall panel with display (NSPanel): "reachable" can also be linked with a datapoint that is on while the panel is not reachable (`info.unreachable`, role `indicator.maintenance.unreach`). The room's list of sensors then marks the panel only while it is offline, not all the time.
- (ticaki) The wall-hung toilets of the furniture library look like real ones: a bowl that hangs free of the floor, round at the front and narrowing downwards, with seat and lid at the usual height and a flush plate with two buttons. Placed ones change by themselves.
- (ticaki) Robot vacuum: with a position datapoint (JSON with `x`, `z`, `y` and `reference`, role `value.coordinates`) and optionally its direction, the robot in the 3D view drives where it really is, on the right floor, instead of in simulated lanes. While it reports `docked` it stands exactly in its dock. A button in the editor puts the dock where the robot stands, and the robot's parking position (X and Z) is shown there.
- (ticaki) Robot vacuum with station: besides the charging dock, a robot vacuum can have a tall station that empties it and washes its mop, with water tanks, a dust bag and a niche the robot parks in. A light bar shows its state: white while the robot is on its way, slowly blinking white while the station empties, washes or dries, red for a fault or maintenance, otherwise off; two optional datapoints tell that the station works or has a problem. It is in the furniture library, and "Model" changes a placed charging dock into it. The robot drives in and out at the front and cleans around the station.
- (ticaki) A robot vacuum without a position datapoint drives home in the 3D view when it is reported docked before it is drawn there, e.g. when it was carried back or "returning" was missed; before, it stopped where it was.
- (tt-tom17) New piece of furniture "District heating station": the cabinet where the heat network meets the house, with a glass card for flow and return temperature, the flow rate, the heat taken now, the meter reading and the house side (#3)
- (tt-tom17) The pipes of a district heating station can be laid by hand in the energy tool, like a cable (#3)
- (tt-tom17) New piece of furniture "District heating shaft": the cover outside where the pipes meet the network; the pipes end at it, so moving it moves their end (#3)
- (tt-tom17) The station and its shaft stand in the energy tool beside the meter and the grid point, where their pipes are laid (#3)

### 0.21.0 (2026-12-24)

- (bluefox) Technik: a Shelly battery device that sleeps between its reports (smoke, flood, H&T) no longer shows as unreachable right after each report. The Shelly adapter now writes "unreachable" together with "online" when such a device goes to sleep; both count only after 48 hours without a sign of life, as "online" did before.
- (bluefox) A deck hatch stands at its height ("Height" in the editor), e.g. on the coachroof or on the deck of an own 3D model, and opens there; before, it always stood on the floor and stayed hidden under such a deck.
- (bluefox) A boat's anchor is a Rocna now: a concave fluke with roll-bar, in true size, lying on the bow roller with its shank, hanging on the chain or dug into the seabed. The mounting height of the anchor in the editor sets the height of the roller.
- (bluefox) Anchor type in the editor: a Rocna (roll-bar), a Delta (plough) or the classic stock anchor, each lying in the roller, hanging and dug in as it does, with its own symbol in the plan.
- (bluefox) Flexible solar modules: a plan file can lay the modules of a field on a curved surface such as a boat's coachroof (`drape`: the heights of their corners), without frame and posts.
- (bluefox) Display for all devices: "For all devices" under ⚙ of the 3D view saves the display of this browser (room bar, walls, look, symbols, glass cards …) as the project's default. Every device takes it over once the next time it opens the page, a new tablet right away, and can change it on its own afterwards; "House default" brings it back at once (#12).
- (bluefox) Windows, doors and roof windows can have a name ("Kitchen window left"): their sensors, also those assigned by room, are named so in the room's list, under "What's up?", in the house check and in the counts, instead of the datapoint's name (#13).
- (bluefox) Furniture builder: "🛠 Build your own piece" at the top of the furniture library builds a cabinet (doors, drawers, plinth or feet, handles), a shelf, a table (square or round, on legs or a column), a lamp (floor, table, pendant or wall light) or a device with a screen, to your own measures in centimetres and in colours of your own, with a picture that follows every change. The pieces are kept in the pack "Own furniture" of the project, go along with its backup and floor plan files, and "Change in the builder" at a placed piece changes it everywhere it stands.
- (bluefox) More furniture: the library of the editor has some 600 more pieces in 24 packs (kitchen, bathroom, bedroom, kids' room, living room, office, home cinema, music, pets, building services, stairs, garden, workshop, vehicles, seasonal decoration and more), sorted by kind and found by room or search. They come with the adapter and need no internet.
- (bluefox) Sun hours: ⚙ Settings → ☀ Sun hours in the editor shows for a day (today, 21 March, 21 June, 21 December or any date) how long the sun shines straight through the windows of each room and onto the terrace, balcony and garden, with a strip of the day. The house shades itself with its walls, balconies and the eaves of its roof, and the houses and trees of the surroundings count when they are loaded. On a boat the heading of the compass counts, an open deck is lit like an area outside and a deck hatch lets the sun into the cabin below.
- (bluefox) 3D print: ⚙ Settings → 🧊 3D print (STL) in the editor saves the house as an STL file for a 3D printer, at 1:50, 1:87 (H0), 1:100, 1:160 (N) or 1:200: the walls with their doors and windows as openings, the floors, the stairs and the roof, in one piece or every floor on its own to lift off, furniture and outdoor areas on request. It shows the size and warns when a piece gets too big for most printers or the inner walls too thin to print.
- (bluefox) The plan on paper: a room's name and area no longer lie on the opening of a stair or on the stair itself.
- (ticaki) New window style "Gable window" for walls under the roof: a triangular or trapezoid window with a frame, from its sill up to the roof slope. Fixed glass, or a sash hung at its tall side (turn and tilt) or at the bottom (tilt) that follows the window contact and the tilt sensor.
- (ticaki) New furniture "Wall panel with display (NSPanel)": it hangs on the wall like a light switch, with a white or black housing. The display is bright while the panel is used, dim with the screensaver and dark while it is offline; a tap opens a menu with its two keys, which press a button or toggle a switch.

Older changes are in CHANGELOG_OLD.md.

## License

MIT License. The 3D frontend comes from an MIT-licensed project by Mastershort and was adapted for ioBroker, see
[NOTICE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/NOTICE) and [LICENSE](https://github.com/psychoschurik/ioBroker.home3d/blob/main/LICENSE).

Copyright (c) 2026 Denis Haev <dogafox@gmail.com>