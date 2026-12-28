---
chapters: {"pages":{"en/adapterref/iobroker.faikout/README.md":{"title":{"en":"ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/README.md"},"en/adapterref/iobroker.faikout/docs/en/datapoints.md":{"title":{"en":"Data points"},"content":"en/adapterref/iobroker.faikout/docs/en/datapoints.md"},"en/adapterref/iobroker.faikout/docs/en/README.md":{"title":{"en":"Faikout – climate control"},"content":"en/adapterref/iobroker.faikout/docs/en/README.md"},"en/adapterref/iobroker.faikout/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.faikout"},"content":"en/adapterref/iobroker.faikout/vis-templates/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.faikout/docs/en/datapoints.md
title: Datenpunkte
hash: GMJkX8XuAZLKncEbzmGAngv+Ez5A0uQ9oI9zMmEtmHw=
---
# Datenpunkte

Alle Datenpunkte, die der Adapter erstellen kann. `<device>` ist der Name des Moduls (so wie es sich beim Broker meldet), `<unit>` die Kennung einer Außeneinheit aus dem Reiter „Multi-Split". Zugriff: R = nur lesbar, RW = schreibbar. Ein Datenpunkt existiert erst, wenn die Bedingung unter „Vorhanden, wenn" erfüllt ist; für Werte, die ein Modul nie meldet, wird nichts angelegt. Diese Liste wird aus den Objektdefinitionen des Adapters erzeugt (`node werkzeuge/datenpunkte.js`) und durch einen Test geprüft.

## Beispiel

Vorhanden, wenn: immer

| Datenpunkt                     | Bedeutung                                             | Typ             | Einheit | Zugang |
| ------------------------------ | ----------------------------------------------------- | --------------- | ------- | ------ |
| `info.connection`              | Mindestens ein faikout-Modul verbunden                | boolescher Wert |         | R      |
| `info.setupHint`               | Einrichtungshinweis (leer = Module liefern die Daten) | Zeichenkette    |         | R      |
| `surplus.enabled`              | Solarüberschuss: für alle Geräte aktiviert            | boolescher Wert |         | RW     |
| `info.outdoorUnitsObservation` | Beobachtung für den Multi-Split-Vorschlag (JSON)      | Zeichenkette    |         | R      |

## Betrieb (`control`)

Vorhanden, wenn: das Modul diesen Wert mindestens einmal meldet. Welche Werte eine Einheit hat, hängt vom Modell und von den Moduleinstellungen („no…"-Schalter) ab. Die Zahlen-Gegenstücke (`…Num`) existieren zusammen mit ihrem Text-Datenpunkt.

| Datenpunkt                      | Bedeutung                    | Typ             | Einheit | Zugang |
| ------------------------------- | ---------------------------- | --------------- | ------- | ------ |
| `<device>.control.power`        | Leistung                     | boolescher Wert |         | RW     |
| `<device>.control.mode`         | Betriebsart                  | Zeichenkette    |         | RW     |
| `<device>.control.selectedMode` | Gewählter Betriebsmodus      | Zeichenkette    |         | RW     |
| `<device>.control.target`       | Zieltemperatur               | Nummer          | °C      | RW     |
| `<device>.control.fan`          | Lüftergeschwindigkeit        | Zeichenkette    |         | RW     |
| `<device>.control.swing`        | Schwenken                    | Zeichenkette    |         | RW     |
| `<device>.control.swingv`       | Schwenken vertikal           | boolescher Wert |         | RW     |
| `<device>.control.swingh`       | Schwenken horizontal         | boolescher Wert |         | RW     |
| `<device>.control.preset`       | Voreinstellung               | Zeichenkette    |         | RW     |
| `<device>.control.demand`       | Bedarfsregelung              | Nummer          | %       | RW     |
| `<device>.control.econo`        | Econo-Modus                  | boolescher Wert |         | RW     |
| `<device>.control.powerful`     | Powerful                     | boolescher Wert |         | RW     |
| `<device>.control.comfort`      | Komfortmodus                 | boolescher Wert |         | RW     |
| `<device>.control.streamer`     | Streamer                     | boolescher Wert |         | RW     |
| `<device>.control.sensor`       | Sensormodus                  | boolescher Wert |         | RW     |
| `<device>.control.led`          | LED                          | boolescher Wert |         | RW     |
| `<device>.control.quiet`        | Leiser Außenbetrieb          | boolescher Wert |         | RW     |
| `<device>.control.humidify`     | Befeuchten                   | Zeichenkette    |         | RW     |
| `<device>.control.modeNum`      | Betriebsmodus (Zahl)         | Nummer          |         | RW     |
| `<device>.control.fanNum`       | Lüftergeschwindigkeit (Zahl) | Nummer          |         | RW     |
| `<device>.control.swingNum`     | Schwenken (Zahl)             | Nummer          |         | RW     |
| `<device>.control.presetNum`    | Voreinstellung (Zahl)        | Nummer          |         | RW     |

## Messwerte (`status`)

Vorhanden, wenn das Modul diesen Wert mindestens einmal meldet. `comp` und `fanfreq` sind standardmäßig in Hz angegeben und in U/min mit den Moduleinstellungen `ha.comprpm` / `ha.fanrpm`; die Einheit des Objekts richtet sich danach. Neuere Firmware meldet `compfreq` anstelle von `comp`; der Adapter hält dann `comp` anhand dieses Wertes aktuell (bei neuen Geräten in Hz).

| Datenpunkt                    | Bedeutung                                                                 | Typ             | Einheit | Zugang |
| ----------------------------- | ------------------------------------------------------------------------- | --------------- | ------- | ------ |
| `<device>.status.temp`        | Raumtemperatur (externer Sensor, falls vorhanden)                         | Nummer          | °C      | R      |
| `<device>.status.achome`      | Raumtemperatur (eigener Sensor der Einheit)                               | Nummer          | °C      | R      |
| `<device>.status.inlet`       | Ansauglufttemperatur                                                      | Nummer          | °C      | R      |
| `<device>.status.outside`     | Außentemperatur                                                           | Nummer          | °C      | R      |
| `<device>.status.liquid`      | Kältemitteltemperatur                                                     | Nummer          | °C      | R      |
| `<device>.status.env`         | Externe Referenztemperatur                                                | Nummer          | °C      | R      |
| `<device>.status.hum`         | Luftfeuchtigkeit in Innenräumen                                           | Nummer          | %       | R      |
| `<device>.status.actarget`    | Sollwert der Einheit                                                      | Nummer          | °C      | R      |
| `<device>.status.comp`        | Kompressordrehzahl                                                        | Nummer          | Hz      | R      |
| `<device>.status.compfreq`    | Verdichterdrehzahl (wie gemeldet)                                         | Nummer          | Hz      | R      |
| `<device>.status.fanfreq`     | Lüftergeschwindigkeit                                                     | Nummer          | Hz      | R      |
| `<device>.status.fanrpm`      | Lüftergeschwindigkeit                                                     | Nummer          | U/min   | R      |
| `<device>.status.anglev`      | Lamellenwinkel                                                            | Nummer          | °       | R      |
| `<device>.status.consumption` | Leistungsaufnahme                                                         | Nummer          | W       | R      |
| `<device>.status.energy`      | Gesamtenergie Außeneinheit (Modulzähler)                                  | Nummer          | kWh     | R      |
| `<device>.status.energyheat`  | Gesamtenergie Heizen                                                      | Nummer          | kWh     | R      |
| `<device>.status.energycool`  | Gesamtenergie Kühlen                                                      | Nummer          | kWh     | R      |
| `<device>.status.heat`        | Heizung                                                                   | boolescher Wert |         | R      |
| `<device>.status.slave`       | Gesteuert durch andere Einheit                                            | boolescher Wert |         | R      |
| `<device>.status.antifreeze`  | Frostschutz aktiv                                                         | boolescher Wert |         | R      |
| `<device>.status.flap`        | Klappe                                                                    | boolescher Wert |         | R      |
| `<device>.status.control`     | Automatische Steuerung                                                    | boolescher Wert |         | R      |
| `<device>.status.model`       | Modell                                                                    | Zeichenkette    |         | R      |
| `<device>.status.protocol`    | Protokoll                                                                 | Zeichenkette    |         | R      |
| `<device>.status.action`      | Aktuelle Aktion                                                           | Zeichenkette    |         | R      |
| `<device>.status.loopback`    | Loopback-Testmodus                                                        | boolescher Wert |         | R      |
| `<device>.status.bletemp`     | Temperatur des BLE-Sensors                                                | Nummer          | °C      | R      |
| `<device>.status.blehum`      | Luftfeuchtigkeit des BLE-Sensors                                          | Nummer          | %       | R      |
| `<device>.status.blebat`      | Batterie des BLE-Sensors                                                  | Nummer          | %       | R      |
| `<device>.status.autoe`       | Faikout-Automatisierung (zeitgesteuert und temperaturabhängiges Schalten) | boolescher Wert |         | RW     |
| `<device>.status.autop`       | Automatisierung: Schalten nach Temperatur                                 | boolescher Wert |         | R      |
| `<device>.status.autor`       | Automatisierung: Toleranz um den Zielwert (0 = Modul regelt nicht)        | Nummer          | °C      | R      |
| `<device>.status.autot`       | Automatisierung: Zieltemperatur                                           | Nummer          | °C      | R      |
| `<device>.status.auto0`       | Automatisierung: Ausschaltzeit (HHMM)                                     | Zeichenkette    |         | R      |
| `<device>.status.auto1`       | Automatisierung: Einschaltzeit (HHMM)                                     | Zeichenkette    |         | R      |
| `<device>.status.reason`      | Grund für Trennung oder Neustart                                          | Zeichenkette    |         | R      |

## Modul (`info`)

Vorhanden, wenn: das Modul diesen Wert mindestens einmal meldet. `unreachable` und `acUnreachable` existieren, sobald `up` oder `online` existieren.

| Datenpunkt                    | Bedeutung                                   | Typ             | Einheit | Zugang |
| ----------------------------- | ------------------------------------------- | --------------- | ------- | ------ |
| `<device>.info.online`        | Klimagerät online                           | boolescher Wert |         | R      |
| `<device>.info.acUnreachable` | Modul oder Klimagerät nicht erreichbar      | boolescher Wert |         | R      |
| `<device>.info.ipv4`          | IP-Adresse                                  | Zeichenkette    |         | R      |
| `<device>.info.rssi`          | WLAN-Signal                                 | Nummer          | dBm     | R      |
| `<device>.info.ssid`          | WLAN-Netzwerk                               | Zeichenkette    |         | R      |
| `<device>.info.bssid`         | WLAN-BSSID                                  | Zeichenkette    |         | R      |
| `<device>.info.chan`          | WLAN-Kanal                                  | Nummer          |         | R      |
| `<device>.info.uptime`        | Betriebszeit                                | Nummer          | S       | R      |
| `<device>.info.mqttUp`        | MQTT-Laufzeit                               | Nummer          | S       | R      |
| `<device>.info.version`       | Firmware-Version                            | Zeichenkette    |         | R      |
| `<device>.info.build`         | Firmware-Build                              | Zeichenkette    |         | R      |
| `<device>.info.buildSuffix`   | Hardware-Variante                           | Zeichenkette    |         | R      |
| `<device>.info.app`           | Anwendung                                   | Zeichenkette    |         | R      |
| `<device>.info.id`            | Geräte-ID                                   | Zeichenkette    |         | R      |
| `<device>.info.mem`           | Freier Speicher                             | Nummer          | B       | R      |
| `<device>.info.spi`           | Freier SPI-RAM                              | Nummer          | B       | R      |
| `<device>.info.flash`         | Flash-Größe                                 | Nummer          | B       | R      |
| `<device>.info.rst`           | Grund für Zurücksetzen                      | Nummer          |         | R      |
| `<device>.info.dma`           | Freier DMA-Speicher                         | Nummer          | B       | R      |
| `<device>.info.restart`       | Neustart in                                 | Nummer          | S       | R      |
| `<device>.info.ipv6`          | IPv6-Adresse                                | Zeichenkette    |         | R      |
| `<device>.info.secureboot`    | Secure Boot                                 | boolescher Wert |         | R      |
| `<device>.info.nvsecryption`  | Einstellungsspeicher verschlüsselt          | boolescher Wert |         | R      |
| `<device>.info.up`            | Modul online                                | boolescher Wert |         | R      |
| `<device>.info.unreachable`   | Modul nicht erreichbar                      | boolescher Wert |         | R      |
| `<device>.info.ts`            | Letzte Nachricht                            | Zeichenkette    |         | R      |
| `<device>.info.failedSet`     | Letzte Einstellung vom Klimagerät abgelehnt | Zeichenkette    |         | R      |
| `<device>.info.demandCapable` | Bedarfsregelung unterstützt                 | Zeichenkette    |         | R      |

## Verbrauch (`consumption`)

Vorhanden, wenn: das Modul den passenden Energiezähler meldet (`energy`, `energyheat`, `energycool`).

| Datenpunkt                                 | Bedeutung                                            | Typ          | Einheit | Zugang |
| ------------------------------------------ | ---------------------------------------------------- | ------------ | ------- | ------ |
| `<device>.consumption.total.currentHour`   | Außeneinheit (Modulzähler): Aktuelle Stunde          | Nummer       | kWh     | R      |
| `<device>.consumption.total.lastHour`      | Außeneinheit (Modulzähler): Letzte volle Stunde      | Nummer       | kWh     | R      |
| `<device>.consumption.total.today`         | Außeneinheit (Modulzähler): Heute                    | Nummer       | kWh     | R      |
| `<device>.consumption.total.yesterday`     | Außeneinheit (Modulzähler): Gestern                  | Nummer       | kWh     | R      |
| `<device>.consumption.total.thisMonth`     | Außeneinheit (Modulzähler): Dieser Monat             | Nummer       | kWh     | R      |
| `<device>.consumption.total.lastMonth`     | Außeneinheit (Modulzähler): Letzter Monat            | Nummer       | kWh     | R      |
| `<device>.consumption.total.hoursJson`     | Außeneinheit (Modulzähler): Letzte 48 Stunden (JSON) | Zeichenkette |         | R      |
| `<device>.consumption.total.daysJson`      | Außeneinheit (Modulzähler): Letzte 62 Tage (JSON)    | Zeichenkette |         | R      |
| `<device>.consumption.total.monthsJson`    | Außeneinheit (Modulzähler): Letzte 24 Monate (JSON)  | Zeichenkette |         | R      |
| `<device>.consumption.heating.currentHour` | Heizen: Aktuelle Stunde                              | Nummer       | kWh     | R      |
| `<device>.consumption.heating.lastHour`    | Heizen: Letzte volle Stunde                          | Nummer       | kWh     | R      |
| `<device>.consumption.heating.today`       | Heizen: Heute                                        | Nummer       | kWh     | R      |
| `<device>.consumption.heating.yesterday`   | Heizen: Gestern                                      | Nummer       | kWh     | R      |
| `<device>.consumption.heating.thisMonth`   | Heizen: Dieser Monat                                 | Nummer       | kWh     | R      |
| `<device>.consumption.heating.lastMonth`   | Heizen: Letzter Monat                                | Nummer       | kWh     | R      |
| `<device>.consumption.heating.hoursJson`   | Heizen: Letzte 48 Stunden (JSON)                     | Zeichenkette |         | R      |
| `<device>.consumption.heating.daysJson`    | Heizen: Letzte 62 Tage (JSON)                        | Zeichenkette |         | R      |
| `<device>.consumption.heating.monthsJson`  | Heizen: Letzte 24 Monate (JSON)                      | Zeichenkette |         | R      |
| `<device>.consumption.cooling.currentHour` | Kühlen: Aktuelle Stunde                              | Nummer       | kWh     | R      |
| `<device>.consumption.cooling.lastHour`    | Kühlen: Letzte volle Stunde                          | Nummer       | kWh     | R      |
| `<device>.consumption.cooling.today`       | Kühlen: Heute                                        | Nummer       | kWh     | R      |
| `<device>.consumption.cooling.yesterday`   | Kühlen: Gestern                                      | Nummer       | kWh     | R      |
| `<device>.consumption.cooling.thisMonth`   | Kühlen: Dieser Monat                                 | Nummer       | kWh     | R      |
| `<device>.consumption.cooling.lastMonth`   | Kühlen: Letzter Monat                                | Nummer       | kWh     | R      |
| `<device>.consumption.cooling.hoursJson`   | Kühlen: Letzte 48 Stunden (JSON)                     | Zeichenkette |         | R      |
| `<device>.consumption.cooling.daysJson`    | Kühlen: Letzte 62 Tage (JSON)                        | Zeichenkette |         | R      |
| `<device>.consumption.cooling.monthsJson`  | Kühlen: Letzte 24 Monate (JSON)                      | Zeichenkette |         | R      |

## Effizienz (`efficiency`)

Vorhanden, wenn: das Modul die für die Schätzung nötigen Werte meldet (`liquid`, Raumtemperatur, Lüfter). Fehlen sie, existieren nur `quality` und `missing`. `heatPrice` benötigt einen Strompreis in den Einstellungen.

| Datenpunkt                              | Bedeutung                                          | Typ             | Einheit | Zugang |
| --------------------------------------- | -------------------------------------------------- | --------------- | ------- | ------ |
| `<device>.efficiency.heatOutput`        | Heizleistung (geschätzt)                           | Nummer          | kW      | R      |
| `<device>.efficiency.coolingOutput`     | Kühlleistung (geschätzt)                           | Nummer          | kW      | R      |
| `<device>.efficiency.cop`               | COP/EER jetzt (geglättet)                          | Nummer          |         | R      |
| `<device>.efficiency.airflow`           | Luftstrom                                          | Nummer          | m³/h    | R      |
| `<device>.efficiency.outletTemperature` | Ablufttemperatur (geschätzt)                       | Nummer          | °C      | R      |
| `<device>.efficiency.defrosting`        | Abtauen                                            | boolescher Wert |         | R      |
| `<device>.efficiency.state`             | Was die Einheit gerade tut                         | Zeichenkette    |         | R      |
| `<device>.efficiency.quality`           | Qualität der Werte                                 | Zeichenkette    |         | R      |
| `<device>.efficiency.uncertainty`       | Unsicherheit der Leistung                          | Nummer          | %       | R      |
| `<device>.efficiency.missing`           | Fehlende Werte der Einheit                         | Zeichenkette    |         | R      |
| `<device>.efficiency.sharedOutdoorUnit` | Gemeinsam genutzte Außeneinheit (Multi-Split)      | boolescher Wert |         | R      |
| `<device>.efficiency.copToday`          | COP heute                                          | Nummer          |         | R      |
| `<device>.efficiency.copYesterday`      | COP gestern                                        | Nummer          |         | R      |
| `<device>.efficiency.copThisMonth`      | COP dieser Monat                                   | Nummer          |         | R      |
| `<device>.efficiency.copLastMonth`      | COP letzter Monat                                  | Nummer          |         | R      |
| `<device>.efficiency.eerToday`          | EER heute                                          | Nummer          |         | R      |
| `<device>.efficiency.eerYesterday`      | EER gestern                                        | Nummer          |         | R      |
| `<device>.efficiency.eerThisMonth`      | EER dieser Monat                                   | Nummer          |         | R      |
| `<device>.efficiency.eerLastMonth`      | EER letzter Monat                                  | Nummer          |         | R      |
| `<device>.efficiency.hoursJson`         | Wärme, Kühlung und Strom, letzte 48 Stunden (JSON) | Zeichenkette    |         | R      |
| `<device>.efficiency.daysJson`          | Wärme, Kühlung und Strom, letzte 62 Tage (JSON)    | Zeichenkette    |         | R      |
| `<device>.efficiency.monthsJson`        | Wärme, Kühlung und Strom, letzte 24 Monate (JSON)  | Zeichenkette    |         | R      |
| `<device>.efficiency.heat.today`        | Wärme: Heute                                       | Nummer          | kWh     | R      |
| `<device>.efficiency.heat.yesterday`    | Wärme: Gestern                                     | Nummer          | kWh     | R      |
| `<device>.efficiency.heat.thisMonth`    | Wärme: Dieser Monat                                | Nummer          | kWh     | R      |
| `<device>.efficiency.heat.lastMonth`    | Wärme: Letzter Monat                               | Nummer          | kWh     | R      |
| `<device>.efficiency.cold.today`        | Kühlenergie: Heute                                 | Nummer          | kWh     | R      |
| `<device>.efficiency.cold.yesterday`    | Kühlenergie: Gestern                               | Nummer          | kWh     | R      |
| `<device>.efficiency.cold.thisMonth`    | Kühlenergie: Dieser Monat                          | Nummer          | kWh     | R      |
| `<device>.efficiency.cold.lastMonth`    | Kühlenergie: Letzter Monat                         | Nummer          | kWh     | R      |
| `<device>.efficiency.heatPrice`         | Kosten pro kWh Wärme heute                         | Nummer          | €/kWh   | R      |

## Abtau-Protokoll (`defrost`)

Vorhanden, wenn: das Modul Messwerte meldet. Bei Innengeräten, die einer Außeneinheit zugeordnet sind (Reiter „Multi-Split"), liegen die Datenpunkte stattdessen unter `outdoorUnits.<unit>.defrost`, einmal pro Außeneinheit.

| Datenpunkt                                | Bedeutung                                              | Typ             | Einheit | Zugang |
| ----------------------------------------- | ------------------------------------------------------ | --------------- | ------- | ------ |
| `<device>.defrost.active`                 | Abtauen jetzt                                          | boolescher Wert |         | R      |
| `<device>.defrost.lastStart`              | Letztes Abtauen: Beginn                                | Nummer          |         | R      |
| `<device>.defrost.lastDuration`           | Letztes Abtauen: Dauer                                 | Nummer          | min     | R      |
| `<device>.defrost.lastOutsideTemperature` | Letztes Abtauen: Außentemperatur                       | Nummer          | °C      | R      |
| `<device>.defrost.lastInterval`           | Letztes Abtauen: Heizzeit seit dem vorherigen          | Nummer          | min     | R      |
| `<device>.defrost.lastEnergy`             | Letztes Abtauen: Strom                                 | Nummer          | kWh     | R      |
| `<device>.defrost.countToday`             | Abtauzyklen heute                                      | Nummer          |         | R      |
| `<device>.defrost.countYesterday`         | Abtauzyklen gestern                                    | Nummer          |         | R      |
| `<device>.defrost.durationToday`          | Abtauzeit heute                                        | Nummer          | min     | R      |
| `<device>.defrost.durationYesterday`      | Abtauzeit gestern                                      | Nummer          | min     | R      |
| `<device>.defrost.source`                 | Erkennung von Abtauvorgängen (Firmware oder geschätzt) | Zeichenkette    |         | R      |
| `<device>.defrost.listJson`               | Letzte Abtauzyklen (JSON)                              | Zeichenkette    |         | R      |

## Kälte- und Hitzewächter (`guard`)

Vorhanden, wenn: die Wächter aktiviert sind (Reiter „Wächter") und eine Zeile mit Kälte- oder Hitzewächter für dieses Klimagerät existiert.

| Datenpunkt                   | Bedeutung                         | Typ             | Einheit | Zugang |
| ---------------------------- | --------------------------------- | --------------- | ------- | ------ |
| `<device>.guard.cold`        | Raum zu kalt                      | boolescher Wert |         | R      |
| `<device>.guard.heat`        | Raum zu warm                      | boolescher Wert |         | R      |
| `<device>.guard.state`       | Wächterstatus                     | Zeichenkette    |         | R      |
| `<device>.guard.message`     | Letzte Wächternachricht           | Zeichenkette    |         | R      |
| `<device>.guard.lastTrigger` | Wächter zuletzt ausgelöst         | Nummer          |         | R      |
| `<device>.guard.temperature` | Vom Wächter überwachte Temperatur | Nummer          | °C      | R      |

## Klimasteuerung (`regulation`)

Vorhanden, wenn: das Modul einmal gemeldet hat (wird für jedes Gerät angelegt; die Steuerung selbst bleibt aus, bis sie aktiviert wird).

| Datenpunkt                                       | Bedeutung                                                                            | Typ             | Einheit | Zugang |
| ------------------------------------------------ | ------------------------------------------------------------------------------------ | --------------- | ------- | ------ |
| `<device>.regulation.demand.active`              | Bedarfssteuerung aktiv                                                               | boolescher Wert |         | RW     |
| `<device>.regulation.demand.capableReason`       | Bedarfsfähigkeit: Grund                                                              | Zeichenkette    |         | R      |
| `<device>.regulation.demand.commandsPerHour`     | Befehle in der letzten Stunde                                                        | Nummer          |         | R      |
| `<device>.regulation.demand.curveJson`           | Kurve und Grenzen dieses Geräts                                                      | Zeichenkette    |         | R      |
| `<device>.regulation.demand.dryRun`              | Probelauf aktiv (nur berechnen, nie senden) - in den Instanzeinstellungen festgelegt | boolescher Wert |         | R      |
| `<device>.regulation.demand.outsideMean`         | Außentemperatur (30-Minuten-Mittel)                                                  | Nummer          | °C      | R      |
| `<device>.regulation.demand.rawValue`            | Rohwert vor den Grenzen                                                              | Nummer          | %       | R      |
| `<device>.regulation.demand.reason`              | Bedarfsgrenze: Grund                                                                 | Zeichenkette    |         | R      |
| `<device>.regulation.demand.setpoint`            | Berechneter Bedarf                                                                   | Nummer          | %       | R      |
| `<device>.regulation.demand.state`               | Bedarfsgrenze: Zustand                                                               | Zeichenkette    |         | R      |
| `<device>.regulation.demand.stateJson`           | Interner Zustand (neustartsicher)                                                    | Zeichenkette    |         | R      |
| `<device>.regulation.demand.strategy`            | Strategie                                                                            | Zeichenkette    |         | R      |
| `<device>.regulation.demand.wouldSend`           | Letzter Befehl (bzw. würde im Probelauf gesendet)                                    | Zeichenkette    |         | R      |
| `<device>.regulation.historyJson`                | Bedarfsgrenze, letzte 24 Stunden                                                     | Zeichenkette    |         | R      |
| `<device>.regulation.humidity.active`            | Feuchtesteuerung aktiv                                                               | boolescher Wert |         | RW     |
| `<device>.regulation.humidity.dewPoint`          | Taupunkt                                                                             | Nummer          | °C      | R      |
| `<device>.regulation.humidity.intervention`      | Feuchteeingriff läuft                                                                | boolescher Wert |         | R      |
| `<device>.regulation.humidity.margin`            | Taupunktabstand                                                                      | Nummer          | K       | R      |
| `<device>.regulation.humidity.reason`            | Grund                                                                                | Zeichenkette    |         | R      |
| `<device>.regulation.lastCommand`                | Letzter Befehl (bzw. würde im Probelauf gesendet)                                    | Zeichenkette    |         | R      |
| `<device>.regulation.manual.locked`              | Manuelle Übersteuerung (Automatik wartet)                                            | boolescher Wert |         | R      |
| `<device>.regulation.manual.resume`              | Automatik jetzt wieder aufnehmen                                                     | boolescher Wert |         | RW     |
| `<device>.regulation.manual.until`               | Automatik wartet bis                                                                 | Nummer          |         | R      |
| `<device>.regulation.mode`                       | Wer steuert                                                                          | Zeichenkette    |         | R      |
| `<device>.regulation.reason`                     | Steuerung: Grund (gesamt)                                                            | Zeichenkette    |         | R      |
| `<device>.regulation.schedule.absenceJson`       | Abwesenheit                                                                          | Zeichenkette    |         | RW     |
| `<device>.regulation.schedule.active`            | Wochenplan aktiv                                                                     | boolescher Wert |         | RW     |
| `<device>.regulation.schedule.level`             | Aktuelle Temperaturstufe                                                             | Zeichenkette    |         | R      |
| `<device>.regulation.schedule.missing`           | Wochenplan eingeschaltet, aber noch keiner gespeichert                               | boolescher Wert |         | R      |
| `<device>.regulation.schedule.next`              | Nächster Schaltzeitpunkt                                                             | Nummer          |         | R      |
| `<device>.regulation.schedule.nextLevel`         | Nächste Temperaturstufe                                                              | Zeichenkette    |         | R      |
| `<device>.regulation.schedule.weekJson`          | Wochenplan                                                                           | Zeichenkette    |         | RW     |
| `<device>.regulation.sensors.correction`         | Sensorkorrektur des Gerätesollwerts                                                  | Nummer          | K       | R      |
| `<device>.regulation.sensors.correctionInterval` | Neu justieren spätestens alle … Minuten (wirkt sofort)                               | Nummer          | min     | RW     |
| `<device>.regulation.sensors.correctionStatus`   | Sensorkorrektur: Was passiert und was kommt als Nächstes                             | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.humidity`           | Verwendete Feuchte                                                                   | Nummer          | %       | R      |
| `<device>.regulation.sensors.humidityKind`       | Feuchtesensor: Art der Quelle                                                        | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.humiditySource`     | Feuchtesensor                                                                        | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.humidityStatus`     | Feuchtesensor: Zustand                                                               | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.note`               | Sensoren: Hinweis auf einen fehlenden Datenpunkt                                     | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.outside`            | Verwendete Außentemperatur                                                           | Nummer          | °C      | R      |
| `<device>.regulation.sensors.outsideKind`        | Außensensor: Art der Quelle                                                          | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.outsideSource`      | Außensensor                                                                          | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.outsideStatus`      | Außensensor: Zustand                                                                 | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.room`               | Verwendete Raumtemperatur                                                            | Nummer          | °C      | R      |
| `<device>.regulation.sensors.roomKind`           | Raumsensor: Art der Quelle                                                           | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.roomSource`         | Raumsensor                                                                           | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.roomStatus`         | Raumsensor: Zustand                                                                  | Zeichenkette    |         | R      |
| `<device>.regulation.sensors.target`             | Sollwert am Raumsensor                                                               | Nummer          | °C      | R      |
| `<device>.regulation.state`                      | Steuerung: Zustand (gesamt)                                                          | Zeichenkette    |         | R      |
| `<device>.regulation.surplus.active`             | Solarüberschuss aktiv (aus = pausiert)                                               | boolescher Wert |         | RW     |
| `<device>.regulation.surplus.availableW`         | Verfügbarer Überschuss (geglättet)                                                   | Nummer          | W       | R      |
| `<device>.regulation.surplus.balancingDue`       | Batterieausgleich fällig                                                             | boolescher Wert |         | R      |
| `<device>.regulation.surplus.budgetW`            | Erlaubte Leistung (Budget)                                                           | Nummer          | W       | R      |
| `<device>.regulation.surplus.direction`          | Richtung                                                                             | Zeichenkette    |         | R      |
| `<device>.regulation.surplus.energyToday`        | Energie heute                                                                        | Nummer          | kWh     | R      |
| `<device>.regulation.surplus.lastFull`           | Letzte volle Ladung                                                                  | Nummer          |         | R      |
| `<device>.regulation.surplus.powerOff`           | Abschalten bei Leistung                                                              | Nummer          | W       | RW     |
| `<device>.regulation.surplus.powerOn`            | Einschalten bei Leistung                                                             | Nummer          | W       | RW     |
| `<device>.regulation.surplus.reason`             | Grund                                                                                | Zeichenkette    |         | R      |
| `<device>.regulation.surplus.runtimeToday`       | Laufzeit heute                                                                       | Nummer          | min     | R      |
| `<device>.regulation.surplus.soc`                | Verwendeter Batterie-SoC                                                             | Nummer          | %       | R      |
| `<device>.regulation.surplus.socLock`            | Batterie: harte Sperre unterhalb                                                     | Nummer          | %       | RW     |
| `<device>.regulation.surplus.socRelease`         | Batterie: Freigabe bei                                                               | Nummer          | %       | RW     |
| `<device>.regulation.surplus.socStart`           | Batterie: Start oberhalb                                                             | Nummer          | %       | RW     |
| `<device>.regulation.surplus.socStop`            | Batterie: Stopp unterhalb                                                            | Nummer          | %       | RW     |
| `<device>.regulation.surplus.startsToday`        | Starts heute                                                                         | Nummer          |         | R      |
| `<device>.regulation.surplus.state`              | Zustand Solarüberschuss                                                              | Zeichenkette    |         | R      |
| `<device>.regulation.surplus.targetShift`        | Sollwertverschiebung                                                                 | Nummer          | K       | R      |
| `<device>.regulation.surplus.waitingFor`         | Solarüberschuss wartet auf                                                           | Zeichenkette    |         | R      |
| `<device>.regulation.target.down`                | Zieltemperatur eine Stufe kühler                                                     | boolescher Wert |         | RW     |
| `<device>.regulation.target.up`                  | Zieltemperatur eine Stufe wärmer                                                     | boolescher Wert |         | RW     |

## Außeneinheiten (`outdoorUnits`)

Vorhanden, wenn: eine Außeneinheit mit ihren Inneneinheiten im Reiter „Multi-Split" bestätigt ist.

| Datenpunkt                                           | Bedeutung                                                        | Typ             | Einheit | Zugang |
| ---------------------------------------------------- | ---------------------------------------------------------------- | --------------- | ------- | ------ |
| `outdoorUnits.<unit>.power`                          | Leistung der Außeneinheit                                        | Nummer          | W       | R      |
| `outdoorUnits.<unit>.energyToday`                    | Energie heute                                                    | Nummer          | kWh     | R      |
| `outdoorUnits.<unit>.energyThisMonth`                | Energie in diesem Monat                                          | Nummer          | kWh     | R      |
| `outdoorUnits.<unit>.otherToday`                     | Heute nicht von einer Inneneinheit erfasst (Standby, Abtauen)    | Nummer          | kWh     | R      |
| `outdoorUnits.<unit>.copToday`                       | System-COP heute (geschätzt)                                     | Nummer          |         | R      |
| `outdoorUnits.<unit>.energyYesterday`                | Energie gestern                                                  | Nummer          | kWh     | R      |
| `outdoorUnits.<unit>.energyLastMonth`                | Energie im letzten Monat                                         | Nummer          | kWh     | R      |
| `outdoorUnits.<unit>.otherYesterday`                 | Gestern nicht von einer Inneneinheit erfasst (Standby, Abtauen)  | Nummer          | kWh     | R      |
| `outdoorUnits.<unit>.copYesterday`                   | System-COP gestern (geschätzt)                                   | Nummer          |         | R      |
| `outdoorUnits.<unit>.indoorUnits`                    | Inneneinheiten                                                   | Zeichenkette    |         | R      |
| `outdoorUnits.<unit>.sharesJson`                     | Anteile der Inneneinheiten heute (JSON)                          | Zeichenkette    |         | R      |
| `outdoorUnits.<unit>.demand`                         | Bedarfsgrenze der Gruppe (für alle Inneneinheiten derselbe Wert) | Nummer          | %       | R      |
| `outdoorUnits.<unit>.demandReason`                   | Bedarfsgrenze der Gruppe: Zustandekommen des Wertes              | Zeichenkette    |         | R      |
| `outdoorUnits.<unit>.leader`                         | Inneneinheit, die den Gruppenwert bestimmt                       | Zeichenkette    |         | R      |
| `outdoorUnits.<unit>.defrost.active`                 | Abtauen jetzt                                                    | boolescher Wert |         | R      |
| `outdoorUnits.<unit>.defrost.lastStart`              | Letztes Abtauen: Beginn                                          | Nummer          |         | R      |
| `outdoorUnits.<unit>.defrost.lastDuration`           | Letztes Abtauen: Dauer                                           | Nummer          | min     | R      |
| `outdoorUnits.<unit>.defrost.lastOutsideTemperature` | Letztes Abtauen: Außentemperatur                                 | Nummer          | °C      | R      |
| `outdoorUnits.<unit>.defrost.lastInterval`           | Letztes Abtauen: Heizzeit seit dem vorherigen                    | Nummer          | min     | R      |
| `outdoorUnits.<unit>.defrost.lastEnergy`             | Letztes Abtauen: Strom                                           | Nummer          | kWh     | R      |
| `outdoorUnits.<unit>.defrost.countToday`             | Abtauzyklen heute                                                | Nummer          |         | R      |
| `outdoorUnits.<unit>.defrost.countYesterday`         | Abtauzyklen gestern                                              | Nummer          |         | R      |
| `outdoorUnits.<unit>.defrost.durationToday`          | Abtauzeit heute                                                  | Nummer          | min     | R      |
| `outdoorUnits.<unit>.defrost.durationYesterday`      | Abtauzeit gestern                                                | Nummer          | min     | R      |
| `outdoorUnits.<unit>.defrost.source`                 | Erkennung von Abtauvorgängen (Firmware oder geschätzt)           | Zeichenkette    |         | R      |
| `outdoorUnits.<unit>.defrost.listJson`               | Letzte Abtauzyklen (JSON)                                        | Zeichenkette    |         | R      |