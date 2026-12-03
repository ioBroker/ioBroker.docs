---
chapters: {"pages":{"en/adapterref/iobroker.tvprogram/README.md":{"title":{"en":"ioBroker.tvprogram"},"content":"en/adapterref/iobroker.tvprogram/README.md"},"en/adapterref/iobroker.tvprogram/docs/EXAMPLES.md":{"title":{"en":"Examples"},"content":"en/adapterref/iobroker.tvprogram/docs/EXAMPLES.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.tvprogram/README.md
title: ioBroker.tv-Programm
hash: TfuY3CUP5rKPaVVf/28RJnNs5hSP5inlaMVvuVMTIlY=
---
![Logo](../../../en/adapterref/iobroker.tvprogram/admin/tvprogram.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.tvprogram.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.tvprogram.svg)
![Anzahl der Installationen](https://iobroker.live/badges/tvprogram-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/tvprogram-stable.svg)
![NPM](https://nodei.co/npm/iobroker.tvprogram.png?downloads=true)
![Testen und Release](https://github.com/oweitman/ioBroker.tvprogram/workflows/Test%20and%20Release/badge.svg)

# ioBroker.tv-Programm

## `tvprogram` Adapter für ioBroker

Dieser Adapter lädt Fernsehprogrammdaten herunter und stellt sie den ioBroker VIS-Widgets zur Verfügung. Die Programmdaten werden als Dateien im Adapterspeicher gespeichert, anstatt in Datenpunkte kopiert zu werden.

## Inhaltsverzeichnis

- [Installation](#installation)
- [Adapterkonfiguration](#adapter-configuration)
  - [Programmquellen](#programme-sources)
  - [Alternative Kanallogos](#alternative-channel-logos)
- [Widgets](#widgets)
  - [Allgemeine Widget-Konfiguration](#common-widget-configuration)
  - [Zeitplan](#timetable)
  - [Favoriten](#favorites)
  - [TV-Steuerung](#tv-control)
  - [Suchen](#search)
- [Datenpunkte](#data-points)
- [`sendTo` Befehle](#sendto-commands)
- [Beispiele](#examples)
- [Merkmale](#features)
- [Geplante Arbeiten](#planned-work)
- [Änderungsprotokoll](#changelog)
- [Lizenz](#license)

## Installation

Installieren Sie den Adapter aus dem stabilen ioBroker-Repository. Verwenden Sie das Beta- oder das neueste Repository, um eine Entwicklungsversion zu testen.

Nach dem ersten Start warten Sie, bis der Adapter Programm- und Kanaldaten heruntergeladen hat, bevor Sie die Widgets konfigurieren.

## Adapterkonfiguration

Erstellen Sie für jede unabhängige Kanalauswahl, Favoritenliste und jedes Umschaltziel eine separate TV-Konfiguration. Jeder Fernseher erhält unterhalb der Adapterinstanz einen eigenen Datensatz. Der schreibgeschützte Geräteschlüssel wird vom konfigurierten TV-Namen abgeleitet. Er verwendet Kleinbuchstaben und Ziffern ohne Leerzeichen; deutsche Umlaute werden als „Umlaute“ geschrieben. `ae`, `oe` Und `ue`. Zum Beispiel, `Wohnzimmer Süd` wird `wohnzimmersued` Das Neuanordnen von Tabelleneinträgen ändert deren Geräteschlüssel nicht. TV-Namen müssen eindeutige Schlüssel erzeugen.

Beim Start synchronisiert der Adapter diese Geräte mit der Konfiguration. Fehlende TV-Geräte werden angelegt und überflüssige Geräte zusammen mit ihren Datenpunkten entfernt. Bei einem älteren Gerät…`tv1`, `tv2` Wenn der Schlüssel zum ersten Mal ersetzt wird, werden seine bestehenden Statuswerte auf den neuen Geräteschlüssel kopiert.

### Programmquellen

Wählen Sie die Programmquelle für jede TV-Konfiguration separat aus. Der Adapter unterstützt:

- **TV für alle**
- **IPTV-EPG.org**

Wählen Sie für IPTV-EPG.org das gewünschte Land in der entsprechenden TV-Zeile aus. Die tägliche Downloadzeit gilt für alle IPTV-EPG-Quellen und -Nutzungen. `HH:mm` Der Download startet mit einem stabilen, zufälligen Zeitversatz von bis zu 60 Minuten nach diesem Zeitpunkt. Dadurch werden die Anfragen von verschiedenen ioBroker-Installationen verteilt.

Beim Start prüft der Adapter, ob die konfigurierte Quelle nutzbare Kanal- und Programmdaten für den aktuellen Sendetag enthält. Fehlende Daten werden sofort heruntergeladen. Fehlgeschlagene Downloads werden nach einer Stunde wiederholt.

Sendungen zwischen Mitternacht und 04:59 Uhr gehören zum vorherigen Sendetag. Heruntergeladene Daten werden für jede Quelle und jedes Land separat gespeichert. Beim Umschalten eines Fernsehers auf eine andere Quelle wird der vorhandene Cache nicht gelöscht. Kanalauswahlen werden als Dateien im Adapter-Cache pro Fernseher und Quelle gespeichert. Die aktive Auswahl wird kopiert nach `channelfilter` Nach einem Quellenwechsel und bevor die Widgets ihren Neuladebefehl erhalten, bleiben die Programmdaten für heute und die vier vorangegangenen Kalendertage zwischengespeichert, selbst wenn eine spätere Antwort des Anbieters diese Tage nicht mehr enthält.

Satz `info.reset` Zu `true` Durch Drücken dieser Taste werden alle Quelldaten und gespeicherten Kanalauswahlen aus dem Adapter-Cache gelöscht. Der Adapter erkennt die Betätigung, löscht die aktiven TV-Auswahlen und lädt die konfigurierten Quellen sofort erneut herunter.

### Alternative Kanallogos

Stellen Sie die `optchnlogopath` Wenn Sie beispielsweise Quelllogos ersetzen möchten, verweisen Sie auf ein im Browser zugängliches Verzeichnis:

`http://192.1.2.3:8082/vis.0/icons/tvlogos/`

Verwenden Sie PNG-Dateinamen in Kleinbuchstaben, die auf der IPTV-EPG-Kanal-ID ohne das abschließende Ländersuffix basieren. `DasErste` ist ein Alias und verwendet immer `ard.png` Die

| Land        | Kanal-IDs                              | Logo-Dateinamen                      |
| ----------- | -------------------------------------- | ------------------------------------ |
| Deutschland | `DasErste.de`, `ZDF.de`, `RTL.de`      | `ard.png`, `zdf.png`, `rtl.png`      |
| Österreich  | `DasErste.at`, `ORF1.at`, `PULS4.at`   | `ard.png`, `orf1.png`, `puls4.png`   |
| Schweiz     | `DasErste.ch`, `SRF1.ch`, `ORFeins.ch` | `ard.png`, `srf1.png`, `orfeins.png` |

Für regionale IDs gilt dieselbe Regel: `ORF2Wien.at` wird `orf2wien.png`, Und `SRFzwei.ch` wird `srfzwei.png` Überprüfen Sie fehlgeschlagene Bildanfragen in den Entwicklertools des Browsers, falls ein Dateiname unklar ist.

Wann `optchnlogopath` Wenn die Widgets leer sind, verwenden sie Quelllogos. Die Kanalauswahl verwendet immer Quelllogos, damit die Kanäle erkennbar bleiben.

Beispiele für Einrichtung und Konvertierung finden Sie unter [den Logobeispielen des Alternativkanals](/#/docs/adapterref/iobroker.tvprogram/docs/EXAMPLES.md#alternative-channel-logos) .

## Widgets

Die Widgets benötigen einen modernen Browser wie Chrome, Firefox, Safari, Opera oder den auf Chromium basierenden Edge. Internet Explorer und ältere Edge-Versionen werden nicht unterstützt.

### Allgemeine Widget-Konfiguration

Wählen Sie einen beliebigen Datenpunkt des gewünschten Fernsehers aus, normalerweise dessen `cmd` Datenpunkt. Das Widget ermittelt die restlichen Datenpunkt-IDs automatisch.

Die gängigen Anzeigeoptionen steuern die Breite des Kanallogos, die Zeilenhöhe, die Programmbilder, die Schriftgrößen, die bevorzugte Farbe und die Abmessungen des Detaildialogs. Konfigurieren Sie eine explizite Vorder- und Hintergrundfarbe, wenn das Ansichtsdesign den Programmeinträgen nicht genügend Kontrast bietet.

Falls Widgets nach der Installation fehlen oder veraltet sind, führen Sie Folgendes aus:

`iobroker upload tvprogram`

Beispiele für die CSS-Anpassung von Widgets finden Sie unter [Widget-Styling](/#/docs/adapterref/iobroker.tvprogram/docs/EXAMPLES.md#widget-styling) .

### Zeitplan

Das Widget „Zeitplan“ zeigt Programme nach Kanal auf einer Zeitachse an. Es markiert die aktuelle Uhrzeit, unterstützt Zoom und Tagesnavigation und öffnet Programmdetails aus der vollständigen Programmübersicht.

Öffnen Sie die Kanalauswahl über das Widget-Menü. Klicken Sie auf eine Karte, um einen Kanal zu aktivieren oder zu deaktivieren. Aktive Kanäle werden zuerst angezeigt und behalten ihre benutzerdefinierte Reihenfolge bei. Ziehen Sie eine aktive Karte, um sie zu verschieben; auf Touchscreens halten Sie sie kurz gedrückt, bevor Sie sie ziehen. Die Suche findet Namen und Kanal-IDs in allen Kanälen, auch auf anderen Seiten. Mit der Sortierschaltfläche können Sie inaktive Kanäle nach Quellreihenfolge, A–Z und Z–A sortieren. Das Häkchen speichert die Änderungen, das Kreuz oder die Escape-Taste schließt das Fenster ohne Speichern. Die Schaltfläche oben rechts schaltet zwischen der konfigurierten Größe und dem Vollbildmodus um.

Der Bereich **„Andere Kanäle“** zeigt standardmäßig bis zu 100 Kanäle pro Seite an. Verwenden Sie die Schaltflächen „Erste Seite“, „Minus“ (vorherige Seite), „Plus“ (nächste Seite) und „Letzte Seite“ unterhalb der Überschrift zur Navigation. Die Anzeige zeigt die aktuelle Seite und die Gesamtseitenzahl an. Ausgewählte Kanäle bleiben in ihrem separaten Bereich sichtbar. Die Anzahl **der Kanäle pro Seite kann in der Kanalauswahl** festgelegt werden (`tvprogram_channelpagesize` In den Widget-Einstellungen kann die Seitengröße angepasst werden. Vorhandene Widgets verwenden standardmäßig den Wert 100, wenn diese Einstellung leer ist. Die Suche und die Änderung der Sortierreihenfolge führen zurück zur ersten Seite; die Suchergebnisse werden weiterhin mit derselben Seitengröße paginiert.

Logos behalten ihre Proportionen und sind innerhalb der konfigurierten Kanalbreite und Zeilenhöhe zentriert. Bilder werden nahe am sichtbaren Bereich geladen, mit bis zu vier gleichzeitigen Anfragen und einem Wiederholungsversuch. Die vertikale Scrollleiste ist ausgeblendet; eine schmale horizontale Scrollleiste bleibt unterhalb der Programmzeilen sichtbar.

Nach dem Laden des aktuellen Tages wartet das Widget mindestens zehn Sekunden und lädt die Daten der beiden folgenden Sendetage vor. Laufende Bild-Downloads können diesen Vorgang verzögern.

| Attribut                | Standard/Beispiel     | Beschreibung                                |
| ----------------------- | --------------------- | ------------------------------------------- |
| `tvprogram_oid`         | `tvprogram.0.tv1.cmd` | Datenpunkt, der zum Fernseher gehört        |
| `widthItem`             | `120`                 | Breite eines 30-Minuten-Segments in Pixeln  |
| `heightRow`             | `35`                  | Programmzeilenhöhe in Pixeln                |
| `channeliconwidth`      | `35`                  | Verfügbare Kanallogobreite in Pixeln        |
| `showpictures`          | ermöglicht            | Programmbilder anzeigen, sofern verfügbar   |
| `headerfontpercent`     | `125`                 | Schriftgröße der Zeitüberschrift in Prozent |
| `broadcastfontpercent`  | `75`                  | Schriftgröße des Programms in Prozent       |
| `highlightcolor`        | `yellow`              | Lieblings-Strähnchenfarbe                   |
| `markerpositionpercent` | `25`                  | Aktuelle Zeitmarkierungsposition            |
| `channelpagesize`       | `100`                 | Weitere Kanäle pro Seite im Selektor        |
| `dialogwidthpercent`    | `90`                  | Dialogbreite relativ zum Widget             |
| `dialogheightpercent`   | `90`                  | Dialoghöhe relativ zum Widget               |

### Favoriten

Das Favoriten-Widget listet anstehende Sendungen auf, deren Titel im TV-Menü angezeigt werden. `favorites` Datenpunkt. Die Ergebnisse sind nach Datum und Uhrzeit sortiert und werden jede Minute aktualisiert.

| Attribut                     | Standard/Beispiel     | Beschreibung                                  |
| ---------------------------- | --------------------- | --------------------------------------------- |
| `oid`                        | `tvprogram.0.tv1.cmd` | Datenpunkt, der zum Fernseher gehört          |
| `channelname`                | deaktiviert           | Kanalnamen statt Logos anzeigen               |
| `favorites_selectedchannels` | deaktiviert           | Ergebnisse auf ausgewählte Kanäle beschränken |
| `showweekday`                | ermöglicht            | Zeige den Wochentag                           |
| `maxfavorites`               | `10`                  | Maximale Anzahl der Ergebnisse                |
| `highlightcolor`             | `yellow`              | Lieblingssymbolfarbe                          |
| `channeliconwidth`           | `35`                  | Breite des Kanallogos in Pixeln               |

Wenn die Kanalauswahl beschränkt ist, verwendet Favoriten die Programmübersicht für denselben Fernseher. Bevor eine Auswahl gespeichert wird, werden die ersten vier Kanäle verwendet. Eine explizit leere Auswahl führt zu keinen Ergebnissen.

### TV-Steuerung

Die TV-Steuerung zeigt das aktuell laufende Programm oder das Programm zu einem festgelegten Zeitpunkt an. Ein Klick auf das Kanallogo löst einen Umschaltbefehl aus; ein Klick auf eine beliebige Stelle der Programmkarte öffnet deren Details. Die Liste lässt sich vertikal scrollen, ohne dass eine Scrollleiste angezeigt wird.

| Attribut               | Standard/Beispiel      | Beschreibung                                            |
| ---------------------- | ---------------------- | ------------------------------------------------------- |
| `oid`                  | `tvprogram.0.tv1.cmd`  | Datenpunkt, der zum Fernseher gehört                    |
| `time`                 | leer                   | Zeigen Sie das aktuelle Programm                        |
| `time`                 | `20:15`                | Zeigen Sie das Programm zu dieser Zeit für 120 Minuten. |
| `time`                 | `20:15/200`            | Verwenden Sie eine Anzeigedauer von 200 Minuten.        |
| `time`                 | ISO-Datumszeichenfolge | Programme zu einer absoluten Zeit anzeigen              |
| `heightRow`            | `35`                   | Programmzeilenhöhe in Pixeln                            |
| `channeliconwidth`     | `35`                   | Verfügbare Kanallogobreite in Pixeln                    |
| `showpictures`         | ermöglicht             | Programmbilder anzeigen, sofern verfügbar               |
| `broadcastfontpercent` | `75`                   | Schriftgröße des Programms in Prozent                   |
| `highlightcolor`       | `yellow`               | Lieblings-Strähnchenfarbe                               |
| `dialogwidthpercent`   | `90`                   | Breite des Detaildialogs                                |
| `dialogheightpercent`  | `90`                   | Höhe des Detaildialogs                                  |

### Suchen

Die Suche findet Programme anhand von Titel, Beschreibung, Kategorie und Startdatum. Mindestens der Suchtext oder eine Kategorie muss angegeben werden. Bei einem unveränderten aktuellen Datum startet die Suche zur aktuellen Uhrzeit; bei einem anderen Datum um Mitternacht. Alternative Senderlogos von `optchnlogopath` werden unterstützt. Die Ergebnisse scrollen vertikal, ohne dass eine Scrollleiste angezeigt wird.

| Attribut               | Standard/Beispiel     | Beschreibung                              |
| ---------------------- | --------------------- | ----------------------------------------- |
| `Object ID`            | `tvprogram.0.tv1.cmd` | Datenpunkt, der zum Fernseher gehört      |
| `showpictures`         | ermöglicht            | Programmbilder anzeigen, sofern verfügbar |
| `maxresults`           | `10`                  | Maximale Anzahl der Ergebnisse            |
| `heightRow`            | `35`                  | Programmzeilenhöhe in Pixeln              |
| `broadcastfontpercent` | `75`                  | Schriftgröße des Programms in Prozent     |
| `highlightcolor`       | `yellow`              | Lieblings-Strähnchenfarbe                 |
| `dialogwidthpercent`   | `90`                  | Breite des Detaildialogs                  |
| `dialogheightpercent`  | `90`                  | Höhe des Detaildialogs                    |

## Datenpunkte

Jeder konfigurierte Fernseher liefert folgende Datenpunkte:

| Datenpunkt       | Beschreibung                                                                 |
| ---------------- | ---------------------------------------------------------------------------- |
| `channelfilter`  | Ausgewählte Kanal-IDs in ihrer Anzeigereihenfolge als JSON                   |
| `cmd`            | Interne Kommunikation zwischen Widgets und dem Adapter                       |
| `favorites`      | Lieblingsprogrammtitel als JSON-Array                                        |
| `record`         | Programmdaten, die mit der Schaltfläche „Detailansicht“ aufgezeichnet wurden |
| `selectchannel`  | Kanal-ID wird durch Logo und Schalteraktionen geschrieben                    |
| `show`           | Ob Programm-Widgets nur Favoriten anzeigen                                   |
| `config`         | Veralteter Konfigurationsdatenpunkt                                          |
| `optchnlogopath` | Vom Browser zugängliche Basis-URL für benutzerdefinierte Kanallogos          |

Der `record` Wert enthält `startTime`, `endTime`, `title`, `channel`, `channelid`, `channelname` Und `eventid` Die

## `sendTo` Befehle

Verwenden Sie diese Befehle, um benutzerdefinierte Integrationen zu erstellen:

| Befehl                   | Eingang                                | Ergebnis             |
| ------------------------ | -------------------------------------- | -------------------- |
| `getServerData`          | `categories`, `genres` oder `channels` | Array                |
| `getServerTVProgram`     | Sendetag als `yyyy-mm-dd`              | Array                |
| `getServerBroadcast`     | `viewdate` Und `eventid`               | Objekt               |
| `getFavoritesData`       | Auswahl beliebter Titel                | Array                |
| `getServerBroadcastNow`  | Array von Kanal-IDs                    | Array                |
| `getServerBroadcastDate` | Kanal-IDs und Datum                    | Array                |
| `getServerBroadcastFind` | Filter und Datumsbereich               | Array                |
| `getServerInfo`          | Leeres Objekt                          | Verfügbare Sendetage |
| `help`                   | Leeres Objekt                          | `{ help, commands }` |

Parameter und ausführbare Aufrufe sind dokumentiert in [`sendTo` Befehlsbeispiele](/#/docs/adapterref/iobroker.tvprogram/docs/EXAMPLES.md#sendto-command-examples) .

`help` liefert eine Beschreibung aller Befehle für KI-Agenten (z. B. ioBroker.pi-agent) und Skripte; `commands` listet jeden Befehl mit `write: true` auf, wenn er etwas verändert.

## Beispiele

Alle längeren Beispiele sind in [docs/EXAMPLES.md](/#/docs/adapterref/iobroker.tvprogram/docs/EXAMPLES.md) zu finden:

- CSS-Anpassung für Widgets
- `sendTo` Anfragen
- Harmony- und MagentaTV-Kanalumschaltung
- Einrichtung des alternativen Kanallogos
- Aufnahmeliste und Favoritenstatus-Skripte
- Vorlagen zur Hervorhebung von Datensätzen

## Merkmale

- Programmablauf mit aktueller Zeitmarkierung und automatischem Scrollen
- Konfigurierbare Kanalauswahl und -reihenfolge
- Programmdetaildialoge und Textkopie
- Tagesnavigation und Zoomsteuerung
- Favoritenfilter und Liste der zukünftigen Favoriten
- Kanalumschaltung über einen Datenpunkt
- Optionale Programmbilder und alternative Kanallogos
- Konfigurierbare Logobreite, Zeilenhöhe, Farben und Dialogabmessungen
- Datensatz aus Programmdetails

## Geplante Arbeiten

- Erwägen Sie ein zusätzliches Widget für hervorgehobene Programme.
- ~~Bei ausreichender Nachfrage sollten Sie andere Programm- oder Hardwarequellen in Betracht ziehen.~~

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 6.2.2 (2026-11-22)

- (@GermanBluefox) Added the message "help": a description of all messages for AI agents (e.g. pi-agent), and common.supportedMessages.help

### 6.2.1 (2026-10-29)

- fix problem with loading channel logos while paging

### 6.2.0 (2026-10-28)

- Configurable paging mechanism in the channel select dialog

### 6.1.0 (2026-09-28)

- more fixes and adjustments
- add reset button under datapoint info/reset

### 6.0.0 (2026-09-28)

- improve and extend translation
- improve configuration dialog
- improve and fix dataloading
- improve seperation of data
- Improving the management of the selected channels
- reduce amount of data transfered to widgets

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

Copyright (c) 2025-2026 oweitman <oweitman@gmx.de>