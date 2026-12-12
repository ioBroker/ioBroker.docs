---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tibberlink/docu/LocalPulse.md
title: Direkte lokale Umfrage zu Pulse-Daten
hash: v+t2kxfdfxeez353j/8acf9PEMzHJdw0kKea+4sREN0=
---
# Direkte lokale Umfrage zu Pulse-Daten

_Teil der [ioBroker.tibberlink-Dokumentation](/#/adapters/tibberlink) ._

Damit das funktioniert, müssen Sie die Weboberfläche der Bridge so modifizieren, dass sie dauerhaft aktiviert bleibt. marq24 bietet eine hervorragende Schritt-für-Schritt-Anleitung dazu (für seine Home-Assistant-Integration, aber die Vorbereitung der Bridge ist identisch):

📖 **[Vorbereitungsleitfaden für die Tibberbrücke](https://github.com/marq24/ha-tibber-pulse-local/blob/main/preparation.md)** (siehe auch die [Projektübersicht](https://github.com/marq24/ha-tibber-pulse-local) ).

Wenn alles korrekt funktioniert, werden die Zählerdaten im konfigurierten Abfrageintervall (Standard: 2 Sekunden) in die ioBroker-Datenpunkte geschrieben.

## Bridge-Firmware-Endpunkte

Tibber Bridge Firmware ungefähr `1794-…` Die lokalen HTTP-JSON-Pfade wurden umbenannt:

| Zweck                  | Vermächtnis               | Neu (FW ≥1794)                 |
| ---------------------- | ------------------------- | ------------------------------ |
| Rohzähler-Telegramm    | `/data.json?node_id=N`    | `/node_data.json?node_id=N`    |
| Metriken / Meter-Modus | `/metrics.json?node_id=N` | `/node_metrics.json?node_id=N` |

Der Adapter versucht zunächst die neuen Pfade und greift bei HTTP 404 auf die alten zurück, sodass beide Firmware-Generationen weiterhin funktionieren. Siehe auch [ha-tibber-pulse-local#129](https://github.com/marq24/ha-tibber-pulse-local/discussions/129) und Issue #947.

Firmware ≥1794 hat auch die Metrik-JSON-Datei **umstrukturiert** : die ehemalige `node_status` /`hub_attachments` Objekte wurden ersetzt durch `node`, `ir` Und `hub`, Und `node_uptime_ms` wurde umbenannt in `node_uptime` (immer noch in Millisekunden). Der Adapter verarbeitet die umbenannte Betriebszeit und schreibt die Zustände unter den neuen Baum. Der alte `PulseInfo.node_status.*` /`PulseInfo.hub_attachments.*` Zustände werden zu Waisen; der Adapter entfernt beim Start automatisch alle PulseInfo-Zustände, die seit mehr als 14 Tagen nicht aktualisiert wurden (und löscht die leeren Ordner), sodass keine manuelle Bereinigung erforderlich ist.

Der Pulse meldet neue Messwerte nur alle 5 Minuten, daher fragt der Adapter den Metrik-Endpunkt beim Start und danach alle 5 Minuten ab (und schreibt `PulseInfo`), anstatt jede Minute. Die rohen Zählerdaten werden weiterhin im konfigurierten Abfrageintervall geschrieben (Standard: 2 Sekunden).

Der Adapter liest außerdem `/status.json` und `/nodes.json` beim Start und alle 5 Minuten. Für diese Pfade gibt es keine alten Namen. Wenn eine Bridge-Firmware diese nicht bereitstellt (HTTP 404), merkt sich der Adapter dies, fordert sie nicht erneut an und gibt keine Warnung aus. Andere Fehler (zum Beispiel wenn die Bridge nicht erreichbar ist) werden nur auf Debug-Ebene protokolliert, da die Abfragen der Daten und Metriken Ausfälle bereits melden.

## Bridge-Informationen und Prüfung der Node-ID

Die Antworten von `/status.json` und `/nodes.json` werden unter `LocalPulse.<n>.BridgeInfo` geschrieben:

| Zustand                        | Rolle                 | Inhalt                                                                                    |
| ------------------------------ | --------------------- | ----------------------------------------------------------------------------------------- |
| `firmware_esp`, `firmware_efr` | `info.firmware`       | Bridge-Firmware (Wi-Fi- / Funkteil)                                                       |
| `wifi_rssi`                    | `value.rssi` (dBm)    | Wi-Fi-Signalstärke der Bridge                                                             |
| `cloud_connected`              | `indicator.reachable` | Bridge mit der Tibber-Cloud verbunden (erforderlich für den Live-Feed und die Tibber-App) |
| `uptime_ms`                    | `value.interval` (ms) | Zeit seit dem letzten Neustart der Bridge                                                 |
| `ota_update_running`           | `indicator.working`   | Firmware-Update der Bridge läuft                                                          |
| `node_available`               | `indicator.reachable` | Konfigurierter Pulse ist mit der Bridge gekoppelt und aktuell erreichbar                  |

Diese Datenpunkte werden angelegt, sobald die Bridge die entsprechenden Daten liefert. Sie erleichtern es, ein lokales Problem von einem Cloud-Problem zu unterscheiden, etwa wenn die lokalen Zählerdaten in Ordnung sind, der Live-Feed aber fehlt, weil die Bridge die Verbindung zur Cloud verloren hat.

Wenn die Node-ID in den Instanzeinstellungen nicht in der Node-Liste der Bridge enthalten ist, protokolliert der Adapter einmalig eine deutlich erkennbare Warnung und listet die gekoppelten Node-IDs auf. Wird der Node wieder gefunden, wird eine Info-Meldung protokolliert. Eine falsche Node-ID ist ein häufiges Einrichtungsproblem und fällt sonst nur durch fehlende Daten auf.

## Unterstützte Messmodi

Die Tibber Bridge berichtet von einem `meter_mode` für den angeschlossenen Netzzähler. Der Adapter unterstützt beide von gängigen Zählern verwendeten Telegrammkodierungen:

| `meter_mode` | Codierung                                                          | Beispielmeter              |
| ------------ | ------------------------------------------------------------------ | -------------------------- |
| 1            | Klarer OBIS-Text                                                   | ZPA GH305                  |
| 3            | Binäres SML                                                        | ISKRA, EasyMeter, EMH, EFR |
| 4            | Einfacher OBIS-Text (oder binäres SML bei einigen EMH-Messgeräten) | eBZ DD3                    |
| 5            | Klarer OBIS-Text                                                   | eBZ                        |

Falls Ihr Messgerät einen anderen Modus meldet oder sich nicht aktualisiert, erstellen Sie bitte ein Ticket mit dem unformatierten HEX-Telegramm aus dem Debug-Log. Vollständige technische Details finden Sie unter: [../info/PulseMeterModes.md](/#/docs/adapterref/iobroker.tibberlink/info/PulseMeterModes.md) .