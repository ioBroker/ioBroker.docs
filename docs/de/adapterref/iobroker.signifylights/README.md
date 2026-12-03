---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.signifylights/README.md
title: ioBroker.signifylights
hash: BLD36+xffcAa7/aAxFzGX6SvyBx1hI5g1Mo2nQ4JAfk=
---
![Logo](../../../en/adapterref/iobroker.signifylights/admin/signifylights.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.signifylights.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.signifylights.svg)
![Anzahl der Installationen](https://iobroker.live/badges/signifylights-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/signifylights-stable.svg)
![NPM](https://nodei.co/npm/iobroker.signifylights.png?downloads=true)
![Testen und Release](https://github.com/disaster123/ioBroker.signifylights/workflows/Test%20and%20Release/badge.svg)

# ioBroker.signifylights

## Signifylights-Adapter für ioBroker

Signify Lights Adapter für alle Arten von Signify WLAN-Leuchten wie WIZ, Philips WLAN und viele mehr...

Fragen und Diskussionen dazu finden Sie hier: <https://forum.iobroker.net/topic/69656/test-adapter-signifylights>

### HAFTUNGSAUSSCHLUSS

Dieses Projekt steht in keiner Verbindung zu WIZ, Signify oder Philips und wird weder von diesen Unternehmen finanziert noch ist es in irgendeiner Weise mit ihnen verbunden. Alle Marken- und Produktnamen sind Marken oder eingetragene Marken ihrer jeweiligen Inhaber. Die Nennung eines Unternehmens- oder Produktnamens stellt keine Empfehlung oder Befürwortung dieses Unternehmens oder Produkts unter Ausschluss anderer dar.

## UDP-Antwortdiagnose

Ablehnungen durch das Gerät (einschließlich `-32602` für ungültige Parameter, `-32605` für Sicherheitsfehler und `success: false`) beenden die Wiederholungen nur für eine zugeordnete Anfrage. Sie markieren die Lampe nicht als offline und bestätigen den angeforderten Schreibvorgang nicht. Die Protokolle enthalten die Quell-IP/den Quell-Port, die bekannte Methode, den Fehlercode und eine standardisierte Fehlerbeschreibung. Beliebige Fehlermeldungen und Nutzdaten des Geräts werden weggelassen, da sie Zugangsdaten enthalten können. Sicherheitsfehler erfordern derzeit eine gesonderte Untersuchung; die Unterstützung für Authentifizierung/HMAC ist nicht Teil dieser Änderung.

Antworten ohne ID müssen normalerweise einer eindeutigen ausstehenden Anfrage mit derselben Quell-IP, demselben Port und derselben Methode zugeordnet werden. Gleichzeitig laufende, mehrdeutige Anfragen bleiben erhalten und sind (mit Ausnahme von getPilot-Snapshots) bis zu ihrem Verlassen der Warteschlange nicht für die Zuordnung ohne ID geeignet. Explizite IDs haben Vorrang; die veraltete Anfrage-ID `0` für getPilot bleibt nur dann ein Platzhalter, wenn keine exakte ID passt. Andere Abweichungen bei expliziten IDs schließen eine Anfrage nie ab.

Ein erfolgreicher getPilot-Snapshot kann alle gleichwertigen ausstehenden Abfragen mit der ID `0` erfüllen und die Lesezustände nur einmal aktualisieren. Ein Snapshot ohne ID lässt alle Abfragen mit einer ID ungleich null ausstehend, wenn Platzhalter-Abfragen vorhanden sind. Ablehnungen erfordern weiterhin eine eindeutige Zuordnung. Aufeinanderfolgende Anfragen ohne ID und schnelles Abfragen haben keine Wartezeit, auch nicht nach Ablehnungen oder ausgeschöpften Wiederholungen. Verzögerte oder doppelt eingegangene Antworten ohne ID lassen sich nicht von neuen Antworten auf eine spätere Anfrage mit identischen Metadaten unterscheiden; diese grundsätzliche Einschränkung gilt auch nach Wiederholungen und nach Neustarts des Adapters.

Datenverkehr von der erwarteten Quell-IP/dem erwarteten Quell-Port belegt die Erreichbarkeit des Endpunkts für ausstehende Anfragen an diesen Endpunkt, getrennt von der methodenspezifischen Empfangsverfolgung. Eine Antwort auf eine Methode belegt keine Zuordnung zu anderen, nicht zusammenhängenden Methoden; deren Ausschöpfung markiert ein Gerät jedoch nicht als offline, nachdem Datenverkehr empfangen wurde. Fehlerhafter Datenverkehr gilt ebenfalls als Nachweis der Erreichbarkeit, nicht als erfolgreiche Antwort. Unerwartete Quell-Ports werden ignoriert, ohne die Erreichbarkeit zu aktualisieren (bekannte Protokollports 38899/38900 sowie ausdrücklich ausstehende Ziele werden akzeptiert). Bei tatsächlicher Stille bleibt das bestehende Verhalten für Wiederholungen und Offline-Status erhalten.

## Changelog
### 1.0.2 (2026-09-13)
- (disaster123) Hue changes now preserve the current saturation and brightness.
- (disaster123) Corrected configuration defaults and improved handling of missing device states.
- (disaster123) Replaced the UUID dependency with Node.js built-in UUID generation.
- (disaster123) Updated development tools and made type checks and regression tests mandatory in CI.

### 1.0.1 (2026-09-12)
- (iobroker-bot) Adapter requires node.js >= 22 now.
- (iobroker-bot) Adapter requires js-controller >= 6.0.11 now.

### 1.0.0 (2025-04-27)
* signifylights is now stable
* replaced the old device specific code with generic code
  to automatically support new devices without the need to get added

### 0.4.5 (2025-04-21)
* fix minimum deps

### 0.4.4 (2025-04-21)
* fix minimum deps

## License
MIT License

Copyright (c) 2025-2026 disaster123 <stefan-iobroker@prie.be>

originally developed by Copyright (c) 2022 nxtstep <privat@konzeptplus.net>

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