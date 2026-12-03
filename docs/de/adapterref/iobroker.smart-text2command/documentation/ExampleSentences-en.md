---
chapters: {"pages":{"en/adapterref/iobroker.smart-text2command/README.md":{"title":{"en":"ioBroker.smart-text2command"},"content":"en/adapterref/iobroker.smart-text2command/README.md"},"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md":{"title":{"en":"Testanleitung ohne echte Geräte"},"content":"en/adapterref/iobroker.smart-text2command/documentation/TESTANLEITUNG.md"},"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md":{"title":{"en":"Example sentences for smart-text2command (English)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md"},"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md":{"title":{"en":"Beispielsätze für smart-text2command (Deutsch)"},"content":"en/adapterref/iobroker.smart-text2command/documentation/Beispielsaetze-de.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md":{"title":{"en":"`sendTo`-API für andere ioBroker-Adapter"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_API.md"},"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md":{"title":{"en":"Konfigurierte `sendTo`-Aktion für eigene Intents"},"content":"en/adapterref/iobroker.smart-text2command/documentation/SENDTO_INTENT_ACTION_SPECIFICATION.md"},"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md":{"title":{"en":"Entwicklung und technische Architektur"},"content":"en/adapterref/iobroker.smart-text2command/documentation/DEVELOPMENT.md"},"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md":{"title":{"en":"ioBroker.smart-text2command – Technische Spezifikation"},"content":"en/adapterref/iobroker.smart-text2command/documentation/ioBroker.smart-text2command_SPECIFICATION.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.smart-text2command/documentation/ExampleSentences-en.md
title: Beispielsätze für smart-text2command (Englisch)
hash: YrA3dxMLj1JuloVLtYk91KdgQaYmFds2c+MsMZz4ck8=
---
# Beispielsätze für smart-text2command (Englisch)

Die folgenden Sätze veranschaulichen die derzeit unterstützten Befehlstypen.
**Gerätenamen, Raumnamen, Funktionsnamen und Zustandsnamen sind nur Beispiele:** Ersetzen Sie sie durch die Namen oder Aliase in Ihrem ioBroker-Setup. Gerätenamen sind nicht fest in den Adapter eingebaut. Das Gerät muss erkannt worden sein, und die Aktion muss für seinen Datenpunkt freigegeben sein. Wenn mehrere Geräte oder Datenpunkte passen, fragt der Adapter nach, welches gemeint ist.

## Lampen, Dimmer und farbige Lampen

**Schalten** erfordert einen freigegebenen Schalt-Datenpunkt:

- „Schalten Sie die Lampe im Wohnzimmer ein.“
- „Schalten Sie die Lampe im Wohnzimmer aus.“
- „Schalten Sie das Licht ein.“
- „Ist die Lampe im Wohnzimmer an?“

**Helligkeit** erfordert einen geeigneten numerischen Datenpunkt, etwa `level.brightness`
oder `value.brightness`:

- „Stellen Sie die Helligkeit der Lampe auf 40 Prozent ein.“
- „Dimmen Sie die Lampe auf 60 Prozent.“
- „Wie hell ist die Lampe im Wohnzimmer?“
- „Machen Sie die Lampe etwas heller.“
- „Machen Sie die Lampe deutlich dunkler.“
- „Stellen Sie die Lampe auf volle Helligkeit.“
- „Stellen Sie die Lampe auf Minimum.“

Bei einem allgemeinen Prozent-Datenpunkt mit der Rolle `level` kann dessen konfigurierter Name das Ziel bestimmen: „Machen Sie den Dimmer lamp5 deutlich heller.“ Wenn mehrere Prozent-Datenpunkte infrage kommen, fragt der Adapter nach, welchen Sie meinen.

**Farben und Weißlicht** erfordern `level.color.rgb` oder `level.color.rgbw` für benannte Farben oder `level.color.temperature` für Warmweiß und Kaltweiß:

- „Stellen Sie lamp5 auf Strohgelb.“
- „Stellen Sie lamp5 auf Violett.“
- „Stellen Sie lamp4 auf Warmweiß.“
- „Stellen Sie lamp4 auf Kaltweiß.“
- „Machen Sie lamp5 etwas satter.“
- „Machen Sie lamp5 blasser.“
- „Machen Sie lamp4 wärmer.“
- „Machen Sie lamp4 kälter.“

Weitere Farbnamen sind in [`resources/colors/names.json`](https://github.com/oweitman/ioBroker.smart-text2command/blob/main/resources/colors/names.json) aufgeführt; Sie können auch eigene definieren. Ein unbekannter Farbname löst eine Rückfrage aus.
Relative Farbänderungen erfordern einen gültigen aktuellen Wert.
Das Festlegen einer Farbe schaltet das Licht nicht automatisch ein.

## Thermostate und Heizung

Das Einstellen einer Temperatur erfordert einen freigegebenen Soll-Datenpunkt. Eine Temperaturrückfrage kann einen freigegebenen Messwert-Datenpunkt auslesen:

- „Stellen Sie die Heizung im Wohnzimmer auf 21 Grad ein.“
- „Stellen Sie die Solltemperatur im Wohnzimmer auf 21,5 Grad ein.“
- „Wie warm ist es im Wohnzimmer?“
- „Welche Temperatur misst das Thermostat im Wohnzimmer?“
- „Machen Sie die Heizung etwas wärmer.“
- „Machen Sie die Heizung um 2 Grad wärmer.“
- „Machen Sie die Heizung deutlich kühler.“

Relative Änderungen werden für geeignete °C- und °F-Datenpunkte mit gültigen Grenzwerten und einem aktuellen Wert unterstützt. Celsius-Sollwerte werden auf halbe Grad gerundet.

## Ventilatoren und andere Prozentsteuerungen

Ein freigegebener numerischer Prozent-Datenpunkt mit gültigen Grenzwerten kann stufenlos angepasst werden. Diese Beispiele setzen einen Ventilator namens „fan“ voraus:

- „Machen Sie den Ventilator im Raum „fan room“ schneller.“
- „Machen Sie den Ventilator etwas langsamer.“
- „Machen Sie den Ventilator deutlich schneller.“
- „Stellen Sie den Ventilator im Raum „fan room“ auf Maximum.“
- „Stellen Sie den Ventilator auf Minimum.“

Relative Änderungen wie „schneller“ erfordern einen gültigen aktuellen Wert. „Auf Maximum“ und „auf Minimum“ verwenden `common.max` bzw. `common.min` direkt. Wenn mehrere Prozent-Datenpunkte infrage kommen, fragt der Adapter nach, welcher verwendet werden soll. Ein Datenpunkt mit geordneten numerischen Schlüsseln in `common.states` kann sich durch seine definierten Stufen bewegen, zum Beispiel „Machen Sie den Ventilator um 2 Stufen stärker.“ Die Schlüssel müssen die tatsächlich beschreibbaren Werte sein, etwa `0`, `30`, `60` und `100`; der zugehörige Text liefert die Bezeichnungen. „Stellen Sie den Ventilator auf Stufe 2 ein“ wählt derzeit keine Stufennummer direkt aus. Verwenden Sie „Stellen Sie den Ventilator auf 60 Prozent ein“ für die zweite Stufe, wenn `60` als konfigurierter Wert vorhanden ist.

## Jalousien und Lamellen

Diese Beispiele erfordern freigegebene Datenpunkte für die Jalousieposition (`level.blind`) und den Lamellenwinkel (`level.tilt`):

- „Stellen Sie die Jalousie im Wohnzimmer auf 25 Prozent ein.“
- „Welche Position hat die Jalousie im Wohnzimmer?“
- „Stellen Sie die Lamellen im Wohnzimmer auf 40 Prozent ein.“
- „Wie stark sind die Lamellen im Wohnzimmer geneigt?“
- „Öffnen Sie die Jalousie vollständig.“
- „Schließen Sie die Jalousie vollständig.“
- „Fahren Sie die Jalousie hoch.“
- „Machen Sie die Lamellen steiler.“
- „Machen Sie die Lamellen flacher.“

Mit der aktuellen Zuordnung verwendet `level.blind` **0 % für offen und 100 % für geschlossen**. Bei `level.tilt` bedeuten **0 % horizontal/offen und 100 % vertikal/geschlossen**. Die relative Richtung kann pro Datenpunkt umgekehrt werden.

## Audio und Medien

Die Lautstärke erfordert einen freigegebenen numerischen Datenpunkt mit der Rolle `level.volume` oder `value.volume`. Die Titelnavigation erfordert freigegebene `button.next`- oder `button.previous`-Datenpunkte:

- „Machen Sie die Musik etwas lauter.“
- „Machen Sie die Musik deutlich leiser.“
- „Musik weiter.“
- „Musik zurück.“

## Steckdosen, Schalter und Taster

Schaltbare Geräte benötigen einen freigegebenen Schalt-Datenpunkt für Befehle und Zustandsabfragen. Benannte Taster benötigen eine Freigabe für die Betätigung:

- „Schalten Sie die Steckdose ein.“
- „Schalten Sie die Steckdose aus.“
- „Ist die Steckdose an?“
- „Drücken Sie die Taste „UP“ an der Jalousie im Wohnzimmer.“
- „Drücken Sie die Taste „STOP“.“

## Sensoren, Messwerte und andere Datenpunkte

Lesbare, freigegebene Datenpunkte können anhand von Namen von Geräten oder Datenpunkten abgefragt werden. Ein beschreibbarer numerischer Datenpunkt kann auf einen bestimmten Wert gesetzt werden, wenn das Ziel eindeutig ist:

- „Wie hoch ist die Raumtemperatur?“
- „Welchen Wert liefert der Sensor?“
- „Zeigen Sie die Helligkeit der Lampe.“
- „Welchen Wert haben die Lamellen im Wohnzimmer?“
- „Stellen Sie den Lamellenwert im Wohnzimmer auf 60 Prozent ein.“

Für einen freigegebenen Luftfeuchte-Datenpunkt mit passender Rolle und Einheit stehen auch relative Anfragen wie „Machen Sie den Luftbefeuchter feuchter“ oder „Machen Sie den Luftbefeuchter trockener“ zur Verfügung. Das tatsächliche Verhalten hängt von den Rollen und Grenzwerten der konfigurierten Datenpunkte ab.

## Nach Geräten und Räumen fragen

- „Welche Räume sind bekannt?“
- „Welche Geräte befinden sich im Wohnzimmer?“
- „Welche Geräte sind bekannt?“
- „Welche Funktionen hat die Lampe im Wohnzimmer?“
- „Was kann die Lampe im Wohnzimmer?“

Ist eine Anfrage unklar, fragt der Adapter nach dem Raum, dem Gerät, dem Datenpunkt oder dem Wert. Sie können die Frage beantworten oder „Cancel“ sagen. Im Testlabor kann eine Aktion zunächst analysiert werden, ohne einen Datenpunkt zu schreiben.