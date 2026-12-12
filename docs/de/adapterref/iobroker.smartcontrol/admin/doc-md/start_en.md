---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md
title: kein Titel
hash: mLYcZKGjFQh/mxpGp2jN+R5SPqqkSE3xvOBsDGssxZg=
---
## Über diesen Adapter

Die Hausautomatisierung kennt **Auslöser**, zum Beispiel:

- ein Bewegungsmelder im Flur
- ein Wandschalter
- eine Uhrzeit (30 Minuten nach Sonnenuntergang, Mo–Fr 07:00)

Häufig sollen zusätzlich **Bedingungen** gelten oder nicht gelten: niemand zu Hause, Feiertag, Helligkeit über 100 Lux.

Wenn ein Auslöser ausgelöst wird und die Bedingungen zutreffen, werden die **Zielgeräte** geschaltet. Nach einer Bewegung läuft ein Timer: Erfolgt keine weitere Bewegung, werden die Ziele nach der konfigurierten Anzahl Sekunden ausgeschaltet.

Smart Control bündelt dies (im Stil von IFTTT), sodass Sie weniger JavaScript/Blockly benötigen.

## Reihenfolge der Registerkarten

Verwenden Sie oben **Konfiguration prüfen**, bevor Sie speichern. Die Schaltfläche Speichern bleibt gesperrt, bis die Prüfung grün ist. Die Adapter-Instanz muss laufen.

| Tab                  | Was zu tun                                                                                                                       |
| -------------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| **1. Zielgeräte**    | Lampen, Radio usw. Einzelne Geräte, optional Aufzählungen und URLs. [Aufzählungen](https://www.iobroker.com/docs/admin/enums.md) |
| **2. Bedingungen**   | _Optional:_ zum Beispiel niemand zu Hause, Feiertag.                                                                             |
| **3. Auslöser**      | Bewegungsmelder, Wandschalter, Uhrzeit (Cron/Astro).                                                                             |
| **4. Zonen**         | Verbinden Sie alles: Auslöser, Ziele und Zeitfenster.                                                                            |
| **Weitere Optionen** | Adapter-Einstellungen.                                                                                                           |

Weitere Details finden Sie in den **Hilfe**-Feldern auf jeder Registerkarte (aufklappen).

Namen mit **Punkten** (`Hallway.WallSwitch`) werden in Zonenlisten als Gruppe **Hallway** angezeigt. Beim Klonen einer Zeile wird `_1` oder `_Copy` angehängt, damit der Name eindeutig bleibt.

**SC-Benutzerzustand** (Weitere Auslöser): Geben Sie nur den **Kurznamen** ein. Nach dem Speichern legt der Adapter `smartcontrol.x.userstates.<shortname>` an.

## Adapterzustände

### smartcontrol.x.info.astroTimes

Aktuelle Astro-Zeiten für die Geokoordinaten in den ioBroker-Systemeinstellungen.

![Astro-Zeiten](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-astro.png)

### smartcontrol.x.info.log.zoneActivations.json

JSON-Protokoll erfolgreicher Zonen (neueste oben). Die Anzahl finden Sie unter **Weitere Optionen → Protokollierung**.

### smartcontrol.x.options

Tabellenzeilen für Schalter über `active` wechseln, bei Bewegungsmeldern außerdem `duration` und `briThreshold`.

![Bewegungsoptionen](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-options-motion.png)

Änderungen hieran starten die Instanz neu.

### smartcontrol.x.targetDevices

Für jede Zeile unter **1. Zielgeräte** legt der Adapter Spiegel-Datenpunkte an. Änderungen an ihnen wirken sich auf das eigentliche Ziel aus und umgekehrt.

![Zielgeräte](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-target-devices.png)

### smartcontrol.x.Test

Nur zum Ausprobieren des Adapters. Nach der ersten Installation verwenden die Beispielzeilen diese. Setzen Sie zum Beispiel `smartcontrol.0.Test.trigger.Bathroom_motion` auf `true` und prüfen Sie das Protokoll bzw. **4. Zonen**. Zum Debuggen stellen Sie die Log-Stufe der Instanz auf `debug`.

![Testdatenpunkte](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-test.png)

## Fragen / Fehler

Verwendung: [ioBroker-Forum Smart Control](https://forum.iobroker.net/topic/36728/).

Fehler: Prüfen Sie zuerst das Protokoll. Handelt es sich um einen Adapterfehler: [GitHub Issues](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/issues) - beschreiben Sie die Schritte, fügen Sie das Debug-Protokoll bei (Protokoll herunterladen, nicht die gekürzte Ansicht) sowie Screenshots. Die Instanzkonfiguration finden Sie unter `system.adapter.smartcontrol.x` (`native`).