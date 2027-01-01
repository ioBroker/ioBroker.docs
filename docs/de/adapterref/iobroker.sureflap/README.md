---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sureflap/README.md
title: ioBroker.sureflap
hash: zt5obcvNEnwHPAOB4NBc6HXIu14hYGof6TUDmeQngcM=
---
![Stabile Version](https://iobroker.live/badges/sureflap-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.sureflap.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.sureflap.svg)
![Anzahl der Installationen (neueste)](https://iobroker.live/badges/sureflap-installed.svg)
![Testen und Veröffentlichen](https://github.com/Sickboy78/ioBroker.sureflap/workflows/Test%20and%20Release/badge.svg)
![NPM](https://nodei.co/npm/iobroker.sureflap.png?downloads=true)

<p align="center">
  <img src="admin/sureflap.png" />
</p>

# ioBroker.sureflap

## Adapter für smarte Haustiergeräte von Sure Petcare®

<p align="center">
  <img src="/admin/SureFlap_Pet_Door_Connect_Hub_Phone.png" />
</p>
<p align="center">
  <img src="/admin/Sure_Petcare_Surefeed_Feeder_Connect.png" />
  <img src="/admin/Sure_Petcare_Felaqua_Connect.png" />
</p>

## Konfiguration

Erforderlich: Fügen Sie auf der Adapterkonfigurationsseite Ihren Benutzernamen und Ihr Passwort von Ihrem Sure Petcare®-Konto hinzu.

Optional: JSON-Ereignisverlauf aktivieren oder deaktivieren und Anzahl der Einträge konfigurieren. Optional: Schwellenwerte für vollen und leeren Akku bei Verwendung von Akkus festlegen. Dies wirkt sich auf die Akkuprozentanzeige aus.

## Beschreibung

Der Adapter liefert Informationen über die Einstellungen und den Status Ihrer Haustierklappe, Katzenklappe, Ihres Futterautomaten oder Wasserspenders.

Es zeigt außerdem den Aufenthaltsort Ihrer Haustiere sowie deren Futter- und Wasseraufnahme (mit Futterautomat und/oder Wasserspender).

Es ermöglicht Ihnen, den Verriegelungsmodus und die Ausgangssperre Ihrer Haustürklappe zu steuern und den Aufenthaltsort Ihrer Haustiere festzulegen.

Der Adapter erfordert Node 20 oder neuer.

### Veränderbare Werte

Die folgenden Zustände können geändert werden und werden auf Ihrem Gerät bzw. in Ihrer Sure Petcare® App angezeigt.

| Zustand                                                               | Beschreibung                                                                                                             | zulässige Werte                                                                                       |
| --------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------- |
| HAUSHALTSNAME.HUBNAME.Steuerung.LED-Modus                             | Stellt die Helligkeit der Hub-LEDs ein.                                                                                  | **0** - aus<br> **1** - hoch<br> **4** - gedimmt                                                      |
| HAUSHALTSNAME.HUBNAME.GERÄTENAME.control.pets.HAUSTIERNAME.assigned   | ordnet das Haustier dem Gerät zu bzw. hebt die Zuordnung auf.                                                            | **wahr** oder **falsch**                                                                              |
| HAUSHALTSNAME.HUBNAME.FEUTENAME.control.close\_delay                  | Stellt die Schließverzögerung des Futterdeckels ein                                                                      | **0** - schnell<br> **4** - normal<br> **20** - langsam                                               |
| HAUSHALTSNAME.HUBNAME.FLAP\_NAME.control.curfew\_enabled              | Aktiviert oder deaktiviert die konfigurierte Ausgangssperre.                                                             | **wahr** oder **falsch**                                                                              |
| HAUSHALTSNAME.HUBNAME.FLAP\_NAME.control.current\_curfew              | setzt die aktuelle Ausgangssperre,<br> Unterstützt 1 (Haustierklappe) oder bis zu 4 (Katzenklappe) Ausgangssperrenzeiten | **\[{"enabled":true\|false, "lock\_time":"xx:xx", "unlock\_time":"xx:xx"}, ...]**                     |
| HAUSHALTSNAME.NUMMERNNAME.KLAPPENNAME.Steuerung.Sperrmodus            | legt den Sperrmodus fest                                                                                                 | **0** - offen<br> **1** - Verriegeln<br> **2** - Sperre<br> **3** - geschlossen (ein- und ausriegeln) |
| HAUSHALTSNAME.HUBNAME.FLÜGELNAME.Steuerung.Haustiere.HAUSTIERNAME.Typ | Legt den Haustiertyp für das zugewiesene Haustier und die Klappe fest.                                                   | **2** - Haustier im Freien<br> **3** - Haustier für die Wohnungshaltung                               |
| HAUSHALTSNAME.Haustiere.HAUSTIERNAME.innen                            | Legt fest, ob sich Ihr Haustier im Inneren befindet                                                                      | **wahr** oder **falsch**                                                                              |

### Struktur

Der Adapter erzeugt die folgende hierarchische Struktur:

Adapter<br>
├ HOUSEHOLD\_NAME<br>
│ ├ HUB\_NAME<br>
│ │ ├ offline<br>
│ │ ├ online<br>
│ │ ├ serial\_number<br>
│ │ ├ signal<br>
│ │ │ ├ device\_rssi<br>
│ │ │ └ hub\_rssi<br>
│ │ ├ version<br>
│ │ │ ├ firmware<br>
│ │ │ └ hardware<br>
│ │ ├ control<br>
│ │ │ └ led\_mode<br>
│ │ ├ FELAQUA\_NAME<br>
│ │ │ ├ battery<br>
│ │ │ ├ battery\_percentage<br>
│ │ │ ├ offline<br>
│ │ │ ├ online<br>
│ │ │ ├ serial\_number<br>
│ │ │ ├ signal<br>
│ │ │ │ ├ device\_rssi<br>
│ │ │ │ └ hub\_rssi<br>
│ │ │ ├ version<br>
│ │ │ │ ├ firmware<br>
│ │ │ │ └ hardware<br>
│ │ │ ├ water<br>
│ │ │ │ ├ fill\_percent<br>
│ │ │ │ ├ last\_filled\_at<br>
│ │ │ │ └ weight<br>
│ │ │ └ control<br>
│ │ │     └ pets<br>
│ │ │        └ PET\_NAME<br>
│ │ │           └ assigned<br>
│ │ ├ FEEDER\_NAME<br>
│ │ │ ├ battery<br>
│ │ │ ├ battery\_percentage<br>
│ │ │ ├ offline<br>
│ │ │ ├ online<br>
│ │ │ ├ serial\_number<br>
│ │ │ ├ signal<br>
│ │ │ │ ├ device\_rssi<br>
│ │ │ │ └ hub\_rssi<br>
│ │ │ ├ version<br>
│ │ │ │ ├ firmware<br>
│ │ │ │ └ hardware<br>
│ │ │ ├ bowls<br>
│ │ │ │ └ 0..1<br>
│ │ │ │     ├ fill\_percent<br>
│ │ │ │     ├ food\_type<br>
│ │ │ │     ├ last\_filled\_at<br>
│ │ │ │     ├ Last\_zeroed\_at<br>
│ │ │ │     ├ target<br>
│ │ │ │     └ weight<br>
│ │ │ └ control<br>
│ │ │     ├ pets<br>
│ │ │     │ └ PET\_NAME<br>
│ │ │     │     └ assigned<br>
│ │ │     └ close\_delay<br>
│ │ └ FLAP\_NAME<br>
│ │     ├ battery<br>
│ │     ├ battery\_percentage<br>
│ │     ├ curfew\_active<br>
│ │     ├ last\_enabled\_curfew<br>
│ │     ├ offline<br>
│ │     ├ online<br>
│ │     ├ serial\_number<br>
│ │     ├ control<br>
│ │     │ ├ pets<br>
│ │     │ │ └ PET\_NAME<br>
│ │     │ │     ├ assigned<br>
│ │     │ │     └ type<br>
│ │     │ ├ curfew\_enabled<br>
│ │     │ ├ current\_curfew<br>
│ │     │ └ lockmode<br>
│ │     ├ signal<br>
│ │     │ ├ device\_rssi<br>
│ │     │ └ hub\_rssi<br>
│ │     └ version<br>
│ │        ├ firmware<br>
│ │        └ hardware<br>
│ ├ history<br>
│ │ └ json<br>
│ │     └ 0..24<br>
│ └ pets<br>
│     └ PET\_NAME<br>
│        ├ inside<br>
│        ├ name<br>
│        ├ since<br>
│        ├ food<br>
│        │ ├ last\_time\_eaten<br>
│        │ ├ time\_spent<br>
│        │ ├ times\_eaten<br>
│        │ └ dry..wet<br>
│        │     └ weight<br>
│        ├ movement<br>
│        │ ├ last\_direction<br>
│        │ ├ last\_flap<br>
│        │ ├ last\_flap\_id<br>
│        │ ├ last\_time<br>
│        │ ├ time\_spent\_outside\_<br>
│        │ └ times\_outside<br>
│        └ water<br>
│           ├ last\_time\_drunk<br>
│           ├ time\_spent<br>
│           ├ times\_drunk<br>
│           └ weight<br>
└ info<br>
&#x20;   ├ all\_devices\_online<br>
&#x20;   ├ connection<br>
&#x20;   ├ last\_update<br>
&#x20;   ├ offline\_devices<br>
&#x20;   ├ some\_devices\_offline<br>
&#x20;   └ version<br>

## Anmerkungen

SureFlap®, Sure Petcare® und Felaqua® sind eingetragene Warenzeichen der [SureFlap Ltd.](https://www.surepetcare.com/)

Die Bilder der SureFlap®-Geräte werden von [Sure Petcare®](https://www.surepetcare.com/en-us/press) kostenlos zur Verfügung gestellt.

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->

### 3.5.0 (2026-12-29)

* (Sickboy78) dependency updates
* (Sickboy78) added offline state to devices and info.some_devices_offline

### 3.4.4 (2026-09-22)

* (Sickboy78) dependency updates
* (Sickboy78) reduce log messages
* (Sickboy78) add node.js 26 to test matrix

### 3.4.3 (2026-08-29)

* (Sickboy78) dependency updates
* (copilot) Adapter requires node.js >= 22 now
* (Sickboy78) code refactoring
* (Sickboy78) added unit tests

### 3.4.2 (2026-01-09)

* (Sickboy78) dependency updates
* (Sickboy78) add AlCalzone's Release Script

### 3.4.1 (2025-10-22)

* (Sickboy78) dependency updates
* (Sickboy78) migration to npm trusted publishing

## License

MIT License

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

Copyright (c) 2025-2026 Sickboy78 <asmoday_666@gmx.de>