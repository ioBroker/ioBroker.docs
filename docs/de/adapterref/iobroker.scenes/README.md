---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.scenes/README.md
title: ioBroker Szenenadapter
hash: QeLsfS/XWTsSOswjiB5QDFCVOXT/CjYnJQRdQn+V0Tw=
---
![Logo](../../../en/adapterref/iobroker.scenes/admin/scenes.png)

![Anzahl der Installationen](https://iobroker.live/badges/scenes-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.scenes.svg)
![Testen und Release](https://github.com/ioBroker/ioBroker.scenes/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/scenes/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.scenes.svg)

# ioBroker Szenenadapter

_Der Szenen-Adapter_ kann Szenen erstellen und diese in der ioBroker-Umgebung ausführen.

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Dieser Adapter kann drei Arten von Szenen erstellen:

- **Szenen**
- **Gruppen**
- **virtuelle Gruppen**

## Szenen

**Szenen** werden erstellt, wenn die Einstellung „set on false“ nicht verwendet wird. Jede Szene kann individuell konfiguriert werden, sodass Sie **Szenen** und **Gruppen** in einer Adapterinstanz haben können. Die **Szene** ist lediglich eine Liste von Zustands-IDs und -Werten, die diese Zustände bei Aktivierung der Szene aufweisen müssen. Beispiel: Wir haben die Szene erstellt. `scene.allLightInBath`:

```
  scene.allLightInBath
  |- hm-rpc.0.BOTTOM_LIGHT.STATE  - true
  +- hm-rpc.0.TOP_LIGHT.STATE     - true
```

Um die Szene zu aktivieren, müssen wir Folgendes einstellen: `scene.allLightInBath` auf „true“ gesetzt (z. B. über ein Skript oder eine Visualisierung). Dann werden beide Zustände auf die gewünschten Werte gesetzt. `true` Der Wert von `scene.allLightInBath` wird sein `true` Auch wenn wir manuell auf das obere Licht umschalten, ändert sich der Wert von `scene.allLightInBath` wird gehen zu `false` Und wieder zu `true` wenn wir das Licht manuell einschalten.

Fügen wir der **Szene** noch den Ventilator hinzu:

```
  scene.allLightInBath
  |- hm-rpc.0.BOTTOM_LIGHT.STATE  - true
  |- hm-rpc.0.TOP_LIGHT.STATE     - true
  |- hm-rpc.0.FAN.STATE          - true
  |- hm-rpc.0.FAN.STATE          - false (delay 60000ms)
```

In diesem Fall wird der Ventilator bei Aktivierung der **Szene** eingeschaltet und nach einer Minute wieder ausgeschaltet. Nachdem der Ventilator ausgeschaltet wurde, wird der Wert von `scene.allLightInBath` wird gehen zu `false` Da nicht alle Zustände den gewünschten Werten entsprechen, werden Zustände mit Verzögerung nicht in die Berechnungen einbezogen.

Sie können die Szene mit einer „Wiedergabe“-Schaltfläche testen. Außerdem können Sie diese **Szene** direkt mit einer anderen Szenen-ID verknüpfen. Wenn Sie beispielsweise einen Sensor an der Tür haben, können Sie diesen als Auslöser auswählen:

```
  trigger
    id:        hm-rpc.0.DOOR_SENSOR.STATE
    condition: ==
    value:     true
```

Und jedes Mal, wenn Sie die Badezimmertür öffnen, schalten sich alle Lampen und der Ventilator ein.

## Gruppen

**Gruppen** funktionieren wie virtuelle Kanäle. Mithilfe von **Gruppen** können Sie aus mehreren Aktoren ein virtuelles Gerät erstellen und diese gemeinsam wie ein einziges Gerät steuern. Ändern wir unser Beispiel mit der Badezimmerbeleuchtung.

```
  scene.allLightInBath             "set on true"    "set on false" 
  |- hm-rpc.0.BOTTOM_LIGHT.STATE  - true             false
  +- hm-rpc.0.TOP_LIGHT.STATE     - true             false
```

Wenn Sie diese **Gruppe** mit dem Türsensor verknüpfen, etwa so:

```
  trigger on true
    id:        hm-rpc.0.DOOR_SENSOR.STATE
    condition: ==
    value:     true

  trigger on false
    id:        hm-rpc.0.DOOR_SENSOR.STATE
    condition: ==
    value:     false
```

Jedes Mal, wenn Sie die Tür öffnen, werden alle Lichter im Badezimmer eingeschaltet. Der Wert des `scene.allLightInBath` wird auf **„wahr“** gesetzt. Wenn Sie die Tür schließen, werden die Lichter ausgeschaltet und der Wert von `scene.allLightInBath` wird auf **„false“** gesetzt.

Es ist nutzlos, aber als Beispiel taugt es gut.

Wenn Sie eine Lampe manuell einschalten, ändert sich der Wert von `scene.allLightInBath` wird **ungewiss** sein.

Verzögerungen können auch innerhalb der **Gruppe** verwendet werden, jedoch werden die Zustände mit Verzögerung nicht in die Berechnung des aktuellen **Gruppenwerts** einbezogen.

Mit der Option „Reverse order on FALSE“ (nur sichtbar, wenn „Set value if false“ aktiviert ist) werden die Mitglieder in umgekehrter Reihenfolge ausgeschaltet: Die Verzögerungen werden gespiegelt, sodass das Mitglied mit der größten Verzögerung zuerst gesetzt wird und die Mitglieder ohne Verzögerung zuletzt gesetzt werden, jeweils mit denselben Abständen zwischen ihnen.
Beispiel: Mitglieder mit den Verzögerungen 0, 1500, 3000 und 5500 ms werden auf FALSE nach 5500, 4000, 2500 und 0 ms gesetzt.

Mit der Option „Toggle TRUE/FALSE“ des Auslösers für TRUE schaltet jeder Auslöser die **Gruppe** auf den jeweils entgegengesetzten Wert: auf **true**, wenn sie **false** oder **unbestimmt** ist, andernfalls auf **false**.
So kann eine Taste, die nur einen Wert sendet (z. B. `1`), das Licht ein- und ausschalten. Verwenden Sie nicht dieselbe Bedingung im Auslöser für FALSE, da die Gruppe sonst zuerst auf **true** und sofort wieder auf **false** geschaltet wird.

## Toleranz

Bei Zahlenwerten kann ein Mitglied eine Toleranz haben (ein absoluter Wert, kein Prozentwert): Das Mitglied hat seinen gewünschten Wert, wenn der Istwert vom Sollwert um höchstens die Toleranz abweicht.
Die Richtung der Toleranz lässt sich vor dem Feld auswählen:

- `±` (Standard) - oberhalb und unterhalb des Sollwerts
- `↑` - nur oberhalb des Sollwerts, z. B. akzeptiert Sollwert 80 mit Toleranz 20 die Werte 80…100
- `↓` - nur unterhalb des Sollwerts, z. B. akzeptiert Sollwert 50 mit Toleranz 30 die Werte 20…50

Die Toleranz wird für den Wert der Szene und für die Option „Do not overwrite state if it has the required value“ verwendet.
Beispiel: Eine Szene „Darken“ setzt einen Rollladen auf 80 %, Toleranz 20 nur nach oben, mit „Do not overwrite“: Ein Rollladen bei 100 % bleibt unverändert, ein Rollladen bei 50 % wird auf 80 % gesetzt.

## Virtuelle Gruppen

**Virtuelle Gruppen** funktionieren ähnlich wie virtuelle Kanäle und Gruppen, können aber beliebige Werte enthalten: Zahlen, Zeichenketten usw. Sie können beispielsweise eine virtuelle Gruppe erstellen, um alle Rollläden im Wohnzimmer zu steuern. Wenn Sie in einer virtuellen Gruppe 40 % eingeben, werden alle Rollläden auf 40 % eingestellt.

Darüber hinaus können Sie festlegen, welches Verhalten für die Gruppe gelten soll, wenn nicht alle Zustände der Gruppe denselben Wert haben.

Sie können die folgenden Aggregationen angeben (nur im erweiterten Modus verfügbar):

- `uncertain` - (Standard) - Der Wert der Gruppe enthält den Text `uncertain` Die
- `any` - erster Wert ungleich Null aller Zustände in einer Gruppe.
- `min` - Minimalwert aller Zustände in einer Gruppe.
- `max` - Maximalwert aller Zustände in einer Gruppe.
- `avg` - Durchschnittswert aller Zustände in einer Gruppe.

## Mitglieder aus Kategorien (Räume und Funktionen)

Anstatt einzelner Zustände können Sie alle Geräte eines Raums und/oder einer Funktion als ein Element einer Szene hinzufügen. Die Geräteliste wird beim Start des Adapters berechnet, sodass neue Geräte in diesem Raum oder dieser Funktion automatisch hinzugefügt werden.

Mit dem „Namensfilter (RegEx)“ können Sie nur bestimmte Geräte einer Kategorie auswählen. Der Filter ist ein regulärer Ausdruck, der die Groß-/Kleinschreibung ignoriert und mit der ID und den Namen (in allen Sprachen) der Geräte abgeglichen wird. Beispiel: Der Filter `left` Aus dem Raum „Küche“ werden nur die Glühbirnen entnommen. `CL left 01`... `CL left 05` und der Filter `^CL (left|right) 0[1-3]$` nur die ersten drei Glühbirnen beider Lampen.

## Speichern Sie die aktuellen Zustände als Szene

Um aktuelle Zustände in einer Szene zu speichern, können Sie eine Nachricht an den Adapter senden:

```js
sendTo(
    'scenes.0', 
    'save', 
    {sceneId: 
        'scene.0.SCENE_ID', // scene ID 
        isForTrue: true     // true if actual values must be saved for `true` state and `false` if for false 
    }, 
    result => result.err && console.error(result.error) // optional
);
```

Der Adapter liest alle Istwerte für die in dieser Szene definierten IDs und speichert sie als konfigurierte Werte.

## Eine Szene per Nachricht deaktivieren oder aktivieren

Um eine Szene zu deaktivieren oder zu aktivieren, können Sie eine Nachricht an den Adapter senden:

```js
// enable
sendTo(
    'scenes.0', 
    'enable', 
    'scene.0.SCENE_ID', 
    result => result.err && console.error(result.error) // optional
);
// disable
sendTo(
    'scenes.0', 
    'disable', 
    'scene.0.SCENE_ID', 
    result => result.err && console.error(result.error) // optional
);
// or
sendTo(
    'scenes.0', 
    'disable', // 'enable' to enable
    {sceneId: 'scene.0.SCENE_ID'}, 
    result => result.err && console.error(result.error) // optional
);
```

## Eine laufende Szene stoppen

Wenn eine Szene Elemente mit einer Verzögerung oder einem Intervall enthält, läuft sie eine gewisse Zeit. Um sie zu stoppen, schreiben Sie `stop` in den Szenenstatus (z. B. aus der Vis-Ansicht oder einem Skript):

```js
setState('scene.0.SCENE_ID', 'stop');
```

oder eine Nachricht an den Adapter senden:

```js
sendTo(
    'scenes.0', 
    'stop', 
    'scene.0.SCENE_ID', 
    result => result.error ? console.error(result.error) : console.log(result.result) // optional
);
```

Alle verzögerten Befehle dieser Szene, die noch nicht ausgeführt wurden, werden abgebrochen. Die bereits geschriebenen Werte bleiben unverändert, und die Szene behält ihren Wert. Virtuelle Gruppen werden durch das Schreiben nicht gestoppt. `stop` Sie leiten diesen Wert wie gewohnt an ihre Mitglieder weiter.

## Nachrichten für Skripte und KI-Agenten

Die Botschaft `help` Gibt eine Beschreibung des Adapters, seiner Meldungen und der Aktivierung von Szenen zurück, die für KI-Agenten (z. B. pi-agent) und Skriptautoren geschrieben ist. Die Antwort `{help, commands}` listet außerdem alle Befehle auf, jeweils mit `write: true` Wenn es etwas ändert:

```js
sendTo('scenes.0', 'help', {}, result => console.log(result.help));
```

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 5.6.1 (2026-12-11)
* (@GermanBluefox) Added the message "getStateUsages": admin shows where the scenes use states and objects; the link opens the scene

### 5.6.0 (2026-12-05)
* (@GermanBluefox) The option "Do not overwrite state if it has the required value" uses the tolerance of the member now, like the value of the scene (#334)
* (@GermanBluefox) Added the direction of the tolerance: above and below (default), only above or only below the setpoint (#334)
* (@GermanBluefox) Added the option "Toggle TRUE/FALSE" for the trigger of TRUE: every trigger switches the scene to the opposite value, e.g. for a button that sends only one value (#388)

### 5.5.0 (2026-12-05)
* (@GermanBluefox) Added the option to reverse the order and the delays of the members, when the scene is set to FALSE (#446)
* (@lizardking) A failed write to a scene member (e.g. an alias without a target) is logged as a warning and does not crash the adapter anymore (#387)
* (@GermanBluefox) Updated packages (`@iobroker/testing` 6.3.4, `@iobroker/legacy-testing` 4.0.2, `@iobroker/type-detector` 6.2.0, MUI 9.6, vite 8.4, `@iobroker/web-components` 0.8 in the web component)
* (@GermanBluefox) Dependabot also watches `src-webcomponents`

### 5.4.0 (2026-11-19)
* (@GermanBluefox) Added the message "help": a description of all messages and of the scene states for AI agents (e.g. pi-agent), and `common.supportedMessages.help`
* (@GermanBluefox) Added the short form of the web component manifests (tag, name, icon, size) to `common.webComponents`, so that hosts like Aura can list the components before the adapter is installed; the build writes it with `iob-web-components sync-io-package`

### 5.3.0 (2026-11-09)
* (@GermanBluefox) Added the web component `iob-scenes-scene` - the devices widget "Scene Button" for Aura and other hosts (`common.webComponents`); the name and the description of the devices widget are translated into all languages now
* (copilot) Adapter requires node.js >= 22.19.0 now

## License
The MIT License (MIT)

Copyright (c) 2015-2026, Bluefox (dogafox@gmail.com)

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