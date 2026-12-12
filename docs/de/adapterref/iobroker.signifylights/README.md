---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.signifylights/README.md
title: ioBroker.signifylights
hash: dLFKhAf+ie3qw6RSZH9H6EznVEbprhkd0I8o5Hjegas=
---
![Logo](../../../en/adapterref/iobroker.signifylights/admin/signifylights.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.signifylights.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.signifylights.svg)
![Anzahl der Installationen](https://iobroker.live/badges/signifylights-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/signifylights-stable.svg)
![NPM](https://nodei.co/npm/iobroker.signifylights.png?downloads=true)
![Testen und Release](https://github.com/disaster123/ioBroker.signifylights/workflows/Test%20and%20Release/badge.svg)

# ioBroker.signifylights

## Signifylights-Adapter für ioBroker

Signify Lights Adapter für alle Arten von Signify WLAN-Leuchten wie WIZ, Philips WLAN und viele mehr...

Fragen und Diskussionen dazu finden Sie hier: <https://forum.iobroker.net/topic/69656/test-adapter-signifylights>

### HAFTUNGSAUSSCHLUSS

Dieses Projekt steht in keiner Verbindung zu WIZ, Signify oder Philips und wird weder von diesen Unternehmen finanziert noch ist es in irgendeiner Weise mit ihnen verbunden. Alle Marken- und Produktnamen sind Marken oder eingetragene Marken ihrer jeweiligen Inhaber. Die Nennung eines Unternehmens- oder Produktnamens stellt keine Empfehlung oder Befürwortung dieses Unternehmens oder Produkts unter Ausschluss anderer dar.

## WiZ-Verbindung für lokale Steuerung verifiziert

Für Geräte, die signierte UDP-Schreibvorgänge erfordern, konfigurieren Sie den Signaturschlüssel für das jeweilige WiZ-Zuhause:

1. Wählen Sie in der WiZ-App das Zuhause aus und öffnen Sie **Einstellungen → Integrationen → Lokale Integrationen**. Erzeugen Sie den Exportlink für das Zuhause und öffnen Sie ihn in Ihrem eigenen Browser, um die JSON-Datei herunterzuladen. Der Link läuft nach 15 Minuten ab. Die lokale Kommunikation muss in den **Sicherheitseinstellungen** des Zuhauses aktiviert sein. Sie können **Nur verifizierte Steuerungen** für Geräte aktiviert lassen, die Signierung unterstützen. [Hilfe zu WiZ-Lokale Integrationen](https://faq.wizconnected.com/hc/en/7-wiz-v2/faq/1178-local-integrations/)
2. Öffnen Sie die heruntergeladene JSON-Datei lokal und kopieren Sie nur den Wert von `udp_signing_key`, genau 32 hexadezimale Zeichen. Halten Sie Exportlink, JSON-Datei und Schlüssel privat. Nehmen Sie sie niemals in Protokolle, Screenshots oder Support-Anfragen auf.
3. Fügen Sie in den **Haupteinstellungen** der ioBroker-Instanz den Schlüssel in das Feld **WiZ-Zuhause 1 UDP-Signaturschlüssel** ein. Wählen Sie in der Geräteadresstabelle unter **UDP-Signierung** für jedes Gerät, das signierte Schreibvorgänge mit diesem Schlüssel benötigt, **WiZ-Zuhause 1** aus. Speichern Sie die Einstellungen und halten Sie die Uhr des ioBroker-Hosts synchronisiert, zum Beispiel mit NTP.

Bestehende Geräte und Zeilen, die auf **Unsigniert** gesetzt sind, verwenden Legacy-Schreibvorgänge. Für ein zweites WiZ-Zuhause verwenden Sie das zweite Passwortfeld und wählen **WiZ-Zuhause 2** für dessen Geräte aus. Jede Geräteadresse sollte nur einmal vorkommen. Beide Schlüssel nutzen die verschlüsselten und geschützten nativen Einstellungen von ioBroker. Die Geräteliste speichert nur die Zuhause-Auswahl. Bei mehr als zwei Zuhause verwenden Sie zusätzliche Instanzen auf getrennten Hosts oder binden jede Instanz an eine eigene lokale IPv4-Adresse. Jede Instanz bindet die UDP-Ports 38899 und 38900, und eine Wildcard-Bindung (`0.0.0.0`) kollidiert mit anderen Instanzen auf demselben Host.

Die Signierung gilt für `setPilot`. Lesevorgänge und Registrierung verwenden weiterhin ihr bestehendes UDP-Format. Jeder Sendeversuch erzeugt eine neue Signatur. Ein signierter Schreibvorgang gilt nur dann als abgeschlossen, wenn der Adapter die HMAC über das kompakte `result`- bzw. `error`-Objekt der Antwort verifiziert. Eine authentifizierte Ablehnung stoppt die Wiederholungsversuche. Ist der Zuhause-Schlüssel falsch, kann selbst die Ablehnung der Lampe die Verifizierung scheitern lassen. Prüfen Sie bei Timeouts oder Ablehnungen das ausgewählte Zuhause, den Schlüssel, die Firmware und die Uhr des Hosts. Wiederholungsversuche verwenden immer Signierung. [Referenz zur pywizlight-Signierung](https://github.com/sbidy/pywizlight/pull/216) · [Firmware und Antwortformat](https://github.com/sbidy/pywizlight/issues/213)

Signierte Schreibvorgänge lassen die Anfrage-ID weg und laufen pro Gerät nacheinander. Nach Wiederholungen oder dem Erschöpfen eines Schreibvorgangs, der ein Datagramm gesendet hat, wartet der Adapter eine Sekunde, bevor er den nächsten Schreibvorgang sendet, damit verspätete Antworten abfließen können. Er verwirft authentifizierte Antworten, deren Zeitstempel der Lampe mehr als fünf Sekunden vor dem ersten Sendezeitpunkt des Befehls liegt. Dies berücksichtigt Uhrabweichungen und die Auflösung des Zeitstempels von einer Sekunde. Eine verspätete Antwort, die nach dem Abfluss eintrifft und in den akzeptierten Zeitstempelbereich fällt, kann dennoch zu einem späteren Schreibvorgang passen.

Die Warteschlange hält bis zu 16 Befehle pro Gerät, einschließlich des aktiven Schreibvorgangs. Eine ausstehende Schiebereglter-Aktualisierung kann die direkt davor liegende ausstehende Aktualisierung desselben Reglers ersetzen. Wartende Befehle verfallen einzeln nach 10 Sekunden. Ein abhängiger Befehl wird übersprungen, wenn der vorangehende Farb- oder Szenenbefehl fehlgeschlagen ist oder verfallen ist. Bei voller Warteschlange kann ein neuer Ausschaltbefehl den letzten wartenden Befehl verdrängen. Der aktive Schreibvorgang behält seine Position.

Hue- und Einzelkanal-Befehle bereiten ihre Nutzdaten an der Spitze der signierten Warteschlange vor und verwenden sie bei Wiederholungen erneut. Sind die benötigten Kanäle unbekannt, teilt sich der Befehl einen frischen Rücklesevorgang und wartet bis zu 3,5 Sekunden, innerhalb seiner ursprünglichen Ablaufzeit. Ist die Kanalangabe weiterhin unbekannt, wird er übersprungen. Befehle, deren Voraussetzungen fehlgeschlagen sind, bleiben weiterhin übersprungen. Erfolgreiche Farbschreibvorgänge können den nächsten Befehl intern beeinflussen. Angezeigte RGB-, HSV-, HSL-, Hex- und Hue-Werte stammen nur aus gemeldeten Kanälen. Eine Szenen- oder Farbtemperaturänderung löscht den vorherigen Farbkontext, und Teilmeldungen können innerhalb desselben Modus Kanäle ergänzen.

Schreibt man bei einer signierten Lampe im bestätigten Weißmodus einen einzelnen `led.r`-, `led.g`- oder `led.b`-Wert, wechselt sie mit einem vollständigen, nur RGB enthaltenden Befehl in den RGB-Modus. Die übrigen Kanäle beginnen mit der letzten vollständigen RGB-Farbe, die der laufende Adapter kennt, oder mit null, wenn keine RGB-Farbe gespeichert ist. Dieser Speicher wird nach einem Neustart des Adapters nicht beibehalten. Im RGB-Modus bleiben bei Änderungen einzelner Kanäle die anderen bekannten Kanäle erhalten; unvollständige oder unbekannte RGB-Zustände erfordern weiterhin einen Rücklesevorgang. Das Schreiben von `led.temp` oder der unterstützten Weißkanäle schaltet zurück in den Weißmodus.

Der Adapter plant einen unsignierten Rücklesevorgang von `getPilot` nach einem authentifizierten Erfolg oder nach einem nicht bestätigten Farbschreibvorgang, der ein Datagramm gesendet hat. Dies funktioniert auch dann, wenn Polling und Registrierung deaktiviert sind. Kollidiert eine Statusmeldung während der einsekündigen Schutzzeit nach einem Farbschreibvorgang mit der aktuellen Farbe, hält der Adapter die Farbfelder zurück und plant nach Ablauf der Schutzzeit einen einzelnen Abgleich-Lesevorgang. Andere Statusfelder werden sofort aktualisiert. Rücklesevorgänge teilen sich pro Gerät eine offene Anfrage und laufen parallel zu den regulären Abfragen. Schlägt der Abgleich fehl, benötigen nachfolgende abhängige Befehle eine neue Beobachtung, und die angezeigte Farbe bleibt beim letzten akzeptierten Meldewert.

Der Adapter nutzt die Schreibrevision und den ersten Sendezeitpunkt der Abfrage, um ältere Farbmomentaufnahmen auszusortieren. WiZ-Meldungen können die Anfrage-ID und Modusfelder weglassen, daher können verspätete Meldungen innerhalb derselben Revision sowie nicht gemeldete Moduswechsel weiterhin mehrdeutig sein.

Ein authentifizierter Erfolg oder eine Ablehnung bestätigt, dass die Lampe online ist. Wurde ein signierter Befehl gesendet und laufen die Wiederholungen ab, markiert der Adapter die Lampe nur dann als offline, wenn er während des Befehls auf keinem der beiden WiZ-Ports Datenverkehr von diesem Gerät empfangen hat. Eine ungültige Signatur ist nur ein Hinweis auf Erreichbarkeit und kann den Schreibvorgang nicht abschließen.

## UDP-Antwortdiagnose

Gerätefehler (einschließlich `-32602`, Sicherheitsfehler `-32605` und
`success: false`) beenden die Wiederholungsversuche nur für die zugeordnete Anfrage und markieren die Lampe weder als offline, noch bestätigen sie den angeforderten Schreibvorgang. Die Protokolle enthalten die Quell-IP und den Quell-Port, die bekannte Methode, den Fehlercode und eine standardisierte Fehlerbeschreibung. Beliebige Fehlermeldungen und Nutzdaten des Geräts werden weggelassen, da sie Zugangsdaten enthalten könnten.

Antworten ohne ID müssen normalerweise einer eindeutigen ausstehenden Anfrage mit derselben Quell-IP, demselben Port und derselben Methode zugeordnet werden. Gleichzeitig laufende, mehrdeutige Anfragen bleiben erhalten und sind (mit Ausnahme von getPilot-Snapshots) bis zu ihrem Verlassen der Warteschlange nicht für die Zuordnung ohne ID geeignet. Explizite IDs haben Vorrang; die veraltete Anfrage-ID `0` für getPilot bleibt nur dann ein Platzhalter, wenn keine exakte ID passt. Andere Abweichungen bei expliziten IDs schließen eine Anfrage nie ab.

Ein erfolgreicher getPilot-Snapshot kann alle gleichwertigen ausstehenden Abfragen mit der ID `0` erfüllen und die Lesezustände nur einmal aktualisieren. Ein Snapshot ohne ID lässt alle Abfragen mit einer ID ungleich null ausstehend, wenn Wildcard-Abfragen vorhanden sind. Für Zurückweisungen ist dennoch eine eindeutige Zuordnung erforderlich. Aufeinanderfolgende ältere Anfragen ohne ID sowie schnelle Abfragen unterliegen keiner Abkühlzeit, auch nicht nach Zurückweisungen oder nach Erschöpfung der Wiederholungsversuche. Verzögerte oder doppelt eingegangene UDP-Antworten ohne ID lassen sich nicht von neuen Antworten auf eine spätere Anfrage mit identischen Metadaten unterscheiden. Diese grundsätzliche Einschränkung gilt auch nach Wiederholungsversuchen und nach Neustarts des Adapters.

Verkehr von einer erwarteten Quell-IP-Adresse und einem erwarteten Quellport stellt die Erreichbarkeit des Endpunkts für ausstehende Anfragen her, die bereits über die aktuelle Adresszuweisung gesendet wurden. Diese Erreichbarkeitsprüfung ist getrennt von der methodenspezifischen Verfolgung des Empfangs. Nicht zugeordneter und fehlerhafter Verkehr von diesem Endpunkt kann die Erreichbarkeit herstellen, während die Anfragen weiterhin ausstehen. Eine Änderung der Adresse oder des Besitzers löscht die Erreichbarkeitsnachweise der vorherigen Adresszuweisung. Die Quellport-Prüfung erkennt die WiZ-Ports 38899 und 38900 sowie ausdrücklich ausstehende Ziele. Antworten auf Befehle müssen weiterhin ihrer Anfrage zugeordnet werden. Der Adapter ignoriert `test`-Verbindungsprüfungen stillschweigend und behandelt `firstBeat` als passive Ankündigung.
Ein `syncPilot`-Push von einem unerwarteten Port kann den gemeldeten Zustand aktualisieren, wenn seine IP-Adresse und MAC-Adresse mit der aktuellen Adresszuweisung übereinstimmen. Der Adapter erfährt die MAC-Adresse aus einer erfolgreichen, zugeordneten Antwort auf `getPilot` oder `getSystemConfig`. Eine Änderung der Adresse oder des Besitzers löscht die gelernte MAC-Adresse, bis ein gewöhnliches Lesen auf der neuen Zuweisung erfolgreich ist. Der Abgleich von IP-Adresse und MAC-Adresse aus unsigniertem UDP bietet lediglich eine Plausibilitätsprüfung. Ältere Antworten mit identischen Wire-Metadaten können nach einem Umzug oder Neustart dennoch nicht unterscheidbar sein. Ein angenommener Push von einem anderen Port lässt die Erreichbarkeit und die ausstehenden Anfragen unverändert und wird nicht bestätigt.
Verworfener Verkehr von unerwarteten Ports wird auf Debug-Ebene mit einer Ratenbegrenzung und sicheren Paket-Metadaten protokolliert. Bei vollständiger Stille bleibt das bestehende Verhalten für Wiederholungen und Offline-Status erhalten.
Jedes Gerät führt jeweils nur eine reguläre Statusabfrage aus. Die erste unbeantwortete Abfrage, die ihre Wiederholungsversuche erschöpft, protokolliert eine Warnung, auch beim Start. Weitere unbeantwortete Abfragen während desselben Ausfalls werden auf Debug-Ebene protokolliert. Eine validierte Geräteantwort oder ein Statuspush protokolliert die Wiederherstellung einmal auf Info-Ebene und verhindert, dass eine ältere Abfrage das Gerät als offline markiert. Befehls- und Protokollfehler behalten ihre diagnostische Protokollierung bei.

## Changelog
### **WORK IN PROGRESS**
- (disaster123) Added optional HMAC-signed local control for newer WiZ firmware, with protected signing keys and per-device home selection.
- (disaster123) Improved UDP response diagnostics and handling of device rejections, missing request IDs and false offline states.
- (disaster123) Added ordered signed writes and state readback, including switching between white and RGB modes using individual color channels.
- (disaster123) Reduced WiZ startup log noise and accepted validated status pushes from unexpected UDP ports. (#153)
- (disaster123) Log one periodic status polling warning per device outage and an info message on recovery. (#158)
- (disaster123) Removed the upper limit on scene IDs for new and existing devices so they can use scenes such as 201. (#160)

### 1.0.2 (2026-09-13)
- (disaster123) Hue changes now preserve the current saturation and brightness.
- (disaster123) Corrected configuration defaults and improved handling of missing device states.
- (disaster123) Replaced the UUID dependency with Node.js built-in UUID generation.
- (disaster123) Updated development tools and made type checks and regression tests mandatory in CI.

### 1.0.1 (2026-09-12)
- (iobroker-bot) Adapter requires node.js >= 22 now.
- (iobroker-bot) Adapter requires js-controller >= 6.0.11 now.

### 1.0.0 (2025-04-27)
* signifylights is now stable
* replaced the old device specific code with generic code
  to automatically support new devices without the need to get added

### 0.4.5 (2025-04-21)
* fix minimum deps

### 0.4.4 (2025-04-21)
* fix minimum deps

## License
MIT License

Copyright (c) 2025-2026 disaster123 <stefan-iobroker@prie.be>

originally developed by Copyright (c) 2022 nxtstep <privat@konzeptplus.net>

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