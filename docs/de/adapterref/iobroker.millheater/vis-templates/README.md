---
chapters: {"pages":{"en/adapterref/iobroker.millheater/README.md":{"title":{"en":"ioBroker.millheater"},"content":"en/adapterref/iobroker.millheater/README.md"},"en/adapterref/iobroker.millheater/vis-templates/README.md":{"title":{"en":"vis templates for ioBroker.millheater"},"content":"en/adapterref/iobroker.millheater/vis-templates/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.millheater/vis-templates/README.md
title: vis-Vorlagen für ioBroker.millheater
hash: R6iOreCtLVHl3gEsH8S86tkdcFRK+vmqnYySIvRvwt8=
---
# vis-Ansichten für ioBroker.millheater

Fertige Ansichten für **vis 1** (`iobroker.vis` 1.x). Sie verwenden nur Datenpunkte von `millheater.0` und die eigenen
vis-Widgets des Adapters (Satz _millheater_). Daher funktionieren sie auf jeder Installation dieses Adapters: ohne Skripte und ohne Chart-Adapter. Dunkles
und helles Design (jedes Widget folgt standardmäßig der Browsereinstellung, Attribut _Farbschema_), 1280 × 800 px für Tablets und
Desktops sowie eine 390 px breite Ansicht für Smartphones. Die Texte stammen aus den Widgets und werden in der vis-Sprache angezeigt (elf Sprachen).

| Datei                                               | Inhalt                                                                                                                                                                                                                          |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `view_Mill_Overview.json`                           | Startseite: eine Karte pro Gerät (Raumtemperatur, Betriebsart mit Sollwert, − / +, Ein/Aus, aktuelle Leistung, Heizt), Gesamtleistung und der heutige Betrieb aller Geräte. Ein Tippen auf eine Karte öffnet deren Detailseite. |
| `view_Mill_Device1.json` … `view_Mill_Device4.json` | Detailseite pro Gerät: Raumtemperatur mit der Betriebsart, Sollwert mit − / +, Werte, Betriebsart und das Verlaufsdiagramm.                                                                                                     |
| `view_Mill_Phone.json`                              | Telefon: eine Kompaktkarte pro Gerät mit − / +.                                                                                                                                                                                 |

## Import

1. Ersetzen Sie vor dem Import die Platzhalter in **allen** Dateien (beliebiger Texteditor, „Alle ersetzen“): `millheater.0.DEVICE_1` …`millheater.0.DEVICE_4` → Ihre Geräte, z. B. `millheater.0.94e686001234` (Das Geräteobjekt ist der Ordner direkt darunter) `millheater.0` (Der Name entspricht der MAC-Adresse). Weniger Geräte: Löschen Sie die Widgets der fehlenden Geräte; mehr Geräte: Kopieren Sie eine Karte und legen Sie deren Geräteattribut fest.
2. Öffnen Sie den Vis-Editor (`http://<iobroker>:8082/vis/edit.html` Für jede Ansicht: Registerkarte **Ansichten** → **Ansicht importieren** , Inhalt einfügen von `view_<Name>.json` und geben Sie den Namen **genau** so ein, wie er im Dateinamen steht (`Mill_Overview`, `Mill_Device1` …, `Mill_Phone` Die Karten und der Backlink führen zu diesen Namen.
3. Speichern. Öffnen. `…/vis/index.html#Mill_Overview` (Tablette) oder `…#Mill_Phone` (Telefon).

Nach der Installation oder Aktualisierung des Adapters erstellt Vis beim Neustart seine Widget-Liste neu (der Adapter fordert diesen Neustart selbst an; falls die Widgets fehlen, muss Vis neu gestartet werden). `vis` (einmalig).

## Verlaufsdiagramm

Das Diagramm zeigt die Raumtemperatur, den Sollwert, auf den das Gerät regelt (Stufenlinie), und die aktuelle Leistung (Fläche, rechte Achse) für die letzten 24 Stunden (Rohwerte) oder 7 Tage (Stundenmittel). Es liest die Werte, die ein History-Adapter aufgezeichnet hat:

- **Datenquelle:** Attribut _„History“ der Widget-Instanz_ – z. B. `history.0`, `influxdb.0` oder `sql.0`; leer = die Standard-Verlaufsinstanz des Systems ( _Systemeinstellungen → Standardverlauf_ ).
- **Die Aufzeichnung liegt in Ihrer Verantwortung; der Adapter schaltet standardmäßig keine Aufzeichnung ein.** Aktivieren Sie die Aufzeichnung für jeden Datenpunkt in der Objektstruktur (Zahnradsymbol des Datenpunkts → Ihr Verlaufsadapter → aktiviert; „Nur Änderungen“ genügt):

  | Datenpunkt                                    | Angezeigt als                                                                                               |
  | --------------------------------------------- | ----------------------------------------------------------------------------------------------------------- |
  | `<device>.control-status.ambient_temperature` | Raumtemperatur                                                                                              |
  | `<device>.control-status.set_temperature`     | Sollwert (Werte unter 5 °C, bei denen das Gerät im ausgeschalteten Zustand 0 °C meldet, werden ausgelassen) |
  | `<device>.control-status.current_power`       | aktuelle Leistung                                                                                           |

  Ohne eine Aufzeichnung zeigt das Diagramm an, welcher Datenpunkt fehlt.

## Was schreibt, was zeigt nur an

- **Sollwert − / +** schreibt `control-status.set_temperature` (Schritte von 0,5 °C, 5 … 35 °C). Dies ist die _Normal_-Temperatur, die nur in der Betriebsart `Control individually` der aktive Sollwert ist. In den anderen Betriebsarten sind die Schaltflächen deaktiviert, und die Widgets zeigen den Sollwert an, den das Gerät meldet.
- **Ein/Aus** schreibt `control-status.operation_mode`: aus = `Off`, ein = die zuletzt gesehene Thermostat-Betriebsart dieses Browsers für das Gerät (Standard `Control individually`). Es wird nie dauerhaft geheizt.
- **Betriebsart** schreibt `control-status.operation_mode`.
- **Heizt** wird aus `control-status.control_signal` abgeleitet (> 0 % = heizt).

---

## Deutsch

Fertige Ansichten für **vis 1**, nur mit Datenpunkten aus `millheater.0` und den Widgets des Adapters (Satz
_millheater_). Hell und dunkel (Attribut _Farbschema_, automatisch = Browsereinstellung), 1280 × 800 px für Tablet und
PC sowie 390 px breit fürs Handy. Die Texte erscheinen in der vis-Sprache.

**Import:** In **allen** Dateien `millheater.0.DEVICE_1` … `DEVICE_4` durch die eigenen Geräte ersetzen (z. B.
`millheater.0.94e686001234`, der Ordner direkt unter `millheater.0`). Im vis-Editor je Ansicht **Ansichten → Ansicht
importieren**, Inhalt einfügen und den Namen **genau** wie im Dateinamen vergeben (`Mill_Overview`, `Mill_Device1` …,
`Mill_Phone`). Speichern und `…/vis/index.html#Mill_Overview` bzw. `#Mill_Phone` öffnen.

**Verlauf:** Aufzeichnung mit einem History-Adapter für `control-status.ambient_temperature`,
`control-status.set_temperature` und `control-status.current_power` selbst einschalten; das Widget liest aus der
Instanz im Attribut _History-Instanz_ (leer = Standard-History des Systems).

**Schreiben:** − / + schreibt `control-status.set_temperature` (Normal-Temperatur, nur in `Control individually`
aktiv, sonst gesperrt), Ein/Aus und Betriebsart schreiben `control-status.operation_mode` (Ein = letzte
Thermostat-Betriebsart, nie Dauerheizen). „Heizt“ kommt aus `control-status.control_signal` (> 0 %).