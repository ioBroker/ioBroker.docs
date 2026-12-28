---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.devices/README.md
title: ioBroker.devices
hash: raJzLFQeh3kwYuDrQHjlUUQU/npPcK+8kz9lNJvJsPs=
---
![Logo](../../../en/adapterref/iobroker.devices/admin/devices.svg)

![Anzahl der Installationen](https://iobroker.live/badges/devices-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.devices.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/iobroker.devices/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/devices/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.devices.svg)

# ioBroker.devices

## Geräteadapter für ioBroker

Geräte verwalten und erstellen, um sie in anderen Adaptern wie Material, IoT, Matter usw. zu verwenden...

**Wichtig: Aktivieren Sie im Adminbereich Registerkarten wie „Protokoll“ und „Skripte“.**

![Bildschirm](../../../en/adapterref/iobroker.devices/img/screen.png)

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) . Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

## ioBroker.devices Adapter – Benutzerhandbuch

### Überblick

Der `ioBroker.devices` Der Adapter ist eine Komponente der ioBroker Smart-Home-Plattform, die die Geräteverwaltung durch die Erstellung und Verwaltung virtueller Geräte vereinfachen soll.

Diese virtuellen Geräte bieten eine standardisierte Schnittstelle für physische Geräte und erleichtern so die Integration, Skripterstellung, Visualisierung und Steuerung von Geräten verschiedener Hersteller und Protokolle.

Der Adapter gewährleistet Konsistenz bei der Benennung und Strukturierung der Datenpunkte, wodurch der Bedarf an Änderungen an Skripten oder Visualisierungen bei Hardwareänderungen reduziert wird.

Es kapselt beliebige Sammlungen von Zuständen in ioBroker (physisch **oder** virtuell) in wohlgeformte **Geräte** mit umfangreichen Informationen:

- `type`, `role`, `smartName`, `color`, `room`, `function`, `icon`, `unit` und mehr

Das Ergebnis wird von Dashboards (Material UI, VIS‑2), Sprachassistenten (Alexa/Google), dem Matter-Adapter, dem **IoT/Cloud** -Adapter und Skripten genutzt und bietet Ihnen so eine übersichtliche, zukunftssichere Objektstruktur.

**Hinweis:** Der Adapter fragt die Hardware **nicht** ab.

### Zweck

Der `ioBroker.devices` Der Adapter dient folgenden Zwecken:

- Standardisierung: Erzeugt virtuelle Geräte mit konsistenten Datenpunktstrukturen, unabhängig von der zugrunde liegenden Hardware oder dem Protokoll aus verschiedenen Datenpunkten.
- Vereinfachte Wartung: Ermöglicht Benutzern den Austausch physischer Geräte, ohne Skripte oder Visualisierungen aktualisieren zu müssen, indem Datenpunkte im Adapter neu zugeordnet werden.
- Verbesserte Kompatibilität: Lässt sich nahtlos in Visualisierungsadapter (z. B. Material UI, VIS) und IoT-Adapter (z. B. Alexa, Google Home) integrieren.
- Benutzerfreundlich: Vereinfacht die Geräteverwaltung für Einsteiger und bietet gleichzeitig Flexibilität für fortgeschrittene Benutzer.

#### Standardisierung

Viele Adapter wie MQTT, KNX oder ähnliche liefern Datenpunkte mit unterschiedlichen Namen und Strukturen. Dieser Adapter erstellt ein virtuelles Gerät mit einer einheitlichen Struktur, wodurch die Verwaltung und Visualisierung von Geräten vereinfacht wird. Er fügt den Zuständen automatisch Rollen, Einheiten und Namen hinzu.

#### Vereinfachte Wartung

Der `ioBroker.devices` Der Adapter ermöglicht es Benutzern, virtuelle Geräte zu erstellen, die sich problemlos verschiedenen physischen Geräten zuordnen lassen. Das bedeutet: Wenn Sie ein physisches Gerät ändern, müssen Sie weder Ihre Skripte, Visualisierungen noch die Verlaufseinstellungen aktualisieren; Sie müssen lediglich die Datenpunkte im Adapter neu zuordnen.

#### Verbesserte Kompatibilität

Der Adapter weiß, wie die Geräte aussehen und wie sie verwendet werden. Er erstellt ein virtuelles Gerät mit der gleichen Struktur wie das physische Gerät, wodurch die Integration mit anderen Adaptern vereinfacht wird.

#### Benutzerfreundlich

Der `ioBroker.devices` Der Adapter ist benutzerfreundlich gestaltet und somit sowohl für Einsteiger als auch für erfahrene Anwender mit erweiterten Funktionen geeignet. Dank der intuitiven Benutzeroberfläche können Benutzer virtuelle Geräte erstellen und verwalten, ohne über umfassende technische Kenntnisse verfügen zu müssen.

## Konfiguration

Nach der Installation konfigurieren Sie den Adapter über die Registerkarte „Geräte“ in der ioBroker-Administrationsoberfläche.

### Erstellen eines virtuellen Geräts

Öffnen Sie den Geräte-Tab im Adminbereich.

#### Gerät hinzufügen

- Klicken Sie auf die Schaltfläche "+", um ein neues virtuelles Gerät zu erstellen.
- Geben Sie einen Namen für das Gerät ein (z. B. „Wohnzimmerleuchte“).
- Wählen Sie einen Gerätetyp (z. B. Licht, Schalter, Thermostat) aus der vordefinierten Liste aus.
- Optional kann der Organisation eine Kategorie (z. B. Beleuchtung, Heizung) zugewiesen werden.

Kartendatenpunkte:

Ordnen Sie für jede Funktion (z. B. Ein/Aus, Helligkeit) den Datenpunkt des virtuellen Geräts dem entsprechenden Zustand des physischen Geräts zu (z. B. `hm-rpc.0.12345.1.STATE` (für einen Homematic-Schalter).

Über die Benutzeroberfläche können Sie Zustände anderer Adapter durchsuchen und auswählen.

Speichern: Klicken Sie auf „Speichern“, um das virtuelle Gerät zu erstellen. Es wird unter alias.0 angezeigt.<DeviceName> auf der Registerkarte „Objekte“.

#### Gerätetypen

Der `ioBroker.devices` Der Adapter unterstützt drei Hauptansätze zur Geräteerstellung:

1. Automatisch erkannte Geräte

Einige Adapter (z. B. ioBroker.zigbee, ioBroker.hm-rpc) stellen bereits eine gültige Struktur für die Geräte bereit. Diese werden automatisch erkannt **, sobald eine Kategorie (Funktion oder Raum) zugewiesen ist** . Ohne zugewiesene Kategorie wird das automatisch erkannte Gerät nicht verarbeitet.

2. Verbundene Geräte

Verknüpfte Geräte sind virtuelle Geräte, die manuell erstellt werden, um die Datenpunkte eines bestimmten physischen Geräts widerzuspiegeln. `ioBroker.linkeddevices` Die

Es wird empfohlen, `ioBroker.devices` Und `alias.0` Zweig statt `linkeddevices` Die

3. Aliase

Aliase sind leichtgewichtige virtuelle Geräte, die als Abkürzungen oder vereinfachte Verweise auf bestehende Zustände fungieren, ohne eine vollständige Gerätestruktur zu erzeugen.

Sie können ein neues virtuelles Gerät in einem erstellen `alias.0` Zweig. Wählen Sie den Gerätetyp aus und füllen Sie alle erforderlichen Zustände (mit \* gekennzeichnet) aus. Optional können Sie nicht erforderliche Zustände hinzufügen (z. B. Luftfeuchtigkeit über einen Temperatursensor). Für jeden erforderlichen und ausgefüllten optionalen Zustand erstellt der Adapter eine Aliasstruktur. Wenn Sie beispielsweise ein Temperaturgerät mit dem Namen „Temperaturgerät“ erstellt haben, …`Temperature` und wenn beide Zustände (Temperatur und Luftfeuchtigkeit) angegeben werden, finden Sie die folgenden Zustände und Kanäle in `alias.0` Zweig:

- `alias.0.Temperature` - Kanal
- `alias.0.Temperature.temperature` - Zustand mit der Einheit '°C'. Es sollte eine virtuelle Verknüpfung zu einem realen Zustand mit Temperaturangabe geben. Wenn Sie den Alias entfernen in `ioBroker.devices` Adapter, dieser Zustand bleibt ohne Verbindung bestehen.
- `alias.0.Temperature.humidity` - Zustand mit der Einheit '%'. Dieser hat eine virtuelle Verknüpfung zum realen Zustand (z. B. zu `hm-rpc.0.JHAGHGJJJ.1.HUMIDITY` Wenn Sie den Alias entfernen in `ioBroker.devices` Adapter, dieser Zustand wird gelöscht.

Nahezu jeder Gerätetyp könnte zusätzliche Statusanzeigen (Indikatoren) für Akku, Verbindung, Fehler und weitere Funktionen aufweisen. Diese sind optional, aber einige Adapter (z. B. …) `material` oder `matter`) könnte es interpretieren.

Für jeden Bundesstaat können Sie alle Einstellungen angeben, die von Aliasen unterstützt werden:

- Unterschiedliche Zustände für Lesen und Schreiben
- Umrechnungsformel zum Lesen und Schreiben

#### Geräteverwaltung

Gerät bearbeiten: Klicken Sie auf der Registerkarte „Geräte“ auf das Stiftsymbol neben einem Gerät, um dessen Namen, Typ, Kategorie, Farbe, Symbol oder Datenpunktzuordnungen zu ändern.

Gerät löschen: Klicken Sie auf das Papierkorbsymbol, um ein virtuelles Gerät zu entfernen. Dies hat keine Auswirkungen auf das physische Gerät oder dessen Adapter.

Geräte organisieren: Verwenden Sie Kategorien, um Geräte zu gruppieren (z. B. „Beleuchtung“, „Heizung“), um die Verwaltung in Visualisierungen zu vereinfachen.

### Sensoren mit Ersatzquellen

Fällt ein Sensor aus, zeigt alles, was ihn liest, einen alten Wert oder gar keinen, auch wenn ein zweiter Sensor im selben Raum funktioniert. Die Schaltfläche "Sensoren mit Ersatzquellen" in der Werkzeugleiste erstellt einen schreibgeschützten Wert mit mehreren vergleichbaren Sensoren als Quellen: Der erste Sensor in der Liste, der funktioniert, liefert den Wert.

Der Wert ist der Datenpunkt `devices.0.fallback.<name>.value`. Verwenden Sie diese ID in Aliasen, Skripten, Visualisierungen und für die Historie. Er trägt den Zeitstempel der Quelle, nicht den Zeitpunkt, zu dem der Wert kopiert wurde.

**Dies ist nur für Messwerte gedacht, nicht für Aktoren, Alarme oder Sicherheitsfunktionen.**

Eine Quelle wird verwendet, wenn

- ihr Objekt existiert und ihre Einheit mit der Einheit der anderen Quellen übereinstimmt (eine Quelle ohne Einheit wird akzeptiert),
- ihre letzte Meldung eine bestätigte Zahl von guter Qualität ist und nicht älter als das maximale Alter. Maßgeblich ist der Zeitstempel: Ein gleicher Wert, der erneut gemeldet wird, gilt als aktuell, und `0` ist ein Wert. Wählen Sie das maximale Alter länger als das Intervall, in dem der Sensor meldet. Ohne maximales Alter zählen nur die übrigen Regeln,
- der Wert im gültigen Bereich liegt, sofern es einen gibt,
- ihre Instanz läuft und verbunden ist (`info.connection`), sofern die Instanz dauerhaft läuft,
- der Zustand zur Erreichbarkeit des Geräts nicht das Gegenteil aussagt, sofern es einen gibt, z. B. `UNREACH`.

Fällt die aktive Quelle aus, übernimmt die nächste funktionierende Quelle sofort. Eine bessere Quelle übernimmt erst wieder, nachdem sie die Wiederherstellungszeit (standardmäßig 2 Minuten) ohne Unterbrechung funktioniert hat und danach noch einmal gemeldet hat. Ein einzelnes Paket führt also nicht zum Zurückschalten.

Funktioniert keine Quelle, ist der Wert `null` mit der Qualität `0x01`: weder `0` noch der alte Wert.

Die Instanz dieses Adapters übernimmt die Arbeit: Während sie gestoppt ist, bleibt der Wert unverändert, mit seinem alten Zeitstempel.

Neben `value` gibt es diese Datenpunkte:

| Zustand      | Bedeutung                                                                                                                          |
| ------------ | ---------------------------------------------------------------------------------------------------------------------------------- |
| `sourceId`   | ID der aktiven Quelle, leer, wenn keine vorhanden ist                                                                              |
| `sourceTs`   | Zeitpunkt ihrer letzten Meldung                                                                                                    |
| `status`     | `ok` - die erste Quelle wird verwendet, `fallback` - eine andere, `unavailable` - keine, `error` - die Einstellungen sind ungültig |
| `reason`     | Grund, warum die besseren Quellen nicht verwendet werden, z. B. `hm-rpc.0.ABC.1.TEMPERATURE: tooOld`                               |
| `lastSwitch` | die letzte Änderung als JSON: `ts`, `from`, `to` und `reason`                                                                      |

Die Gründe sind `missing`, `unit`, `notRunning`, `notConnected`, `noValue`, `type` (keine Zahl), `ack` (nicht bestätigt), `quality`, `range`, `tooOld` und `recovering` (funktioniert wieder, aber noch nicht lange genug).

Eine Quelle darf nicht vom Wert selbst abhängen, auch nicht über Aliase oder andere Sensoren mit Ersatzquellen. Wer einen solchen Sensor erstellt, benötigt das Recht, alle Quellen zu lesen. Darf nicht jeder eine Quelle lesen, gilt dieselbe Einschränkung für den Wert und für die Namen der Quellen.

Der Systemzustand von admin meldet einen Sensor, der seit einer Stunde keinen Wert hatte oder seit einem Tag eine Ersatzquelle verwendet, sowie einen Sensor, der innerhalb von 24 Stunden 10-mal seine Quelle gewechselt hat.

### Gerätepässe

Wenn eine Batterie gewechselt werden muss, weiß niemand, welcher Typ im Gerät steckt oder wann sie zuletzt gewechselt wurde. Der Gerätepass hält das fest: Name, Ort, Hersteller, Modell, Seriennummer, Kaufdatum, Ende der Garantie, Typ und Anzahl der Batterien, einen Link zur Bedienungsanleitung, Notizen, Rechnungen und ein Wartungsprotokoll. Öffnen Sie ihn mit der Schaltfläche in der Zeile eines Geräts oder alle Gerätepässe mit der Schaltfläche "Gerätepässe" in der Symbolleiste.

Was der Adapter des Geräts mitteilt (z. B. das Modell), wird als erkannt angezeigt. Was Sie eingeben, hat Vorrang und wird niemals überschrieben. Das Ende der Garantie wird nicht aus dem Kaufdatum berechnet.

**Nur Administratoren können die Gerätepässe sehen und ändern sowie die Rechnungen öffnen.**

#### Zu welchem Gerät ein Gerätepass gehört

Ein Gerätepass hat eine eigene ID und wird in diesem Adapter gespeichert (`devices.0.passports` und die Dateien in `devices.0.passportFiles`), nicht in den Objekten des Geräts. Er bleibt daher erhalten, wenn ein Adapter diese Objekte löscht. Das zugehörige Gerät findet er über eine feste Kennung wieder:

| Adapter        | Kennung                                                  |
| -------------- | -------------------------------------------------------- |
| `zigbee`       | IEEE-Adresse                                             |
| `hm-rpc`       | Adresse des Geräts                                       |
| `shelly`       | MAC-Adresse                                              |
| `tuya`         | UUID und MAC-Adresse                                     |
| `matter`       | Seriennummer, sofern das Gerät sie mitteilt              |
| `ble`          | öffentliche Adresse                                      |
| andere Adapter | `native.mac` und `native.serialNumber` des Geräteobjekts |

- Hat genau ein Gerätepass die Kennung, wird das Gerät ohne Rückfrage zugeordnet, auch bei einer neuen ID oder in einem anderen Adapter. Der Verlauf der Zuordnung zeigt dies an, und Sie können die Zuordnung entfernen.
- Hat das Objekt eine andere Kennung als zuvor, wurde das Gerät vermutlich ersetzt. Der Gerätepass und der Systemzustand von admin fragen dann nach. Ein neues Gerät erhält einen neuen Gerätepass mit demselben Namen, Ort und Batterietyp, der auf den alten verweist. Der alte Gerätepass behält sein Protokoll und seine Kaufdaten.
- Ohne Kennung folgt der Gerätepass der ID des Objekts. Prüfen Sie die Zuordnung, nachdem Sie ein solches Gerät erneut gekoppelt haben.
- Ein Gerätepass ohne Gerät bleibt in der Liste. Sie können ihm von Hand ein beliebiges Objekt zuordnen.

Ein Alias zeigt die Gerätepässe der Geräte, auf die er verweist. Für etwas ohne eigene Objekte, z. B. eine Lampe hinter einem Aktor, legen Sie einen Gerätepass für den Alias selbst an. Er bleibt erhalten, wenn der Alias umbenannt wird.

Gerätepässe sind Teil der Sicherung von ioBroker. **Wenn Sie die Instanz dieses Adapters löschen, gehen alle Gerätepässe verloren.** Ihre Dateien mit den Rechnungen bleiben in `iobroker-data/files/devices.0.passportFiles` erhalten, bis Sie diesen Ordner von Hand löschen.

### Webkomponenten anderer Adapter

Adapter können Webkomponenten einbinden (`common.webComponents`, sehen[`@iobroker/web-components`](https://github.com/ioBroker/web-components) Im Bearbeitungsmodus listet „Widget hinzufügen“ sie zusammen mit den Widgets ihres Adapters auf, und eine Komponente wird wie jedes andere Widget zu einer Kachel.

Der Einstellungsdialog einer solchen Kachel zeigt die Größe und Farbe der Kachel sowie die von JSON-Config gerenderten Komponenteneinstellungen an. Eine Einstellung vom Typ `selectSendTo` oder `autocompleteSendTo` bezieht seine Optionen vom Adapter über `sendTo`, wie in JSON-Config. Ohne `instance` In den Einstellungen fragt das Gerät nach der ersten Instanz des Adapters, der die Komponente bereitstellt (`<adapter>.0`), nicht `devices.0` Das Gleiche gilt für die Formulare, die eine Komponente als Dialog öffnet.

## Gerätetypen

Dieser Adapter wurde mithilfe von `type-detector` Alle möglichen Geräte finden Sie [hier](https://github.com/ioBroker/ioBroker.type-detector/blob/master/DEVICES.md) .

## Video

[![Video](https://img.youtube.com/vi/0Aecm5YAk7M/0.jpg)](https://www.youtube.com/watch?v=0Aecm5YAk7M)

## Hinweise zu Drittanbietern

Die Aura-Themes der Widgets übernehmen ihr Erscheinungsbild - die Farbpalette, die Schatten und die Kachel-Animationen - von [Aura domu](https://github.com/krystianokris/aura-domu), veröffentlicht unter der MIT-Lizenz:

MIT-Lizenz

Copyright (c) 2026 krystianokris

Hiermit wird jeder Person, die eine Kopie dieser Software und der zugehörigen Dokumentationsdateien (die „Software“) erhält, unentgeltlich die Erlaubnis erteilt, die Software ohne Einschränkung zu nutzen, einschließlich, aber nicht beschränkt auf die Rechte zur Nutzung, Vervielfältigung, Änderung, Zusammenführung, Veröffentlichung, Verbreitung, Unterlizenzierung und/oder zum Verkauf von Kopien der Software, und Personen, denen die Software zur Verfügung gestellt wird, dies unter den folgenden Bedingungen zu gestatten:

Der obige Urheberrechtshinweis und dieser Genehmigungshinweis müssen in allen Kopien oder wesentlichen Teilen der Software enthalten sein.

DIE SOFTWARE WIRD OHNE MÄNGELGEWÄHR UND OHNE JEGLICHE AUSDRÜCKLICHE ODER STILLSCHWEIGENDE GEWÄHRLEISTUNG, EINSCHLIESSLICH, ABER NICHT BESCHRÄNKT AUF DIE GEWÄHRLEISTUNG DER MARKTGÄNGIGKEIT, DER EIGNUNG FÜR EINEN BESTIMMTEN ZWECK UND DER NICHTVERLETZUNG VON RECHTEN DRITTER, BEREITGESTELLT. IN KEINEM FALL HAFTEN DIE AUTOREN ODER COPYRIGHT-INHABER FÜR ANSPRÜCHE, SCHÄDEN ODER SONSTIGE HAFTUNG, UNABHÄNGIG DAVON, OB DIESE AUF VERTRAG, UNERLAUBTER HANDLUNG ODER ANDERWEITIG BERUHEN UND IM ZUSAMMENHANG MIT DER SOFTWARE ODER DEREN NUTZUNG ODER ANDEREN UMSTÄNDEN ENTSTEHEN.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (@GermanBluefox) Updated axios to 1.23.0 (security fixes)

### 4.5.0 (2026-12-26)
* (@GermanBluefox) Added `tile.html`: shows a single widget for the mobile apps
* (@GermanBluefox) The button "Delete" in the settings of a tile asks first: before, a click on it deleted the tile at once
* (@GermanBluefox) Fixed: the channel `info` was missing, which the health check of admin reported
* (@GermanBluefox) Added sensors with fallback sources: a read-only value that takes the next sensor when the preferred one fails (#782)
* (@GermanBluefox) Added device passports: battery type, purchase data, invoices and a maintenance log that stay when a device is paired again (#781)
* (@GermanBluefox) Added the device type `presence` (presence sensors, e.g. mmWave radar, and the presence of persons) with its own widget, and the symbol for present persons in the state of a room
* (@GermanBluefox) Camera widget: privacy, night vision, image, speaker and microphone, status light, recording, pan/tilt/zoom with saved positions and a button to take a picture, for the states of Matter cameras
* (@GermanBluefox) Media player widget: buttons for power, rewind and fast forward, and the genre. TV widget: rewind and fast forward also with own states
* (@GermanBluefox) Updated type-detector to 6.4.0
* (@GermanBluefox) Fixed: renaming a detected device of another adapter deleted its original datapoints. Now only the name is changed, and the dialog does not offer to delete its datapoints anymore
* (@GermanBluefox) Fixed: saving the properties of a device that is a single state overwrote the role of this state, so the device was not detected anymore

### 4.4.9 (2026-12-21)
* (@GermanBluefox) Widgets: on a phone the widgets stand two to a row, so a 2×1 widget (weather, clock, map) fills the whole width; before, phones of 430 to 600 px got three columns and a 2×1 widget only two thirds of the width
* (@GermanBluefox) Sensor widgets: big value beside the symbol in the 1×1 size of the ioBroker themes
* (@GermanBluefox) Universal widget: decimal comma, decimal places and colour levels for states of type `mixed`
* (@GermanBluefox) Universal widget: history of the state in the background
* (@GermanBluefox) Info widget: values of devices with several values are shown at once
* (@GermanBluefox) Widgets: sorted or grouped widgets can be deleted again
* (@GermanBluefox) Added the device type `modeSelect`: the tile shows the mode and lets you choose another one
* (@GermanBluefox) Slider widget: the choice of a mode opens in the ioBroker themes too
* (@GermanBluefox) Updated packages

### 4.4.8 (2026-12-13)
* (@GermanBluefox) Widgets: the web components of adapters that list them in the short form of `@iobroker/web-components` (an object with the manifest path in `manifest`, e.g. trips, flow, echarts) are offered as tiles too; up to now the backend passed only plain paths to the page
* (@GermanBluefox) Widgets: the gauge shows the history of its state in the background of the tile, if the state is recorded; the period (or off) is chosen in the settings of the gauge

### 4.4.7 (2026-12-12)
* (@GermanBluefox) Widgets: in the ioBroker themes the logo of the start page ends at the bottom with the letters of the title and keeps a little more distance to it, instead of floating centred between the date and the title
* (@GermanBluefox) Widgets: blinds in the ioBroker themes show their position as a fill of the 1×1 and 1×½ tiles, as the dimmer shows its brightness, but upright and like the blind itself: the fill comes down from the top as far as the blind is closed, a closed blind fills the whole tile; a curtain fills from both sides to the middle

### 4.4.6 (2026-12-12)
* (@GermanBluefox) Widgets: the themes "ioBroker Dark" and "ioBroker Light" are at the top of the theme list
* (@GermanBluefox) Widgets: blinds in the ioBroker themes: the symbol has the size of the other symbols on a round plate again (it was bigger and oval and pushed the position onto the name), and the 1×1 and 1×½ tiles are worked as in the other themes: drag up/down (curtain: sideways) to set the position, tap to open, stop or close
* (@GermanBluefox) Widgets: the buttons for the background image (upload, camera, browse) keep the width of their text in a narrow settings dialog and wrap to a second line, instead of the text running over the frame

## License
MIT License

Copyright (c) 2019-2026 bluefox <dogafox@gmail.com>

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