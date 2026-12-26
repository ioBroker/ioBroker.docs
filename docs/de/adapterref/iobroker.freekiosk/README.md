---
chapters: {"pages":{"en/adapterref/iobroker.freekiosk/README.md":{"title":{"en":"ioBroker.freekiosk"},"content":"en/adapterref/iobroker.freekiosk/README.md"},"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md":{"title":{"en":"Third-party notices"},"content":"en/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.freekiosk/README.md
title: ioBroker.freekiosk
hash: qEF+bn0y+px318iWiWRtP2hkWlTF/iX7S8y8oLNTWEQ=
---
![Logo](../../../en/adapterref/iobroker.freekiosk/admin/freekiosk.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.freekiosk.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.freekiosk.svg)
![Anzahl der Installationen](https://iobroker.live/badges/freekiosk-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/freekiosk-stable.svg)
![NPM](https://nodei.co/npm/iobroker.freekiosk.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/typhosj/ioBroker.freekiosk/workflows/Test%20and%20Release/badge.svg)

# ioBroker.freekiosk

## FreeKiosk-Adapter für ioBroker

[FreeKiosk](https://freekiosk.app) ([RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk)) ist eine Open-Source-Kiosk-App für Android-Tablets und eine Alternative zu Fully Kiosk Browser. Dieser Adapter liest den Status Ihrer FreeKiosk-Tablets in ioBroker-Datenpunkte ein und ermöglicht es Skripten, Blockly und vis, sie zu steuern: Bildschirm, Helligkeit, Lautstärke, URL, Bildschirmschoner, Text-to-Speech, Screenshots, Kamerafotos, Bewegungserkennung, Fernbedienungstasten und Anzeigemodus.

Jedes Tablet kommuniziert entweder über REST (der Adapter fragt das Tablet ab) oder über MQTT (das Tablet sendet an einen im Adapter integrierten Broker).

## Anforderungen

- FreeKiosk 2.0.0 oder neuer, 2.1.1 oder neuer wird empfohlen: Ältere Versionen verlieren den MQTT-Status nach einer Wiederverbindung und ignorieren einige MQTT-Befehle, und das Umschalten der automatischen Helligkeit sowie das Öffnen der Einstellungen erfordern 2.1.0 (siehe Bekannte Einschränkungen).
- Node.js 22.19 oder neuer (erforderlich von der MQTT-Broker-Bibliothek aedes 2)
- ioBroker-Admin 7.8.21 oder neuer (die Tablet-Liste ist der Geräte-Manager des Admin-Adapters)

## Einrichtung über REST

1. Öffnen Sie in FreeKiosk Einstellungen > Erweitert > REST API, aktivieren Sie sie und notieren Sie sich den Port (Standard 8080). Optional können Sie einen API-Schlüssel festlegen.
2. Aktivieren Sie in FreeKiosk "Allow remote control", andernfalls lehnt das Tablet alle Befehle ab.
3. Fügen Sie das Tablet wie unter „Tablets“ beschrieben hinzu: Transport `REST`, der Host und der Port des Tablets. Falls Sie einen API-Schlüssel festgelegt haben, tragen Sie ihn auf dem REST-Tab ein.
4. Auf dem REST-Reiter wird außerdem das Abfrageintervall in Sekunden festgelegt (Standard 30, zulässig sind 5 bis 3600; Werte außerhalb dieses Bereichs werden auf den Grenzwert gesetzt). Eine neue Abfrage startet erst, wenn die vorherige abgeschlossen ist.

## Einrichtung über MQTT

1. Öffnen Sie in den Adapter-Einstellungen den Reiter MQTT und legen Sie den Port (Standard 1886), einen Benutzer und ein Passwort fest. Das Basis-Topic (Standard `freekiosk`) muss mit dem Basis-Topic in den MQTT-Einstellungen von FreeKiosk übereinstimmen.
2. Öffnen Sie in FreeKiosk Einstellungen > Erweitert > MQTT und tragen Sie den ioBroker-Host als Broker, den Port, denselben Benutzer und dasselbe Passwort, dasselbe Basis-Topic sowie einen Gerätenamen ein.
3. Aktivieren Sie in FreeKiosk "Allow remote control".
4. Fügen Sie das Tablet wie unter „Tablets“ beschrieben hinzu, mit dem Transport `MQTT` und dem Gerätenamen von FreeKiosk als Topic-ID. Der Broker startet mit dem ersten MQTT-Tablet; bis dahin meldet FreeKiosk „connection refused“. Ein Tablet, das sich unter einer Topic-ID verbindet, die kein Tablet verwendet, wird mit der Topic-ID protokolliert, die Sie hinzufügen müssen.
5. Der Benutzer und das Passwort auf dem MQTT-Tab sind im Formular optional, MQTT-Tablets benötigen sie jedoch: Ohne sie zeigt die Karte jedes MQTT-Tablets das Problem an, und das Tablet startet nicht.

Nur über MQTT verfügbar: Bewegungserkennung, dauerhaft aktive Bewegungserkennung, periodische Screenshots und Kamerafotos sowie deren Intervalle. Screenshots und Kamerafotos funktionieren über beide Transportwege: Über REST lädt der Adapter sie direkt herunter, wenn Sie die Schaltfläche drücken (Screenshot als PNG, Kamerafoto als JPEG); über MQTT veröffentlicht das Tablet sie (als JPEG) im Broker, allerdings nur für die Bildstreams, die in den MQTT-Einstellungen von FreeKiosk aktiviert sind. `images.screenshotEnabled` und `images.cameraEnabled` zeigen an, welche aktiviert sind; eine Aufnahme eines deaktivierten Streams wird mit einer Warnung abgelehnt.

## Tablets

Tablets werden im ioBroker-Geräte-Manager verwaltet, dem Tab „Tablets“ der Instanzeinstellungen und zugleich dem Eintrag Geräte-Manager in der Admin-Seitenleiste. Jedes Tablet ist eine Karte mit Name, Transport, Host oder Topic-ID und Status. Mit „Tablet hinzufügen“ legen Sie ein Tablet an (maximal 50), und über die Schaltflächen auf einer Karte bearbeiten, aktivieren oder deaktivieren und löschen Sie es. Die Tabs REST und MQTT behalten ihre Schaltfläche Speichern, und beim Speichern wird der Adapter neu gestartet.

- Änderungen auf den Karten wirken sofort und erfordern keinen Neustart: Ein hinzugefügtes oder aktiviertes Tablet startet, ein deaktiviertes oder gelöschtes Tablet wird angehalten.
- Die Steuerelemente einer Karte (Bildschirm, Bildschirmschoner, Helligkeit, Lautstärke, Neuladen) funktionieren nur, solange das Tablet erreichbar ist. Admin 8.3.30 und neuer deaktiviert sie, während das Tablet offline ist; Aktivieren, Bearbeiten und Löschen bleiben verfügbar.
- Die Tablet-Liste benötigt eine laufende Instanz. Solange die Instanz gestoppt ist, zeigt der Tab „instance is not active“ an. Der Adapter läuft auch ohne Tablets und ohne Broker einwandfrei, daher ist dies nur nach einem Absturz relevant.
- Beim Löschen werden die Objekte des Tablets und die gespeicherten Bilder entfernt. Hat einer seiner Datenpunkte benutzerdefinierte Einstellungen, etwa eine Historie, löscht der Adapter nichts und teilt Ihnen mit, welche Datenpunkte dies verhindern (die ersten 10 und die Anzahl weiterer). Entfernen Sie dann die benutzerdefinierten Einstellungen und löschen Sie das Tablet erneut. Derselbe Schutz gilt für die nur für MQTT vorhandenen Datenpunkte, die der Adapter entfernt, wenn ein Tablet auf REST umgestellt wird.
- Ein Tablet, dessen gespeicherte Einstellungen fehlen oder ungültig sind (zum Beispiel ein Objekt, das nach einem fehlgeschlagenen Löschvorgang übrig geblieben ist, oder ein von einem Skript erzeugtes), wird mit seinem Fehler auf der Karte angezeigt. Bearbeiten und Löschen funktionieren weiterhin; es läuft jedoch nicht.
- Ein REST-Tablet, das mit 401 antwortet (API-Schlüssel fehlt oder ist falsch), beendet die Abfrage und zeigt dies auf seiner Karte an. Die Korrektur des Schlüssels im Reiter REST startet die Instanz neu; wird er stattdessen in FreeKiosk korrigiert, deaktivieren und aktivieren Sie das Tablet anschließend erneut.
- Die Seite "Health" von Admin 8.4.0 und neuer listet jedes aktivierte Tablet auf, das nicht funktioniert, mit demselben Grund wie auf seiner Karte: ungültige Einstellungen, ein fehlgeschlagener Start, ein MQTT-Broker, der nicht läuft, oder ein abgelehnter API-Schlüssel. Außerdem warnt sie vor jedem online erreichbaren Tablet mit weniger als 10 % freiem Speicher, basierend auf dem letzten Status. Ein Tablet, das nur offline ist, wird dort nicht aufgeführt; Admin meldet Offline-Geräte selbst.

Die Felder eines Tablets:

- **Name**: wird auf der Karte angezeigt, höchstens 64 Zeichen. Bei leerem Feld wird die Objekt-ID verwendet.
- **Objekt-ID**: ASCII-Buchstaben, Ziffern, `_` und `-`, höchstens 32 Zeichen, unabhängig von Groß- und Kleinschreibung eindeutig und nicht `info`. Sie kann nach dem Anlegen des Tablets nicht mehr geändert werden, da die Objekte und ihre Historie daran hängen. Um eine andere ID zu verwenden, legen Sie ein neues Tablet an und löschen das alte.
- **Transport**: `REST` oder `MQTT`. Alle Felder bleiben beim Umschalten erhalten, sodass das Zurückschalten Host bzw. Topic-ID wiederherstellt.
- **Host und Port** (nur REST): ein Hostname oder eine IP-Adresse ohne `http://`, Pfad oder IPv6-Zone (`%wlan0`); der Port ist standardmäßig 8080.
- **Topic-ID** (nur MQTT): der Gerätename von FreeKiosk aus den MQTT-Einstellungen, maximal 64 Zeichen; bei leerem Feld wird die Objekt-ID verwendet. FreeKiosk sendet den Namen unverändert (zum Beispiel den Modellnamen `KFTRPWI`); der Adapter vergleicht ihn in Kleinbuchstaben, wobei jedes Zeichen außer `a-z`, `0-9`, `_` und `-` als `_` gewertet wird. Daher sind `KFTRPWI` und `kftrpwi` bzw. `Wall Display` und `wall_display` dasselbe Tablet. Topic-IDs müssen in dieser Form eindeutig sein.

Solange der MQTT-Tab unvollständig ist (Port, Basis-Topic, Benutzer oder Passwort), kann ein MQTT-Tablet weder hinzugefügt noch aktiviert werden, und ein aktiviertes Tablet kann nicht mit MQTT gespeichert werden, egal ob Sie es auf MQTT umstellen oder es bereits MQTT verwendet. Die Meldung fordert Sie auf, zuerst den MQTT-Tab vollständig auszufüllen. Ein deaktiviertes Tablet kann bearbeitet und auf MQTT umgestellt werden und lässt sich aktivieren, sobald der MQTT-Tab vollständig ist.

### Aktualisierung von 0.1.x

Beim ersten Start dieser Version wird die Gerätetabelle der Instanzeinstellungen in Geräteobjekte umgewandelt, eines pro Zeile, und die Einstellungen der Tabelle bleiben erhalten. Es wird nichts gelöscht. Zeilen ohne verwendbare Objekt-ID, Zeilen, deren Objekt-ID doppelt vorkommt (unabhängig von Groß- und Kleinschreibung), und Zeilen ab dem 50. werden nicht umgewandelt: Das Protokoll listet jede davon als Warnung mit Name, Transport, Host, Port und Topic-ID auf, damit Sie sie im Geräte-Manager erneut hinzufügen können. Ein Tablet, das 0.1.x aus der Tabelle entfernt, aber wegen benutzerdefinierter Einstellungen wie der Historie behalten hatte, erscheint deaktiviert, mit den fehlenden Einstellungen als Fehler; bearbeiten Sie es, um es wieder zu nutzen, oder löschen Sie es. Danach existiert die Tabelle in den Einstellungen nicht mehr, und der JSON-Export der Instanzeinstellungen enthält die Tablets nicht mehr (ein Objekt-Backup dagegen schon).

Wenn Sie anschließend zu 0.1.x zurückkehren, findet diese Version keine Tablets und löscht nichts. Das Speichern der Instanzeinstellungen von 0.1.x speichert jedoch eine leere Tabelle, und der nächste Start von 0.1.x löscht dann jedes Tablet, dessen Datenpunkte keine benutzerdefinierten Einstellungen haben. Tragen Sie die Tablets mit ihren alten Objekt-IDs in den Einstellungen von 0.1.x erneut ein, bevor Sie diese speichern.

## Sicherheit

Der integrierte Broker und die REST-API von FreeKiosk sind nicht verschlüsselt. Betreiben Sie beide ausschließlich in Ihrem LAN, leiten Sie deren Ports niemals ins Internet weiter und verwenden Sie ein Broker-Passwort, das Sie nirgendwo sonst verwenden.

Wer Nachrichten an die Adapter-Instanz senden darf, kann Tablets hinzufügen, ändern und löschen, und der REST-API-Schlüssel wird an den für ein Tablet eingetragenen Host gesendet. ioBroker erlaubt dies standardmäßig nur der Administratorgruppe; belassen Sie die Berechtigung `sendto` bei den Administratoren. Dasselbe gilt für alle, die die Objekte des Adapters ändern dürfen, da der Host eines Tablets in seinem Geräteobjekt gespeichert wird.

## Staaten

Jedes Tablet ist ein Geräteobjekt, benannt nach seiner Objekt-ID.

| Kanal      | Inhalt                                                                                                                                                                                                                                                                                                 |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `info`     | `unreachable` (true, solange das Tablet offline ist), letzte Aktualisierung, Transport, FreeKiosk-Version, Modell, Hersteller, Android-Version, IP, Geräteeigentümer und Kiosk-Modus                                                                                                                   |
| `battery`  | Füllstand, Ladevorgang, Temperatur                                                                                                                                                                                                                                                                     |
| `screen`   | Bildschirm ein/aus, Helligkeit, Bildschirmschoner (aktiv, sowie ein Schalter, der den zuletzt bestätigten Befehl anzeigt, da FreeKiosk die Einstellung nicht meldet), Schalter für die automatische Helligkeit                                                                                         |
| `webview`  | aktuelle URL (beschreibbar zum Navigieren), Ladevorgang, Zurück möglich, URL-Rotation                                                                                                                                                                                                                  |
| `wifi`     | SSID, Signalstärke (dBm und %)                                                                                                                                                                                                                                                                         |
| `sensors`  | Licht, Näherung; über MQTT außerdem Bewegung und dauerhaft aktive Bewegung                                                                                                                                                                                                                             |
| `audio`    | Volumen                                                                                                                                                                                                                                                                                                |
| `system`   | belegter Speicher, freier Speicher                                                                                                                                                                                                                                                                     |
| `images`   | Pfade des neuesten Screenshots und der Kamerafotos mit deren Zeitpunkt; über MQTT außerdem Schalter und Intervalle für die automatische Aufnahme                                                                                                                                                       |
| `commands` | Neu laden, Aufwecken, Neustart, Cache leeren, Sperren, Benutzeroberfläche neu starten, PIN-Bildschirm der Einstellungen öffnen, Audio stoppen und Piepton, Screenshot, Kamerafotos, Start und Stopp der URL-Rotation, Text-to-Speech, Toast, App starten, JavaScript ausführen, Audio abspielen, Modus |
| `remote`   | D-Pad und Navigationstasten, Taste, Tastenkombination und Texteingabe                                                                                                                                                                                                                                  |

- Schaltflächen: beschreiben mit `true`.
- `screen.autoBrightness` lässt FreeKiosk die Helligkeit anhand des Lichtsensors einstellen. Schalten Sie es aus, kehrt das Tablet zur manuell eingestellten Helligkeit zurück; das Schreiben von `screen.brightness` schaltet es ebenfalls aus. FreeKiosk ignoriert beides, wenn dessen Helligkeitsverwaltung deaktiviert ist.
- `commands.openSettings` öffnet den PIN-Bildschirm der FreeKiosk-Einstellungen; die PIN muss weiterhin auf dem Tablet eingegeben werden.
- `webview.url` erwartet eine http(s)-URL.
- `commands.audioPlay` akzeptiert eine URL oder JSON wie `{"url":"http://...","loop":false,"volume":50}`.
- `commands.mode` akzeptiert `{"mode":"webview","url":"http://..."}`, `{"mode":"external_app","package":"com.example.app"}` oder `{"mode":"media_player"}`. Ein `url` muss http(s) sein.
- Bilder werden im Dateispeicher der Instanz gespeichert. Um ein Bild in vis anzuzeigen, verwenden Sie den Pfad aus `images.*`; der Web-Adapter stellt es als `/freekiosk.0/<id>/<file>` bereit.
- Wenn beim Senden eines Befehls nichts passiert, prüfen Sie zuerst in FreeKiosk die Option "Allow remote control". Ist sie deaktiviert, lehnt REST Befehle ab, und ein MQTT-Tablet abonniert sie nicht. In beiden Fällen protokolliert der Adapter eine Warnung und bestätigt den Befehl nicht.
- Ein Befehl gilt erst als bestätigt, nachdem er zugestellt wurde: bei REST, wenn das Tablet mit Erfolg geantwortet hat, bei MQTT, wenn der Broker ihn an das Befehls-Abonnement des Tablets übergeben hat. Ist das Tablet offline, wird der Befehl mit einer Warnung verworfen und nicht in eine Warteschlange gestellt.

## Bekannte Grenzen

- Das Umschalten der automatischen Helligkeit und das Öffnen des PIN-Bildschirms der Einstellungen erfordern FreeKiosk 2.1.0 oder neuer. Über REST lehnen ältere Versionen beides ab, und der Adapter protokolliert eine Warnung; über MQTT ignorieren sie die Befehle, und `screen.autoBrightness` kehrt mit dem nächsten Status zum gemeldeten Wert zurück.
- FreeKiosk vor 2.1.0 sendet nach einer Wiederverbindung mit dem Broker keinen Status mehr über MQTT ([RushB-fr/freekiosk#328](https://github.com/RushB-fr/freekiosk/issues/328)): Das Tablet bleibt in ioBroker online und nimmt weiterhin Befehle entgegen, doch seine Datenpunkte können aufhören, sich zu aktualisieren. Aktualisieren Sie FreeKiosk auf 2.1.0 oder neuer. REST-Tablets sind nicht betroffen.
- Über MQTT ignoriert FreeKiosk vor 2.1.1 die Befehle UI neu starten, Sperren, Taste, Tastenkombination und Texteingabe ([RushB-fr/freekiosk#438](https://github.com/RushB-fr/freekiosk/pull/438)). Aktualisieren Sie FreeKiosk auf 2.1.1 oder neuer. REST-Tablets sind nicht betroffen.
- Der Adapter stellt bei jedem Start die Namen, Rollen und Einheiten seiner Datenpunkte und Kanäle wieder her, daher hat ein dort im Objektbrowser geänderter Name keinen Bestand. Der Name des Tablets selbst (sein Geräteobjekt) gehört Ihnen und bleibt erhalten. Benutzerdefinierte Einstellungen wie der Verlauf bleiben ebenfalls erhalten.
- Ein API-Schlüssel und ein Broker-Login werden von allen Tablets gemeinsam genutzt.
- Keine Verschlüsselung: Die REST-API von FreeKiosk spricht unverschlüsseltes HTTP, und der Broker verwendet kein TLS. Daher werden der API-Schlüssel, die Anmeldedaten des Brokers und die Befehle unverschlüsselt über das Netzwerk übertragen. Betreiben Sie die Tablets in einem vertrauenswürdigen Netzwerk.
- Der Adapter liest die Konfiguration eines Tablets beim Start und wenn Sie den Geräte-Manager verwenden. Wenn Sie das Geräteobjekt eines Tablets im Objektbaum oder mit einem Skript ändern oder löschen, wirkt sich die Änderung erst beim nächsten Start der Instanz aus; bis dahin läuft das Tablet mit den alten Werten weiter, während seine Karte die gespeicherten Werte anzeigt.
- Der MQTT-Broker bleibt geöffnet, nachdem das letzte MQTT-Tablet gelöscht oder deaktiviert wurde, und behält seinen Port, bis die Instanz neu gestartet wird.

## Logo

Das Adaptersymbol basiert auf dem FreeKiosk-Logo von [RushB-fr/freekiosk](https://github.com/RushB-fr/freekiosk) (neu gezeichnet, mit ergänzten Signalwellen) und wird unter der MIT-Lizenz dieses Projekts verwendet. Der Lizenzhinweis wird mit dem Adapter in [THIRD-PARTY-NOTICES.md](/#/docs/adapterref/iobroker.freekiosk/THIRD-PARTY-NOTICES.md) ausgeliefert.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.0.1 (2026-12-21)
* (typhosj) Requires Node.js 22.19 or newer: the MQTT broker library needs it since 1.0.0

### 1.0.0 (2026-12-21)
* (typhosj) First stable version, without breaking changes against 0.3.0
* (typhosj) On the "Health" page of admin 8.4.0 and later, the adapter lists every enabled tablet that does not work and why: invalid settings, a failed start, an MQTT broker that does not run, or a rejected REST API key. It also warns about online tablets with less than 10 % free storage
* (typhosj) While a tablet is offline, the Device Manager disables the controls of its card (admin 8.3.30 and later)
* (typhosj) Requirements: FreeKiosk 2.1.1 or newer is recommended
* (typhosj) Dependencies updated: @iobroker/dm-utils 3.3.0
* (typhosj) REST: a tablet that answers 401 shows "API key rejected" or "API key required" on its Device Manager card

### 0.3.0 (2026-12-11)
* (typhosj) (breaking) `info.online` is replaced by `info.unreachable` (role `indicator.maintenance.unreach`), so vis and iot recognize offline tablets (issue #10). The value is inverted: `true` means the tablet is offline. Adjust scripts and vis views that read `info.online`. A tablet deletes its `info.online` when it starts; a state with custom settings such as history is kept until the custom settings are removed.
* (typhosj) `screen.autoBrightness` is now a switch, also on the Device Manager card (FreeKiosk 2.1.0 or newer)
* (typhosj) New button `commands.openSettings` opens the settings PIN screen on the tablet (FreeKiosk 2.1.0 or newer)
* (typhosj) Known limits updated: the MQTT status after a reconnect is fixed in FreeKiosk 2.1.0; over MQTT, FreeKiosk before 2.1.1 ignores restart UI, lock and the keyboard commands; the REST API key and the broker login travel unencrypted

### 0.2.0 (2026-12-06)
* (typhosj) (breaking) Tablets are now added, edited and deleted in the Device Manager (tab "Tablets" and admin sidebar) instead of the table in the instance settings; changes apply at once without a restart (issue #5). The first start migrates the table to device objects. Requires admin 7.8.21 or newer. After a downgrade to 0.1.x, re-enter the tablets before saving the settings.
* (typhosj) `info.connection` is true only while at least one tablet is enabled, every enabled tablet runs and every running tablet is online.
* (typhosj) The MQTT broker starts with the first MQTT tablet and is tried again when an MQTT tablet is added, edited or enabled.
* (typhosj) The Device Manager cards have controls for screen, screensaver, brightness, volume and page reload, and a details dialog with FreeKiosk version, Android version, IP address and battery level
* (typhosj) Objects with custom settings such as history are no longer deleted: deleting such a tablet is refused with a list of these states, and a tablet switched to REST keeps its MQTT-only states until the custom settings are removed
* (typhosj) MQTT: the broker closes a connection that sends no login within 10 s and accepts at most 4 connections without login from one address, so idle connections from one host can no longer lock the tablets out
* (typhosj) MQTT: a subscription with a wildcard in place of the topic ID is refused
* (@GermanBluefox) The port of the MQTT broker is reported to js-controller 8, which warns when a port is used twice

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