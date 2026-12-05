---
chapters: {"pages":{"en/adapterref/iobroker.faikout/README.md":{"title":{"en":"ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/README.md"},"en/adapterref/iobroker.faikout/docs/en/README.md":{"title":{"en":"Faikout – climate control"},"content":"en/adapterref/iobroker.faikout/docs/en/README.md"},"en/adapterref/iobroker.faikout/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/vis-templates/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.faikout/README.md
title: ioBroker.faikout
hash: IiV4VBBELvwKG7H+RMSpCKp2Gog1/gwpe9M+wimZL9Y=
---
![Logo](../../../en/adapterref/iobroker.faikout/admin/faikout.png)

# ioBroker.faikout

Verbinden Sie Daikin-Klimaanlagen, die mit einem [Faikout](https://codeberg.org/RevK/ESP32-Faikout) -Modul ausgestattet sind, mit ioBroker – ausschließlich über MQTT, komplett lokal, ohne Cloud und ohne Hersteller-API.

Der Adapter bringt **seinen eigenen MQTT-Broker** mit. Sie verbinden die Faikout-Module damit, und das war's; kein separater Broker, kein `mqtt` Adapterinstanz und keine Beeinträchtigung Ihrer bereits laufenden MQTT-Konfiguration.

## Warum ein spezieller Adapter?

Ein Faikout-Modul emuliert auch die alte lokale Daikin HTTP-API, sodass es mit dem `daikin` Adapter. Über MQTT hingegen werden deutlich mehr Informationen bereitgestellt – insbesondere Werte, die die HTTP-API überhaupt nicht liefert:

| Wert                                            | HTTP (`daikin` Adapter) | MQTT (dieser Adapter) |
| ----------------------------------------------- | ----------------------- | --------------------- |
| Luftfeuchtigkeit in Innenräumen                 | nicht gemeldet          | Ja                    |
| Energiezähler (gesamt / Heizung / Kühlung)      | nicht gemeldet          | Ja                    |
| Aktuelle Leistungsaufnahme                      | nicht gemeldet          | Ja                    |
| Kompressordrehzahl                              | gemeldet als 0          | Ja                    |
| Lüftergeschwindigkeit                           | nicht gemeldet          | Ja                    |
| Kältemitteltemperatur                           | nicht gemeldet          | Ja                    |
| Bedarfsgrenze, Lamellenwinkel, Voreinstellungen | nicht gemeldet          | Ja                    |
| WLAN- und Gerätediagnose                        | nur Version             | Ja                    |

## Datenpunkte werden dynamisch erstellt

Ein Faikout-Modul veröffentlicht ein Feld nur dann, wenn die angeschlossene Klimaanlage es tatsächlich unterstützt, und seine eigenen Einstellungen können weitere Felder ausblenden. Es gibt daher **keine feste Liste von Feldern** : Der Adapter erstellt genau die Datenpunkte, die er empfängt, und lässt die übrigen stillschweigend weg. Zwei Geräte unterschiedlicher Modelle führen daher berechtigterweise zu unterschiedlichen Objektstrukturen.

Felder, die der Adapter noch nicht kennt, werden trotzdem erstellt, wobei der Typ vom Wert abgeleitet wird, und im Protokoll vermerkt.

Objekte werden pro Gerät gruppiert:

- `<device>.control.*` — beschreibbar: Leistung, Modus, Zieltemperatur, Lüfter, Schwenkfunktion, Voreinstellung, Bedarf, Eco, Leistungsstark, Komfort, Streamer, Sensor, LED, Leise, Befeuchten. `selectedMode` ist der Betriebsmodus ohne „Aus“: Solange das Gerät läuft, entspricht dies `mode` Im ausgeschalteten Zustand behält es den zuletzt eingestellten Modus bei (aus dem nativen Status des Moduls übernommen). Durch Schreiben wird der Modus gesendet und das Gerät eingeschaltet.
- `mode`, `fan`, `swing` Und `preset` Es handelt sich um Text, so wie er vom Modul ausgegeben wird. Jeder Wert hat ein numerisches Gegenstück (`modeNum`, `fanNum`, `swingNum`, `presetNum`) mit `common.states` wie zum Beispiel `{0: "off", 1: "heat_cool", 2: "cool", 3: "heat", 4: "dry", 5: "fan_only"}` Für Lovelace und andere Tools, die Zahlen erwarten. Beide sind beschreibbar und bedeuten dasselbe: Ein Befehl an eine der beiden sendet genau einen Befehl an das Modul (als Text); beide werden mit `ack=true` Sobald das Modul die Bestätigung übermittelt hat, sind die Werte fixiert; neue Werte einer zukünftigen Firmware werden angehängt.
- `<device>.status.*` — Messwerte: Temperatur, Luftfeuchtigkeit, Energie, Leistung, Kompressor- und Lüfterdrehzahl
- `<device>.info.*` — Gerätediagnose: IP-Adresse, WLAN-Signal, Betriebszeit, Firmware

## Aufstellen

1. Installieren Sie den Adapter und öffnen Sie die Instanzkonfiguration.
2. Wählen Sie den Broker-Port (Standard) `1888` Es darf keine Konflikte mit anderen MQTT-Brokern geben. Optional können Sie einen Benutzernamen und ein Passwort festlegen; wenn Sie den Benutzernamen leer lassen, werden nicht authentifizierte Verbindungen zugelassen, was in einem Heimnetzwerk üblicherweise der Fall ist.
3. Öffnen Sie die Weboberfläche jedes faikout-Moduls, gehen Sie zu **Einstellungen → Basis** und setzen Sie den **MQTT-Host** auf `<ioBroker IP>:<port>`. Das Modul verbindet sich danach selbstständig neu. Der Reiter **Module finden** zeigt den genau zu kopierenden Wert (siehe unten).

### Interner oder externer Broker

Standardmäßig betreibt der Adapter einen **eigenen MQTT-Broker** - es muss nichts weiter installiert werden, die Module zeigen nur auf ihn. Im Reiter **MQTT-Broker** können Sie stattdessen einen **externen Broker** wählen (zum Beispiel Mosquitto oder den ioBroker MQTT-Adapter). Der Adapter verbindet sich dann als Client mit Adresse, Port, optionalem TLS, Benutzername, Passwort, Client-ID und einem optionalen Topic-Präfix. "Test connection" prüft die Werte des Formulars vor dem Speichern und meldet, ob der Broker erreichbar ist, die Anmeldung ablehnt oder nicht antwortet.

Bei einem externen Broker läuft der eigene Broker des Adapters nicht, und sein Port wird frei. Die Module müssen selbst auf den externen Broker zeigen (Moduleinstellung `mqtthost`); der Adapter ändert das nicht automatisch - der Reiter "Find modules" zeigt, welche Module noch woanders zeigen, und kann eines umstellen. Beim Wechsel zwischen beiden Modi gehen keine Daten verloren; der Adapter startet nach dem Speichern neu.

### Module finden

Der Reiter **Module finden** in den Instanzeinstellungen hilft bei Schritt 3:

- **Adresse für Module** ist die Adresse, unter der die Module diesen ioBroker erreichen. Sie wird aus den Netzwerkschnittstellen des Hosts vorausgefüllt. Werden nur Docker-Adressen (172.16.0.0/12) gefunden, tragen Sie die Adresse des Docker-Hosts selbst ein. Darunter wird der fertig kopierbare Wert für **MQTT-Host** (`address:port`) angezeigt.

- **Suchen** fragt einmalig per mDNS nach `_http._tcp` (jedes faikout-Modul kündigt dort seine Weboberfläche an) und liest die Einstellungsseite `/revk-settings` jedes Kandidaten - nur lesend, mit einem Timeout von 2 s und höchstens 4 Anfragen gleichzeitig. An den Modulen wird nichts verändert, und es gibt keine Hintergrund- oder geplante Suche. Antworten, die ein mDNS-Reflektor (z. B. ein UniFi-Gateway) weiterleitet, werden der Adresse im A-Record zugeordnet, nicht dem Reflektor.

- **Adresse prüfen** liest die Einstellungsseite einer IP-Adresse oder eines Host-Namens - nützlich in Docker (Bridge-Netzwerk), wo mDNS die Module nicht erreicht. Einen Bereichsscan gibt es nicht.

- Das Ergebnis listet Name / Host-Name, IP, Firmware / Hardware und den Status auf: mit diesem Adapter verbunden, auf diesen Adapter gesetzt, aber nicht verbunden, kein MQTT-Broker gesetzt, anderer MQTT-Broker, Einstellungen durch Passwort geschützt oder Web-Anmeldung erforderlich.

- **Modul verbinden** setzt den MQTT-Host EINES Moduls auf diesen Adapter: Wählen Sie das Modul aus der Suche, klicken Sie auf **Prüfen** (erneutes Auslesen des Moduls, Vorschau von Host-Name, IP, Firmware und MQTT-Host alt → neu), dann auf **Verbinden** und bestätigen Sie. Verwendet das Modul derzeit einen anderen MQTT-Broker, muss zusätzlich "Replace other broker" angehakt werden. Unmittelbar vor dem Speichern wird das Modul erneut gelesen; hat sich seit der Prüfung etwas geändert, wird nichts gespeichert. Das Modul erhält einen einzelnen POST mit `mqtthost=<address>:<port>` (plus MQTT-Benutzer/Passwort, falls dieser Adapter einen Benutzer hat) und startet neu; es muss sich innerhalb von 90 s bei diesem Adapter melden. **Wiederherstellen** schreibt den vor dem Vorgang gelesenen MQTT-Host zurück (ein altes MQTT-Passwort kann nicht zurückgelesen werden - Sie erhalten eine Warnung, wenn es geändert wurde). Ein Einstellungspasswort des Moduls wird nur für diese eine Aktion verwendet und nie gespeichert. Sonst wird nichts geändert: kein zweiter Broker, kein Firmware-Update, keine OTA-Einstellungen, und niemals mehrere Module gleichzeitig.

Werte aus den Einstellungsformularen der Module (Broker, Benutzer, Passwörter) werden weder protokolliert noch gespeichert.

### ioBroker in Docker ausführen

Der Broker-Port muss vom Container veröffentlicht werden, sonst können die Module ihn nicht erreichen. Fügen Sie eine Portweiterleitung für den konfigurierten Port hinzu.

### Moduleinstellungen für den vollständigen Datensatz

Was der Adapter anzeigen kann, hängt von den Einstellungen im Fakeout-Modul ab (Weboberfläche, **Einstellungen** ; die meisten befinden sich unter den **erweiterten** Einstellungen; ältere Firmware schreibt sie ohne Punkt, z. B. „false“). `haenable`, `nohumidity` Dies sind die relevanten:

| Einstellung                                                                                                             | Erforderlicher Wert                   | Wirkung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------------------------------------------------------------------------------------------------------------- | ------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **MQTT-Host** (Grundlagen)                                                                                              | `<ioBroker IP>:<port>`                | Verbindet das Modul mit dem Broker des Adapters.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
| `ha.enable` ("Home Assistant")                                                                                          | auf (empfohlen)                       | Mit eingeschalteter Option veröffentlicht das Modul seine Messwerte im Klartext (`state/<name>`). Bei ausgeschalteter Option enthält `state/<name>` nur Diagnosedaten. Der Adapter liest dann Temperaturen, Betriebsmodus und Energiewerte stattdessen aus der nativen Statusnachricht (`state/<name>/status`) und protokolliert einen entsprechenden Hinweis. Die ausgeschaltete Option ist nutzbar, es fehlen dann jedoch der Sollwertbereich und die Schrittweite (aus der Home-Assistant-Discovery) sowie die Einheit U/min für Kompressor und Lüfter. Empfohlen wird daher die eingeschaltete Option, damit der vollständige Satz an Werten zur Verfügung steht. |
| `ha.fanrpm`                                                                                                             | auf (empfohlen)                       | Lüftergeschwindigkeit `status.fanfreq` Die Drehzahl wird in Umdrehungen pro Minute (rpm) statt in Hertz (Hz) angegeben (Standard: Hz, eine Dezimalstelle). Der Adapter erkennt das Gerät selbst (über die Home Assistant-Erkennung des Moduls) und stellt den Status entsprechend ein; die Drehzahlangabe ist einfach präziser.                                                                                                                                                                                                                                                                                                                                       |
| `ha.comprpm`                                                                                                            | auf (empfohlen)                       | Kompressordrehzahl `status.comp` in U/min statt Hz (Standard: Hz). Wird auch automatisch erkannt.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `ha.switches`                                                                                                           | An                                    | Fügt hinzu `autoe` (Hauptschalter der eigenen Automatisierung des Moduls) zu den Messwerten.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `no.hvacaction`                                                                                                         | **aus** (Standardeinstellung ist ein) | Fügt hinzu `action` — was das Gerät gerade tut (Heizen, Kühlen, Leerlauf …).                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
| `no.humidity`                                                                                                           | Aus (Standardeinstellung)             | Luftfeuchtigkeit `hum` Schalten Sie es nur ein, wenn das Gerät keinen Feuchtigkeitssensor hat.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| `no.demand`                                                                                                             | Aus (Standardeinstellung)             | Nachfragelimit `demand` Die                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `no.led`                                                                                                                | **aus** (Standardeinstellung ist ein) | LED-Steuerung – nur wenn die Display-LED des Geräts geschaltet werden kann.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `no.humidify`                                                                                                           | aus (Standardeinstellung ist ein)     | Steuerung des Luftbefeuchters – nur für Geräte mit Luftbefeuchter.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| andere `no.*` (`econo`, `powerful`, `comfort`, `streamer`, `quiet`, `sensor`, `swingv`, `swingh`, `flap`, `antifreeze`) | Aus (Standardeinstellung)             | Jede dieser Optionen verbirgt die entsprechende Funktion. Aktivieren Sie sie nur für Funktionen, die Ihrem Gerät tatsächlich fehlen.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `livestatus`                                                                                                            | auf (empfohlen)                       | Sofortige Meldungen statt jeder `reporting` Sekunden, siehe unten.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `reporting`                                                                                                             | 60 (Standardwert)                     | Intervall der periodischen Meldung in Sekunden.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |

Für Energiezähler, Leistungsaufnahme, Kompressor- und Lüfterdrehzahl, Kältemittel und Außentemperatur sind keine Einstellungen erforderlich: Das Modul liest diese Daten automatisch vom Gerät aus. Ob die Werte angezeigt werden, hängt ausschließlich vom Modell ab – ein Gerät, das keinen Wert meldet, verfügt schlichtweg über keinen entsprechenden Datenpunkt.

### Schnelleres Feedback

Ein Modul meldet standardmäßig alle 60 Sekunden seinen Status (`reporting` Einstellung), sodass ein Befehl erst mit dem nächsten Bericht bestätigt wird – rechnen Sie mit bis zu einer Minute. Aktivieren `livestatus` Eine Einstellung in den **Zusatzoptionen** des Moduls bewirkt, dass die Meldung sofort erfolgt.

### Einstellungen, die die Klimaanlage nicht akzeptiert

Ein Modul sendet eine Einstellung an die Klimaanlage und liest sie zurück. Wenn das Gerät nach mehreren Durchläufen immer noch seinen alten Wert meldet (`s21.tries` (Standardwert: 10), verwirft das Modul die Änderung, zeigt den Wert der Einheit erneut an und veröffentlicht die abgelehnten Felder auf `error/<name>/failed-set` Bis dahin zeigt das Modul bereits den angeforderten Wert an, es sieht also so aus, als ob etwas ihn zurückgesetzt hätte.

Der Adapter protokolliert dies als Warnung (`… the air conditioner did not accept demand=90 …`) und speichert die letzte Ablehnung in `<device>.info.failedSet` als JSON mit den angeforderten Werten und der Zeit: `{"time":"2026-11-05T14:40:51.085Z","settings":{"demand":90}}` Der Adapter selbst sendet in dieser Situation nichts.

Bekannter Fall: **Nachfragesteuerung** (`control.demand` Einige Geräte erkennen den Befehl, zeigen aber weiterhin 100 % an – dies tritt bei Geräten auf, die noch mit dem Daikin-eigenen WLAN-Adapter ausgestattet sind. Das Modul kann nur den Prozentsatz weiterleiten; die Modi der Daikin-App (Aus/Automatisch/Fest) sind nicht Teil der bekannten S21-Schnittstelle. Der Econo-Modus wird nur im laufenden Betrieb des Geräts aktiviert.

### Lovelace, Typerkennung und andere Werkzeuge, die Zahlen erwarten

Das Modul spricht Text (`mode` =`"cool"`), und die Textzustände bleiben die Hauptform für Skripte, Vis und die Gerätekarten. Lovelace konvertiert jedoch die Schlüssel von `common.states` zu Zahlen, wenn es eine Klimaentität schreibt; mit Textschlüsseln ergibt dies `NaN` und der Befehl geht verloren. Verwenden Sie die numerischen Zwillinge in `<device>.control.*` für solche Werkzeuge:

| Zustand     | Rolle                       | Werte                                                                               |
| ----------- | --------------------------- | ----------------------------------------------------------------------------------- |
| `modeNum`   | `level.mode.airconditioner` | 0 Aus, 1 Heizen/Kühlen, 2 Kühlen, 3 Heizen, 4 Entfeuchten, 5 Nur Lüfter             |
| `fanNum`    | `level.mode.fan`            | 0 Automatik, 1 Nacht, 2 niedrig, 3 niedrig-Mittel, 4 mittel, 5 mittel-Hoch, 6 hoch  |
| `swingNum`  | `level.mode.swing`          | 0 Aus, 1 Ein, 2 Vertikal, 3 Horizontal, 4 Beides, 5 Komfort, 6 Horizontaler Komfort |
| `presetNum` | `level.mode`                | 0 für Zuhause, 1 für Öko, 2 für Boost                                               |

Die Rollen ermöglichen es dem Typendetektor, sie als Teil einer Klimaanlage zu erkennen. Schreiben `2`, `"2"` oder das Etikett `"cool"` Zu `modeNum` sendet einen Befehl `cool` zum Modul; `modeNum` Und `mode` sind beide eingestellt mit `ack=true` Wenn das Modul dies bestätigt, wird ein Wert außerhalb der Liste verworfen und eine Warnung im Protokoll ausgegeben. Die Zwillinge werden mit dem ersten Bericht eines Moduls nach dem Update erstellt.

## Klimasteuerung

Die Reiter **Zeitpläne** (wann welche Temperatur gilt) und **Klimasteuerung** (wie das Gerät betrieben wird) in den Instanzeinstellungen, die Gerätekarten (Admin, Geräteverwaltung) und das vis-Widget "Climate control" bedienen die integrierte Steuerung. Eine Schritt-für-Schritt-Anleitung mit Bildern: [English](/#/docs/adapterref/iobroker.faikout/docs/en/README.md) · [Deutsch](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/README.md).

Es wird nichts gesendet, bis Sie eine Funktion pro Gerät einschalten. Zum Ausprobieren gibt es vorab einen **Trockenlauf** (Reiter "Climate control", "For advanced users"): Der Adapter berechnet und zeigt dann, was er tun würde, sendet aber nichts. Instanzen aus älteren Versionen behalten den eingeschalteten Trockenlauf.

- **Globale Vorlage und pro Gerät**: Die Vorlage enthält Strategie, Kennlinien, Grenzen (Werkseinstellung 40 % bis 100 %), Temperaturstufen und einen Vorlagen-Zeitplan und gilt für alle Geräte. Jedes Gerät hat einen Eintrag mit Angaben dazu, wer steuert, welche Sensorquellen verwendet werden und zum Frostschutz. Ein Gerät folgt der Vorlage, bis Sie etwas für es ändern: Eine Kennlinie, Grenze, Strategie oder Temperaturstufe, die Sie anpassen, wird zum eigenen Wert des Geräts; "Reset to the template" setzt sie wieder zurück (jeden Teil einzeln).
- **Sichtbare Berechnung**: Unter jeder Gerätekennlinie zeigt die Zeile "How the value comes about right now" den Ablauf Kennlinie (oder Vortag) → Raumkorrektur → Ergebnis mit den Zahlen der Steuerung; die Stärke der Raumkorrektur und ihre Totzone werden in einem Diagramm per Ziehen eingestellt, unter "For advanced users".
- **Wer steuert**: _ioBroker-Adapter steuert_ (Zeitplan, Temperaturstufen, Leistungsbegrenzung, Luftfeuchte - im Modul wird nichts gespeichert) oder _Faikout-Modul steuert sich selbst_ (das Modul regelt selbst auf den Sollwert; der Adapter liefert Sollwert, Sensorwert und Zeitplan). Solange das Modul sich selbst steuert, wird die Leistungsbegrenzung nur mit der Strategie "Auto" gesetzt, und jede Änderung des Sollwerts wird im Flash-Speicher des Moduls abgelegt - die Einstellungen warnen, wenn ein Zeitplan den Sollwert sechsmal oder öfter am Tag ändert.
- Die **Bedarfssteuerung** begrenzt die Leistung (`demand`) in Schritten von 5 %, entweder über eine Kennlinie über der Außentemperatur (live gezeichnet, mit dem aktuellen Arbeitspunkt) oder als "Auto" (Verbrauch von gestern plus ein Aufschlag).
- **Temperaturstufen und Wochenplan** (Tab "Schedules"): Eine Temperaturstufe ist ein vollständiger Zustand des Geräts (ein/aus, Modus, Sollwert, Lüfter, maximale Leistung). Der Wochenplan wird im Tab "Schedules" oder auf der Gerätekarte (Schaltfläche "Weekly schedule") bearbeitet und wirkt sofort: Klicken Sie in einen Block, um einen Schaltzeitpunkt hinzuzufügen, ziehen Sie eine Linie, um sie zu verschieben, klicken Sie auf eine Linie, um sie zu ändern oder zu löschen, kopieren und fügen Sie ganze Tage ein, laden Sie den Standardplan oder legen Sie eine Abwesenheit fest.
- **Sensorquellen**: automatisch, Sensor des Geräts, BLE-Sensor am Modul oder ein beliebiger ioBroker-Datenpunkt. Ein Raum-Datenpunkt passt entweder den Sollwert des Geräts an (empfohlen) oder wird an das Modul gesendet.
- **Luftfeuchte und Taupunkt**, **manuelle Übersteuerung** (Zeitplan und Temperaturstufen warten, nachdem jemand die Fernbedienung benutzt hat; "End manual override" auf der Karte beendet die Wartezeit) und **öffentliche Feiertage** werden einmal für alle Geräte festgelegt.
- **Kopieren, Einfügen, Zurücksetzen**: Unterhalb jedes Diagramms der Einstellungen (Kurve, Temperaturstufen, Luftfeuchte, Wochenplan) können Sie den Inhalt kopieren, bei einem anderen Gerät oder in der Vorlage einfügen und auf die Vorlage oder die Werkseinstellung zurücksetzen - mit einem kurz eingeblendeten "Undo".
- **Gerätekarte**: Status und Grund, Leistungsbegrenzung, Temperaturstufe und nächster Schaltzeitpunkt, drei Symbol-Schaltflächen für Bedarfssteuerung, Luftfeuchteregelung und Wochenplan, Sensoren mit einer Warnung, wenn ein Ersatzsensor verwendet wird. Die Diagramm-Schaltfläche erklärt die aktuelle Entscheidung (Kurve mit Arbeitspunkt, Schritte der Berechnung, letzte 24 Stunden).

### Leistungsbegrenzung bei Daikin-Geräten

Damit die Leistungsbegrenzung vom Adapter wirksam wird, sind zwei Dinge nötig:

1. **Das Daikin-WLAN-Modul muss eingeschaltet sein** (Fernbedienung, SP-Menü: "Powerful" gedrückt halten, bis "SP 1" = WLAN ein erscheint; "SP oFF" = aus; Handbuch 3P649406).
2. **Die Bedarfssteuerung in der Daikin-App (Onecta) darf nicht auf "Auto" stehen** - bei "Auto" überschreibt die Cloud den Wert des Adapters immer wieder.

Ein Wert, der abgelehnt wird, während das Gerät ausgeschaltet ist, sagt nichts aus - der Adapter zeigt weiterhin "not tested yet" an.

### Multi-Split: Zuordnung von Innengeräten zu einem Außengerät

Mehrere Innengeräte an einem Außengerät melden denselben Zähler des Außengeräts. Im Tab **Multi split** ist jedes System eine Kachel (Außengerät oben, Innengeräte in der Zeile darunter). Der Adapter ordnet nie von selbst zu:

1. Ein **Vorschlag** erscheint, wenn die Zähler übereinstimmen (oder Sie drücken "Suggest assignment"). Pfeile und Beschriftungen (A1, A2, B1 …) zeigen, was wohin verschoben würde. Die Stufe gibt an, wie verlässlich der Vorschlag ist (_sicher_ nach 10 Minuten übereinstimmender Zähler - die Beobachtung übersteht einen Neustart).
2. Übernehmen Sie einen Vorschlag mit dem grünen **✓**; "Close suggestion" verwirft den Rest.
3. Oder **ziehen** Sie ein Innengerät auf ein Außengerät, ein einzelnes System oder "New outdoor unit". Ziehen Sie es heraus, um es freizugeben (mit "Undo"). Anschließend **Save**.

Jedes Außengerät erhält eine Gerätekarte und die Datenpunkte `outdoorUnits.<id>.*` (Leistung, Energie heute und in diesem Monat, Rest, Anteile, **System-COP**).

**Leistungsbegrenzung je Außengerät:** Bei eingeschalteter Bedarfssteuerung erhalten alle zugeordneten Innengeräte - auch die ausgeschalteten - dieselbe Leistungsbegrenzung: das Maximum der Anforderungen der laufenden Geräte. Wenn keines läuft, wird einmalig 100 % gesendet. **Innengeräte ohne Faikout-Modul: Setzen Sie für sie in der Daikin-App keine eigene Leistungsbegrenzung, sonst fließt deren Wert mit ein.** Details: [docs/en](/#/docs/adapterref/iobroker.faikout/docs/en/README.md).

### Änderung von Einstellungen im Modul

Der Tab **Module settings** liest eine feste Liste von Einstellungen aus dem Modul (nur HTTP GET), zeigt die Differenz zum Formular an und schreibt nach einer Bestätigung: eine MQTT-Nachricht `setting/<module name>` mit nur den geänderten Werten. Danach wird zurückgelesen und das Ergebnis je Einstellung gemeldet. Vor jedem Schreiben wird der gelesene Zustand aufbewahrt (die letzten fünf je Modul) und kann wieder in das Formular geladen werden. Einstellungen, die ein Modul nicht anbietet (das hängt von Firmware und Gerät ab), werden benannt und nie geschrieben. Firmware/OTA, Broker, WLAN, Passwörter und der Hostname können von hier aus nie geschrieben werden. Jeder Schreibvorgang belastet den Flash-Speicher des Moduls, und bei einigen Einstellungen wird das Modul neu gestartet.

## Visualisierung (vis Templates)

Der Ordner[`vis-templates/`](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/vis-templates/) Enthält vorgefertigte **vis 1-** Ansichten für zwei Einheiten: Übersicht, eine Detailseite pro Einheit mit Steuerelementen, Energiehistorie und eine Telefonansicht. Sie verwenden ausschließlich Datenpunkte von `faikout.0` und die Widgets dieses Adapters – keine Skripte, keine anderen Adapter. Importanleitung: [vis-templates/README.md](/#/docs/adapterref/iobroker.faikout/vis-templates/README.md) .

## Sprachen

Der Adapter, seine Einstellungsseite, Gerätekarten und Datenpunktnamen sind auf Deutsch, Englisch, Russisch, Portugiesisch, Niederländisch, Französisch, Italienisch, Spanisch, Polnisch, Ukrainisch und vereinfachtem Chinesisch verfügbar. Deutsch und Englisch werden vom Autor gepflegt. Die anderen neun Übersetzungen sind maschinell erstellt und maschinell gegengelesen (einheitliche Begriffe, Layout in jeder Sprache geprüft), wurden aber nicht von Muttersprachlern geprüft - Korrekturen sind willkommen (Issue oder Pull Request). Die vis-Widgets zeigen ihre Texte in denselben elf Sprachen (sie folgen der Sprache von vis und fallen auf Englisch zurück); auch ihre Attributnamen sind übersetzt. Die Schritt-für-Schritt-Anleitung gibt es auf [Englisch](/#/docs/adapterref/iobroker.faikout/docs/en/README.md) und [Deutsch](https://github.com/SmarthomeElektroniker/ioBroker.faikout/blob/main/docs/de/README.md).

## Markenrecht und Beziehung zum Hardwareprojekt

_Faikout_ ist eine eingetragene Marke der Andrews & Arnold Ltd. Dieser Adapter ist eine unabhängige Software und steht in keiner Verbindung zu Andrews & Arnold Ltd oder den Entwicklern von [ESP32-Faikout](https://codeberg.org/RevK/ESP32-Faikout) . Er wird von diesen auch nicht unterstützt. Der Name dient lediglich der Angabe, mit welcher Hardware der Adapter kommuniziert.

Der Quellcode des Hardwareprojekts ist nicht enthalten. Der Adapter wurde von Grund auf für die MQTT-Schnittstelle entwickelt; Feldnamen und Wertelisten müssen übereinstimmen, da dies vom Protokoll vorgegeben ist. Das Hardwareprojekt ist unter der GPL lizenziert, dieser Adapter unter der MIT-Lizenz – es handelt sich um separate Werke, die über ein Netzwerkprotokoll kommunizieren.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.2.9 (2026-12-04)
- js-controller 8 (#22): the TCP port of the own MQTT broker (setting `port`, default 1888) is reported to
  js-controller once the broker listens (`common.declareUsedResources`). js-controller lists it per host and warns when a
  port is used twice. Nothing is reported in the mode "external broker" (the adapter is only a client there); older
  js-controller versions are not affected. Contributed by GermanBluefox, thanks!
- Repository checker (#21): the timers in `lib/` now use the adapter's `setTimeout()`/`clearTimeout()` like `main.js`
  already did, so js-controller clears them when the instance stops (S5005). Only the 1.5 s emergency stop of the own
  broker's shutdown deliberately keeps Node's timer (`node:timers`), because the adapter refuses new timers while it is
  stopping. The news of 1.2.5 and 1.2.6, which were never published on npm, were removed from `io-package.json`
  (W2004); their changes are part of 1.2.7 and stay listed below.

### 1.2.8 (2026-12-04)
- New data point `surplus.enabled` (instance level, default `true`): switches the solar surplus on or off for all
  units at runtime – from a script, a VIS button or the object list, without restarting the instance and without
  touching the settings. Useful when another consumer (e.g. a wallbox) should get the PV surplus. `false` works like
  pausing every unit on its card: the regulation leaves the setpoint alone, `<device>.regulation.surplus.state` shows
  `off` with the reason, and with "faikout writes the inverter output" the resting value is written once. The
  per-unit switch `<device>.regulation.surplus.active` stays as it is. Suggested by FernetMenta in the forum, thanks!
### 1.2.7 (2026-12-03)
- Admin reorganised (presentation only, the settings and their keys are unchanged): **"Solar surplus"** has its own
  tab behind "Climate control". New section **Data sources**: everything the adapter reads and writes for the solar
  surplus in one place, grouped as sun / battery / inverter output, each with required/optional/written, its live
  value and what it is used for (and what happens without it). The fields can be filled in while the mode is still
  off. Values that come from the devices (room temperature, schedule window, outside temperature, consumption) are
  shown for checking. Three steps instead of four: sun, battery, room & schedule ("Also outside the schedule" only
  appears where it has an effect). Single packs, timestamp and inverter max. moved from fine tuning to the data sources.
- **"Rooms & schedules"** (formerly "Schedules"): per unit a card with target (weekly schedule) − actual (room sensor)
  → what the unit gets, the room sensor (source, data point with live value, way, interval, slow sensor) and frost
  protection. These fields moved there from the device card in "Climate control", which keeps a read-only line with
  the room temperature.
- More admin labels translated into all eleven languages.

### 1.2.6 (2026-12-03)
- Surplus mode reworked and renamed "Solar surplus" ("Solarüberschuss"): the settings section is a drawing of
  sun → battery → schedule → room with live values, and every threshold is a marker you drag (mouse/touch), move with
  the arrow keys or set exactly with a double-click/Enter — no number fields any more ("min" instead of ′). The data
  points (PV or feed-in, state of charge, optional battery power, timestamp) stay object-ID fields.
- Three effects as tiles: **shift setpoint** (schedule leads), **start by itself** (also switches on and picks
  heat/cool; the schedule keeps running on grid power too) and **solar power only** (like "start by itself", and
  without running surplus the schedule does not switch the unit on either; frost protection and manual override keep
  priority). "Also outside the schedule" only applies to the last two and now really uses the own setpoint
  ("heat to"/"cool to") outside the schedule window.
- Battery power is optional: without it, "full" means the charge (all packs) is ≥ 99 % for the hold time; before, the
  mode stayed in "balancing" forever without this data point.
- Optional "Control inverter output": faikout writes the output setpoint itself (sum of the AC consumption of the units
  on that data point, at most min(budget, inverter max.), only on change, never in dry run) and writes a resting value
  once when the mode rests. Replaces the former "report budget to" data point. Not together with another controller
  (script) on the same data point.
- Fixed full-charge weekdays are a setting now. The admin switch releases all devices (`regulation.surplus.active`
  defaults to on for new devices; existing data points keep their value); the device card pauses a single device with
  a fourth switch and shows a status line (sun heats/cools, waiting for sun/battery/schedule/pause, battery charges
  full first, battery too low, solar data stale).
- Fixed: the surplus mode never ran because the local day was computed from a number instead of a date.

### 1.2.5 (2026-12-03)
- New control mode "solarklimatisieren" (PV surplus): uses surplus PV power from a balcony power plant / battery
  efficiently to heat (winter) or cool (summer) — an efficiency add-on, never forced or grid heating. It only switches
  on when there is surplus, the battery is full enough **and** the active schedule window allows it (the schedule is a
  hard on-gate; running outside it is an opt-in, off by default). The main control is a setpoint shift (room as a heat
  store); the power limit only caps against grid draw (`demand = min(demand control, surplus budget)`). Battery
  thresholds (start/stop/hard-lock/release), hysteresis, cycle protection and cell-balancing priority are all
  configurable, and every data source (PV, SoC, pack SoCs, battery/output power, timestamp) is a freely assignable data
  point — nothing is hard-wired. Runs under the global dry-run like the rest of the control; priority is
  protection > manual override > surplus > schedule. New settings section "Überschuss (solarklimatisieren)" and data
  points `<device>.regulation.surplus.*` (state, reason, direction, available/budget W, SoC, setpoint shift, runtime/
  energy/starts today, balancing due, writable battery and power thresholds).
- Works without `ha.enable` now: when the module's "Home Assistant" setting is off, `state/<name>` carries diagnostics
  only, but the native status message `state/<name>/status` holds the same values. The adapter translates it (room
  temperature, setpoint, energy counters, mode, fan, swing, preset, compressor etc.) so temperatures, mode and energy
  appear even without `ha.enable`. Still only available with `ha.enable`: the setpoint range/step (Home Assistant
  discovery), the rpm unit for compressor/fan (factory default is Hz) and the HVAC `action`; `ha.enable` on stays
  recommended, and the previous warning is now a softer note.
- No data points are deleted automatically any more: during migrations (`consumption.*` from the old `verbrauch.*`,
  `regulation.*` from the old `regel.*`, a field that was in the wrong channel) and for an outdoor unit that is no
  longer configured, the old objects are now kept and only reported in the log once – delete them manually if no longer
  needed. Values are taken over as before; only objects the user removes are deleted. Nothing is lost on migration, a
  unit going offline never deletes anything.
- Device card: a short reason for the power limit (`regulation.demand.reason`, including the wait hint) now appears
  right under the "Power limit" line – on one line, cut off with an ellipsis so a long text never runs over the card
  edge. The full reason stays in the device details dialog as before.
- Less log spam (#15): repeated connect/disconnect of a module on the adapter's own MQTT broker – e.g. while the units
  are without power – no longer fills the log with one line per change. A single, clean change stays at `info` level; a
  flapping connection is announced once, then logged at `debug` level with a counter, summarised every 15 minutes and
  closed with a "connection stable again" line once it settles. Real errors are still reported (the `comms` flood was
  already throttled in 1.2.3).
- Repository checker W1095: `_bindPass` is now also listed under `native` (in addition to `protectedNative` and
  `encryptedNative`).
- Maintenance: `@iobroker/testing` raised to 6.3.4 (required for the CI, issue #18).

### 1.2.4 (2026-11-27)
- Security (repository checker W5057/W5058): the module password field in the "bind module" dialog (`_bindPass`) is
  listed under `protectedNative` and `encryptedNative`. Admin never stores fields starting with `_`, so there is no old
  plain-text value to migrate; existing installations need no action.
- Maintenance: news entry 1.0.0 removed (never published on npm, W2004), dependabot also covers `/src-admin` (W8905).

### 1.2.3 (2026-11-25)
- Daikin power limit: hints and guide shortened to two points (suggestion from a tester) – the Daikin Wi-Fi module must
  be switched on ("SP 1"), and demand control in the Daikin app (Onecta) must not be set to "Auto". The table with four
  cases is gone; up to 1.2.2 the texts distinguished by internet access, which was imprecise.
- Multi split (#14): `outdoorUnits.<id>.copToday` is cleared when there is no value for today yet – up to 1.2.2 the value
  of the previous day stayed after midnight. New data points per outdoor unit: `copYesterday`, `energyYesterday`,
  `energyLastMonth` and `otherYesterday`.
- Log (#15): repeated error messages of a module (e.g. `comms: {"protocol":"S21","timeout":true}` about every 0.5 s
  while the unit has no power) are summarised: the first one as a warning, further ones at debug level with a
  counter, an info line every 15 minutes while it lasts and one info line when the messages stop.
- Meters after a power cut: a tester's units reported lower meter readings at whole kWh afterwards (163800 → 163000 Wh).
  This is still handled as a step backwards (counted values kept, never as a wrap at 6553.5 kWh); the multi split
  comparison of the outdoor unit meters now pauses for a few minutes after such a step, because the modules report
  it one after another.
- Energy meters: the module counters `energy`, `energyheat` and `energycool` are 16 bit in steps of 100 Wh and wrap
  around at 6553.5 kWh ([RevK/ESP32-Faikout #682](https://codeberg.org/RevK/ESP32-Faikout/issues/682)). The consumption
  values now count on across the wrap (old value within 50 kWh of the maximum, new value below 50 kWh) instead of
  losing the consumption up to it; any other step backwards is still treated as a reset. The multi split comparison of
  the outdoor unit meters also tolerates the wrap.

### 1.2.2 (2026-11-23)
- History (InfluxDB, SQL, history): the manual measurement in the Efficiency tab now reads the newest value up to 30 days back
  instead of 24 h, so values that have not changed for a long time (e.g. `control.mode`, `control.fan` with "only changes")
  are found. Tested against history 5.5, InfluxDB 1.8/2.7/3 (influxdb 5.5) and SQL 4.7 with SQLite, MariaDB, PostgreSQL and MS-SQL.

### 1.2.1 (2026-11-23)
- Multi split: the reported power `status.consumption` (S21 "FX60") is that of **each indoor unit** – the
  modules of one system report different values while the compressor `status.comp` is the same (tester
  report, Faikout wiki: "Power consumption of indoor unit"). Up to 1.2.0 the adapter took it as the power of
  the shared outdoor unit. Now the power of the outdoor unit (tile, device card, `outdoorUnits.<id>.power`),
  the header "Power" in the consumption chart and the system COP use the **sum** of the indoor units; the
  device card of an indoor unit shows "Power" (its own) instead of "Power outdoor unit".
- COP per indoor unit on multi split: electricity again from the reported power, so the **current COP** is
  available again. A plausibility check compares it with the indoor unit's own heating/cooling meter (window
  1 kWh); if the power turns out to be that of the whole outdoor unit (more than 1.5 times), the adapter falls
  back to the meter and counts the power once per outdoor unit (log entry).
- Multi split suggestion: equal outdoor unit meters **and** compressors running alike make it *certain*
  right away (no waiting for the meter observation).
- Energy is not affected: `energy` stays the meter of the outdoor unit, `energyheat`/`energycool` per indoor unit.
- Multi split, check of a saved assignment: meters up to 200 Wh apart count as equal (the modules report at
  different times in 100 Wh steps). Meters that differ more are no longer a warning on their own – with the same
  compressor speed (`comp`) the tile says "Compressors run in step – the assignment fits". Only if the meters
  differ and the compressors ran mostly differently for at least 30 minutes, a neutral note appears (info in the
  log instead of a warning). No error colour for an assignment the user saved; the colour bar at each indoor unit
  has a tooltip and the tab a legend (tester report, forum).
- Climate control: after an adapter start, a broker change (internal ↔ external), a reconnect or when a module
  is back online (online after offline, also after a module restart), the first reported state no longer counts
  as a manual override. Up to 1.2.0 it was compared with the last state before (possibly another unit at the
  other broker) and could lock schedule and levels for hours ("manual change detected (target)"). The adapter
  now takes the state over and sends its set point again; real manual changes during operation are still detected.
  A lock from a real manual change before the restart is kept.
- History (issue #12): the instance selection offers every data source the admin knows (`common.getHistory`:
  history, influxdb, sql …) instead of only `history`; if the chosen instance does not exist, the system's
  default history applies. The counters are registered once with "only changes" (retention etc. from the
  instance – no more forced "keep forever"); settings changed in the admin are no longer overwritten at the next
  start. The manual measurement reads history, InfluxDB 1.x/2.x and SQL alike: newest raw value before the
  moment (`returnNewestEntries`, `count`/`limit`, border values dropped), only from recorded data points, in
  parallel. Guide: which data points are written how often and what is needed for daily values only.

### 1.2.0 (2026-11-22)
- New tab **Multi split**: every system as a tile (outdoor unit, line, indoor units). Assign indoor units to a
  common outdoor unit by dragging, or apply a suggestion from the data per outdoor unit with ✓ (levels certain /
  still being checked / uncertain, arrows and labels A1, B1 …); the adapter never assigns by itself. The meter
  observation behind the suggestion survives an adapter restart.
- Device card per outdoor unit and data points `outdoorUnits.<id>.*`: power, energy today/this month, rest,
  shares of the indoor units and **system COP**.
- Climate control: one power limit per outdoor unit – all assigned indoor units (also those switched off) get the
  same value, the maximum of the requests of the running units; 100 % once when none runs
  (`outdoorUnits.<id>.demand`, `.demandReason`, `.leader`).
- Note for indoor units without a Faikout module: do not set an own power limit for them in the Daikin app.
- Daikin power limit: README and guide separate the app setting (Onecta demand control) from the Daikin Wi-Fi
  module itself (SP 1 / SP oFF) in one table; recommendation: module on, with cloud app "off", without internet
  app "manual (fixed value)" (partly tester reports, not yet confirmed).

### 1.1.1 (2026-11-22)
- Fix for multi split systems ([#8](https://github.com/SmarthomeElektroniker/ioBroker.faikout/issues/8)):
  according to the Faikout firmware the module field `energy` is the meter of the **outdoor unit**, while
  `energyheat`/`energycool` count per indoor unit. Several indoor units on one outdoor unit therefore all showed
  the same value. Device card ("Energy today/this month") and consumption chart ("All") now use heating +
  cooling per indoor unit, the chart total no longer counts the outdoor unit twice, and the power of a shared
  outdoor unit is added only once. Modules without heating/cooling meters keep `consumption.total`.
- Efficiency: if two modules report the same outdoor unit meter (multi split), COP/EER are calculated from the
  indoor unit's own heating/cooling meters (100 Wh steps) instead of the outdoor unit's power; there is no current
  COP in that case. New data point `efficiency.sharedOutdoorUnit`. Assigning indoor units to an outdoor unit
  (system COP) follows in a later version.
- `consumption.total.*` and `status.energy` stay unchanged, their names now say "Outdoor unit (module meter)".

### 1.1.0 (2026-11-22)
- Efficiency: estimated heat and cooling output, live COP/EER and heat/cooling energy and COP per day and
  month for every unit (data points `efficiency.*`). Calculated from airflow (fan level or fan speed via the
  airflow curve of the model) and the temperatures the unit reports; defrosting and pauses are detected and
  count no heat. Every value carries its quality (estimated, calibrated, measured) and an uncertainty in %.
  Units that do not report the required values (e.g. IR bridges) show "not available" with the reason.
- New tab "Efficiency": diagram of the calculation, one card per unit with live values, model choice
  (list of 96 Daikin indoor units from the manufacturer tables with source and gaps; own models can be added),
  airflow per fan level as draggable bars, ε per level, optional electricity price → cost per kWh of heat.
- Calibration assistant: choose an outlet sensor, the adapter measures for days (survives a restart) and shows
  the coverage per fan level and outdoor temperature; result with ε per level, residual error and reasoning,
  adopt or discard. Alternatively manual measurements (time and outlet temperature). Several calibrations per
  unit, reset to the data sheet estimate.
- Consumption chart: switchable to heat with a COP line (electricity stays the default); device card shows
  "COP today".
- Simulator (tests): true heat output, airflow and a simulated outlet sensor.

### 1.0.0 (2026-11-21)
- Climate control per unit: power limit by outdoor curve or "Auto" (previous day plus margin),
  weekly schedule with temperature levels, public holidays and absence, humidity and dew point control, manual
  override, frost protection, optional dry run. Every decision is shown with its reason.
- Two levels only: a global template and own values per unit, which arise when you change something
  for a unit ("Reset to the template" takes them back). "Scenes" are now called temperature levels and live in the tab "Schedules" together
  with the weekly schedules (also reachable from the device card, button "Weekly schedule").
  Factory defaults: lower limit 40 %, upper limit 100 % (was 95 %), top point of the heating curve
  −10 °C → 100 % (was 95 %); "2 K below the target → 100 %" stays.
- Settings of pre-release builds are migrated once at start: existing unit entries keep their own
  values (same behaviour as before), `regelSzenen`/`szenen` → `regelStufen`/`stufen`, the old
  factory defaults 95 % → 100 % (own values are never overwritten), broker user name `User` → `user`.
  Data points `regulation.schedule.scene`/`nextScene` → `level`/`nextLevel`, JSON key `scene` → `level`.
- Sensor sources with fallback (BLE sensor at the module, any data point, sensor of the unit);
  external or slow room sensors are handled by a slow correction of the unit's setpoint.
- Device cards with control state, weekly schedule dialog and details dialog; new VIS widget.
- The control data points live below `<unit>.regulation.*` with English IDs, state values and JSON
  keys; data points and JSON values of pre-release builds (`regel.*`, German keys) are moved or
  rewritten once at start.
- Instance settings ordered by importance: Setup, Schedules, Climate control, Consumption, Find modules,
  then the technical tabs (MQTT broker, Module settings); details for advanced users are collapsed.
  The setup tab lists the steps as a checklist that ticks off what is already done.
- Module settings can be read and written (with preview, backup and read-back).
- The reason why a unit does not accept the power limit is explained (Daikin Wi-Fi module and app).
- New tab "Find modules" in the instance settings: one-off mDNS search or check of a single
  address, read-only fingerprint of the module's settings page, status per module (connected,
  no broker, other broker, password protected, web login); new setting "Address for modules" with
  the ready-to-copy MQTT host value.
- "Connect a module": sets the MQTT host of one module to this adapter after a check and a
  confirmation, verifies that it reports within 90 s, and can restore the previous MQTT host.
- Optional external MQTT broker (for example Mosquitto) instead of the built-in one, with a
  connection test in the settings.
- Settings: setup guide as the first tab in numbered steps with a live status; module
  selection lists all units; sensor data points are checked while typing and show their live value;
  default curve as a table; consumption chart (stacked bars per unit, day/week/month/year).
- Device cards: "not set up" with a "Create schedule" button instead of "fault" while no schedule
  exists, buttons − and + for the target temperature, energy of the current month.

### 0.2.1 (2026-11-19)
- `control.swing` / `swingNum`: new value `H+C` (`horizontalComfort`, number 6) for comfort mode with
  horizontal swing. Comfort is a mode of the vertical louvres; the swing selector (e.g. in Lovelace) can now
  combine it with horizontal swing. Needs Faikout firmware with `H+C` support; older firmware reports `C`
  during comfort and treats a written `H+C` as `off`.
- Renamed modules (issue #6): after changing the hostname of a module, the adapter kept the old name in memory
  until the next restart and, once its objects were deleted, logged `State "...consumption..." has no existing
  object` every hour. The module is now recognised by its hardware ID (`info.id`): the old name is no longer
  updated, its consumption counters (today, month, JSON series) continue under the new name, and its objects
  stay untouched until you delete them (SmarthomeElektroniker)
- Deleted objects are noticed while the adapter runs: a deleted device is dropped, a deleted state or branch is
  created again before the next write; states are no longer written to objects that do not exist
  (SmarthomeElektroniker)
- Dev dependency `@iobroker/testing` 6.3.2 (SmarthomeElektroniker)

### 0.2.0 (2026-11-13)
- Numeric twins of the text control states: `control.modeNum`, `fanNum`, `swingNum` and `presetNum` with
  `common.states` (`{0: "off", 1: "heat_cool", ...}`) and the roles `level.mode.airconditioner`,
  `level.mode.fan`, `level.mode.swing` and `level.mode`, for Lovelace and the type detector (forum thread
  85668). Both forms are writable; a command on either sends exactly one command to the module, both are set
  with `ack=true` when the module confirms. Text states, vis widgets and device cards are unchanged.

### 0.1.0 (2026-11-12)
- Device manager support (`@iobroker/dm-utils`): one card per air conditioner in the admin tab "Devices"
  with the running operation (mode, current action, room/target/outside temperature, fan speed, humidity,
  power, energy today), one WiFi symbol for connection and signal (four levels plus dBm, crossed out
  when the module is disconnected), warning when the unit does not respond.
  On/off is a toggle in the status line that follows the state live and asks for confirmation. Mode (without
  "off", shows the last mode while the unit is off), target temperature (slider) and fan speed (Auto, Quiet and
  five level bars) can be changed directly on the card, also while the unit is off; choosing a mode switches the
  unit on. Everything is on the card itself, there is no separate control dialog. All controls write the
  `control.*` states, so commands take the usual path. No configuration actions on the cards.
- New state `control.selectedMode` (see above). German name of the outside temperature with "ß".

### 0.0.19 (2026-11-10)
- A setting the air conditioner does not accept (module message `error/<name>/failed-set`, e.g. demand control) is
  logged as a clear warning instead of the bare payload, and the last rejection is stored in the new state
  `info.failedSet` (requested values and time). Other module errors are logged with their topic (`comms`, …).
- Much lower CPU and database load (issue #5): states are only written when their value changes (unchanged values are
  refreshed every 5 minutes so their timestamp stays current), the hourly JSON series only at the change of hour, the
  daily/monthly series only when their content changes, and the meter readings in the device object at the change of
  hour, after a rebase, every 10 minutes at most and on shutdown – instead of everything on every module message.

### 0.0.18 (2026-10-25)
- VIS widgets: fixed rendering in the vis runtime – the widgets showed nothing and logged `missing ) after argument list`.
  They now subscribe the data points of their device themselves (vis only subscribed the device object), so values
  and states are shown and kept up to date. Energy history: works with vis 1 (`getStates`), shows a fixed range
  (last 24 hours / 31 days / 12 months) and formats numbers in the VIS language.
- VIS widgets: the accent colour follows the mode again (heating orange, cooling blue, off grey) – jQuery 1.11 in vis 1
  cannot set CSS custom properties with `.css()`, so it always stayed blue.
- New: vis templates (`vis-templates/`) – overview, detail page per unit, energy and phone view.

## License

MIT License

Copyright (c) 2026 Immanuel <github@freitag.online>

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