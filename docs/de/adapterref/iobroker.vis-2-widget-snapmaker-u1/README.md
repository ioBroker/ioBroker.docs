# Snapmaker-U1-Widgets für VIS 2

[English](https://github.com/Negalein/ioBroker.vis-2-widget-snapmaker-u1/blob/main/README.md)

Beta 0.0.12 für VIS 2 mit Druckerübersicht, Kameras und Spoolman.

[Snapmaker U1 – Herstellerinformationen](https://www.snapmaker.com/en/snapmaker-u1)

## Voraussetzungen

VIS 2.20.8 oder neuer, js-controller 7.2.5 und Snapmaker-U1-Adapter 0.0.14; Spoolman muss im Hauptadapter eingerichtet sein. Das Widget liest nur native Zustände und schreibt keine Daten. Ein Browser mit ES-Modulen und Web Components ist erforderlich. Version 0.0.8 wurde mit VIS 2.20.8 auf einem ioBroker-Testsystem geprüft.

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

## Changelog

### **WORK IN PROGRESS**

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