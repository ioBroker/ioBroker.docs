---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
---
## Über diesen Adapter

In der Heim-Automation gibt es **Auslöser**, z. B.:

- Bewegungsmelder im Flur
- ein Wandschalter
- eine Uhrzeit (30 Minuten nach Sonnenuntergang, Mo–Fr 7:00)

Oft sollen zusätzlich **Bedingungen** (nicht) zutreffen: niemand anwesend, Feiertag, Helligkeit über 100 Lux.

Wenn etwas auslöst und die Bedingungen passen, werden **Zielgeräte** geschaltet. Nach einem Bewegungsmelder läuft ein Timer: ohne weitere Bewegung gehen die Ziele nach den eingestellten Sekunden wieder aus.

Smart Control bündelt das (IFTTT-ähnlich), damit weniger JavaScript/Blockly nötig ist.

## Reihenfolge der Reiter

Oben **Konfiguration prüfen**, bevor du speicherst. Speichern bleibt gesperrt, bis die Prüfung grün ist. Die Adapter-Instanz muss laufen.

| Reiter | Was tun |
|--------|---------|
| **1. Zielgeräte** | Lichter, Radio usw. Einzelne Geräte, optional Aufzählungen (Enums) und URLs. [Aufzählungen](https://www.iobroker.com/docs/admin/enums.md) |
| **2. Bedingungen** | *Optional:* z. B. niemand anwesend, Feiertag. |
| **3. Auslöser** | Bewegungsmelder, Wandschalter, Zeit (Cron/Astro). |
| **4. Zonen** | Alles verbinden: Auslöser + Ziele + Zeitfenster. |
| **Weitere Optionen** | Adapter-Einstellungen. |

Weitere Infos stehen in den **Hilfe**-Kästen auf jedem Reiter (aufklappen).

Namen mit **Punkten** (`Flur.Wandschalter`) erscheinen in den Zonen-Listen als Gruppe **Flur**. Kopieren einer Zeile hängt `_1` bzw. `_Copy` an den Namen, damit er eindeutig bleibt.

**SC-Userstate** (Andere Auslöser): nur den **Kurznamen** eintragen. Der Adapter legt `smartcontrol.x.userstates.<Kurzname>` nach dem Speichern an.

## Adapter-Datenpunkte

### smartcontrol.x.info.astroTimes

Aktuelle Astrozeiten zu den Geo-Koordinaten aus den ioBroker-Systemeinstellungen.

![Astrozeiten](img/start_states-astro.png)

### smartcontrol.x.info.log.zoneActivations.json

JSON-Protokoll erfolgreicher Zonen (neuester Eintrag oben). Anzahl unter **Weitere Optionen → Logging**.

### smartcontrol.x.options

Hier kannst du Tabellenzeilen per Datenpunkt `active` an- und abschalten, bei Bewegungsmeldern auch `duration` und `briThreshold`.

![Optionen Bewegung](img/start_states-options-motion.png)

Eine Änderung startet die Instanz neu, damit sie greift.

### smartcontrol.x.targetDevices

Pro Zielgerät in **1. Zielgeräte** legt der Adapter Spiegel-Datenpunkte an. Änderung hier ändert den echten Ziel-Datenpunkt und umgekehrt.

![Zielgeräte](img/start_states-target-devices.png)

### smartcontrol.x.Test

Nur zum Ausprobieren, keine Extra-Funktion. Nach der ersten Installation sind Beispielzeilen darauf gesetzt. Z. B. `smartcontrol.0.Test.trigger.Bathroom_motion` auf `true` setzen und im Log schauen, ob die Zone in **4. Zonen** reagiert. Zum Debuggen Log-Level der Instanz auf `debug`.

![Test-Datenpunkte](img/start_states-test.png)

## Fragen / Fehler

Bedienung: [ioBroker-Forum Smart Control](https://forum.iobroker.net/topic/36728/).

Fehler: zuerst das Log. Bleibt es ein Adapter-Bug: [GitHub Issues](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/issues) — Schritte, Debug-Log (Download Log, nicht nur die gekürzte Ansicht), Screenshots. Die Instanz-Config steht in `system.adapter.smartcontrol.x` (Feld `native`).