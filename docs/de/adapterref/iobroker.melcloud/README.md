---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.melcloud/README.md
title: ioBroker.melcloud
hash: ZH5ltYsweKye0xlK9XSDFTCtKJhG1OxCiJIiUb+cOwU=
---
![Logo](../../../en/adapterref/iobroker.melcloud/admin/melcloud.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.melcloud.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.melcloud.svg)
![Anzahl der Installationen (neueste)](https://iobroker.live/badges/melcloud-installed.svg)
![Anzahl der Installationen (stabil)](https://iobroker.live/badges/melcloud-stable.svg)
![Bekannte Schwachstellen](https://snyk.io/test/github/Black-Thunder/ioBroker.melcloud/badge.svg)
![NPM](https://nodei.co/npm/iobroker.melcloud.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/Black-Thunder/ioBroker.melcloud/actions/workflows/test-and-release.yml/badge.svg)
![Reviewdog](https://github.com/Black-Thunder/ioBroker.melcloud/actions/workflows/code-quality.yml/badge.svg)

_Icon erstellt von [Freepik](https://www.flaticon.com/authors/freepik) ( [www.flaticon.com)](https://www.flaticon.com/")_

# ioBroker.melcloud

## melcloud-Adapter für ioBroker

Dieser Adapter integriert Mitsubishi Electric-Geräte über MELCloud ( <https://www.melcloud.com/> ) in ioBroker.

Dokumentation:

- [Englische Beschreibung](https://github.com/Black-Thunder/ioBroker.melcloud/tree/master/docs/en/melcloud.md)
- [Deutsche Beschreibung](https://github.com/Black-Thunder/ioBroker.melcloud/tree/master/docs/de/melcloud.md)

Diskussion:

- [ioBroker-Forum](https://forum.iobroker.net/topic/40705/)

## Systemzustand

Bei kompatiblen Admin-Versionen fragt **Systemzustand** von jeder laufenden Instanz `getHealth` ab.
Der Adapter antwortet mit lokalen Informationen, ohne MELCloud zu kontaktieren. Wenn keine Befunde vorliegen, gibt er eine leere Liste zurück.

| Überprüfen                | Was zu tun                                                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `credentialsUnavailable`  | Wählen Sie eine gültige Anmeldeinformation aus oder geben Sie die fehlende E-Mail-Adresse und das fehlende Passwort in den Instanzeinstellungen an.     |
| `loginRejected`           | MELCloud hat die Anmeldung abgelehnt. Korrigieren Sie die Anmeldedaten und starten Sie die Instanz neu.                                                 |
| `accountLocked`           | Prüfen Sie die gespeicherten Anmeldedaten und warten Sie, bis die Kontosperre abgelaufen ist, bevor Sie es erneut versuchen.                            |
| `rateLimited`             | MELCloud begrenzt die Anfragen. Erhöhen Sie das Abfrageintervall und prüfen Sie Skripte auf häufige Befehle.                                            |
| `sessionFailed`           | Das Einrichten oder Erneuern der Sitzung schlägt wiederholt fehl. Prüfen Sie den Internetzugang und versuchen Sie, sich in der MELCloud-App anzumelden. |
| `deviceRefreshFailed`     | Geräteaktualisierungen schlagen wiederholt fehl. Prüfen Sie Ihre Geräte in der MELCloud-App und sehen Sie im Adapter-Log nach.                          |
| `tlsVerificationDisabled` | Deaktivieren Sie „SSL-Fehler ignorieren“. Prüfen Sie bei Bedarf die Systemzeit und die vertrauenswürdigen Zertifikate.                                  |

Warnungen zur Aktualisierung von Sitzung und Geräten erscheinen nach drei aufeinanderfolgenden Fehlern. Admin überwacht die Verbindung und die Verfügbarkeit der Geräte bereits.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### __WORK IN PROGRESS__
-->

### 4.1.0 (2026-12-26)

- (Black-Thunder) Added `getHealth` for MELCloud account, polling and TLS issues in Admin's system health check.
- (Black-Thunder) Isolate commands and credential subscriptions when MELCloud instances share a compact-mode process.
- (Black-Thunder) Retry transient login and polling failures with increasing delays, honor MELCloud rate limits and cancel pending requests on shutdown.
- (Black-Thunder) Acknowledge repeated controls, restore the last known device value on command failure and reset report buttons after each request.
- (Black-Thunder) Removed session keys, request and response bodies, personal names and raw errors from adapter logs.
- (Black-Thunder) Keep device objects until a device is missing from three consecutive valid, non-empty MELCloud inventories. Only remove the exact device and its children.

### 4.0.1 (2026-12-10)

- (Black-Thunder) Added a deviceUnreachable state for ioBroker device detection while retaining deviceOnline for existing scripts and visualizations.

### 4.0.0 (2026-08-26)

- (Black-Thunder) Adapter requires node.js >= 22, js-controller >=7.2.2 and admin >=7.9.0 now
- (Black-Thunder) Support for the central ioBroker credentials store was added, while legacy username/password configuration remains supported for backwards compatibility

### 3.0.4 (2026-04-10)

- (Black-Thunder) Retry and queue handling was added when device information is missing

### 3.0.3 (2026-01-21)

- (Black-Thunder) Setting ATW device zone operation modes was fixed
- (Black-Thunder) Dependencies were updated

## License

MIT License

Copyright (c) 2025-2026 Black-Thunder <glwars@aol.de>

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