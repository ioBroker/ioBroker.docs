---
chapters: {"pages":{"en/adapterref/iobroker.sdui/README.md":{"title":{"en":"ioBroker.sdui"},"content":"en/adapterref/iobroker.sdui/README.md"},"en/adapterref/iobroker.sdui/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sdui/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sdui/README.md
title: ioBroker.sdui
hash: Wbjmozd14RlInsWnlh0OPYl4270iRVkzGf3TgIy4OeU=
---
# ioBroker.sdui

Inoffizieller Community-Adapter für SDUI-Stundenpläne und Schulnachrichten in ioBroker, einschließlich zweier VIS-2-Widgets.

**Offizielle SDUI-Website:** <https://sdui.de/>

**Lizenz:** MIT

> Dies ist ein unabhängiges Community-Projekt. Es ist nicht mit SDUI verbunden und wird nicht von SDUI unterstützt.

## Merkmale

### Zeitplan

- Stundenplandaten von SDUI abrufen.
- Wöchentliche Stundenpläne von Montag bis Freitag anzeigen.
- Fächer, Lehrkräfte, Räume und Unterrichtszeiten anzeigen.
- Vertretungen und entfallene Unterrichtsstunden hervorheben.
- Fachfarben und das Erscheinungsbild des Stundenplans konfigurieren.
- Zwischen den verfügbaren Stundenplanwochen navigieren.
- Informationen zu Ferien abrufen, sofern SDUI diese bereitstellt.
- Stundenplandaten als ioBroker-Datenpunkte, HTML und JSON bereitstellen.

### Schulnachrichten

- Verfügbare SDUI-Schulnachrichten abrufen.
- Nachrichten in einem VIS-2-Dialog anzeigen.
- Eine Nachrichtenanzeige und die Anzahl ungelesener Nachrichten anzeigen.
- Einzelne Nachrichten als gelesen markieren.
- Alle Nachrichten als gelesen markieren.

Aktionen zum Lesestatus der Nachrichten wirken auf SDUI. Der Abruf des Stundenplans erfolgt nur lesend.

## VIS 2-Widgets

Der Adapter enthält ein Widget-Set mit dem Namen **SDUI Widgets**.

Zwei Widgets stehen zur Verfügung:

1. **Stundenplan (inventwo-Stil)**
   - Wöchentliche Stundenplananzeige
   - Konfigurierbares Erscheinungsbild

2. **SDUI-Logo mit Nachrichtendialog**
   - SDUI-Logo
   - Anzeige für ungelesene Nachrichten
   - Nachrichtendialog
   - Steuerelemente für den Lesestatus

Beide Widgets enthalten Vorschaubilder im VIS-2-Editor.

Ältere Widget-Pakete werden aus Kompatibilitätsgründen für bestehende VIS-2-Projekte beibehalten.

## Anforderungen

- Eine funktionierende ioBroker-Installation
- Eine unterstützte Node.js-Version
- VIS 2 für die enthaltenen Widgets
- Ein SDUI-Konto mit Zugriff auf Schuldaten
- Netzwerkverbindung zum SDUI-Dienst

Verfügbare Daten und Aktionen hängen von den Berechtigungen des SDUI-Kontos und der Konfiguration der Schule ab.

## Installation

Der Adapter wird auf npm veröffentlicht als `iobroker.sdui` Die

Die Installation über die ioBroker-Adapterliste wird verfügbar sein, sobald der Adapter in das offizielle ioBroker-Repository aufgenommen wurde.

Bis dahin ist der Adapter für erfahrene Anwender gedacht, die die Community-Version testen.

Sichern Sie Ihre ioBroker-Installation, bevor Sie einen Adapter aktualisieren.

## Konfiguration

Öffnen Sie die Einstellungen des SDUI-Adapters im ioBroker-Admin.

Die Konfiguration umfasst:

- **identifier**: SDUI-Anmeldekennung
- **password**: SDUI-Passwort
- **schoolSearch**: Sucheingabe für die Schule
- **slink**: Schulauswahl
- **userId**: Benutzerauswahl
- **intervalMinutes**: Abfrageintervall
- **daysPast**: Zeitraum für vergangene Stundenpläne
- **daysFuture**: Zeitraum für zukünftige Stundenpläne

Einige Einstellungen setzen möglicherweise eine aktive SDUI-Anmeldung oder eine Schulauswahl voraus, bevor Werte verfügbar werden.

Prüfen Sie nach dem Speichern der Konfiguration, ob sich der Adapter erfolgreich verbindet und Stundenplan- bzw. Nachrichtendatenpunkte anlegt.

Veröffentlichen Sie niemals Zugangsdaten, Authentifizierungstoken oder persönliche Schuldaten.

## ioBroker-Datenpunkte

Beispiele für die erste Adapterinstanz:

### Zeitplan

- `sdui.0.timetable.weekGrid.html`
- `sdui.0.timetable.weekGrid.json`
- `sdui.0.timetable.weekGrid.navigationHtml`

Weitere Datenpunkte zu Stundenplan, Vertretungen und Ferien können je nach SDUI-Antwort verfügbar sein.

### Nachrichten und Steuerelemente

- `sdui.0.news.items`
- `sdui.0.news.count`
- `sdui.0.news.unread`
- `sdui.0.news.markRead`
- `sdui.0.news.markAllRead`
- `sdui.0.control.refresh`

Verwenden Sie Steuerdatenpunkte ausschließlich für ihre dokumentierten Aktionen.

## JSON-Felder für den Stundenplan

Die vereinfachten JSON-Zustände für Stundenplan, Vertretung und Entfall verwenden die folgenden Feldnamen. Rohe JSON-Zustände haben eine andere Struktur:

| Feld     | Bedeutung         |
| -------- | ----------------- |
| `datum`  | Unterrichtsdatum  |
| `stunde` | Unterrichtsstunde |
| `beginn` | Startzeit         |
| `ende`   | Endzeit           |
| `fach`   | Fach              |
| `lehrer` | Lehrkraft         |
| `raum`   | Zimmer            |
| `status` | Unterrichtsstatus |

Diese deutschen Feldnamen bleiben aus Gründen der Abwärtskompatibilität mit bestehenden VIS-Views, Blockly-Skripten und JavaScript-Automatisierungen erhalten.

## Datenschutz und Sicherheit

Dieser Adapter verbindet sich mit SDUI unter Verwendung des konfigurierten Kontos.

- Halten Sie Ihre SDUI-Zugangsdaten geheim.
- Veröffentlichen Sie keine ioBroker-Backups oder Instanzkonfigurationen.
- Teilen Sie keine Screenshots, die Schülerdaten enthalten.
- Prüfen Sie die Regeln Ihrer Schule und die geltenden Datenschutzanforderungen, bevor Sie Schuldaten öffentlich anzeigen.
- Aktionen zum Lesestatus von Nachrichten können den Lesestatus ändern, der mit Ihrem SDUI-Konto verknüpft ist.

Dieses öffentliche Quellcode-Repository enthält keine echten Schülerdaten oder Zugangsdaten.

## Entwicklung

Hinweise für Entwickler finden Sie in [DEVELOPMENT.md](/#/docs/adapterref/iobroker.sdui/DEVELOPMENT.md).

## Changelog

### 0.6.31

- Removed temporary login and JWT diagnostics.
- Removed internal historical holiday diagnostics.
- Improved README formatting and development documentation.

### 0.6.30

- Added missing ioBroker release notes for version 0.6.29.
- Updated multilingual release notes for all supported languages.

### 0.6.29

- Updated configuration keys and state names to English.
- Preserved compatibility with existing subject color settings.
- Protected lesson states with custom configurations from automatic deletion.
- Updated existing object names without changing custom settings.
- Improved documentation, translations, and log messages.
- Added regression tests for object name updates.
- Improved automated validation and release preparation.

### 0.6.28

- Added the official ioBroker release script for automated future releases.

- Completed release note translations for all supported languages.

### 0.6.27

- Added missing release notes for version 0.6.26.

### 0.6.26

- Renamed adapter display title to "Sdui" in all supported languages.

### 0.6.25

- Updated Node.js and ioBroker compatibility requirements.
- Added admin translations for eleven languages.
- Improved responsive admin configuration.
- Updated repository metadata, documentation and CI workflow.

### 0.6.24

- Combined SDUI timetable and school news widgets for VIS 2.
- Added preview images for both widgets.
- Retained legacy widget compatibility.

## License

Copyright (c) 2026 helfi9999 helfi9999@gmail.com

MIT License. See [LICENSE](https://github.com/helfi9999/ioBroker.sdui/blob/main/LICENSE).