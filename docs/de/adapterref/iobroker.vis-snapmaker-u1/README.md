# Snapmaker-U1-Widgets für VIS 1

[English](https://github.com/Negalein/ioBroker.vis-snapmaker-u1/blob/main/README.md)

Beta 0.0.14 für VIS 1 mit Druckerübersicht, Kameras und Spoolman.

[Snapmaker U1 – Herstellerinformationen](https://www.snapmaker.com/en/snapmaker-u1)

## Voraussetzungen

VIS 1.5.6 oder neuer, js-controller 7.2.5 und Snapmaker-U1-Adapter 0.0.14; Spoolman muss im Hauptadapter eingerichtet sein. Das Widget liest nur native Zustände und schreibt keine Daten. Ein Browser mit ES-Modulen und Web Components ist erforderlich; die VIS-1-Cordova-App wird vom Host nicht unterstützt. Version 0.0.10 wurde mit VIS 1.5.6 auf einem ioBroker-Testsystem geprüft.

## Testinstallation

Sobald der Adapter im ioBroker-Latest-Repository verfügbar ist, kann er über den ioBroker Admin installiert werden. Eine Instanz dieses Widget-Adapters anlegen, falls sie nicht automatisch angelegt wird; VIS neu starten. Im VIS-1-Editor das Widget im Set „snapmaker-u1“ hinzufügen und die Snapmaker-U1-Instanz wählen. Auf einer Testansicht zunächst mit mehreren Widget-Instanzen, Ansichtswechsel und Neustart prüfen. Nach dem Update muss die Browserseite gegebenenfalls neu geladen oder der Cache geleert werden.

Das Instanzfeld schlägt gefundene Snapmaker-U1-Instanzen vor und erlaubt alternativ die manuelle Eingabe, zum Beispiel `snapmaker-u1.0`. Nach dem Herstellen der Verbindung das Widget erneut auswählen, um die Vorschläge zu aktualisieren.

Beim Aktualisieren eines bereits vorhandenen VIS-1-Widget-Sets zuerst die VIS-1-Instanz neu starten und warten, bis sie läuft. Anschließend auf dem ioBroker-Host `iobroker upload vis widgets` ausführen und den Editor im Browser vollständig neu laden. VIS 1.6.1 kopiert installierte Widget-Dateien beim Start, lädt geänderte Widget-Dateien aber möglicherweise nicht hoch, wenn sich die Widget-Set-Konfiguration nicht geändert hat. Der Befehl lädt die synchronisierten VIS-Widget-Dateien hoch; er installiert nicht die neue Adapterversion, deshalb den Adapter vorher aktualisieren.

Für vorhandene VIS-1-Views mit dem früheren Web-Component-Widget gibt es eine Kompatibilitätsvorlage, die die Einstellungen erhalten soll; dieser Weg muss auf dem echten Server geprüft werden. Vor dem Update die VIS-Projekte exportieren. Falls in einer VIS-2-View das Web-Component-Widget des VIS-1-Adapters verwendet wurde, muss es durch das Widget des VIS-2-Adapters ersetzt werden; die gespeicherten Widget-Typen sind unterschiedlich. Die Web-Komponente des VIS-2-Adapters kann in VIS 1 weiterhin unter „Web components“ erscheinen.

Das Widget zeigt bei nicht verfügbarer Druckerverbindung einen Hinweis auf möglicherweise veraltete Werte. Bei fehlender Nennkapazität wird kein Füllstand erfunden. Schwellen: unter 300 g gelb, unter 100 g rot. Die optionale Rotation zeigt Druckstatus und gewählte AFC-Lane an, sie misst keinen tatsächlichen Filamentvorschub. Radius und 3D-Ansicht sind Näherungen mit einheitlicher Spulengeometrie.

Filamentfarben werden als sechsstelliger RGB- oder achtstelliger RGBA-Hexcode mit oder ohne `#` akzeptiert. Das Widget zeigt den RGB-Anteil deckend und passend zur AFC-Farbe; die Transparenz des Filaments wird nicht dargestellt.

## Druckerübersicht und Kameras

Die Übersicht zeigt Druckauftrag, Fortschritt (der Adapter liefert bereits Prozentwerte), Layer, Z-Position, vier Extrudertemperaturen, Bett- und Kammertemperatur, geschätzte Restzeit und Verbindungsstatus. Optional kann der Datenpunkt eines Akkus über die Datenpunktauswahl gewählt werden. Fehlende Schätzungen werden als unbekannt angezeigt. Das Widget ist schreibgeschützt.

Das Medien-Widget zeigt die native Druckvorschau und bis zu zwei Kamerastreams. Snapmaker-Instanz wählen und den Stream-Datenpunkt jeder Kamera über die Datenpunktauswahl auswählen, beispielsweise `snapmaker-u1.0.cameras.<kamera-id>.streamUrl`. Für jede Kamera **WebRTC / HTML** oder **MJPEG** auswählen. Nicht benötigte Kamerafelder leer lassen. Vollbild hängt vom Browser ab. Kamera- und Vorschauladressen müssen vom Anzeigegerät erreichbar sein; HTTPS-Mixed-Content oder iframe-Regeln des Streamservers können die Anzeige verhindern. Die Kompatibilität der Kameradienste und echte Streams müssen getestet werden. Die automatische Auflösungsumschaltung ist noch nicht implementiert.

Kamera-Stream-Datenpunkte können aus beliebigen Adaptern stammen; der gewählte Datenpunkt muss eine HTTP(S)-URL enthalten.

## Darstellung

Jedes Widget besitzt eigene Einstellungen: automatisches, helles oder dunkles Grunddesign; Farben für Panel, Karten, Text, Nebentext, Warnung und Alarm; Schriftauswahl oder eigene Schriftart, Schriftgröße, Schriftstärke, Kursiv und Unterstreichung. Leere Farbfelder verwenden das Grunddesign. Eine eigene Schriftart hat Vorrang vor der Auswahl; die Schrift muss auf dem Anzeigegerät installiert oder anderweitig verfügbar sein. Die Filamentfarben stammen weiterhin aus Spoolman. Bei eigenen Farben auf ausreichenden Kontrast achten.

## Changelog

### **WORK IN PROGRESS**

### 0.0.14

- Add lint checks, release tooling and dependency maintenance.

### 0.0.13

- Translate widget configuration labels into all ioBroker languages.

### 0.0.12

- Improve widget language fallback, documentation and Node.js requirements.

### 0.0.11

- Complete translations of release notes.

### 0.0.10

- Support VIS 1.5.6 with a compatible data connection and editor settings.
- Remove the unnecessary VIS 2 restart and unused configuration value.

## License

Copyright (c) 2026 Negalein <negalein@gmail.com>. MIT; see [LICENSE](LICENSE).