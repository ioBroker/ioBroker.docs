---
chapters: {"pages":{"en/adapterref/iobroker.tibberlink/README.md":{"title":{"en":"ioBroker.tibberlink"},"content":"en/adapterref/iobroker.tibberlink/README.md"},"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md":{"title":{"en":"Calculator Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/CalculatorConfiguration.md"},"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md":{"title":{"en":"Graph Output Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/GraphOutput.md"},"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md":{"title":{"en":"Vehicles & Chargers Configuration"},"content":"en/adapterref/iobroker.tibberlink/docu/VehiclesAndChargers.md"},"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md":{"title":{"en":"Direct local poll of Pulse data"},"content":"en/adapterref/iobroker.tibberlink/docu/LocalPulse.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md"},"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md":{"title":{"en":"no title"},"content":"en/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md"},"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md":{"title":{"en":"Tibber Data API — research notes"},"content":"en/adapterref/iobroker.tibberlink/info/TibberDataAPI.md"},"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md":{"title":{"en":"Tibber Pulse — supported meter modes"},"content":"en/adapterref/iobroker.tibberlink/info/PulseMeterModes.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tibberlink/docu/GraphOutput.md
title: Konfiguration der Grafikausgabe
hash: LxrjfpdejFhQW5yg6HW6V2g21AU0MvQMI9YTinYGHvo=
---
# Konfiguration der Grafikausgabe

_Teil der [ioBroker.tibberlink-Dokumentation](/#/adapters/tibberlink) ._

Der Adapter kann Preisverläufe und Ergebnisse des Rechners visualisieren. Der integrierte Weg ist eine JSON-Vorlage, die vom [FlexCharts](https://github.com/MyHomeMyData/ioBroker.flexcharts)-Adapter gerendert wird. Die Kanäle des Rechners schreiben außerdem `OutputJSON` (und `OutputJSON2` für den intelligenten Batteriepuffer) mit dem geplanten Ein-/Aus-Zeitplan. Diese können Sie in eigenen Skripten oder Visualisierungen verwenden.

## FlexCharts mit einer JSON-Vorlage

Installieren Sie den FlexCharts-Adapter separat. TibberLink schreibt die gerenderte Vorlage in `Homes.<homeId>.PricesTotal.jsonFlexCharts`:

<img src="jsonFlexChartsState.png" width="938" alt="jsonFlexCharts State">

Öffnen Sie sie in FlexCharts, zum Beispiel:

```
http://[YOUR IP of FLEXCHARTS]:8082/flexcharts/echarts.html?source=state&id=tibberlink.0.Homes.[TIBBER-HOME-ID].PricesTotal.jsonFlexCharts
```

Um die Anzeige automatisch per SSE zu aktualisieren, fügen Sie `&sse=30` hinzu (FlexCharts 0.7.0 oder neuer). Details finden Sie in der [FlexCharts-Dokumentation](https://github.com/MyHomeMyData/ioBroker.flexcharts).

Die Vorlage wird in den Graph-Einstellungen des Adapters bearbeitet (JSON5: Kommentare und abschließende Kommas sind erlaubt). Beispielvorlagen: [TemplateFlexChart01.md](/#/docs/adapterref/iobroker.tibberlink/docu/TemplateFlexChart01.md), [TemplateFlexChart02.md](/#/docs/adapterref/iobroker.tibberlink/docu/TemplateFlexChart02.md).

Zur Laufzeit werden nur diese Platzhalter ersetzt:

- `%%seriesData%%` — Zeitreihendaten der Preise
- `%%CalcChannelsData%%` — markiert Bereiche für Rechnerkanäle, bei denen die Graph-Ausgabe aktiviert ist

Alles Übrige ist [Apache ECharts](https://echarts.apache.org/examples/en/index.html)-Konfiguration. Um die Rohdaten ohne eine vollständige Vorlage zu prüfen, verwenden Sie `%%seriesData%%\n\n%%CalcChannelsData%%`.

Die optionalen Einstellungen **Stunden Vergangenheit** und **Stunden Zukunft** (Standardwerte: 24 Vergangenheit, 36 Zukunft) begrenzen den im Graph angezeigten Zeitbereich.

## FlexCharts mit eigenem JavaScript

Für mehrere Diagramme oder ein vollständig individuelles Layout kombinieren Sie FlexCharts mit dem JavaScript-Adapter. Siehe die [FlexCharts-Diskussion](https://github.com/MyHomeMyData/ioBroker.flexcharts/discussions/67).