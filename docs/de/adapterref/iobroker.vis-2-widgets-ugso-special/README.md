---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.vis-2-widgets-ugso-special/README.md
title: ioBroker.vis-2-widgets-ugso-special
hash: fDs5ZbLHKL34AytM5IGv228+c/9tRV16ohJvzIJvJFo=
---
# ioBroker.vis-2-widgets-ugso-special

UGSo Special fügt ioBroker VIS 2 animierte SVG-Linien und Summierknoten hinzu. [Deutsche Dokumentation](doc/de/README.md)

## Anforderungen

Node.js 22 oder neuer und ioBroker VIS 2.

## Installation

Installieren Sie **UGSo Special** über die offizielle ioBroker-Admin-Seite **Adapter**, sobald das Paket in dem von Ihnen gewählten Repository verfügbar ist. Installieren Sie nicht von GitHub oder über eine benutzerdefinierte URL. Das npm-Paket heißt `iobroker.vis-2-widgets-ugso-special`. Bei einer bestehenden Installation exportieren Sie Ihr VIS-2-Projekt, bevor Sie das Paket wechseln. Installieren Sie das neue Paket, starten Sie VIS 2 neu und prüfen Sie das Projekt, bevor Sie das alte Paket entfernen. Widget-Template-IDs und der interne Federation-Name bleiben für bestehende Projekte erhalten.

Nach der Installation öffnen Sie **UGSo Special** in der Widget-Palette von VIS 2. Die verfügbaren Versionen finden Sie auf der [Release-Seite](https://github.com/rockbaer2007/ioBroker.vis-2-widgets-ugso-special/releases).

## Widgets

Der Widget-Editor und die Laufzeittexte unterstützen alle elf ioBroker-Sprachen: Englisch, Deutsch, Spanisch, Französisch, Italienisch, Niederländisch, Polnisch, Portugiesisch, Russisch, Ukrainisch und Vereinfachtes Chinesisch. VIS 2 wählt die aktuelle Sprache aus; nicht unterstützte Sprachen greifen auf Englisch zurück. Die zusätzlichen Übersetzungen sind KI-gestützt, und eine Prüfung durch Personen mit entsprechender Muttersprache ist willkommen.

- **SVG-Line** liest einen ioBroker-Datenpunkt aus und zeichnet eine gerade, rechtwinklige oder über Wegpunkte geführte Route. Konfigurieren Sie die Pfeilspitzen, Farben, Strichlängen und die Zykluszeit. Ein positiver Wert animiert vorwärts, ein negativer Wert kehrt die Richtung um, und null hält die Animation an. Die Geschwindigkeit kann fest vorgegeben oder proportional zum absoluten Eingabewert sein.
- **SVG LineBox** ist ein kreisförmiger Knoten. Wählen Sie bis zu vier Eingangslinien und zwei Ausgangslinien aus. Der Knoten summiert die Eingabewerte und einen optionalen Korrekturdatenpunkt und gibt die Summe an die Ausgangslinien weiter. Außerdem kann er die Summe in der VIS-Laufzeit in einen bestehenden, beschreibbaren numerischen Datenpunkt unter `0_userdata.0` schreiben. Fehlt ein ausgewählter Eingang, bleibt die Summe blockiert, bis dieser verfügbar ist.

Ziehen Sie im Editor einen gelben Endpunkt-Griff, um eine Linie an einem Knoten oder einer anderen Linie einrasten zu lassen. Eine Linie mit Pfeilspitze kann diesen Endpunkt nicht zum visuellen Andocken verwenden. Die Auswahl der Ein- und Ausgänge der LineBox steuert das Wertrouting unabhängig vom Andocken.

Anleitungen für Entwickler und zur Veröffentlichung: [DEVELOPMENT.md](DEVELOPMENT.md).

## Changelog

<!-- Add the next release notes below this marker. -->
### 0.1.40 (2026-11-29)

- Declare Node.js 22 or newer in the package metadata.
- Move developer and release instructions into separate English and German documents.
- Use a stable controller for CI; 0.1.39 remained unpublished after its test fixture failed with a development controller.
- Preserve widget code, configuration and existing VIS projects.

### 0.1.38 (2026-11-25)

- Correct shared ESLint dependencies, release plugins and editor schema matching.
- Add a seven-day npm update cooldown, protect Node type major versions and stagger Dependabot checks.
- Preserve existing widget settings and VIS projects; keep dependency merges manually reviewed.

### 0.1.37 (2026-11-24)

- Adopt the shared ioBroker ESLint/Prettier configuration and release-script with its ioBroker plugin.
- Add monthly Dependabot checks, editor JSON schemas and compatible dependency ranges.
- Preserve widget templates, stored configuration and existing VIS projects.

### 0.1.36

- Add all nine previously missing widget language files in both source and build output, addressing checker W5603.
- Verify all eleven languages, 56 identical keys per dictionary and real browser language loading.
- Preserve existing widget IDs, settings and project data.

### 0.1.35

- Add complete German and English labels, options, help texts and runtime tooltips through VIS 2 i18n, with English fallback.
- Move German documentation to `doc/de`, remove GitHub installation instructions and document installation through Admin.
- Keep widget IDs, stored configuration keys, option values and existing projects compatible.
- Add translation, project compatibility and object export checks.

### 0.1.34

- Complete all eleven catalogue changelog languages and remove duplicate/unpublished news entries.
- Add linting and ioBroker package validation to CI; use the official deployment action with trusted publishing.
- Declare the React runtime dependencies explicitly. Widget IDs, configuration and VIS projects are unchanged.

Older entries: CHANGELOG_OLD.md.

## License

MIT License. See [LICENSE](LICENSE).

Copyright (c) 2026 UGSo-Software <rockbaer2007@live.de>