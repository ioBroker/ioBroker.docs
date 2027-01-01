---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.opendtu.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.opendtu.svg
BADGE-Number of Installations: https://iobroker.live/badges/opendtu-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/opendtu-stable.svg
BADGE-NPM: https://nodei.co/npm/iobroker.opendtu.png?downloads=true
BADGE-Test and Release: https://github.com/iobroker-community-adapters/ioBroker.opendtu/workflows/Test%20and%20Release/badge.svg
---
![Logo](../../admin/opendtu.png)
# ioBroker.opendtu – Anleitung

**🇬🇧 [English version](https://github.com/iobroker-community-adapters/ioBroker.opendtu/blob/main/README.md)**

## Was macht der Adapter?

[OpenDTU](https://www.opendtu.solar) ist eine kleine Box, die per Funk mit Hoymiles-Mikrowechselrichtern spricht – oft bei Balkonkraftwerken im Einsatz.
Der Adapter holt die Werte deiner OpenDTU live in den ioBroker:

- aktuelle Leistung jedes Wechselrichters und aller zusammen
- Ertrag von heute und seit Inbetriebnahme
- Werte pro Solarmodul, Temperatur, Spannung und mehr
- **Leistung begrenzen**, z. B. für eine Nulleinspeisung

## Was du brauchst

- eine laufende OpenDTU in deinem Heimnetz (ihre Webseite lässt sich im Browser öffnen)
- ihre Adresse, z. B. `192.168.1.50`
- das Passwort der OpenDTU-Webseite – nötig zum Begrenzen der Leistung (siehe [Passwort](#passwort))

## Einrichtung

1. Adapter im ioBroker unter **Adapter** installieren und eine Instanz anlegen.
2. In den Einstellungen die **Adresse** der OpenDTU eintragen – dieselbe, die du im Browser eingibst.
3. Das **Passwort** der OpenDTU-Webseite eintragen (Benutzer `admin`).
4. **Speichern**. Nach wenigen Sekunden erscheinen die Werte unter **Objekte → opendtu.0**.

Fertig. Protokoll (HTTP) und Port (80) muss man nur selten ändern – sie sind im Expertenmodus des Admins sichtbar.

### OpenDTU automatisch finden lassen

Der **Discovery**-Adapter von ioBroker kann deine OpenDTU finden und die Instanz mit eingetragener Adresse anlegen. Dafür in der OpenDTU einmal mDNS einschalten: *Einstellungen → Netzwerk → mDNS-Einstellungen → mDNS aktivieren*, dann speichern.

Das klappt nur, wenn ioBroker und OpenDTU im selben Netz sind. Steckt die OpenDTU in einem eigenen Netz (z. B. Gäste- oder IoT-Netz), die Instanz einfach wie oben beschrieben von Hand einrichten.

### Optionen

| Option | Was sie bewirkt |
|---|---|
| Werte auf 0 setzen, wenn ein Wechselrichter nicht erreichbar ist | Empfohlen. Nachts schalten die Wechselrichter ab. Ohne diese Option bleiben die letzten Werte vom Abend die ganze Nacht stehen. Ertragswerte bleiben erhalten. |
| Eigene Namen der Objekte behalten | Einschalten, wenn du Objekte im ioBroker umbenannt hast. Der Adapter überschreibt die Namen dann nicht mehr. |

### Passwort

- Zum **Lesen** der Werte braucht es kein Passwort, solange in der OpenDTU *„Nur-Lese-Zugriff auf die Weboberfläche ohne Passwort zulassen“* eingeschaltet ist (*Einstellungen → Sicherheit*). Das ist die Grundeinstellung.
- Zum **Begrenzen der Leistung** und zum Ein-/Ausschalten wird das Passwort immer gebraucht.

## Die Werte nutzen

Jeder Wechselrichter bekommt einen eigenen Ordner mit seiner Seriennummer (daneben steht der Name, den du in der OpenDTU vergeben hast).

| Objekt | Bedeutung |
|---|---|
| `opendtu.0.total.power` | aktuelle Leistung aller Wechselrichter zusammen (W) |
| `opendtu.0.total.yieldday` | Ertrag aller Wechselrichter heute (Wh) |
| `opendtu.0.total.yieldtotal` | Ertrag aller Wechselrichter seit Inbetriebnahme (kWh) |
| `opendtu.0.<Seriennummer>.ac.phase_1.power` | aktuelle Leistung dieses Wechselrichters (W) |
| `opendtu.0.<Seriennummer>.yieldday` | Ertrag dieses Wechselrichters heute (Wh) |
| `opendtu.0.<Seriennummer>.yieldtotal` | Ertrag dieses Wechselrichters seit Inbetriebnahme (kWh) |
| `opendtu.0.<Seriennummer>.dc.input_1.power` | Leistung des Solarmoduls an Eingang 1 (W) |
| `opendtu.0.<Seriennummer>.temperature` | Temperatur des Wechselrichters (°C) |
| `opendtu.0.<Seriennummer>.available` | Wechselrichter erreichbar – nachts `false` ist normal |
| `opendtu.0.<Seriennummer>.unreach` | Wechselrichter nicht erreichbar (Gegenteil von `available`) – nachts `true` ist normal |
| `opendtu.0.<Seriennummer>.producing` | Wechselrichter erzeugt Strom |
| `opendtu.0.dtu.available` | die OpenDTU selbst ist erreichbar |
| `opendtu.0.dtu.unreach` | die OpenDTU selbst ist nicht erreichbar |

**Tipp für Energiestatistiken:** `yieldtotal` verwenden. Der Wert zählt nur hoch und wird von Neustarts nicht beeinflusst – ideal für Adapter wie *SourceAnalytix* oder eigene Diagramme.

## Leistung begrenzen

Im Ordner `opendtu.0.<Seriennummer>.power_control` lässt sich die Leistung eines Wechselrichters begrenzen. Einfach eine Zahl in eines dieser Objekte schreiben:

| Objekt | Grenze | Bleibt nach Neustart des Wechselrichters? |
|---|---|---|
| `limit_nonpersistent_absolute` | in Watt, z. B. `300` | nein |
| `limit_nonpersistent_relative` | in Prozent, z. B. `50` | nein |
| `limit_persistent_absolute` | in Watt | ja |
| `limit_persistent_relative` | in Prozent | ja |

- Für eine **automatische Regelung** (z. B. Nulleinspeisung, Änderungen alle paar Sekunden oder Minuten) immer die **nonpersistent**-Objekte verwenden.
- ⚠️ Die **persistent**-Grenzen werden im Speicher des Wechselrichters abgelegt, der nur begrenzt oft beschrieben werden kann. Nur **selten** ändern, z. B. einmal bei der Einrichtung.
- Die aktuell gültige Grenze steht in `current_limit_relative` und `current_limit_absolute`. Nach einer Grenze in Watt kann es bis zu etwa 4 Minuten dauern, bis dieser Wert aktualisiert ist.
- `limit_set_status` zeigt, ob der Wechselrichter die letzte Grenze übernommen hat: `Pending` = gesendet, `Ok` = übernommen, `Failure` = noch nicht angekommen (die OpenDTU versucht es selbst erneut).
- Konnte eine Grenze nicht gesetzt werden (z. B. ungültige Zahl, falsches Passwort, OpenDTU nicht erreichbar), zeigt das Objekt wieder die aktuell gültige Grenze. Der Grund steht im ioBroker-Log. Grenzen, die bei gestopptem Adapter geschrieben wurden, werden nicht nachträglich gesendet.

Beispiel in einem JavaScript-Skript – Wechselrichter auf 300 W begrenzen:

```js
setState('opendtu.0.116100000001.power_control.limit_nonpersistent_absolute', 300);
```

Die Knöpfe `power_on`, `power_off` und `restart` schalten den Wechselrichter ein, aus oder starten ihn neu.

## Meldungen des Wechselrichters

`opendtu.0.<Seriennummer>.events.last` zeigt die letzte Meldung des Wechselrichters, z. B. `07:55:16 Netz: Netzaufschaltung fehlgeschlagen`. `events.count` ist die Anzahl der gespeicherten Meldungen (der Wechselrichter löscht sie beim Start am Morgen), `events.json` die ganze Liste. Damit lassen sich Benachrichtigungen bauen, z. B. per Skript oder mit dem *Notification Manager*.

## Fragen und Probleme

**Es erscheinen keine Werte**
- Die Adresse aus den Einstellungen im Browser öffnen. Öffnet sich dort die OpenDTU-Seite nicht, erreicht auch der ioBroker sie nicht (Adresse, WLAN, Firewall oder VLAN prüfen).
- Wenn in der OpenDTU der *„Nur-Lese-Zugriff“* ausgeschaltet ist, das Passwort in den Adapter-Einstellungen eintragen.

**Die Begrenzung wird nicht übernommen**
- Passwort in den Adapter-Einstellungen prüfen – zum Ändern der Grenze ist es immer nötig.
- Ins ioBroker-Log schauen; der Adapter schreibt dort eine Meldung, wenn die OpenDTU den Befehl ablehnt.

**Nachts sind alle Werte 0 / die Wechselrichter „nicht erreichbar“**
- Das ist normal: Hoymiles-Wechselrichter werden von den Solarmodulen versorgt und schalten bei Dunkelheit ab.

**Ein Wechselrichter ist tagsüber oft „nicht erreichbar“**
- Wahrscheinlich ist die Funkverbindung schwach. `opendtu.0.<Seriennummer>.radio.rssi` (unter etwa −80 dBm ist schwach) und `opendtu.0.dtu.hints.radio_problem` ansehen. Die OpenDTU näher an die Wechselrichter stellen oder die Antenne drehen.

**Mein Netzwerk zeigt viele DNS-Anfragen vom ioBroker**
- Die IP-Adresse (z. B. `192.168.1.50`) statt eines Namens wie `opendtu.local` eintragen.

Technische Details zur Funktionsweise stehen in der [englischen Anleitung](https://github.com/iobroker-community-adapters/ioBroker.opendtu/blob/main/README.md) unter *For advanced users*.

## Changelog
<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 4.2.0 (2026-12-26)
- (Schimi1983) README: how to let the Discovery adapter find the OpenDTU (mDNS) [#422]
- (Schimi1983) Translations of the settings page moved to the short file format, obsolete workflow file removed (repository checker #413)
- (Schimi1983) A limit that could not be set (e.g. invalid number, wrong password, OpenDTU not reachable) no longer stays unconfirmed: the object shows the limit currently applied again. The same applies to limits written while the adapter was stopped
- (GermanBluefox) Please note: `ack: true` on a limit no longer means that OpenDTU accepted it. Scripts that rely on this should compare the value or check `limit_set_status`
- (Schimi1983) New states `unreach` for each inverter and for the OpenDTU (the opposite of `available`), so that ioBroker recognizes them as not reachable [#430]
- (Schimi1983) Fixed: "Keep my own names of the objects" did not work for the folders of the inverters, inputs and phases
- (Schimi1983) Fixed: after an adapter start `total.yieldtotal` and `total.yieldday` were too low until all inverters answered, if a serial number contains letters
- (Schimi1983) Fixed: an address with port like `192.168.1.10:8080` did not work and caused an error in the log every minute
- (Schimi1983) Role of `maxtemperature` corrected to `value.temperature.max`, so it is no longer mistaken for the current temperature

### 4.1.1 (2026-11-04)
- (GermanBluefox) Fixed: a limit of 0 % that was not set by the adapter (e.g. in the OpenDTU web UI or via MQTT) was not shown

### 4.1.0 (2026-11-04)
- (Schimi1983) Status of the last limit and on/off command, maximum power of the inverter [#226]
- (Schimi1983) Event log of each inverter (number, last event, list) [#261]
- (Schimi1983) Radio statistics per inverter and hints of OpenDTU (time not synchronized, radio problem, default password)
- (Schimi1983) Temperature, memory and firmware of the OpenDTU; model and firmware of each inverter
- (Schimi1983) Daily maximum power and temperature (OpenDTU v26.9 and newer)
- (Schimi1983) Fixed: host name of the OpenDTU was never shown
- (Schimi1983) Fixed: after a restart of the OpenDTU the current limit showed 0 % for some minutes
- (Schimi1983) Total DC power over all inverters, message ID of the last event (for notifications)
- (Schimi1983) Event log is also updated when it is full (OpenDTU keeps 15 events per inverter)
- (Schimi1983) Clearer object names (e.g. current limit in % and W, persistent / non-persistent limits)
- (Schimi1983) Roles of all objects corrected according to the ioBroker state roles (e.g. yield `value.energy.produced`, availability `indicator.reachable`, limits `level`, buttons write-only)

### 4.0.0 (2026-11-03)
- (copilot) Adapter requires node.js >= 22.19.0 now
- (copilot) Adapter requires admin >= 7.7.22 now
- (copilot) Adapter requires js-controller >= 6.0.11 now
- (Schimi1983) README rewritten for beginners, German guide added (docs/de/README.md)
- (Schimi1983) Settings page: short guide, help texts in simple words, protocol and port only in expert mode, address is checked before saving
- (Schimi1983) New state `info.connection`, the instance shows green/yellow again
- (Schimi1983) Clear log messages for wrong or missing password, connection problems are logged only once
- (Schimi1983) Password is no longer part of the websocket URL
- (Schimi1983) Reconnect waits longer while OpenDTU is offline (2 s up to 60 s), fewer DNS queries [#192]
- (Schimi1983) Fixed: adapter reconnected after it was stopped
- (Schimi1983) Fixed: several adapter instances in compact mode influenced each other
- (Schimi1983) Fixed: with several inverters an offline inverter could show old values again
- (Schimi1983) Commands are confirmed (ack) only after OpenDTU accepted them, invalid limits are rejected
- (Schimi1983) Address field accepts input like `http://192.168.1.10/`
- (Schimi1983) Fixed: `total.yieldtotal` and `total.yieldday` dropped after midnight or an OpenDTU restart until all inverters answered; counters such as SourceAnalytix saw this as a meter reset
- (mcm1957) Dependencies have been updated.

### 3.1.0 (2024-12-02)
- (mattreim) Variable polling interval has been removed and polling intervals hev been increased.
- (mattreim) Description has been translated into supported languages.
- (mattreim) Admin-UI has been adapted for some display sizes.
- (mcm1957) Dependencies have been updated.

## License
MIT License

Copyright (c) 2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2024 ioBroker Community Developers <iobroker-community-adapters@gmx.de>  
Copyright (c) 2024 Dennis Rathjen <dennis.rathjen@outlook.de>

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