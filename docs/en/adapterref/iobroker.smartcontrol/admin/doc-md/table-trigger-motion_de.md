---
chapters: {"pages":{"en/adapterref/iobroker.smartcontrol/README.md":{"title":{"en":"ioBroker.smartcontrol"},"content":"en/adapterref/iobroker.smartcontrol/README.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/start_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-target-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-conditions_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-motion_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-devices_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-trigger-times_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-zones_de.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_en.md"},"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.smartcontrol/admin/doc-md/table-execution_de.md"}}}
---
Hier erfasst du deine Bewegungsmelder. Optional kannst du Helligkeit (Lux) und verknüpfte Auslöser (z. B. Wandschalter) dazunehmen.

Die Spaltennamen in der Tabelle und in dieser Hilfe sind dieselben.

| Spalte | Pflicht | Beschreibung |
|--------|:-------:|--------------|
| Aktiv | Ja | Aktiviert/deaktiviert diese Zeile. Ist sie aus, ignoriert der Adapter sie. Unter **Weitere Optionen → Eingabe-Validierung** kannst du einstellen, dass auch deaktivierte Zeilen geprüft werden. |
| Name des Melders | Ja | Beliebiger Name.<br><br>**Tipp:** Punkte als Trenner, z. B. nach Räumen: `Wohnzimmer.PIR`, `Flur.PIR`. In **4. Zonen** erscheinen die Auslöser dann gruppiert: „Wohnzimmer“ / „Flur“. |
| Datenpunkt Melder | Ja | Datenpunkt des Bewegungsmelders. Erwartet wird: bei Bewegung `true`, ohne Bewegung `false` (so bei fast allen Meldern). Verhält sich der Datenpunkt anders, bitte Alias verwenden. Siehe [Forum-Diskussion](https://forum.iobroker.net/post/492267). |
| Sek | Nein | Nach dieser Anzahl Sekunden **ohne weitere Bewegung** werden die Zielgeräte ausgeschaltet.<br>Deaktivieren: leer lassen oder `0`.<br><br>Sobald der Melder auf `false` geht, startet ein Timer mit diesen Sekunden. Erst danach gehen die Ziele der Zone aus. Kommt zwischendurch wieder Bewegung (`true`), wird der Timer gelöscht, die Ziele bleiben an.<br><br>Mehrere Melder in **derselben Zone** teilen sich **einen** Aus-Timer: Er startet erst, wenn **kein** Melder der Zone mehr Bewegung erkennt, und wird bei jedem späteren `false` neu gesetzt. Das Licht geht also erst aus, nachdem seit der **letzten** Bewegung die hier eingestellte Zeit vergangen ist.<br>Haben die Melder unterschiedliche „Sek“-Werte, gilt die Zeit des Melders, der zuletzt auf `false` gegangen ist. |
| Nicht wenn schon an | Nein | Wenn aktiviert, wird **kein** Ausschalt-Timer für Zielgeräte gesetzt, die **bereits an** waren. Anwendungsfall: [Forum-Beitrag](https://forum.iobroker.net/post/433871). |

## Optional: Helligkeit (Lux)

Zwei Spalten in derselben Tabelle, rechts neben den Melder-Feldern:

| Spalte | Pflicht | Beschreibung |
|--------|:-------:|--------------|
| Helligkeit (Lux) | Nein | Datenpunkt, der die **aktuelle Helligkeit** liefert (Lux). Leer = Helligkeit wird nicht berücksichtigt. |
| Grenze | Nein | Schwellwert. Ist die aktuelle Helligkeit **größer** als diese Zahl, wird die Bewegung **ignoriert** (kein Einschalten).<br><br>Praxis: Schaltet der Melder Licht, steigt die Helligkeit oft über die Grenze — dann würde keine weitere Bewegung mehr erkannt. Deshalb gibt es unter **Weitere Optionen → Bewegungsmelder** die Option **Helligkeit (Bri) nicht prüfen falls Zone an**. |

## Optional: Verknüpfte Auslöser

Damit kann z. B. ein **Wandschalter** dieselbe Zone steuern wie der Bewegungsmelder, inklusive Aus-Timer.

Ablauf:

1. Unter **Andere Auslöser** (Tabelle darunter) den Schalter anlegen.
2. Hier bei **Verknüpfte Auslöser** diesen Namen anhaken.

Dann löst der Schalter die Zone **genauso** aus wie der Melder.

*Beispiel:* Flur mit smartem Wandschalter und PIR. Licht per Schalter an → nach x Sekunden wieder aus, **wenn keine Bewegung**. Gibt es Bewegung, wird der Schalter-Timer gelöscht und der **Bewegungsmelder-Timer** übernimmt.

**Hinweis:** Erscheint ein frisch angelegter „Anderer Auslöser“ hier nicht sofort: anderen Reiter anklicken und zurück (oder speichern, schließen, Instanz neu öffnen).

| Spalte | Pflicht | Beschreibung |
|--------|:-------:|--------------|
| Verknüpfte Auslöser | Nein | Auswahl der „Anderen Auslöser“, die diese Zone mit Melder-Logik starten. |
| Sek (zweite Sek-Spalte, bei den verknüpften Auslösern) | Nein | Aus-Zeit, **wenn ein verknüpfter Auslöser** eingeschaltet hat — **nicht** die „Sek“ vom Melder oben.<br><br>**≥ 1:** Der Schalter startet die Zone mit diesem Timer. Sieht ein Melder der Zone noch Bewegung (`true`), wird der Schalter-Timer gelöscht und die Melder-„Sek“ gelten.<br>**Leer oder `0`:** kein Extra-Timer über den Schalter. Ausschalten nur über den Melder. Soll der Schalter die Zone trotzdem per SmartControl auslösen, ihn unter **4. Zonen** als Auslöser eintragen (nicht nur verknüpfen).<br><br>Warum extra? Die Melder-„Sek“ greifen erst, wenn der PIR auf `false` geht. Bei manchen Geräten (z. B. Xiaomi) dauert das ~2 Minuten. Für den Schalter will man oft eine kürzere Zeit. |
| Bewegung-AN ignorieren | Nein | Einschalten **nur** über verknüpfte Auslöser (Wandschalter), **nie** durch den Bewegungsmelder. Bewegung schaltet also nicht an. Wurde aber per Schalter eingeschaltet und es kommt Bewegung, bleibt an, bis keine Bewegung mehr — dann greift der Aus-Timer. Details: [Issue #42](https://github.com/iobroker-community-adapters/ioBroker.smartcontrol/issues/42). |