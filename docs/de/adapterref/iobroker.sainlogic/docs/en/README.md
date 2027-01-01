---
chapters: {"pages":{"en/adapterref/iobroker.sainlogic/README.md":{"title":{"en":"ioBroker.sainlogic"},"content":"en/adapterref/iobroker.sainlogic/README.md"},"en/adapterref/iobroker.sainlogic/docs/en/README.md":{"title":{"en":"Guide: Fields and Cleanup"},"content":"en/adapterref/iobroker.sainlogic/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sainlogic/docs/en/README.md
title: Anleitung: Felder und Aufräumen
hash: ciImMGVope03sOxN8qwCk0UWbRHFdYY/ofvNhyxl5kU=
---
# Anleitung: Felder und Bereinigung

Diese Anleitung erklärt die Reiter **Felder** und **Bereinigung** in den Instanz-Einstellungen des Adapters. Mit ihnen wählen Sie aus, welche Werte der Wetterstation als Datenpunkte angelegt werden, speichern Werte, die der Adapter noch nicht kennt, als benutzerdefinierte Felder, und entfernen Datenpunkte, die nicht mehr benötigt werden.

Der Reiter "Felder" benötigt **Admin 8 oder neuer**.

[Deutsche Version](https://github.com/phifogg/ioBroker.sainlogic/blob/master/docs/de/README.md)

Die Screenshots zeigen den Admin auf Deutsch; die englischen Bezeichnungen sind im Text angegeben.

- [Grundlagen: Woher kommen die Felder?](#basics)
- [Reiter "Felder"](#fields)
- [Benutzerdefinierte Felder](#custom-fields)
- [Reiter "Bereinigung"](#cleanup)
- [Häufige Aufgaben](#tasks)
- [Fragen und Probleme](#faq)

<a id="basics"></a>

## Grundlagen: Woher kommen die Felder?

Ein **Feld** ist ein einzelner Wert, den die Station liefert, z. B. die Außentemperatur. Jedes Feld hat einen **Stationsschlüssel**, also den Namen, mit dem die Station ihn sendet, und eine **Quelle**:

| Quelle         | Wie die Daten ankommen                                                                                          | Beispiele für Stationsschlüssel      |
| -------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| `wunderground` | Listener: Die Station ruft den Adapter regelmäßig auf und sendet die Werte als URL-Parameter.                   | `tempf`, `humidity`, `soilmoisture2` |
| `ecowitt`      | Listener: wie oben, im Ecowitt-Format.                                                                          | `tempinf`, `soil_ec3`                |
| `scheduler`    | Scheduler: Der Adapter fragt die Station per TCP im konfigurierten Intervall ab, nur die ausgewählten Abfragen. | `indoortemp`, `solarradiation`       |
| `gateway`      | Der Adapter fragt das Ecowitt-Gateway (WFC01-Wassertimer) ab.                                                   | `water_temp`, `flow_velocity`        |

Der Adapter speichert **jedes Feld, das er jemals empfangen hat**, im Datenpunkt `info.fields`: Quelle, Stationsschlüssel, zugeordneter Datenpunkt, Ziel-Datenpunkte, zuletzt empfangener Rohwert sowie der Zeitpunkt des ersten und letzten Empfangs. Die Liste wird höchstens einmal pro Minute geschrieben, bleibt bei Neustarts erhalten und wird nicht automatisch bereinigt. Im Objektbrowser öffnen Sie sie mit der Stift-Schaltfläche von `info.fields`:

![info.fields im Objektbrowser](../../../../../en/adapterref/iobroker.sainlogic/docs/img/info-fields.png)

Wichtig:

- **Die Station wird nie nach ihren Feldern gefragt.** Ein Feld erscheint erst, wenn die Station es gesendet hat. Ein neuer Sensor taucht daher mit dem nächsten Datenpaket auf.
- Der Scheduler liefert nur Felder der ausgewählten Abfragen. Ist z. B. "Max-Werte abrufen" ausgeschaltet, gibt es keine Max-Felder.
- Ein Scheduler-Feld kann mehrere Ziel-Datenpunkte haben: `indoortemp` aus den aktuellen Werten und aus den Max-Werten ist **ein** Feld mit den Zielen `weather.current.indoortemp` und `weather.maxvalues.absolut.indoortemp`.
- Sensoren, die registriert, aber nicht angeschlossen sind, werden mit einem Platzhalter gesendet (`-9999` oder `0xffff`). Solche Felder werden in `info.fields` aufgelistet, aber nicht geschrieben.
- Zugangsdaten und Protokollparameter der Station (`ID`, `PASSWORD`, `PASSKEY`, `action`, `realtime`, `rtfreq`) werden in `info.fields` ohne ihren Wert aufgelistet und erscheinen nicht in der Übersicht der Felder.

<a id="fields"></a>

## Reiter "Felder"

![Reiter "Felder"](../../../../../en/adapterref/iobroker.sainlogic/docs/img/fields-tab.png)

### Feldmodus

- **Alle bekannten Felder anlegen** (Standard): Jedes Feld, das der Adapter kennt, wird als Datenpunkt angelegt, wie in früheren Versionen. Schalten Sie einzelne Felder in der Übersicht aus.
- **Nur unten eingeschaltete Felder**: Nur Felder, deren Schalter in der Übersicht eingeschaltet ist, werden geschrieben. Neu empfangene Felder bleiben ausgeschaltet, bis Sie sie einschalten.

### Kanalgruppen

Die drei Schalter schalten ganze Gruppen auf einmal aus:

- **Aktuelle Werte (weather.current)**
- **Tageswerte (weather.daily)**
- **Batterie und Signal der Sensoren (weather.info)**

Eine ausgeschaltete Gruppe setzt sich immer durch, auch gegenüber eingeschalteten Feldern. Max- und Min-Werte (`weather.maxvalues`, `weather.minvalues`) kommen nur vom Scheduler; schalten Sie sie im Reiter **Scheduler-Einstellungen** mit den Abfragen "Max-Werte abrufen", "Min-Werte abrufen" usw. ein.

### Empfangene Felder

Die Übersicht listet jedes Feld von `info.fields` auf, gruppiert nach Kanal. Sie füllt sich von selbst, es ist keine Schaltfläche nötig. Die Station wird dafür nicht abgefragt: Ein Feld erscheint, sobald die Station es gesendet hat.

| Spalte            | Bedeutung                                                                                                                      |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------ |
| An                | Schalter: Wird das Feld geschrieben?                                                                                           |
| Status            | Ergebnis aller Einstellungen, siehe unten. Der Tooltip erklärt den Status.                                                     |
| Stationsschlüssel | Name, mit dem die Station das Feld sendet                                                                                      |
| Quelle            | `wunderground`, `ecowitt`, `scheduler` oder `gateway`. Wird nur angezeigt, wenn Felder aus mehr als einer Quelle stammen.      |
| Ziel-Datenpunkt   | Name des Datenpunkts; der Kanal ist die Gruppenzeile, die vollständige ID steht im Tooltip                                     |
| Wert              | Aktueller Wert mit Einheit, wird live aktualisiert. "(roh)": noch kein Datenpunkt vorhanden, Wert wie von der Station gesendet |
| Empfangen         | Wann das Feld zuletzt kam, oder "nicht mehr empfangen"                                                                         |

Der **Status**:

- **Aktiv**: Das Feld wird geschrieben.
- **Gruppe aus**: Die Kanalgruppe ist oben ausgeschaltet, unabhängig vom Schalter des Feldes.
- **Aus**: Der Schalter des Feldes ist ausgeschaltet.
- **Nicht eingeschaltet**: Feldmodus "Nur unten eingeschaltete Felder" und das Feld wurde nie eingeschaltet.
- **Benutzerdefiniertes Feld** / **Benutzerdefiniertes Feld aus**: Ein Feld, das der Adapter nicht kennt, mit einem [benutzerdefinierten Feld](#custom-fields).
- **Unbekannt**: Der Adapter kennt das Feld nicht, und es gibt kein benutzerdefiniertes Feld dafür.

Der Status folgt den Einstellungen sofort, auch vor dem Speichern. Nutzen Sie **Suche** sowie die Filter **Alle**, **Aktiv**, **Ausgeschaltet** und **Unbekannte Schlüssel**, um einzelne Felder zu finden. Schalten Sie die Felder ein oder aus und **speichern** Sie. Die Instanz wird neu gestartet und verwendet die neuen Einstellungen.

Ausschalten stoppt nur die Aktualisierung. Der vorhandene Datenpunkt behält seinen letzten Wert, bis Sie ihn im Reiter "Bereinigung" löschen.

Felder mit Schalter, die nicht mehr in `info.fields` enthalten sind (z. B. von einem entfernten Sensor), werden mit "nicht mehr empfangen" aufgelistet, damit ihr Schalter sichtbar bleibt.

<a id="custom-fields"></a>

## Benutzerdefinierte Felder

Sendet die Station ein Feld, das der Adapter noch nicht kennt (z. B. von einem neuen Sensor), listet die Übersicht es als **Unbekannt** auf, mit einem Schalter und einer Bearbeiten-Schaltfläche. Sie können es selbst als benutzerdefiniertes Feld in einen Datenpunkt schreiben lassen:

![Benutzerdefinierte Felder in der Übersicht](../../../../../en/adapterref/iobroker.sainlogic/docs/img/custom-fields.png)

1. Klicken Sie auf die **Bearbeiten-Schaltfläche** neben dem Ziel-Datenpunkt. Der Dialog „Benutzerdefiniertes Feld …“ öffnet sich.

   ![Dialog „Benutzerdefiniertes Feld“](../../../../../en/adapterref/iobroker.sainlogic/docs/img/custom-field-dialog.png)

2. Prüfen Sie die **Art**. Der Vorschlag leitet sich aus dem Stationsschlüssel (z. B. `…tempf` → Temperatur, `…rain…` → Regen) und dem Beispielwert ab:
   - **Temperatur (°F)**, **Regen (in)**, **Luftdruck (inHg)**, **Windgeschwindigkeit (mph)**, **Solarstrahlung (W/m²)**: Die Station sendet diese Werte in US-Einheiten. Der Adapter rechnet sie um und zeigt sie in der im Tab „Einheiteneinstellungen“ gewählten Einheit an, genau wie bei integrierten Feldern.
   - **Luftfeuchtigkeit (%)**: Wert in Prozent, wird nicht umgerechnet.
   - **Zahl**: Wert ohne Umrechnung. Wählen Sie die **Einheit** aus der Liste (dieselben Einheiten wie bei integrierten Feldern) oder geben Sie sie ein, z. B. `µg/m³` für Feinstaub.
   - **Text**: für Werte, die keine Zahlen sind, z. B. Modellnamen.

3. Wählen Sie den **Ziel-Datenpunkt**. Bleibt das Feld leer, schreibt der Adapter nach `weather.custom.<key>`, z. B. `weather.custom.pm25_ch1`. Sie können auch einen eigenen Datenpunkt innerhalb der Instanz eingeben, z. B. `garden.soil.temperature`:

   - Kanal und Name mindestens, durch Punkte getrennt, nur Buchstaben, Ziffern, `_` und `-`
   - nicht in den Kanälen der integrierten Felder (`info`, `weather.current`, `weather.daily`, `weather.info`, `weather.maxvalues…`, `weather.minvalues…`), damit sich nichts überschneidet
   - nicht derselbe Datenpunkt wie bei einem anderen benutzerdefinierten Feld

   Der Dialog prüft dies während der Eingabe; bei einem Fehler ist **OK** deaktiviert.

4. Klicken Sie auf **OK**, schalten Sie das Feld mit seinem **Schalter** ein und **speichern** Sie. Die Instanz wird neu gestartet. Mit dem nächsten Datenpaket der Station legt der Adapter den Datenpunkt an.

Gut zu wissen:

- Benutzerdefinierte Felder gibt es nur für den Listener (Wunderground und Ecowitt). Scheduler und Gateway liefern feste Datenstrukturen.
- **Ziel-Datenpunkt ändern:** ioBroker kann Datenpunkte nicht umbenennen. Der Adapter legt einen neuen Datenpunkt an, der alte behält seine Werte. Verlaufseinstellungen, Skripte und Visualisierungen verweisen weiterhin auf die alte ID. Löschen Sie den alten Datenpunkt im Tab „Bereinigung“, wo er als „Keine Felddefinition“ aufgelistet ist. Der Dialog warnt Sie, wenn der bisherige Datenpunkt bereits existiert.
- Meldet die Station `-9999` (Sensor nicht angeschlossen) oder Text für eine Zahlenart, wird der Wert übersprungen.
- Ändern Sie die Art später, passt der Adapter den Datenpunkt mit dem nächsten Wert an (Typ und Einheit). Der bisherige Verlauf wird nicht umgerechnet.
- Kennt eine spätere Version des Adapters das Feld, schreibt sie es in den regulären Datenpunkt; das benutzerdefinierte Feld hat dann keine Wirkung mehr. Den alten Datenpunkt finden Sie im Tab „Bereinigung“.
- Der Link **Feld melden, damit es in den Adapter eingebaut wird** unter der Übersicht öffnet ein vorbereitetes Formular auf GitHub.

<a id="cleanup"></a>

## Tab „Bereinigung“

Der Tab findet Datenpunkte, die der Adapter nicht mehr schreibt, und löscht sie nach Bestätigung.

1. Geben Sie unter **Tage ohne Aktualisierung** ein, wie lange ein Datenpunkt keinen neuen Wert erhalten haben muss (Standard 30). Dies gilt für jeden Grund: Kürzlich aktualisierte Datenpunkte werden nie aufgelistet, auch nicht als „Ausgeschaltet“. Gerade ausgeschaltete Datenpunkte erscheinen daher erst nach dieser Anzahl Tage; geben Sie z. B. 1 ein und suchen Sie am nächsten Tag.

2. Klicken Sie auf **Veraltete Datenpunkte suchen**. Die Instanz muss laufen. Die Tabelle listet alle Kandidaten mit einem Grund auf:

   - **Ausgeschaltet**: die Kanalgruppe, das Feld oder das benutzerdefinierte Feld ist im Tab „Felder“ ausgeschaltet, oder es handelt sich um einen Max-/Min-Wert, dessen Scheduler-Abfrage (oder der gesamte Scheduler) ausgeschaltet ist.
   - **Nicht aktualisiert**: seit mehr als der angegebenen Anzahl Tage kein neuer Wert.
   - **Nie aktualisiert**: der Datenpunkt hat gar keinen Wert.
   - **Keine Felddefinition**: der Datenpunkt gehört zu einem Feld, das der Adapter nicht mehr kennt, z. B. der alte Datenpunkt eines benutzerdefinierten Feldes, nachdem sein Ziel-Datenpunkt geändert wurde.

   ![Tab „Bereinigung“ mit Suchergebnis](../../../../../en/adapterref/iobroker.sainlogic/docs/img/cleanup-tab.png)

3. Prüfen Sie die Liste. Die Spalte **Verwendet von** zeigt andere Adapter mit Einstellungen für den Datenpunkt, z. B. `sql.0` oder `history.0` für den Verlauf. Solche Datenpunkte sind **nicht** vorausgewählt.

4. Setzen oder entfernen Sie die Häkchen in der Spalte **Löschen**, oder alle auf einmal mit **Alle auswählen** / **Auswahl aufheben** (dies gilt für die gesamte Liste, einschließlich der durch einen Tabellenfilter ausgeblendeten Zeilen). Tipp: Speichern Sie die Liste vorher mit der Exportschaltfläche der Tabelle als CSV.

5. Klicken Sie auf **Ausgewählte Datenpunkte löschen** und bestätigen Sie die Warnung.

   ![Bestätigung vor dem Löschen](../../../../../en/adapterref/iobroker.sainlogic/docs/img/cleanup-confirm.png)

Was passiert:

- Der Adapter sucht vor dem Löschen **erneut**. Gelöscht werden nur Datenpunkte, die ausgewählt **und** noch veraltet sind. Ein Datenpunkt, der in der Zwischenzeit wieder Werte erhält, bleibt erhalten.
- Die eigenen Datenpunkte des Adapters (`info.fields`, `info.last_update`, `info.last_listener_update`, `info.softwaretype`) und die Kanäle werden nie aufgelistet.
- Beim Löschen eines Datenpunkts werden sein Wert und seine Einstellungen entfernt, z. B. die Verlaufseinstellung. **Aufgezeichnete Verlaufsdaten, Skripte und Visualisierungen bleiben an die alte ID gebunden** und finden den Datenpunkt nicht mehr.
- Sendet die Station das Feld später erneut, legt der Adapter den Datenpunkt wieder an (ohne die alten Einstellungen).

Die Suche verwendet die **gespeicherten** Einstellungen der laufenden Instanz. Wenn Sie im Tab „Felder“ etwas ändern, speichern Sie zuerst und suchen Sie danach.

<a id="tasks"></a>

## Häufige Aufgaben

### Nur ausgewählte Werte anlegen

1. Tab „Felder“: Stellen Sie den Feldmodus auf **Nur unten eingeschaltete Felder**.
2. Schalten Sie in der Übersicht nur die gewünschten Felder ein und speichern Sie.
3. Tab „Bereinigung“: **Veraltete Datenpunkte suchen**. Die nicht mehr gewünschten Datenpunkte werden als „Ausgeschaltet“ aufgelistet, sobald sie länger als die angegebene Anzahl Tage (z. B. 1 Tag) keinen Wert erhalten haben, und können danach gelöscht werden.

Hinweis: Im Modus "Nur die unten eingeschalteten Felder" müssen Scheduler-Felder wie die Firmware-Version (`softwaretype`) ebenfalls eingeschaltet werden. Neue Sensoren bleiben ausgeschaltet, bis Sie sie einschalten.

### Einzelne Werte ausschalten

Belassen Sie den Feldmodus auf **Alle bekannten Felder erstellen**. Schalten Sie die unerwünschten Felder in der Übersicht aus und speichern Sie. Optional können Sie sie anschließend im Reiter "Bereinigung" löschen.

Hinweis: `weather.current.windheading` (Himmelsrichtung) wird aus `winddir` berechnet. Das Deaktivieren von `winddir` stoppt auch die Himmelsrichtung. Auf dieselbe Weise wird `weather.current.raining` aus den Regenraten `rain` und `rain_piezo` berechnet.

### Batterie- und Signalwerte nicht anlegen

Schalten Sie im Reiter "Felder" die Kanalgruppe **Sensorbatterie und Signal (weather.info)** aus und speichern Sie.

### Alte Sensoren und Datenpunkte entfernen

Reiter "Bereinigung": **Veraltete Datenpunkte suchen**, die Liste prüfen und **Ausgewählte Datenpunkte löschen**. Datenpunkte mit Historie sind nicht vorausgewählt; wählen Sie diese nur aus, wenn Sie die Historie nicht mehr benötigen.

<a id="new-sensor"></a>

### Ein neuer Sensor wird nicht erkannt

1. Prüfen Sie, ob die Station die Werte überhaupt sendet: Das Feld muss in der Übersicht des Reiters "Felder" oder in `info.fields` aufgeführt sein. Beim ersten Empfang protokolliert das Log einmalig "New unmapped field received from …".
2. Wird das Feld als **Unbekannt** aufgeführt (in `info.fields`: `"datafield": null`), kennt der Adapter es noch nicht. Sie können es sofort als [benutzerdefiniertes Feld](#custom-fields) speichern. Damit es fest eingebaut wird, melden Sie es bitte über das [Formular auf GitHub](https://github.com/phifogg/ioBroker.sainlogic/issues/new?template=new_field.yml) und fügen Sie den Eintrag aus `info.fields` bei.
3. Wird das Feld gar nicht aufgeführt, sendet die Station es nicht. Prüfen Sie den Sensor in der App der Station. Für den Listener liefert das Ecowitt-Protokoll oft mehr Felder als Wunderground.

### Nach einem Wechsel des Protokolls oder der Station

`info.fields` behält die Felder der alten Quelle und deren gespeicherte Schalterstellungen bei. Das schadet nicht: Einstellungen einer Quelle, die nichts mehr sendet, haben keine Wirkung. Alte Datenpunkte, die nicht mehr aktualisiert werden, erscheinen nach der eingestellten Anzahl von Tagen im Reiter "Bereinigung".

<a id="faq"></a>

## Fragen und Probleme

**Ein Feld fehlt in der Übersicht.**
Die Übersicht enthält nur Felder, die bereits empfangen wurden. Warten Sie auf das nächste Datenpaket der Station (oder das nächste Scheduler-Intervall).

**Die Übersicht zeigt einen Fehler oder bleibt leer.**
Prüfen Sie, ob iobroker.admin in Version 8 oder neuer installiert ist. Ohne empfangene Daten zeigt die Übersicht nur den Hinweis, dass noch keine Felder empfangen wurden.

**Eine Schaltfläche im Reiter "Bereinigung" meldet einen Fehler.**
Die Schaltflächen benötigen eine laufende Instanz. Starten Sie die Instanz und versuchen Sie es erneut.

**Ich habe ein Feld ausgeschaltet, aber der Datenpunkt ist noch vorhanden.**
Das ist so beabsichtigt: Das Ausschalten stoppt nur die Aktualisierung. Löschen Sie den Datenpunkt im Reiter "Bereinigung".

**Nach einem Update zeigt der Admin noch die alte Übersicht oder alte Beschriftungen.**
Der Admin behält geladene Komponenten und Übersetzungen, bis die Seite neu geladen wird. Laden Sie die Admin-Seite im Browser neu (F5, bei Bedarf Strg+Umschalt+R).