---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md
title: kein Titel
hash: EIYr+BKnceHlzAv0yj0Z28mxAQS1PBgU77IHyBgFxmw=
---
## Über diesen Adapter

Bei der Heimautomation gibt es **Auslöser**, z. B.:

- Bewegungsmelder im Flur
- ein Wandschalter
- eine Uhrzeit (30 Minuten nach Sonnenuntergang, Mo–Fr 7:00)

Häufig sollen zusätzlich **Bedingungen** (nicht) zutreffen: niemand anwesend, Feiertag, Helligkeit über 100 Lux.

Wenn ein Auslöser ausgelöst wird und die Bedingungen zutreffen, werden **Zielgeräte** geschaltet. Nach einem Bewegungsmelder läuft ein Timer: Ohne weitere Bewegung werden die Ziele nach den eingestellten Sekunden wieder ausgeschaltet.

Smart Control bündelt das (ähnlich wie IFTTT), damit weniger JavaScript/Blockly nötig ist.

## Reihenfolge der Reiter

Oben **Konfiguration prüfen**, bevor Sie speichern. Speichern bleibt gesperrt, bis die Prüfung erfolgreich ist. Die Adapter-Instanz muss laufen.

| Reiter               | Was tun                                                                                                                                   |
| -------------------- | ----------------------------------------------------------------------------------------------------------------------------------------- |
| **1. Zielgeräte**    | Lichter, Radio usw. Einzelne Geräte, optional Aufzählungen (Enums) und URLs. [Aufzählungen](https://www.iobroker.com/docs/admin/enums.md) |
| **2. Bedingungen**   | _Optional:_ z. B. niemand anwesend, Feiertag.                                                                                             |
| **3. Auslöser**      | Bewegungsmelder, Wandschalter, Zeit (Cron/Astro).                                                                                         |
| **4. Zonen**         | Alles verbinden: Auslöser + Ziele + Zeitfenster.                                                                                          |
| **Weitere Optionen** | Adapter-Einstellungen.                                                                                                                    |

Weitere Informationen finden Sie in den **Hilfe**-Kästen auf jedem Reiter (aufklappen).

Namen mit **Punkten** (`Flur.Wandschalter`) erscheinen in den Zonen-Listen als Gruppe **Flur**. Beim Kopieren einer Zeile wird `_1` bzw. `_Copy` an den Namen angehängt, damit er eindeutig bleibt.

**SC-Userstate** (Andere Auslöser): Tragen Sie nur den **Kurznamen** ein. Der Adapter legt `smartcontrol.x.userstates.<Kurzname>` nach dem Speichern an.

## Adapter-Datenpunkte

### smartcontrol.x.info.astroTimes

Aktuelle Astrozeiten zu den Geo-Koordinaten aus den ioBroker-Systemeinstellungen.

![Astrozeiten](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-astro.png)

### smartcontrol.x.info.log.zoneActivations.json

JSON-Protokoll erfolgreicher Zonen (neuester Eintrag oben). Die Anzahl stellen Sie unter **Weitere Optionen → Logging** ein.

### smartcontrol.x.options

Hier können Sie Tabellenzeilen per Datenpunkt `active` an- und ausschalten, bei Bewegungsmeldern auch `duration` und `briThreshold`.

![Optionen Bewegung](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-options-motion.png)

Eine Änderung startet die Instanz neu, damit sie wirksam wird.

### smartcontrol.x.targetDevices

Pro Zielgerät unter **1. Zielgeräte** legt der Adapter Spiegel-Datenpunkte an. Eine Änderung hier ändert den echten Ziel-Datenpunkt und umgekehrt.

![Zielgeräte](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-target-devices.png)

### smartcontrol.x.Test

Nur zum Ausprobieren, keine zusätzliche Funktion. Nach der ersten Installation sind Beispielzeilen gesetzt. Setzen Sie z. B. `smartcontrol.0.Test.trigger.Bathroom_motion` auf `true` und prüfen Sie im Log, ob die Zone unter **4. Zonen** reagiert. Zum Debuggen stellen Sie das Log-Level der Instanz auf `debug` ein.

![Test-Datenpunkte](../../../../../en/adapterref/iobroker.smartcontrol/admin/doc-md/img/start_states-test.png)

## Fragen / Fehler

Bedienung: [ioBroker-Forum Smart Control](https://forum.iobroker.net/topic/36728/).

Bei Fehlern zuerst das Log prüfen. Handelt es sich um einen Adapter-Bug: [GitHub Issues](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/issues) - beschreiben Sie die Schritte, laden Sie das Debug-Log herunter (Download Log, nicht nur die gekürzte Ansicht) und fügen Sie Screenshots bei. Die Instanz-Konfiguration steht in `system.adapter.smartcontrol.x` (Feld `native`).