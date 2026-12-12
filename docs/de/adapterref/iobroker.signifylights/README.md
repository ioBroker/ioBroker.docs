---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.signifylights/README.md
title: ioBroker.signifylights
hash: dIBw0hf2KZRPfruVvZOd/dohciiO+C1URwJfgoGa7uY=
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

Signierte Schreibvorgänge lassen die Request-ID weg und laufen pro Gerät nacheinander ab. Nach Wiederholungen oder dem Erschöpfen eines Schreibvorgangs, der ein Datagramm gesendet hat, wartet der Adapter eine Sekunde, bevor er den nächsten Schreibvorgang sendet, damit verzögerte Antworten abfließen können.

In den **Haupteinstellungen** der Instanz steuert **Toleranz für Uhrzeitabweichung signierter Antworten (s)**, wie viele volle Sekunden ein Zeitstempel einer Lampe älter sein darf als der erste Sendezeitpunkt des Befehls. Der Standardwert beträgt **60 Sekunden** für neue Instanzen und für bestehende Konfigurationen ohne diese Einstellung. Ungültige gespeicherte Werte fallen ebenfalls auf 60 Sekunden zurück. Ein Wert von `0` erlaubt nur Zeitstempel aus derselben Sekunde oder spätere. Der Adapter gibt für jede authentifizierte Antwort, die er wegen Überschreitung der Toleranz verwirft, eine Warnung aus, mit der gemessenen Differenz, der konfigurierten Toleranz und einem Hinweis, die Zeitsynchronisation und die Instanzeinstellungen zu prüfen. Eine höhere Toleranz berücksichtigt Lampen mit langsamer laufenden Uhren, vergrößert aber das Zeitfenster, in dem eine verzögerte oder wiederholte authentifizierte Antwort einem späteren Schreibvorgang zugeordnet werden kann.

Die Warteschlange hält bis zu 16 Befehle pro Gerät, einschließlich des aktiven Schreibvorgangs. Eine ausstehende Schiebereglter-Aktualisierung kann die direkt davor liegende ausstehende Aktualisierung desselben Reglers ersetzen. Wartende Befehle verfallen einzeln nach 10 Sekunden. Ein abhängiger Befehl wird übersprungen, wenn der vorangehende Farb- oder Szenenbefehl fehlgeschlagen ist oder verfallen ist. Bei voller Warteschlange kann ein neuer Ausschaltbefehl den letzten wartenden Befehl verdrängen. Der aktive Schreibvorgang behält seine Position.

Hue- und Einzelkanal-Befehle bereiten ihre Nutzdaten an der Spitze der signierten Warteschlange vor und verwenden sie bei Wiederholungen erneut. Sind die benötigten Kanäle unbekannt, teilt sich der Befehl einen frischen Rücklesevorgang und wartet bis zu 3,5 Sekunden, innerhalb seiner ursprünglichen Ablaufzeit. Ist die Kanalangabe weiterhin unbekannt, wird er übersprungen. Befehle, deren Voraussetzungen fehlgeschlagen sind, bleiben weiterhin übersprungen. Erfolgreiche Farbschreibvorgänge können den nächsten Befehl intern beeinflussen. Angezeigte RGB-, HSV-, HSL-, Hex- und Hue-Werte stammen nur aus gemeldeten Kanälen. Eine Szenen- oder Farbtemperaturänderung löscht den vorherigen Farbkontext, und Teilmeldungen können innerhalb desselben Modus Kanäle ergänzen.

Bei einer signierten Lampe im Weiß- oder Szenenmodus wechselt das Schreiben eines einzelnen `led.r`, `led.g` oder `led.b` in den statischen RGB-Modus, und zwar mit einem vollständigen Befehl, der nur RGB enthält. Die übrigen Kanäle beginnen mit der zuletzt bestätigten vollständigen statischen RGB-Farbe oder bei null, falls keine bekannt ist. Ein Farbton-Schreibvorgang während einer Szene verwendet die gemerkte statische RGB-Farbe für Sättigung und Helligkeit. Bleibt die Szene aktiv und ist keine RGB-Farbe gemerkt, überspringt der Adapter den Farbton-Schreibvorgang. Im statischen RGB-Modus erfordern unvollständige oder unbekannte Begleitkanäle weiterhin einen Lesevorgang.

Bei einer signierten Lampe im Szenenmodus sendet das Schreiben von `led.c` (Kaltweiß) oder `led.w` (Warmweiß) beide Weißkanäle. Der Begleitwert stammt aus dem zuletzt bestätigten vollständigen statischen Weißpaar oder beginnt bei null, falls keines bekannt ist. Ein gültiger Szenenausstieg enthält außerdem das zuletzt bestätigte vollständige statische RGB-Tripel, sofern verfügbar, und zwar mit denselben Mischfarb-Feldern wie eine statische Weißbearbeitung. Ohne gemerktes RGB-Tripel enthält der Befehl nur das Weißpaar. Außerhalb des Szenenmodus verwenden einzelne Weißbearbeitungen weiterhin den aktuellen statischen Kanalkontext und fordern einen Lesevorgang an, falls der Begleitwert unbekannt ist. Szenenausstiege mit Mischfarben wurden mit simulierten Antworten geprüft und warten noch auf die Verifikation an einer physischen Lampe. [Hardware-Bericht](https://github.com/disaster123/ioBroker.signifylights/issues/156#issuecomment-7597320600) · [pywizlight-Setter für Weiß und RGBWW](https://github.com/sbidy/pywizlight/blob/19e607afe0eb6db1473602639e194d691234d4fd/pywizlight/bulb.py#L200-L238)

Würde eine einzelne Kanalbearbeitung während einer Szene ein RGB-Tripel oder Weißpaar ergeben, das nur aus Nullen besteht, lässt der Adapter die Szene laufen und fordert einen Lesevorgang an. Bei Weißbearbeitungen berücksichtigt diese Prüfung nur das Weißpaar, auch wenn RGB gemerkt ist. Ein Kanalwert von null kann die Szene trotzdem verlassen, wenn mindestens ein Begleitwert in derselben Gruppe ungleich null ist. Kanalbearbeitungen im statischen Modus behalten ihr bisheriges Verhalten bei. [Hardware-Bericht](https://github.com/disaster123/ioBroker.signifylights/issues/156#issuecomment-7596537512)

Das Schreiben von `led.sceneId = 0` an einer signierten Lampe sendet immer einen statischen Farbbefehl. Der Adapter stellt eine verwendbare aktuelle statische Farbe wieder her, sofern verfügbar, einschließlich Schwarz, wenn die Lampe Szene null gemeldet hat oder ein signierter statischer Schreibvorgang erfolgreich war. Andernfalls stellt er die letzte wiederverwendbare Einstellung wieder her; dies kann eine nicht schwarze reine RGB-Farbe, eine positive Weißtemperatur oder ein bestätigtes Warm-/Kaltweißpaar sein. Hat er keine wiederverwendbare Einstellung, sendet er RGB `[255, 255, 255]`, wenn akzeptierte Meldungen oder authentifizierte Schreibvorgänge eine RGB-Fähigkeit nachgewiesen haben. Andernfalls sendet er 3000 K. Der Adapter kennt keinen verifizierten Temperaturbereich pro Gerät, daher kann eine Lampe mit unbekannten Fähigkeiten diesen Ersatzwert ablehnen. Farb- und RGB-Fähigkeit werden pro konfiguriertem Gerät im Speicher gemerkt, über Szenenwechsel hinweg und bis zum Neustart des Adapters. Der Austausch einer physischen Lampe unter derselben konfigurierten Adresse kann ältere Informationen im Speicher zurücklassen. Abhängige Schreibvorgänge setzen einen authentifizierten Erfolg voraus, und die gemeldete Szene und Farbe werden durch einen Lesevorgang aktualisiert.

Eine explizit angegebene Szenen-ID hat Vorrang vor Farbfeldern. Solange bekannt ist, dass eine Szene aktiv ist, behalten Status-Pushes und mehrdeutige RGB-Lesevorgänge ohne Szenen-ID den Szenenkontext bei. Eine neue Abfrage kann statisches Weiß auch ohne Szenen-ID festlegen, wenn sie nur Weißkanäle meldet oder eine positive Farbtemperatur mit fehlendem oder nur aus Nullen bestehendem RGB-Wert, und wenn sie keine positive Effektgeschwindigkeit oder kein Rhythmus-Preset enthält. Eine Szene, die ihre ID und Effektmarkierungen weglässt, kann trotzdem statischem Weiß ähneln. Der Adapter veröffentlicht Szenen-IDs nur, wenn die Lampe sie meldet. [pywizlight-UDP-Beispiele](https://github.com/sbidy/pywizlight/blob/19e607afe0eb6db1473602639e194d691234d4fd/README.md#example-udp-requests)

Der Fehlerbericht zu ESP24\_SHRGB\_01 mit Firmware 1.38.0 zeigt, dass Ocean Szene 1 akzeptiert, ein Schreibvorgang für den roten Kanal fehlschlägt, weil Begleitkanäle unbekannt waren, Szene 0 ohne Zusatzangaben `-32602` zurückgibt und ein gültiger Temperatur-Schreibvorgang die Lampe zurück auf die gemeldete Szene 0 setzt. Die Szenenliste von pywizlight schließt null aus, und deren Builder für statische RGB- und Temperaturbefehle liefern Farbfelder an `setPilot`. Die Cloud-API von WiZ Pro listet für die Steuerung ebenfalls positive Szenen-IDs und zeigt Szene null in einem statischen Temperatur-Statusbericht. Der Melder bestätigte anschließend, dass Szene null und einzelne RGB-Schreibvorgänge im Testzweig funktionierten, und reproduzierte den Fehler bei unbekannten Begleitwerten mit einem Weißkanal. Danach bestätigte er Ausstiege über Weißkanäle und reproduzierte eine Ablehnung durch das Gerät bei Bearbeitungen, die nur aus Nullen bestanden. Die Behandlung nur aus Nullen und der Ablehnungs-Lesevorgang sind durch simulierte UDP-Tests abgedeckt und warten auf die Verifikation an physischer Hardware. Die Ursache der früheren sporadischen Kanalfehler ist weiterhin nicht verifiziert. [Issue #156](https://github.com/disaster123/ioBroker.signifylights/issues/156) · [Hardware-Nachverfolgung](https://github.com/disaster123/ioBroker.signifylights/issues/156#issuecomment-7593664231) · [pywizlight-Szenen-IDs](https://github.com/sbidy/pywizlight/blob/19e607afe0eb6db1473602639e194d691234d4fd/pywizlight/scenes.py#L8-L52) · [pywizlight-Befehlsbuilder](https://github.com/sbidy/pywizlight/blob/19e607afe0eb6db1473602639e194d691234d4fd/pywizlight/bulb.py#L184-L274) · [WiZ Pro API](https://docs.pro.wizconnected.com/#light-state-input)

Der Adapter plant nach einem authentifizierten Erfolg, einer authentifizierten Farbablehnung oder einem nicht bestätigten Farbschreiben, das ein Datagramm gesendet hat, einen unsignierten `getPilot`-Readback ein. Der Readback bestätigt Kanal-Datenpunkte, die von der Lampe geliefert werden, einschließlich gemeldeter Werte von null. Dies funktioniert auch dann, wenn Polling und Registrierung deaktiviert sind. Wenn während der einsekündigen Schutzzeit nach einem Farbschreibvorgang eine Statusmeldung der aktuellen Farbe widerspricht, hält der Adapter seine Farbfelder zurück und plant nach Ablauf der Schutzzeit genau einen Abgleichs-Read ein. Andere Statusfelder werden sofort aktualisiert. Readbacks teilen sich pro Gerät eine ausstehende Anfrage und laufen parallel zu den regulären Polls. Schlägt der Abgleich fehl, benötigen nachfolgende abhängige Befehle eine neue Beobachtung, und die angezeigte Farbe bleibt auf dem zuletzt akzeptierten Meldewert stehen.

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
- (disaster123) Fixed signed WiZ scene exits through individual RGB and white channel writes and the Color (scene 0) control. (#156)
- (disaster123) Kept active scenes running on all-zero channel edits and refreshed reported states after signed color rejections. (#156)
- (disaster123) Preserved remembered static RGB when leaving a signed WiZ scene through a white channel edit. (#156)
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