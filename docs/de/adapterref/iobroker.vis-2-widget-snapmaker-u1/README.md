# Snapmaker-U1-Widgets für VIS 2

Version 0.0.23: Temperaturverlauf nach dem Öffnen aus dem vorhandenen Druckerspeicher anzeigen.

Version 0.0.22: Die Adapter-Metadaten enthalten die sieben neuesten Änderungseinträge.

Version 0.0.21: Die Editorvorschau der Drucksteuerung entspricht der Runtime-Darstellung; die Schaltflächen sind zentriert.

Version 0.0.20: Veraltete Druckerwerte im Offline-Zustand ausblenden und die Überschrift der Drucksteuerung optional verbergen.

[English](https://github.com/Negalein/ioBroker.vis-2-widget-snapmaker-u1/blob/main/README.md)

Beta 0.0.18 für VIS 2 mit Druckerübersicht, Kameras und Spoolman.

[Snapmaker U1 – Herstellerinformationen](https://www.snapmaker.com/en/snapmaker-u1)

> **Sicherheitshinweis:** Manuelle X/Y/Z-Fahrten und Referenzfahrten (einschließlich Home All) wurden entfernt. Beim Test konnte das Druckbett bei einer manuellen Z-Fahrt am Druckkopf anschlagen. Gemeldete Koordinaten und Verfahrgrenzen garantieren keinen sicheren Abstand. Den Hauptadapter auf v0.0.16 oder neuer aktualisieren, damit auch alte ioBroker-Achsbefehle nicht mehr ausgeführt werden. Druckvorschau, Pause und Fortsetzen bleiben verfügbar.

## Druckhistorie

**Snapmaker U1 Druckhistorie** zeigt bis zu zehn letzte Moonraker-Druckaufträge mit Ergebnis, Dauer und, falls vorhanden, Vorschaubild. Benötigt den Snapmaker-U1-Hauptadapter ab 0.0.17 und dessen Datenpunkt `printer.history.jobs`. Moonraker muss die Historie bereitstellen. Bei Verbindungsverlust blendet das Widget alte Einträge aus. Es sendet keine Druckerbefehle.

## Druckvorschau

**Snapmaker U1 Druckvorschau** zeigt das eingebettete Vorschaubild der aktuellen Druckdatei aus der gewählten Snapmaker-U1-Instanz. Eine Kamera oder die Drucker-GUI wird nicht benötigt. Die Druckvorschau muss im Hauptadapter aktiviert sein. Die Datei braucht ein eingebettetes Vorschaubild, und das Anzeigegerät muss die Bild-URL erreichen können. Die Kachel ist schreibgeschützt und unterstützt Vollbild.

In Aura für den Vollbild-Knopf **Klick auf die Komponente → Komponente** wählen.

## Pause und Fortsetzen

**Snapmaker U1 Drucksteuerung** sendet nach Bestätigung Pause oder Fortsetzen über den Hauptadapter. Erforderlich sind Snapmaker U1 ab 0.0.15, ausdrücklich gewählter PAXX12-Modus und Schreibrechte für die jeweiligen Druckauftrags-Datenpunkte. Nur die zum aktuellen Auftrag passende Aktion ist verfügbar. Die Kachel zeigt Erfolg erst nach Rückmeldung des Druckers. Wenn die Bestätigung ausbleibt, vor einem erneuten Versuch den Drucker prüfen. Im Editor werden keine Befehle gesendet.

In Aura für die Bedienung **Klick auf die Komponente → Komponente** wählen.

## Temperaturverlauf

**Snapmaker U1 Temperaturverlauf** zeigt Live-Kurven für vier Düsen, Druckbett und Einhausung, sofern verfügbar. Der Zeitraum ist von 5 bis 60 Minuten einstellbar. Stellt der Hauptadapter ab Version 0.0.22 den vorhandenen Moonraker-Temperaturspeicher bereit, lädt das Widget ihn beim Öffnen und zeigt danach Live-Werte. Moonraker hält normalerweise etwa 20 Minuten im Arbeitsspeicher; die tatsächliche Dauer hängt vom Drucker ab, und beim Druckerneustart wird der Speicher gelöscht. History, SQL oder InfluxDB sind nicht erforderlich. Falls der Speicher nicht verfügbar ist, beginnt der Verlauf beim Öffnen. Fehlende Messwerte bleiben Lücken. Die Farben lassen sich unter Darstellung einstellen.

## Einzelkamera

**Snapmaker U1 Einzelkamera** zeigt genau einen Stream ohne Druckvorschau. Füge das Widget zweimal hinzu, um zwei Kameras unabhängig zu platzieren und zu skalieren. Wähle je Widget einen Datenpunkt mit einer HTTP(S)-Stream-URL und das passende Format (**WebRTC / HTML** für eine eingebettete Kameraseite oder **MJPEG** für einen direkten Bildstream). Das Vollbild-Symbol vergrößert die gewählte Kamera, wenn der Browser Vollbild erlaubt. Das bisherige Kombi-Widget bleibt verfügbar.

In Aura: Unter **Klick auf die Komponente** den Wert **Komponente** wählen, damit der Vollbild-Knopf reagiert.

Wähle in der Einzelkamera die zugehörige Snapmaker-U1-Instanz. Bestehende Widgets ohne Auswahl verwenden `snapmaker-u1.0`. Meldet der Adapter den Drucker als nicht erreichbar, erscheint anstelle der Kamerastreams ein Hinweis; nach Wiederverbindung werden sie neu geladen. Ein unbekannter Verbindungszustand blockiert den Stream nicht. Die Prüfung betrifft die Druckerverbindung; ein unabhängig ausgefallener Kameraserver lässt sich insbesondere bei fremden iframe-Seiten nicht zuverlässig erkennen.

## Kompakte Statuskachel

**Snapmaker U1 Kompaktstatus** zeigt Druckstatus, Dateiname, Fortschritt und Restzeit auf kleiner Fläche. Die Kachel aktualisiert sich automatisch und bleibt schreibgeschützt. Bei fehlender Verbindung werden keine alten Druckwerte angezeigt. Die Kachel kann unabhängig von Druckvorschau und Kameras platziert werden.

In Aura ist die Kachel in **Web-Komponenten** zu finden. Falls beim separaten Medien-Widget die Vollbild-Knöpfe nicht reagieren, unter **Klick auf die Komponente** den Wert **Komponente** wählen; eine Kachel-Klickaktion wird dann nicht ausgeführt.

## Voraussetzungen

VIS 2.20.8 oder neuer, js-controller 7.2.5 und Snapmaker-U1-Adapter 0.0.14; Spoolman muss im Hauptadapter eingerichtet sein. Die Anzeigewidgets lesen native Zustände; die Drucksteuerung kann Druck und Beleuchtung steuern. Ein Browser mit ES-Modulen und Web Components ist erforderlich. Version 0.0.8 wurde mit VIS 2.20.8 auf einem ioBroker-Testsystem geprüft.

## Testinstallation

Sobald der Adapter im ioBroker-Latest-Repository verfügbar ist, kann er über den ioBroker Admin installiert werden. Eine Instanz dieses Widget-Adapters anlegen, falls sie nicht automatisch angelegt wird; VIS 2 neu starten. Im VIS-2-Editor das Widget im Adapter-Set hinzufügen und die Snapmaker-U1-Instanz wählen. Auf einer Testansicht zunächst mit mehreren Widget-Instanzen, Ansichtswechsel und Neustart prüfen.

Das Widget zeigt bei nicht verfügbarer Verbindung einen Hinweis auf möglicherweise veraltete Werte. Bei fehlender Nennkapazität wird kein Füllstand erfunden. Schwellen: unter 300 g gelb, unter 100 g rot. Die optionale Rotation zeigt Druckstatus und gewählte AFC-Lane an, sie misst keinen tatsächlichen Filamentvorschub. Die Lane-Zuordnung ist am echten Drucker noch zu bestätigen. Radius und 3D-Ansicht sind Näherungen mit einheitlicher Spulengeometrie.

Filamentfarben werden als sechsstelliger RGB- oder achtstelliger RGBA-Hexcode mit oder ohne `#` akzeptiert. Das Widget zeigt den RGB-Anteil deckend und passend zur AFC-Farbe; die Transparenz des Filaments wird nicht dargestellt.

## Druckerübersicht und Kameras

Die Übersicht zeigt Druckauftrag, Fortschritt (der Adapter liefert bereits Prozentwerte), Layer, Z-Position, vier Extrudertemperaturen, Bett- und Kammertemperatur, geschätzte Restzeit und Verbindungsstatus. Optional kann der Datenpunkt eines Akkus über die Datenpunktauswahl gewählt werden. Fehlende Schätzungen werden als unbekannt angezeigt. Das Widget ist schreibgeschützt.

Das Medien-Widget zeigt die native Druckvorschau und bis zu zwei Kamerastreams. Snapmaker-Instanz wählen und den Stream-Datenpunkt jeder Kamera über die Datenpunktauswahl auswählen, beispielsweise `snapmaker-u1.0.cameras.<kamera-id>.streamUrl`. Für jede Kamera **WebRTC / HTML** oder **MJPEG** auswählen. Nicht benötigte Kamerafelder leer lassen. Vollbild hängt vom Browser ab. Kamera- und Vorschauladressen müssen vom Anzeigegerät erreichbar sein; HTTPS-Mixed-Content oder iframe-Regeln des Streamservers können die Anzeige verhindern. Die Kompatibilität der Kameradienste und echte Streams müssen getestet werden. Die automatische Auflösungsumschaltung ist noch nicht implementiert.

Kamera-Stream-Datenpunkte können aus beliebigen Adaptern stammen; der gewählte Datenpunkt muss eine HTTP(S)-URL enthalten.

## Darstellung

Jedes Widget besitzt eigene Einstellungen: automatisches, helles oder dunkles Grunddesign; Farben für Panel, Karten, Text, Nebentext, Warnung und Alarm; Schriftauswahl oder eigene Schriftart, Schriftgröße, Schriftstärke, Kursiv und Unterstreichung. Leere Farbfelder verwenden das Grunddesign. Eine eigene Schriftart hat Vorrang vor der Auswahl; die Schrift muss auf dem Anzeigegerät installiert oder anderweitig verfügbar sein. Die Filamentfarben stammen weiterhin aus Spoolman. Bei eigenen Farben auf ausreichenden Kontrast achten.

## Migration vom Testadapter

Das bisherige Testpaket hieß `iobroker.vis-2-snapmaker-u1`; dieses Paket heißt `iobroker.vis-2-widget-snapmaker-u1`. Vor der Migration alle betroffenen VIS-Projekte exportieren. Das neue Paket installieren, anschließend den alten Testadapter entfernen und den VIS-Editor neu laden. Beide Pakete registrieren dieselben Komponenten-Tags, sodass VIS bei gleichzeitiger Installation möglicherweise nur die alten Widgets lädt. Nach dem Entfernen bestehende Ansichten, Einstellungen und Live-Daten prüfen. Die Komponenten-Tags bleiben gleich; die Projektsicherungen bis zum Abschluss der Prüfung aufbewahren.

Die Spulengröße kann zwischen 40 und 240 Pixeln eingestellt werden. In der Drucksteuerung lassen sich Überschrift und normaler Statustext unabhängig voneinander ausblenden. Bestätigungen und Fehlermeldungen bleiben sichtbar. Der Editor zeigt die Runtime-Darstellung mit deaktivierten Bedienelementen. Die Druckerübersicht zeigt bei fehlender oder unbekannter Verbindung keine alten Live-Werte.

## Druckraumbeleuchtung

Die Drucksteuerung bietet eine Lichttaste, wenn der Hauptadapter die Beleuchtung unterstützt und der gewählte PAXX12-Drucker `led cavity_led` meldet. Bei fehlendem Status, fehlender Verbindung und im Editor ist die Taste deaktiviert. Der Zustand wird erst nach Rückmeldung des Druckers angezeigt. Der veröffentlichte Hauptadapter v0.0.18 stellt die benötigten `printer.light.*`-Datenpunkte noch nicht bereit; für die Lichtsteuerung ist eine Hauptadapter-Version mit diesen Datenpunkten erforderlich.

## Changelog

### **WORK IN PROGRESS**

### 0.0.23 (2026-12-28)

- Restore the temperature chart from the printer’s existing memory after reopening.

### 0.0.22 (2026-12-25)

- Keep only the seven most recent release notes in adapter metadata.

### 0.0.21 (2026-12-22)

- Match the control widget's editor preview to the runtime layout and center the buttons.

### 0.0.20 (2026-12-21)

- Hide stale printer readings while offline and add an option to hide the print control title.

### 0.0.19 (2026-12-20)

- Show a camera placeholder when the selected printer is offline and reload the stream after reconnection.

- Add optional chamber light control using the main adapter’s detected, confirmed light state.

- Add adjustable spool size, improve the low-fill spool shape and allow hiding ordinary control status text.

### 0.0.18 (2026-12-18)

- Update repository metadata.

### 0.0.17 (2026-12-16)

- Add read-only history for up to ten recent Moonraker print jobs, with results, duration and optional previews.

### 0.0.16 (2026-12-16)

- Safety: Remove manual X/Y/Z movement and homing (Home All).
- Add a dedicated print preview and confirmed Pause/Resume controls without manual axis movement.

### 0.0.15

- Add live temperature history for four nozzles, the print bed and the enclosure with configurable colors.

### 0.0.14

- Add a standalone camera widget with MJPEG, WebRTC / HTML and fullscreen.

### 0.0.13

- Add a compact, read-only Snapmaker U1 status tile.

### 0.0.12

- Translate widget configuration labels into all ioBroker languages.

### 0.0.11

- Update release tooling and Dependabot configuration.

### 0.0.10

- Improve widget language fallback, documentation and Node.js requirements.
- Add code checks and maintenance automation.

### 0.0.9

- Complete translations of release notes.

### 0.0.8

- Support VIS 2.20.8 and newer.

### 0.0.7

- Prepare a verified public release.

### 0.0.6

- Prepare the first public beta with printer overview, camera and Spoolman widgets.

## License

Copyright (c) 2026 Negalein <negalein@gmail.com>. MIT; see [LICENSE](LICENSE).