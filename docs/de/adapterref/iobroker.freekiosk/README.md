---
chapters: {"pages":{"en/adapterref/iobroker.freekiosk/README.md":{"title":{"en":"ioBroker.freekiosk"},"content":"en/adapterref/iobroker.freekiosk/README.md"},"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md":{"title":{"en":"Third-party notices"},"content":"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.freekiosk/README.md
title: ioBroker.freekiosk
hash: yDfx65TBq3mML535rozWvhDFRz0uQzlGuWmdkXMNSt0=
---
![Logo](../../../en/adapterref/iobroker.freekiosk/admin/freekiosk.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.freekiosk.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.freekiosk.svg)
![Anzahl der Installationen](https://iobroker.live/badges/freekiosk-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/freekiosk-stable.svg)
![NPM](https://nodei.co/npm/iobroker.freekiosk.png?downloads=true)
![Testen und Release](https://github.com/typhosj/ioBroker.freekiosk/workflows/Test%20and%20Release/badge.svg)

# ioBroker.freekiosk

## FreeKiosk-Adapter für ioBroker

[FreeKiosk](https://freekiosk.app) ([RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk)) ist eine Open-Source-Kiosk-App für Android-Tablets und eine Alternative zu Fully Kiosk Browser. Dieser Adapter liest den Status Ihrer FreeKiosk-Tablets in ioBroker-Datenpunkte ein und ermöglicht es Skripten, Blockly und vis, sie zu steuern: Bildschirm, Helligkeit, Lautstärke, URL, Bildschirmschoner, Text-to-Speech, Screenshots, Kamerafotos, Bewegungserkennung, Fernbedienungstasten und Anzeigemodus.

Jedes Tablet kommuniziert entweder über REST (der Adapter fragt das Tablet ab) oder über MQTT (das Tablet sendet an einen im Adapter integrierten Broker).

## Anforderungen

- FreeKiosk 2.0.0 oder neuer (getestet mit 2.0.0 und 2.1.0-beta.1)
- Node.js 22.12 oder neuer

## Einrichtung über REST

1. Öffnen Sie in FreeKiosk Einstellungen > Erweitert > REST API, aktivieren Sie sie und notieren Sie sich den Port (Standard 8080). Optional können Sie einen API-Schlüssel festlegen.
2. Aktivieren Sie in FreeKiosk "Allow remote control", andernfalls lehnt das Tablet alle Befehle ab.
3. Fügen Sie in den Adapter-Einstellungen eine Zeile zur Geräteliste hinzu (siehe unten): Transport `REST`, Host und Port des Tablets. Falls Sie einen API-Schlüssel festgelegt haben, tragen Sie ihn auf dem Reiter REST ein.
4. Auf dem REST-Reiter wird außerdem das Abfrageintervall in Sekunden festgelegt (Standard 30, zulässig sind 5 bis 3600; Werte außerhalb dieses Bereichs werden auf den Grenzwert gesetzt). Eine neue Abfrage startet erst, wenn die vorherige abgeschlossen ist.

## Einrichtung über MQTT

1. Öffnen Sie in den Adapter-Einstellungen den Reiter MQTT und legen Sie den Port (Standard 1886), einen Benutzer und ein Passwort fest. Das Basis-Topic (Standard `freekiosk`) muss mit dem Basis-Topic in den MQTT-Einstellungen von FreeKiosk übereinstimmen.
2. Öffnen Sie in FreeKiosk Einstellungen > Erweitert > MQTT und tragen Sie den ioBroker-Host als Broker, den Port, denselben Benutzer und dasselbe Passwort, dasselbe Basis-Topic sowie einen Gerätenamen ein.
3. Aktivieren Sie in FreeKiosk "Allow remote control".
4. Fügen Sie eine Zeile zur Geräteliste hinzu (siehe unten) mit dem Transport `MQTT` und dem Gerätenamen von FreeKiosk als Topic-ID. Der Broker startet erst, sobald die Liste ein MQTT-Tablet enthält; bis dahin meldet FreeKiosk "connection refused". Ein Tablet, das sich unter einer Topic-ID verbindet, die nicht in der Liste steht, wird mit der einzutragenden Topic-ID protokolliert.

Nur über MQTT verfügbar: Bewegungserkennung, dauerhaft aktive Bewegungserkennung, periodische Screenshots und Kamerafotos sowie deren Intervalle. Screenshots und Kamerafotos funktionieren über beide Transportwege: Über REST lädt der Adapter sie direkt herunter, wenn Sie die Schaltfläche drücken (Screenshot als PNG, Kamerafoto als JPEG); über MQTT veröffentlicht das Tablet sie (als JPEG) im Broker, allerdings nur für die Bildstreams, die in den MQTT-Einstellungen von FreeKiosk aktiviert sind. `images.screenshotEnabled` und `images.cameraEnabled` zeigen an, welche aktiviert sind; eine Aufnahme eines deaktivierten Streams wird mit einer Warnung abgelehnt.

## Geräteliste

Eine Zeile pro Tablet, maximal 50 Zeilen. Eine Zeile, die die Validierung nicht besteht, wird protokolliert und übersprungen; die übrigen Tablets laufen weiter.

Wenn Sie eine Zeile löschen, entfernt der Adapter beim nächsten Start die Objekte und gespeicherten Bilder dieses Tablets (das Speichern der Einstellungen startet ihn neu). Hat einer seiner Datenpunkte benutzerdefinierte Einstellungen wie Historie, behält der Adapter alle Objekte und Bilder dieses Tablets, protokolliert eine Warnung mit den Namen dieser Datenpunkte und löscht sie beim ersten Start nach dem Entfernen der benutzerdefinierten Einstellungen. Dasselbe gilt für die nur über MQTT verfügbaren Datenpunkte eines auf REST umgestellten Tablets. Eine deaktivierte Zeile oder eine Zeile, die die Validierung nicht besteht, behält ihre Objekte. Das Ändern der Objekt-ID einer Zeile gilt als Löschen des alten Tablets und Hinzufügen eines neuen.

- **Objekt-ID**: ASCII-Buchstaben, Ziffern, `_` und `-`, maximal 32 Zeichen, unabhängig von Groß- und Kleinschreibung eindeutig und nicht `info`.
- **Transport**: `REST` oder `MQTT`.
- **Host und Port** (nur REST): ein Hostname oder eine IP-Adresse ohne `http://`, Pfad oder IPv6-Zone (`%wlan0`); der Port ist standardmäßig 8080. MQTT-Zeilen benötigen keines von beiden.
- **Topic-ID** (nur MQTT): der Gerätename von FreeKiosk aus den MQTT-Einstellungen, maximal 64 Zeichen; bei leerem Feld wird die Objekt-ID verwendet. FreeKiosk sendet den Namen unverändert (zum Beispiel den Modellnamen `KFTRPWI`); der Adapter vergleicht ihn in Kleinbuchstaben, wobei jedes Zeichen außer `a-z`, `0-9`, `_` und `-` als `_` gewertet wird. Daher sind `KFTRPWI` und `kftrpwi` bzw. `Wall Display` und `wall_display` dasselbe Tablet. Topic-IDs müssen in dieser Form eindeutig sein.

## Sicherheit

Der integrierte Broker und die REST-API von FreeKiosk sind nicht verschlüsselt. Betreiben Sie beide ausschließlich in Ihrem LAN, leiten Sie deren Ports niemals ins Internet weiter und verwenden Sie ein Broker-Passwort, das Sie nirgendwo sonst verwenden.

## Staaten

Jedes Tablet ist ein Geräteobjekt, benannt nach seiner ID in der Geräteliste.

| Kanal      | Inhalt                                                                                                                                                                                                                                                        |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info`     | Online-Flag, letzte Aktualisierung, Transport, FreeKiosk-Version, Modell, Hersteller, Android-Version, IP, Geräteeigentümer und Kiosk-Modus                                                                                                                   |
| `battery`  | Füllstand, Ladevorgang, Temperatur                                                                                                                                                                                                                            |
| `screen`   | Bildschirm ein/aus, Helligkeit, Bildschirmschoner (aktiv, sowie ein Schalter, der den zuletzt bestätigten Befehl anzeigt, da FreeKiosk die Einstellung nicht meldet), automatische Helligkeit (nur lesbar)                                                    |
| `webview`  | aktuelle URL (beschreibbar zum Navigieren), Ladevorgang, Zurück möglich, URL-Rotation                                                                                                                                                                         |
| `wifi`     | SSID, Signalstärke (dBm und %)                                                                                                                                                                                                                                |
| `sensors`  | Licht, Näherung; über MQTT außerdem Bewegung und dauerhaft aktive Bewegung                                                                                                                                                                                    |
| `audio`    | Volumen                                                                                                                                                                                                                                                       |
| `system`   | belegter Speicher, freier Speicher                                                                                                                                                                                                                            |
| `images`   | Pfade des neuesten Screenshots und der Kamerafotos mit deren Zeitpunkt; über MQTT außerdem Schalter und Intervalle für die automatische Aufnahme                                                                                                              |
| `commands` | Neu laden, Aufwecken, Neustart, Cache leeren, Sperren, Benutzeroberfläche neu starten, Audio stoppen und Piepton, Screenshot, Kamerafotos, URL-Rotation starten und stoppen, Text-to-Speech, Toast, App starten, JavaScript ausführen, Audio abspielen, Modus |
| `remote`   | D-Pad und Navigationstasten, Taste, Tastenkombination und Texteingabe                                                                                                                                                                                         |

- Schaltflächen: beschreiben mit `true`.
- `webview.url` erwartet eine http(s)-URL.
- `commands.audioPlay` akzeptiert eine URL oder JSON wie `{"url":"http://...","loop":false,"volume":50}`.
- `commands.mode` akzeptiert `{"mode":"webview","url":"http://..."}`, `{"mode":"external_app","package":"com.example.app"}` oder `{"mode":"media_player"}`. Ein `url` muss http(s) sein.
- Bilder werden im Dateispeicher der Instanz gespeichert. Um ein Bild in vis anzuzeigen, verwenden Sie den Pfad aus `images.*`; der Web-Adapter stellt es als `/freekiosk.0/<id>/<file>` bereit.
- Wenn beim Senden eines Befehls nichts passiert, prüfen Sie zuerst in FreeKiosk die Option "Allow remote control". Ist sie deaktiviert, lehnt REST Befehle ab, und ein MQTT-Tablet abonniert sie nicht. In beiden Fällen protokolliert der Adapter eine Warnung und bestätigt den Befehl nicht.
- Ein Befehl gilt erst als bestätigt, nachdem er zugestellt wurde: bei REST, wenn das Tablet mit Erfolg geantwortet hat, bei MQTT, wenn der Broker ihn an das Befehls-Abonnement des Tablets übergeben hat. Ist das Tablet offline, wird der Befehl mit einer Warnung verworfen und nicht in eine Warteschlange gestellt.

## Bekannte Grenzen

- Die Auto-Helligkeit kann gelesen, aber noch nicht geschaltet werden.
- FreeKiosk bis einschließlich 2.1.0-beta.1 sendet seinen Status nach einer erneuten Verbindung zum Broker nicht mehr über MQTT ([RushB-fr/freekiosk#328](https://github.com/RushB-fr/freekiosk/issues/328)). Das Tablet bleibt in ioBroker online und nimmt weiterhin Befehle entgegen, aber seine Datenpunkte können aufhören, sich zu aktualisieren. Die Korrektur ist in FreeKiosk zusammengeführt und wird mit dem nächsten Release ausgeliefert. REST-Tablets sind nicht betroffen.
- Der Adapter stellt bei jedem Start die Namen, Rollen und Einheiten seiner Objekte wieder her. Daher bleibt eine im Objektbrowser geänderte Bezeichnung nicht erhalten. Eigene Einstellungen wie die Historie bleiben erhalten.
- Ein API-Schlüssel und ein Broker-Login werden von allen Tablets gemeinsam genutzt.
- Keine TLS-Verschlüsselung für den Broker.

## Logo

Das Adaptersymbol basiert auf dem FreeKiosk-Logo von [RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk) (neu gezeichnet, mit ergänzten Signalwellen) und wird unter der MIT-Lizenz dieses Projekts verwendet. Der Lizenzhinweis wird mit dem Adapter in [THIRD-PARTY-NOTICES.md](/#/docs/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md) ausgeliefert.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (typhosj) Objects with custom settings such as history are no longer deleted: a tablet removed from the device table keeps its objects, and a tablet switched to REST keeps its MQTT-only states, until the custom settings are removed

### 0.1.0 (2026-11-05)
* (typhosj) MQTT: an empty image from the tablet no longer replaces the last stored image
* (typhosj) MQTT: commands are refused with a warning while "Allow remote control" is off in FreeKiosk, instead of being acknowledged
* (typhosj) MQTT: new states `images.screenshotEnabled` and `images.cameraEnabled`; a screenshot or camera capture of a stream that is off in FreeKiosk is refused with a warning instead of being acknowledged
* (typhosj) MQTT: the broker closes a client that publishes to a `$SYS/` topic
* (typhosj) MQTT: topic IDs match regardless of case and of characters other than a-z, 0-9, _ and -, because FreeKiosk sends its device name unchanged (such as `KFTRPWI`); commands go out in the spelling the tablet uses
* (typhosj) MQTT: the log says when the broker does not start because no MQTT tablet is configured, and names the topic ID to enter for a tablet that is not in the device table
* (typhosj) Screenshots and camera photos are stored one at a time per tablet and kind, so an older image can no longer overwrite a newer one; over REST, presses during a download lead to one more download
* (typhosj) The adapter now stops at once even while a connection to the broker is still being set up
* (typhosj) Names, roles and units of the adapter's objects are restored on every start
* (typhosj) The time states `info.lastUpdate` and `images.*Time` have the unit ms
* (typhosj) The web view URL and the display mode URL must start with http:// or https://; spaces around the web view URL are removed before it is sent
* (typhosj) The settings check object IDs, hosts, topic IDs, the base topic and the MQTT login before saving; object IDs and topic IDs must be unique
* (typhosj) REST: a host with an IPv6 zone (such as `%wlan0`) is rejected, because no URL can be built from it
* (typhosj) The objects and images of a tablet whose row was deleted from the device table are deleted at the next start
* (typhosj) REST: a tablet that answers 401 while no API key is set is logged as "requires an API key"; error messages keep the HTTP status even when the tablet's error answer is too large

Older changes: CHANGELOG_OLD.md

## License
MIT License

Copyright (c) 2026 typhosj <typhosj@gmx.de>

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