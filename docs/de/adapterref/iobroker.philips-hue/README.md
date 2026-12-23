---
chapters: {"pages":{"en/adapterref/iobroker.philips-hue/README.md":{"title":{"en":"ioBroker.philips-hue"},"content":"en/adapterref/iobroker.philips-hue/README.md"},"en/adapterref/iobroker.philips-hue/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.philips-hue/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.philips-hue/README.md
title: ioBroker.philips-hue
hash: oD/uW9ZNvmCMZN6DzgkULgpr/c4I44d91zsFmHV1Vx0=
---
![Logo](../../../en/adapterref/iobroker.philips-hue/admin/philips-hue.svg)

![NPM-Version](https://img.shields.io/npm/v/iobroker.philips-hue.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.philips-hue.svg)
![Testen und Veröffentlichen](https://github.com/Exc3pt10n/ioBroker.philips-hue/workflows/Test%20and%20Release/badge.svg)

# ioBroker.philips-hue

## Philips-Hue-Adapter für ioBroker

Dieser Adapter verbindet Ihre [Philips-Hue](https://www.philips-hue.com)-Bridge mit ioBroker. Er steuert Philips-Hue-Lampen, Friends-of-Hue-Lampen, Steckdosen und andere mit der Bridge gekoppelte Zigbee-Leuchten und stellt die Zustände von Hue-Sensoren, Schaltern und Drehreglern bereit.

Der Adapter basiert auf der **Hue-API v2** (CLIP v2):

- Zustandsänderungen werden von der Bridge über ihren Ereignisstrom in Echtzeit übermittelt, Abfragen (Polling) sind nicht nötig.
- Befehle berücksichtigen die Ratenbegrenzungen der Bridge. Befehle für dieselbe Leuchte, die noch auf Ausführung warten, werden zu einer einzigen Anfrage zusammengefasst.
- Räume, Zonen, Szenen, Smart-Szenen, Entertainment-Bereiche und Automatisierungen der Hue-App werden unterstützt.

Voraussetzungen: Hue-Bridge v2 (quadratisches Modell) oder neuer, js-controller >= 6.0.11, Admin >= 7.6.20, Node.js >= 22.

## Installation

Installieren Sie den Adapter wie jeden anderen Adapter über die Admin-Oberfläche von ioBroker (_Adapter_) und legen Sie anschließend eine Instanz an. Updates werden auf die gleiche Weise installiert; die Instanz und ihre Einstellungen bleiben erhalten.

## Aufstellen

1. Legen Sie eine Instanz des Adapters an und öffnen Sie deren Einstellungen.
2. Wählen Sie Ihre Bridge im Feld "Bridge-Adresse" aus. Der Adapter sucht Bridges per mDNS und über den Hue-Discovery-Dienst (die Instanz muss dafür laufen). Sie können die IP-Adresse auch manuell eingeben. Falls die Bridge nur über einen anderen Port erreichbar ist (z. B. hinter einer Portweiterleitung), verwenden Sie `host:port`.
3. Drücken Sie den runden Verbindungsknopf auf Ihrer Bridge und klicken Sie innerhalb von 30 Sekunden auf "Mit Bridge koppeln". Das Feld "Anwendungsschlüssel" wird automatisch ausgefüllt.
4. Speichern Sie die Einstellungen. Der Adapter legt alle Objekte an und hält sie mit der Bridge synchron.

### Einstellungen

| Name                               | Beschreibung                                                                                                                                                                       |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Brückenadresse**                 | IP-Adresse oder Host-Name (optional mit `host:port`) Ihrer Hue-Bridge.                                                                                                             |
| **Anwendungsschlüssel**            | Schlüssel dieser Instanz auf der Bridge. Er wird durch "Mit Bridge koppeln" automatisch ausgefüllt.                                                                                |
| **Räume und Zonen überspringen**   | Erstellt keine Räume, Zonen und die Gruppe `all`.                                                                                                                                  |
| **Szenen überspringen**            | Erstellt keine Szenen und Smart-Szenen.                                                                                                                                            |
| **Mit Farbänderungen einschalten** | Schaltet Leuchten auch dann ein, wenn Farbe, Farbtemperatur oder Effekt geändert werden. Ist die Option deaktiviert, werden Leuchten nur über `on` und `brightness` eingeschaltet. |

### Objekte

Objekt-IDs werden aus den Namen in der Hue-App abgeleitet und enthalten nur die Buchstaben a-z und A-Z, Ziffern, `_` und `-`: Umlaute werden mit zwei Buchstaben geschrieben (`Küche` wird zu `Kueche`), Akzente werden entfernt und alle übrigen Zeichen durch `_` ersetzt. Einmal erstellt, bleibt eine ID erhalten, auch wenn Sie das Gerät in der Hue-App umbenennen, sodass Ihre Skripte weiter funktionieren. Um nach einer Umbenennung eine neue ID zu erhalten, löschen Sie das Objekt und starten Sie den Adapter neu. Objekte von Geräten, die von der Bridge entfernt werden, werden automatisch gelöscht. Objekte mit benutzerdefinierten Einstellungen (z. B. Historie) bleiben erhalten und werden im Log gemeldet; löschen Sie sie manuell, wenn Sie sie nicht mehr benötigen.

| Objekt                                          | Beschreibung                                                             |
| ----------------------------------------------- | ------------------------------------------------------------------------ |
| `philips-hue.0`                                 | Die Instanz selbst, benannt nach der Bridge                              |
| `philips-hue.0.lights.<name>`                   | Eine Leuchte                                                             |
| `philips-hue.0.rooms.<name>`                    | Ein Raum der Hue-App                                                     |
| `philips-hue.0.zones.<name>`                    | Eine Zone der Hue-App                                                    |
| `philips-hue.0.all`                             | Alle Leuchten der Bridge                                                 |
| `philips-hue.0.rooms.<name>.scenes.<scene>`     | Schaltfläche zum Aktivieren einer Szene (gilt auch für Zonen)            |
| `philips-hue.0.rooms.<name>.smartScenes.<name>` | Schalter zum Starten/Stoppen einer Smart-Szene (gilt auch für Zonen)     |
| `philips-hue.0.sensors.<name>`                  | Bewegungsmelder, Kontaktsensoren, Schalter, Drehregler, ...              |
| `philips-hue.0.entertainment.<name>`            | Schalter zum Starten/Stoppen des Streamings eines Entertainment-Bereichs |
| `philips-hue.0.automations.<name>`              | Schalter zum Aktivieren/Deaktivieren einer Automatisierung der Hue-App   |

#### Leuchten, Räume und Zonen

Datenpunkte werden nur angelegt, wenn mindestens eine Leuchte die Funktion unterstützt.

| Zustand            | Beschreibbar | Beschreibung                                                                                                      |
| ------------------ | :----------: | ----------------------------------------------------------------------------------------------------------------- |
| `on`               |       ✓      | Ein/Aus. Bei Räumen und Zonen bedeutet `true`, dass mindestens eine Leuchte eingeschaltet ist                     |
| `allOn`            |              | Nur Räume und Zonen: Alle Leuchten sind eingeschaltet                                                             |
| `brightness`       |       ✓      | Helligkeit in %. Werte > 0 schalten die Leuchte ein, 0 schaltet sie aus                                           |
| `colorTemperature` |       ✓      | Farbtemperatur in Kelvin                                                                                          |
| `xy`               |       ✓      | Farbe als CIE-xy-Koordinaten, z. B. `[0.4573, 0.41]`                                                              |
| `rgb`              |       ✓      | Farbe als Hex-Wert, z. B. `#FF8800`. Es wird nur die Farbe gesetzt; verwenden Sie `brightness` für die Helligkeit |
| `colorMode`        |              | Nur Leuchten: `ct` (Farbtemperatur) oder `xy` (Farbe)                                                             |
| `effect`           |       ✓      | Nur Leuchten: Effekt wie `candle` oder `fire`, `no_effect` beendet ihn. Mögliche Werte hängen von der Leuchte ab  |
| `alert`            |       ✓      | Lässt die Leuchte(n) einmal aufleuchten, um sie zu identifizieren                                                 |
| `unreach`          |              | Nur Leuchten: Die Leuchte ist von der Bridge nicht erreichbar                                                     |
| `activeScene`      |              | Nur Räume und Zonen: Name der aktiven Szene, leer wenn keine aktiv ist                                            |
| `command`          |       ✓      | Ändert mehrere Eigenschaften gleichzeitig, siehe unten                                                            |

Bei Räumen und Zonen meldet die Bridge Farbe, Farbtemperatur und Effekt nicht, daher zeigen diese Datenpunkte nur den letzten von ioBroker gesetzten Wert an.

#### Sensoren

| Zustand         | Beschreibbar | Beschreibung                                                                                                                                                                                                             |
| --------------- | :----------: | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `motion`        |              | Bewegung erkannt                                                                                                                                                                                                         |
| `motionEnabled` |       ✓      | Bewegungserkennung aktivieren/deaktivieren                                                                                                                                                                               |
| `temperature`   |              | Temperatur in °C                                                                                                                                                                                                         |
| `illuminance`   |              | Beleuchtungsstärke in Lux                                                                                                                                                                                                |
| `open`          |              | Kontaktsensor ist geöffnet                                                                                                                                                                                               |
| `tampered`      |              | Sensor wurde manipuliert                                                                                                                                                                                                 |
| `button<n>`     |              | Letztes Ereignis von Taste n: `initial_press`, `repeat`, `short_release`, `long_release`, `long_press`, `double_short_release`. Der Datenpunkt wird bei jedem Tastendruck aktualisiert, auch wenn der Wert gleich bleibt |
| `rotary`        |              | Schritte der letzten Drehung eines Drehreglers, negative Werte bedeuten gegen den Uhrzeigersinn                                                                                                                          |
| `battery`       |              | Akkustand in %                                                                                                                                                                                                           |
| `lowBattery`    |              | Batterie ist schwach                                                                                                                                                                                                     |
| `unreach`       |              | Gerät ist von der Bridge nicht erreichbar                                                                                                                                                                                |

### Befehle

Der Datenpunkt `command` einer Leuchte, eines Raums oder einer Zone akzeptiert ein JSON-Objekt, um mehrere Eigenschaften mit einer einzigen Anfrage zu ändern. Unterstützte Schlüssel sind `on`, `brightness`, `brightnessDelta`, `colorTemperature`, `xy`, `rgb`, `effect`, `alert`, `transition` (in Millisekunden) und, für Räume und Zonen, `scene`.

```javascript
// dim to 30 % with a warm white within 2 seconds
setState('philips-hue.0.lights.Desk.command', JSON.stringify({ brightness: 30, colorTemperature: 2700, transition: 2000 }));

// increase the brightness of a room by 10 %
setState('philips-hue.0.rooms.Living_room.command', JSON.stringify({ brightnessDelta: 10 }));

// activate a scene by name (or id) with a transition time of 3 seconds and 60 % brightness
setState('philips-hue.0.rooms.Living_room.command', JSON.stringify({ scene: 'Relax', transition: 3000, brightness: 60 }));
```

### Umstieg vom hue-Adapter

Dieser Adapter ist eine eigenständige Entwicklung und **nicht kompatibel** mit dem `hue`-Adapter aus dem ioBroker-Repository. Beide können parallel installiert werden:

- Die Objektstruktur ist unterschiedlich. Skripte, Visualisierungen, Aliase und Historien-Einstellungen müssen beim Umstieg angepasst werden.
- Die Helligkeit wird in % (`brightness`) angegeben, die Farbtemperatur in Kelvin (`colorTemperature`) und Farben als Hex-Wert (`rgb`) oder CIE-xy (`xy`).
  Die Hue API v2 unterstützt kein Hue/Saturation.
- Tastenereignisse werden als Text (z. B. `short_release`) statt als numerische Codes gemeldet.
- CLIP-Software-Sensoren werden von der Hue API v2 nicht unterstützt. Automatisierungen der Hue-App können stattdessen unter `automations` aktiviert und deaktiviert werden.
- Jede Adapter-Instanz muss separat mit der Bridge gekoppelt werden, sodass jede Instanz einen eigenen Anwendungsschlüssel besitzt.

## Entwicklung

Siehe [DEVELOPMENT.md](/#/docs/adapterref/iobroker.philips-hue/DEVELOPMENT.md).

## Changelog
### 0.2.0 (2026-12-09)
- (Exc3pt10n) **Breaking:** object ids only contain ASCII characters, umlauts are transliterated (e.g. `Küche` → `Kueche`). Existing objects with other characters get a new id, update your scripts and visualizations
- (Exc3pt10n) **Breaking:** the state `reachable` is replaced by `unreach` (role `indicator.maintenance.unreach`, `true` if the device is not reachable)

### 0.1.2 (2026-12-07)
- (Exc3pt10n) Security update of a dependency (cross-spawn)

### 0.1.1 (2026-11-26)
- (Exc3pt10n) Contact e-mail address of the author added

### 0.1.0 (2026-11-26)
- (Exc3pt10n) Initial release: Philips Hue adapter based on the Hue API v2 with event stream

## License
MIT License, see [LICENSE](https://github.com/Exc3pt10n/ioBroker.philips-hue/blob/main/LICENSE).

Copyright (c) 2026 Exc3pt10n <kontakt@jansesoft.de>

Philips and Hue are trademarks of Signify. This project is not affiliated with or endorsed by Signify.