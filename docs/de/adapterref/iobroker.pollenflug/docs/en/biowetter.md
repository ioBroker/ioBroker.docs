---
chapters: {"pages":{"en/adapterref/iobroker.pollenflug/README.md":{"title":{"en":"Pollen risk index"},"content":"en/adapterref/iobroker.pollenflug/README.md"},"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md":{"title":{"en":"Biowetter"},"content":"en/adapterref/iobroker.pollenflug/docs/en/biowetter.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.pollenflug/docs/en/biowetter.md
title: Biowetter
hash: uz9iD707gjXC+ejkvpB8+i/lK/zA2twVrKxKekbgwNU=
---
# Biowetter

Der Adapter kann auch die offizielle Biowetter-Vorhersage des DWD auslesen:
`https://opendata.dwd.de/climate_environment/health/alerts/biowetter.json`.
Diese Funktion ist standardmäßig aktiviert und kann in der Adapter-Konfiguration deaktiviert werden.
Wird sie deaktiviert, werden die Biowetter-Objekte entfernt.

Der DWD veröffentlicht elf Zonen, A bis K. Diese Zonen sind unabhängig von der Pollenregion.

| Zone | Bereich                                                              |
| ---- | -------------------------------------------------------------------- |
| A    | Schleswig-Holstein, Hamburg, Norddeutschland (Niedersachsen), Bremen |
| B    | Mecklenburg-Vorpommern                                               |
| C    | Südwestliches Niedersachsen, Nordrhein-Westfalen                     |
| D    | Östliches und südliches Niedersachsen                                |
| E    | Berlin, Brandenburg und nördliches Sachsen-Anhalt                    |
| F    | Hessen, Rheinland-Pfalz, Saarland                                    |
| G    | Südliches Sachsen-Anhalt, Thüringen, Sachsen                         |
| H    | Baden                                                                |
| I    | Württemberg, Franken ohne östliches Oberfranken                      |
| J    | Niederbayern, Oberpfalz, östliches Oberfranken                       |
| K    | Schwaben, Oberbayern                                                 |

Zeiträume: `today_afternoon`, `tomorrow_morning`, `tomorrow_afternoon`, `dayafter_to_morning`, `dayafter_to_afternoon`.

Beispiele:

- `pollenflug.0.biowetter#K.today_afternoon.asthma` enthält den DWD-Text
- `pollenflug.0.biowetter#K.today_afternoon.asthma_index` enthält 0 keine oder positive, 1 niedrig, 2 mäßig, 3 hoch, -1 unbekannt
- `pollenflug.0.biowetter#K.today_afternoon.recommendation_general` enthält die Empfehlung

![Biowetter-Objekte](../../../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-biowetter.png)

Der Adapter stellt außerdem die Web-Komponenten `iob-pollenflug-overview` und `iob-biowetter-overview` für AURA, vis, vis-2 und andere Hosts bereit.
Die Biowetter-Übersicht zeigt die sieben Haupteffekte und alle Empfehlungen außer `keine`.
Unterwirkungen bleiben als Datenpunkte verfügbar.
AURA kann die Höhe des Widgets an den Inhalt anpassen (`size.autoHeight` im Manifest). Die Komponenten verwenden dann ihre natürliche Höhe und blenden den inneren Titel aus, da AURA den Widget-Titel bereits selbst anzeigt.
Die Listen der Regionen und Zonen sind statische `select`-Felder, weil vis 1.6.2 `selectSendTo` und `autocompleteSendTo` als Textfeld darstellt.
Nach dem Start grenzt der Adapter die Liste der Pollenregionen auf die Regionen ein, die diese Instanz geladen hat.
Lädt der Adapter nur ein Bundesland, zeigt ein fehlende Region oder Zone einen Hinweis an.

![vis-2 Übersicht-Widgets](../../../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-vis2.png)

![AURA Übersicht-Widgets](../../../../../en/adapterref/iobroker.pollenflug/docs/iobroker-pollenflug-aura.png)

Quelle: Deutscher Wetterdienst