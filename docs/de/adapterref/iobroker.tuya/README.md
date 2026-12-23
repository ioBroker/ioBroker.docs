---
chapters: {"pages":{"en/adapterref/iobroker.tuya/README.md":{"title":{"en":"ioBroker.tuya"},"content":"en/adapterref/iobroker.tuya/README.md"},"en/adapterref/iobroker.tuya/PROXY.md":{"title":{"en":"Proxy instructions for mobile Phones"},"content":"en/adapterref/iobroker.tuya/PROXY.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tuya/README.md
title: ioBroker.tuya
hash: XjJCGIfQ8V8WW8gUMdHk/yQDGroFuQ6GfGsErs8PaLg=
---
![Logo](../../../en/adapterref/iobroker.tuya/admin/tuya.png)

![Anzahl der Installationen](https://iobroker.live/badges/tuya-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.tuya.svg)
![Testen und Veröffentlichen](https://github.com/Apollon77/iobroker.tuya/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/tuya/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.tuya.svg)

# ioBroker.tuya

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Der ioBroker-Adapter verbindet mehrere kleine und kostengünstige WLAN-Geräte mit der Tuya Cloud und nutzt hauptsächlich die Smartlife App/Alexa-Skill. Nach der Synchronisierung mit der jeweiligen Smartphone-App unterstützt der Adapter das Auslesen von Echtzeit-Statusaktualisierungen und die Steuerung dieser Geräte.

Abgesehen von Geräten, die mit der Smart Live App oder der Tuya App kompatibel sind.

Der Adapter verbindet sich lokal mit allen Geräten, die „immer mit WLAN verbunden“ sind. Geräte, die nur bei einem Ereignis online gehen, ihre Daten senden und dann wieder offline gehen (meist **batteriebetriebene Geräte** ), werden nur über die Tuya IoT Platform MQTT-Verbindung unterstützt (siehe unten).

Eine einzige Adapterinstanz kann lokal alle Geräte in einem Netzwerk erkennen und sich mit ihnen verbinden, die UDP-Pakete weiterleiten! In Docker-Umgebungen sind dafür zusätzliche Maßnahmen und möglicherweise Macvlan oder ähnliches erforderlich!

**Hinweis: Aufgrund der verwendeten Netzwerkports kann nur eine Instanz dieses Adapters auf einem Host ausgeführt werden.**

## Haftungsausschluss

**Alle Produkt- und Firmennamen sowie Logos sind Marken™ oder eingetragene® Marken ihrer jeweiligen Inhaber. Ihre Verwendung impliziert weder eine Zugehörigkeit zu noch eine Unterstützung durch diese oder verbundene Tochtergesellschaften! Dieses private Projekt wird in der Freizeit betrieben und verfolgt keine geschäftlichen Ziele.** **TUYA ist eine Marke der Tuya Global Inc.**

## Funktionalität: Lokale Funktionen vs. Cloud-Unterstützung

Dieser Adapter kann, falls gewünscht, größtenteils auch ohne die Tuya Cloud funktionieren.

Wenn Sie dies wünschen, ist eine einmalige Synchronisierung mit Ihrem Tuya Cloud-App-Konto erforderlich, sobald neue Geräte hinzugefügt werden. Geben Sie dazu die Cloud-Zugangsdaten in der Adapterkonfiguration ein und klicken Sie auf die Schaltfläche „Einmalig synchronisieren“. Die Cloud-Zugangsdaten müssen nicht gespeichert werden!

**Hinweis: Nach Abschluss der App-Synchronisierung kann es vorkommen, dass die Tuya Mobile App eine Anmeldung von einem Android-Gerät im Tuya-Konto meldet. Dies wird vom Adapter verursacht!**

Der Adapter empfängt dann lokale UDP-Nachrichten, um die lokalen IP-Adressen der Geräte zu ermitteln und eine lokale Verbindung herzustellen. Dies ist nur möglich, wenn die Tuya-App auf keinem Gerät geöffnet ist, da die meisten Geräte nur eine lokale Verbindung zulassen.

Wenn Sie Ihre Anmeldedaten für die Tuya-App (Smart Life App oder Tuya Smart App) in der Adapterkonfiguration speichern, werden die Geräte bei jedem Neustart des Adapters automatisch aktualisiert. Zusätzlich können die Zustände von Geräten, die nicht lokal verbunden sind, über die Tuya Cloud abgefragt und gesteuert werden.

Um Echtzeit-Updates für Geräte zu unterstützen, die nicht lokal verbunden sind, beispielsweise auch für batteriebetriebene Geräte, können Sie sich zusätzlich ein Konto auf der Tuya IoT-Plattform erstellen, Ihr App-Konto verknüpfen und eine Cloud-MQTT-Verbindung nutzen. Folgen Sie dazu den Anweisungen auf der Tuya IoT [-Plattform](https://developer.tuya.com/en/docs/iot/Platform_Configuration_smarthome?id=Kamcgamwoevrx) . **Hinweis: Das IoT-Plattform-Konto ist zeitlich begrenzt und muss anschließend monatlich verlängert werden!**

Wenn Sie die Tuya IoT-Plattform nutzen und im Protokoll eine Meldung wie „Verwenden Sie App-Cloud-Polling, da die letzte MQTT-Aktualisierung 29 Stunden zurückliegt. Bitte überprüfen Sie Ihren Tuya IoT Cloud-Status, um sicherzustellen, dass kein Dienst abgelaufen ist.“ erhalten, bedeutet dies, dass in letzter Zeit keine MQTT-Nachrichten empfangen wurden und der IoT Core Service höchstwahrscheinlich abgelaufen ist. Melden Sie sich bei der Tuya IoT-Plattform an und überprüfen Sie den Status des IoT Core Service. Falls dieser abgelaufen ist, verlängern Sie ihn (entweder monatlich direkt oder für bis zu 6 Monate nach einer manuellen Überprüfung durch Tuya-Mitarbeiter). Direktlink: <https://eu.iot.tuya.com/cloud/products?productType=all>

Mit diesem Funktionsumfang können Sie zwischen allen verfügbaren Optionen wählen und mit oder (abgesehen von den einmaligen Synchronisierungen) ohne die Tuya Cloud-Systeme arbeiten. Sie entscheiden.

Die frühere App-Proxy-Synchronisierung ist zwar noch in der Adapterkonfiguration verfügbar, wird aber nicht mehr empfohlen. Die neue einmalige Cloud-Synchronisierung ist wesentlich einfacher.

### Wenn die UDP-Erkennung nicht funktioniert

Werden die Geräte nicht korrekt über ihre UDP-Pakete erkannt, können Sie die IP-Adresse manuell festlegen, indem Sie den IP-Status des Geräts auf die korrekte IP-Adresse setzen. Alternativ können Sie das Geräteobjekt bearbeiten. Siehe <https://github.com/Apollon77/ioBroker.tuya/issues/221#issuecomment-702392636>

### Hinweis für batteriebetriebene Geräte

Wie bereits erwähnt, werden batteriebetriebene Geräte von diesem Adapter bei rein lokalen Verbindungen nicht unterstützt. Der Grund dafür ist, dass sie nicht permanent online sind, um Strom zu sparen. Sobald sie ein Signal empfangen, schalten sie sich online, senden das Update an die Tuya-Cloud-Server und schalten sich anschließend wieder ab. Sie senden keine UDP-Pakete und sind nicht lange genug online, damit der Adapter eine Verbindung zu ihnen herstellen kann.

Mithilfe der Tuya App Cloud-Funktion können Daten abgefragt werden, dies reicht jedoch möglicherweise nicht für Tür-/Fenster-/Präsenzmelder aus. Diese funktionieren nur mit der Tuya IoT Platform MQTT-Verbindung.

## Proxy-Synchronisierung (Fallback): Kompatible mobile Apps und Versionen

Die aktuellen Versionen der Tuya Smart und Smartlife App sind **nicht mehr mit der Funktionsweise des Adapters kompatibel** , da Tuya den gesamten vom Adapter abfangbaren Datenverkehr verschlüsselt hat. Einige ältere Versionen der Apps funktionieren derzeit noch.

- Smartlife App <3.14, beste Version 3.12.6!!
- Tuya Smart App <3.14, beste Version 3.12.x
- STL Smart Home App 1.1.1 (zuletzt aktualisiert im September 2019)
- Ucomen Home App (??)

**Wichtiger Hinweis für iOS-Nutzer:** Die hier beschriebene Proxy-Methode funktioniert nicht mehr. Ab Version 3.10 der Smart Life App ist die Kommunikation der App für den Proxy nicht mehr sichtbar. Mit allen Android-App-Versionen funktioniert sie jedoch weiterhin. Daher ist die beste Lösung ein Android-Emulator, wie er unter <https://forum.iobroker.net/topic/23431/aufruf-tuya-adapter-tests-verschl%C3%BCsselte-ger%C3%A4te/19> kurz beschrieben wird.

Dazu müssen Sie zunächst ein benutzerdefiniertes Stammzertifikat auf Ihrem Mobilgerät hinzufügen. Wenn Sie in der Adapterinstanzkonfiguration auf „Proxy starten“ klicken, wird das Zertifikat für Ihr System erstellt und ein QR-Code mit dem Download-Link angezeigt. Scannen Sie den QR-Code idealerweise mit Ihrem Mobilgerät und folgen Sie den Anweisungen, um das Stammzertifikat hinzuzufügen und ihm zu vertrauen. Falls der QR-Code nicht erreichbar ist (was beispielsweise bei der Verwendung von Docker vorkommen kann), öffnen Sie den „Proxy-Web-Info-Port“ in Ihrem Browser und klicken Sie in der Navigation auf „Root-CA“. Dort können Sie die CA-Datei ebenfalls herunterladen.

Schließen Sie nun die entsprechende Tuya Smart-App. Fügen Sie anschließend den Proxy-Port und den ioBroker-Host als „Manuellen“ Proxy für Ihre WLAN-Verbindung auf Ihrem Mobiltelefon hinzu.

Öffnen Sie nun die entsprechende Tuya Smart App und/oder laden Sie die Seite neu.

Die Administratorkonfiguration zeigt eine Erfolgsmeldung an, sobald das entsprechende Datenpaket empfangen wurde, und deaktiviert den Proxy 10 Sekunden später. Sie können den Proxy nun von Ihrem Telefon entfernen und das Zertifikat als vertrauenswürdig einstufen.

Unmittelbar danach sollten die Objekte mit aussagekräftigeren Namen versehen werden und von da an automatisch Live-Updates erhalten und miteinander kommunizieren können.

Die Synchronisierung ist nur bei der ersten Installation oder nach dem Hinzufügen neuer Geräte zu Ihrer App erforderlich.

Einige Images für bestimmte mobile Betriebssysteme finden Sie auf der [Proxy-Seite](/#/docs/adapterref/iobroker.tuya/PROXY.md) .

## Geräte, die keine aktuellen Daten liefern

Wir haben einige Geräte entdeckt – höchstwahrscheinlich solche mit Strom-/Energiestatusanzeige –, die nur dann aktuelle Werte anzeigen, wenn die mobile App mit ihnen verbunden ist. Sobald die App geschlossen wird, bleiben die alten Werte erhalten.

Diese Geräte funktionieren derzeit in den meisten Fällen nur über ein Abfrageintervall. Sie liefern nicht selbstständig aktuelle Werte. Sie können versuchen, dieses Problem zu umgehen, indem Sie die IoT-Plattform von Tuya verwenden und die MQTT-Option aktivieren.

Einige dieser Geräte liefern bei der Abfrage keine aktuellen Werte. Falls Sie ein solches Gerät besitzen, muss die Abfrage möglicherweise anders konfiguriert werden. Gehen Sie dazu wie folgt vor:

- Stoppe die Tuya-Instanz.
- Öffnen Sie die Admin-Oberfläche und wechseln Sie zum Tab „Objekte“. Suchen Sie dort das Objekt vom Typ „Gerät“, das dem betroffenen Gerät entspricht. Klicken Sie in der Ansicht „Admin-Objekte“ in dieser Zeile auf das Stiftsymbol.
- In der JSON-Ansicht des Objekts sehen Sie einen Abschnitt namens „native“. Fügen Sie in diesem Abschnitt „native“ einen neuen JSON-Schlüssel hinzu:

```json
"native": {
    "useRefreshToGet": true,
    ...
}
```

- Speichern Sie das Objekt, starten Sie den Adapter neu und prüfen Sie, ob die Werte nun aktualisiert wurden.

## Funktionen des Infrarot-Gateways

Im Objektbaum gibt es verschiedene Arten von IR-Geräten.

### Die IR-Gateway-/Sendergeräte

Dies ist das eigentliche Gerät, das Sie als Hardware besitzen. Dieses Gerät wird von in der mobilen App definierten Untergeräten (siehe unten) verwendet und kann zum Erlernen und Senden benutzerdefinierter IR-Codes genutzt werden.

Der Zustand „ir-learn“ dieses Geräts ist ein Trigger, der zum Erlernen von IR-Codes verwendet werden kann. Der erlernte Code wird anschließend im Zustand „202“ als Base64-kodierte Daten empfangen.

Der Zustand „ir-send“ kann verwendet werden, um einen Base64-kodierten IR-Code an das Gerät zu senden. Damit lässt sich der im Zustand „ir-learn“ gelernte Code senden.

**Diese Steuerungsmethode funktioniert nur mit dem „Haupt-IR-Gerät“.**

### Die IR-Teilgeräte

Die IR-Untergeräte verfügen über zahlreiche „ir-\*“-Zustände, die allesamt Tasten zur Auslösung des jeweiligen Tasten-/IR-Codes darstellen. Die IR-Zustände sollten dem Tastenlayout in der mobilen App entsprechen.

Manche Geräte verfügen über Kombinationszustände wie „M0\_T20\_S3“ (z. B. bei einer Daikin-Klimaanlage), was Modus 0, Temperatur 20 und Lüfterstufe 3 bedeutet. Tatsächlich muss die richtige Taste ausgewählt werden. Bisher haben wir keine allgemeine/automatische Methode gefunden, um die Tastenbelegung zu ermitteln. Die mobile App selbst versucht, diese Einstellungen zu speichern. Sobald Sie also etwas mit dem Adapter (oder der Infrarot-Fernbedienung des Geräts) auslösen, sind die Informationen in der App veraltet.

## Szenenmerkmale

Sobald die Cloud-Anmeldeinformationen der App eingegeben und gespeichert sind, liest der Adapter die Szenen aus der App aus und erstellt sie als Objekte im Adapter. Die Szenen können durch Setzen des Szenenstatus auf „true“ ausgelöst werden.

Der Auslöser wird dann an die Cloud gesendet.

## Gruppenfunktionen

Der Adapter liest außerdem definierte Gruppen aus und erstellt entsprechende Zustände. Der Gruppenwert wird zudem aus der Cloud abgefragt und im Adapter aktualisiert. Die Steuerung von Gruppen erfolgt ebenfalls über die Cloud, da der Gruppenstatus sonst nicht synchron wäre.

## Gerätemanager

Der Reiter „Geräte“ des Admins (Gerätemanager) zeigt pro Gerät, Gerätegruppe und Szene eine Karte an:

- den Verbindungsstatus (Untergeräte zeigen den ihres Gateways) und den Batteriestand
- die wichtigsten Werte: Leistung, Spannung, Stromstärke, Energie, Temperatur und Luftfeuchtigkeit
- Schalter und Helligkeitsregler, um das Gerät direkt zu steuern
- die Aktionen „Werte jetzt lesen“, „Erneut verbinden“, „Verbindungseinstellungen“ (IP-Adresse, Protokollversion, lokaler Schlüssel und „Nicht lokal verbinden“) und „Gerät löschen“. Der gespeicherte lokale Schlüssel wird nicht angezeigt: Lassen Sie das Feld leer, um ihn beizubehalten. Ein neuer Schlüssel hat 16 Zeichen
- die Details mit allen Datenpunkten des Geräts; die gängigen Datenpunkte (etwa 250 Tuya-Codes und die Bits der Fehler-Datenpunkte) werden mit übersetzten Namen angezeigt, der Tuya-Code steht im Tooltip

Die Schalter von Energiezählern und Leistungsschaltern schalten einen ganzen Stromkreis ab und werden daher erst nach einer Bestätigung geschaltet: Die Karte zeigt deren Zustand als Symbol an, ein Klick darauf fragt zuerst nach. In den Details fragen diese Schalter sowie Datenpunkte, die etwas am Gerät zurücksetzen (z. B. den Energiezähler oder die Werkseinstellungen), ebenfalls nach einer Bestätigung.

Die Schaltfläche „Mit App-Cloud synchronisieren“ in der Symbolleiste liest die Geräte, lokalen Schlüssel und Schemata erneut aus dem App-Konto ein (nur mit gespeicherten Zugangsdaten für die App-Cloud).

Ein gelöschtes Gerät wird erneut angelegt, wenn es noch im App-Konto vorhanden ist (bei der nächsten Cloud-Synchronisation) oder wenn es im Netzwerk noch UDP-Broadcasts sendet. Das Löschen eines Gateways löscht auch dessen Untergeräte; sie kommen mit der nächsten Cloud-Synchronisation wieder.

## Konvertierte/Verbesserte Datenpunkte

Die Daten einiger Datenpunkte sind kodiert und müssen daher entschlüsselt und neu verschlüsselt werden, wenn Änderungen zugelassen werden.

### Bitmap-Felder

Einige Felder enthalten Bitmaps, d. h. sie bestehen aus einer Zahl, wobei jedes Bit einen Zustand repräsentiert. Der Adapter wandelt diese Felder in Unterzustände wie X-0 (für Bit 0), X-1 (für Bit 1) usw. um. Die Bezeichnung des Bits wird dem Zustandsnamen hinzugefügt. Bitfelder sind derzeit nicht beschreibbar.

### RGB-Farbzustände (IDs 24/5/colour/colour\_data)

RGB-Farbdatenpunkte werden in ein 5-RGB/24-RGB-Objekt als RGB-Wert im Format „#rrggbb“ dekodiert. Die aktuelle Farbe wird in diesem Zustand dekodiert und kann auch durch Setzen dieses Zustands festgelegt werden. Achten Sie darauf, den richtigen Lampenmodus (Weiß/Farbe) zu verwenden, da die Farbe nur im Farbmodus relevant ist.

### Leistungsmesszustände (IDs 5/6/7/Phase\_a/Phase\_b/Phase\_c)

Die Leistungsmesszustände werden in die Objekte X-Strom, X-Leistung und X-Spannung dekodiert. X-Leistung besitzt nur für einige Geräte einen Wert. Diese Zustände sind nicht beschreibbar.

### Gerätealarmzustände (IDs 17/alarm\_set\_2)

Die Alarmzustände werden in ein 17-dekodiertes Objekt mit einem JSON-Wert dekodiert. Das JSON enthält ein Array mit der Liste der definierten Alarmtypen und ihrer Schwellenwerte. Sie können dieses JSON bearbeiten und die Alarmeinstellungen ändern. Folgende Alarmtypen sind bekannt (möglicherweise werden jedoch nicht alle von allen Geräten unterstützt):

- Überstrom
- Dreiphasen-Stromungleichgewicht
- Amperemeter\_Überspannung
- Unterspannung
- dreiphasigen Stromverlust
- Stromausfall
- magnetisch
- Unzureichendes Guthaben
- Verzug
- Batterieüberspannung
- Abdeckung\_öffnen
- Zählerabdeckung offen
- Fehler

## Credits

Die Entwicklung des Adapters wäre ohne die großartige Arbeit von @codetheweb, @kueblc und @NorthernMan54 ( <https://github.com/codetheweb/tuyapi> ) und <https://github.com/clach04/python-tuya,https://github.com/uzlonewolf/tinytuya> und vielen anderen nicht möglich gewesen.

## Wie man Probleme und Funktionswünsche meldet

Bitte nutzen Sie hierfür die GitHub-Issues.

Am besten stellen Sie den Adapter auf Debug-Log-Modus ein (Instanzen -> Expertenmodus -> Spaltenprotokollierung). Laden Sie anschließend die Logdatei von Ihrer Festplatte herunter (Unterverzeichnis „log“ im ioBroker-Installationsverzeichnis, nicht aus dem Admin-Bereich, da dieser die Zeilen abschneidet). Falls Sie die Datei nicht in einem GitHub-Issue bereitstellen möchten, können Sie sie mir auch per E-Mail senden ( <iobroker@fischer-ka.de> ). Bitte fügen Sie einen Verweis auf das entsprechende GitHub-Issue hinzu und beschreiben Sie, welche Einträge in der Logdatei zu welchem Zeitpunkt angezeigt werden.

Bei Problemen mit der Synchronisation mit der Tuya App-Cloud kann zusätzliches Logging über den folgenden Ablauf erzeugt werden:

- Den Adapter im Administratormodus stoppen.
- Öffnen Sie eine Shell auf dem ioBroker-Host.
- ausführen `DEBUG=@tuyapi/cloud* iobroker debug tuya`
- Rufen Sie das Protokoll über die Kommandozeile ab. Senden Sie das Protokoll mit Bezug auf das generierte GitHub-Issue an [iobroker@fischer-ka.de.](mailto:iobroker@fischer-ka.de)

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 4.0.0 (2026-12-22)
* (@GermanBluefox) BREAKING: Node.js 22, js-controller 6.0.11 and admin 7.0.0 are required at least
* (@GermanBluefox) Fixed the proxy synchronization with http-mitm-proxy 1.x
* (@GermanBluefox) Fixed the cloud relogin after too many polling errors
* (@GermanBluefox) Fixed the retry of the infrared code request after a renewal of the cloud session
* (@GermanBluefox) Fixed that the auto stop timer of a stopped proxy stopped the next started proxy too early
* (@GermanBluefox) Fixed that `info.connection` stayed true on adapter stop when cloud polling was active
* (@GermanBluefox) Fixed unhandled errors for MQTT messages without status and for failed device group polling
* (@GermanBluefox) Fixed additional cloud polling chains started by single value updates; `info.connection` could stay true without any connection
* (@GermanBluefox) Fixed the hanging initialization or cloud sync when a device could not be initialized
* (@GermanBluefox) Fixed that a failed cloud sync could answer a later sync request with a wrong result
* (@GermanBluefox) Devices that are given up after too many connection errors are now tried again (after 5 minutes, then up to every hour), also without UDP broadcast
* (@GermanBluefox) Fixed the crash on Node.js 24 when a request to the app cloud failed, e.g. on a short internet outage. Thanks to @ticaki for finding the cause
* (@michiproep/@GermanBluefox) Fixed the unit, min/max and scaling of bitmap datapoints taken from broken product schemas ("less than min" warnings, wrong values)
* (@GermanBluefox) Clear error message instead of a TypeError when the login at the Tuya IoT platform fails
* (@GermanBluefox) Devices connected without protocol version (e.g. after the cloud sync) now take the version of their encrypted UDP broadcast, so protocol 3.4/3.5 devices connect
* (@GermanBluefox) Battery powered devices that only report "online" via the IoT platform MQTT get their values from the app cloud
* (@GermanBluefox) Added the device manager: cards for the devices, device groups and scenes with switches, values and actions (read values, connect again, connection settings, delete) and a cloud sync
* (@GermanBluefox) The used UDP ports 6666 and 6667 are reported to js-controller 8, which lists them for the host; if a port is already in use, the log names the instance that holds it, if that instance reported the port
* (@Apollon77) More schema information were added/updated
* (@Apollon77) Updated tuyapi to 7.7.2: requests to devices that do not answer time out after 5 seconds instead of waiting forever
* (@Apollon77) Fixed the crash at every start when a device has a local key that is not 16 characters long
* (@Apollon77) Local keys, cloud credentials, tokens and session IDs are masked in the log of the adapter
* (@Apollon77) Devices created by the first cloud sync take the protocol version of an UDP broadcast received before
* (@Apollon77) Fixed that the initialization never finished when all device objects were device groups
* (@Apollon77) Existing installations keep their stored cloud credentials in the new configuration dialog
* (@Apollon77) Fixed the cloud sync button of the configuration dialog for credentials with quotes or backslashes
* (@Apollon77) Device manager: the local key is not sent to the browser and must have 16 characters; deleting a gateway deletes its sub devices too; deleted encrypted devices are added again by their UDP broadcast
* (@Apollon77) Sub devices of a gateway are polled again after the gateway reconnects

### 3.18.2 (2026-08-25)
* (@Apollon77) Removes the http-mitm-proxy patching because no longer needed

### 3.18.1 (2026-08-24)
* (@Apollon77) Fixed initial setting and value correction for special Temp values
* (@Apollon77) Updating Tuyapi to latest version to prevent parsing issues
* (@Apollon77) Adjust timestamps from MQTT
* (@Apollon77) More schema information were added/updated

### 3.17.0 (2025-01-08)
* (@Apollon77) Added support for Tuya 3.5 devices
* (@Apollon77) Fixed several errors report by Sentry
* (@Apollon77) Tried to reduce memory usage by only loading Schema definitions when needed and giving memory free afterward
* (@Apollon77) More schema information were added/updated
* (@Apollon77) Added enhanced logic for AC/DC states and generalized it for more devices
* (@Apollon77) Fixed raw data parsing for some devices
* (@Apollon77) Adjusted special handling for TempSet, TempCurrent and FloorTemp states to return correct values
* (@simatec) Responsive Design added

### 3.16.0 (2024-08-15)
* js-controller 5.0 is now required at least
* (Apollon77) Improves stability
* (Apollon77) Tries to support phase_X information with 10 bytes
* (Apollon77) More schema information were added/updated

## License

The MIT License (MIT)

Copyright (c) 2018-2026 Apollon77 <iobroker@fischer-ka.de>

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