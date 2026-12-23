---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.wastemanager/README.md
title: ioBroker-Abfallmanager
hash: RuDG4BXfD4F/A+i6E7Yr2gFmZzqLJLWSSw1AXuaddgo=
---
# ioBroker Abfallmanager

[Englische Migrationsanleitung](docs/en/README.md) · [Deutsch](docs/de/README.md)

Der Abfallmanager verarbeitet lokale Abfuhrkalender. Er kombiniert iCalendar-Dateien (ICS) mit manuellen Einträgen und stellt Abholtermine und Anzeigezustände in ioBroker bereit. Er benötigt keine herstellerspezifische Hardware.

## Voraussetzungen und Installation

Der Adapter benötigt Node.js 22.19.0 oder neuer, js-controller 7.0.7 oder neuer und Admin 8.0.0 oder neuer. Das optionale Widget benötigt VIS 2. Das Paket enthält die gebauten Admin-Komponenten und deren Module-Federation-Manifest.

Installieren Sie das veröffentlichte Paket über npm. Die Aufnahme in ioBroker Latest steht noch aus.

```sh
iobroker url iobroker.wastemanager
```

Der bestehende [iobroker.abfallmanager 0.21.7](https://www.npmjs.com/package/iobroker.abfallmanager/v/0.21.7) bleibt verfügbar. Für den Wechsel zum neuen Namen ist eine neue Instanz und eine explizite Migration erforderlich. Folgen Sie [der Migrationsanleitung](docs/en/README.md), um Termine, Einstellungen und VIS-2-Projekte zu übernehmen. Entfernen Sie die alte Instanz nicht.

## Abfallarten und Abholtermine konfigurieren

1. Konfigurieren Sie unter **Abfallarten** für jede Art die ID, den Namen, die durch Kommas getrennten Zuordnungsschlüsselwörter, die Farbe und den Aktivierungsstatus. Die integrierten Arten sind Restmüll, Wertstoffe, Biomüll und Papier. Restmüll und Wertstoffe sind standardmäßig aktiviert.
2. Wählen Sie unter **Allgemein / ICS** eine ICS-Datei aus und prüfen Sie die Vorschau. Exakte Duplikate werden übersprungen. Abholungen für dieselbe Tonne am selben Tag oder geänderte Abholungen mit derselben UID können eine Entscheidung erfordern. Ersetzen, überspringen oder ergänzen Sie den eingehenden Eintrag und wenden Sie optional dieselbe Entscheidung auf die übrigen Konflikte an. Bestätigen Sie den Import, um die Einträge dem Entwurf hinzuzufügen. Anschließend können Sie weitere Dateien importieren.
3. Unter **Termine / Korrekturen** prüfen Sie importierte und manuelle Einträge in einer einzigen chronologischen Liste mit 25 Einträgen pro Seite. Fügen Sie einzelne Abholungen hinzu, bearbeiten, verschieben oder löschen Sie sie. Bestehende manuelle Absagen und Terminverschiebungen bleiben sichtbar und werden bei der Berechnung des Kalenders wirksam.
4. Wählen Sie in Admin **Speichern** oder **Speichern und schließen**, um den Entwurf dauerhaft zu sichern.

Der ICS-Importer akzeptiert einzelne `VEVENT`-Einträge, ganztägige und zeitgebundene `DTSTART`-Werte, gefaltete Zeilen und escapierten Text. Der Datumsteil von `DTSTART` bestimmt den Abholtag. Exportieren Sie wiederkehrende Termine vor dem Import als einzelne Vorkommen, da der Importer `RRULE` ablehnt. Die Grenze pro Datei beträgt 5 MB.

## Abgelaufene Abholungen entfernen

Die automatische Bereinigung läuft beim Start und beim ersten Minutentakt nach einem Wechsel des lokalen Datums. Sie entfernt abgelaufene ICS- und manuelle Einträge dauerhaft und lässt andere Einstellungen unverändert. Die Standardaufbewahrung beträgt einen Tag, sodass eine Abholung am Folgetag entfernt wird. Der Wert 0 entfernt sie am Abholtag selbst, 7 entfernt sie sieben Kalendertage später. Sie können eine Aufbewahrungsdauer von 0 bis 365 Tagen festlegen oder die automatische Bereinigung deaktivieren. Setzen Sie `cleanup.trigger` auf `true`, um die Bereinigung sofort auszuführen, auch wenn die automatische Bereinigung deaktiviert ist.

## Datenpunkte und VIS 2

Der Adapter stellt diese Datenpunkte unter `wastemanager.N` bereit, wobei `N` die Instanznummer ist.

| Staaten                                                               | Inhalt                                                                                          |
| --------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| `schedule.json`                                                       | Aufgelöster Terminplan aus importierten und manuellen Einträgen                                 |
| `next.date`, `next.daysLeft`, `next.types`                            | Nächster Abholtermin, Tage bis zur Abholung und fällige Abfallarten                             |
| `display.visible`, `display.types`, `display.json`, `display.count`   | Sichtbarkeit, Abfallarten, Widget-Daten und die Anzahl der angezeigten Tonnen                   |
| `bins.<id>.visible`, `bins.<id>.date`, `bins.<id>.image`              | Sichtbarkeit, nächster Termin und Bildpfad für jede konfigurierte Tonne                         |
| `status.imported`, `status.manual`, `status.warnings`, `status.error` | Anzahl der Import- und manuellen Einträge, Parser-Warnungen und Konfigurationsfehler beim Start |
| `cleanup.trigger`, `cleanup.lastRun`, `cleanup.lastRemoved`           | Steuerung der manuellen Bereinigung, letzter Lauf und Anzahl der entfernten Einträge            |

Das Sichtbarkeitsfenster bezieht sich auf den nächsten Abholtermin. Legen Sie unter **In VIS 2 anzeigen** fest, wie viele Tage im Voraus Tonnen angezeigt werden (0 bis 30, Standard 2), und die lokale Stunde, ab der sie am Abholtag ausgeblendet werden (0 bis 24, Standard 18).

Fügen Sie im VIS-2-Editor das native Widget **Abfallmanager** hinzu. Es liest `display.json` über die bestehende VIS-Verbindung. Wählen Sie die Instanz, Breite und Höhe der Tonnen, Abstand, Schatten, Beschriftungen, Schriftgröße und -farbe sowie die Anzeige, wenn keine Tonne fällig ist. Die vier transparenten Tonnenbilder erscheinen von links nach rechts in folgender Reihenfolge: Restmüll, Wertstoffe, Biomüll und Papier. Sichtbare Tonnen teilen sich eine Grundlinie, ausgeblendete Tonnen nehmen keinen Platz ein.

Die SVG-Grafik skaliert proportional innerhalb des VIS-Rahmens. Breite, Höhe und Abstand sind relative Maße. Passen Sie den Rahmen bei Bedarf im Editor an. Neue Widgets beginnen mit links/oben 0 %, Breite 60 % und Höhe 35 %. Bestehende Widgets behalten ihre Stile, einschließlich pixelbasierter Positionen und Abmessungen. Für betroffene Projekte, bei denen sich der Rahmen bei prozentualen Abmessungen verschiebt, siehe die separaten [Hinweise zur Kompatibilität mit VIS 2](compat/README.md) und den [Testbericht](TESTBERICHT.md).

[Entwicklung und Tests](DEVELOPMENT.md) · Frühere Versionen

## Changelog

### 0.21.10 (2026-12-16)

- Localize Admin, import and correction dialogs and VIS 2 in eleven languages. Keep calendar titles and configured names unchanged.
- Use English default bin IDs. Existing IDs and image URLs continue to work. See the [migration guide](docs/en/README.md).
- Repair existing state metadata, add channels and correct the write-only cleanup button. Report invalid IDs and use locale-independent keyword matching.
- Update dependencies, linting, type checks, documentation and CI while retaining Trusted Publishing.

### 0.21.9

- Require js-controller 7.0.7 or later.
- Complete repository metadata and responsive Admin settings.
- Use compact-mode timers and verify npm provenance in the release workflow.

### 0.21.8

- Rename the adapter, package, Admin and VIS-2 registration to `wastemanager`, without changing functionality or widget layout.
- Document migration with retained calendars, manual entries, settings and a rollback path; keep the old package available.

## License

Copyright (c) 2026 Andre Rudat <xbrrudi@gmx.de> and Abfallmanager contributors

[MIT](LICENSE)