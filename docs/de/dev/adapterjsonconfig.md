---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/dev/adapterjsonconfig.md
title: ioBroker JSON-Konfiguration: Ein Leitfaden für Anfänger
hash: 7rsqoZ51KOGXgj9D2h7ROAbAfANOyRZFUscRDPiM0BM=
---
# ioBroker-JSON-Konfiguration: Ein Leitfaden für Einsteiger

Dieser Leitfaden erklärt, wie Sie Konfigurationsoptionen für Ihren ioBroker-Adapter mithilfe von JSON definieren. Dieser Ansatz bietet eine benutzerfreundlichere und flexiblere Möglichkeit, Adaptereinstellungen in der ioBroker-Admin-Oberfläche zu verwalten.

## Was Sie benötigen

- ioBroker Admin Version 6 (oder neuer)
- Grundlegendes Verständnis der JSON-Syntax

## Vorteile der JSON-Konfiguration

- Verbesserte Benutzerfreundlichkeit bei der Konfiguration von Adaptern
- Einfachere Integration komplexer Konfigurationsoptionen
- Klare Trennung zwischen Adaptercode und Konfiguration

## Erste Schritte

1. **Konfigurationsdatei definieren:**

   - Erstellen Sie eine Datei mit dem Namen `jsonConfig.json` oder `jsonConfig.json5` im Admin-Verzeichnis Ihres Adapters.
   - JSON5 ist eine Obermenge von JSON, die Kommentare erlaubt und die Konfigurationsdatei dadurch besser lesbar macht.

2. **JSON-Konfiguration aktivieren:**

   - Fügen Sie in der Datei `io-package.json` Ihres Adapters unter dem Abschnitt `common` die folgende Zeile hinzu:

   ```json
   {
       "common": {
           "adminUI": {
               "config": "json"
           }
       }
   }
   ```

3. **Aufbau der Konfigurationsdatei:**

   Die Konfigurationsdatei definiert eine hierarchische Struktur aus Tabs, Panels und Steuerelementen. \
   Jedes Element besitzt bestimmte Attribute, die sein Verhalten und sein Erscheinungsbild in der Admin-Oberfläche festlegen.

   jsonConfig stellt automatisch sicher, dass die erfassten Daten als Konfigurationsdaten des Adapters gespeichert werden. Sie werden intern abgelegt, sodass sie im Adapter abgerufen und weiterverarbeitet werden können.

   Das folgende Beispiel erzeugt das folgende Konfigurationsobjekt:

```json5
{
  options1: {
    myPort: 1234,
    options: {
      myType: 1,
    },
    myBool: false,
  },
}
```

_Beginnt der Attributname mit "\_", wird er nicht im Objekt gespeichert._

## Beispiel einer jsonConfig mit mehreren Tabs

```json5
{
    "type": "tabs",
    "items": {
        "options1": {
            "type": "panel",
            "label": "Tab1",
            "icon": "base64 svg", // optional
            "items": {
                myPort: {
                    "type": "number",
                    "min": 1,
                    "max": 65565,
                    "label": "Number",
                    "sm": 6, // 1 - 12
                    "validator": "!!data.name", // else error
                    "hidden": "data.myType === 1", // hidden if myType is 1
                    "disabled": "data.myType === 2" // disabled if myType is 2
                },
                "options.myType": { // name could support more than one level
                    "newLine": true, // must start from new row
                    "type": "select",
                    "label": "Type",
                    "sm": 6, // 1 - 12
                    "options": [
                        {"label": "option 1", "value": 1},
                        {"label": "option 2", "value": 2}
                    ]
                },
                "myBool": {
                    "type": "checkbox",
                    "label": "My checkbox",
                },
                "_notSaved":"abc"
            }
        },
        "tab2": {
            "label": "Tab2",
            "type": "panel",
            "disabled": "data.myType === 1",
            "hidden": "data.myType === 2",
        }
    },
}
```

Weitere Beispiele finden Sie in vielen anderen Adaptern auf GitHub im jeweiligen Admin-Verzeichnis.

## Unterstützung für Entwicklungswerkzeuge

### VS Code

Um die Validierung der jsonConfig in VS Code zu aktivieren, muss der folgende Abschnitt in der Datei ".vscode/settings.json" ergänzt werden.

```json5
    "json.schemas": [
        {
            "fileMatch": ["admin/jsonConfig.json", "admin/jsonCustom.json", "admin/jsonTab.json"],
            "url": "https://raw.githubusercontent.com/ioBroker/ioBroker.admin/master/packages/jsonConfig/schemas/jsonConfig.json"
        }
    ]
```

## Gängige Steuerelemente

Eine jsonConfig besteht aus mehreren Elementen, die hierarchisch aufgebaut sind. \
Jedes der Elemente kann von einem der folgenden Typen sein.\
Manche Elemente können weitere untergeordnete Elemente enthalten.

Fast alle Komponenten sehen Sie in Aktion, wenn Sie diesen Adapter testen: [jsonconfig-demo](https://github.com/mcm4iob/ioBroker.jsonconfig-demo).\
Sie können ihn über das GitHub-Symbol im Admin installieren, indem Sie `iobroker.jsonconfig-demo` auf dem npm-Tab eingeben.

- [** `accordion`:**](#accordion) Akkordeon-Element für einklappbaren Inhalt (Admin 6.6.0 oder neuer)
- [** `alive`:**](#alive) Zeigt an, ob eine Instanz läuft (nur lesbar)
- [** `autocomplete`:**](#autocomplete) Eingabefeld mit Autovervollständigungsvorschlägen
- [** `autocompleteSendTo`:**](#autocompletesendto) Autovervollständigungs-Steuerelement mit Instanzwerten zum Senden von Daten
- [** `certificate`:**](#certificate) Verwaltet Zertifikate für sichere Verbindungen
- [** `certificateCollection`:**](#certificatecollection) Wählt eine Sammlung für Let's-Encrypt-Zertifikate aus
- [** `certificates`:**](#certificates) Universeller Typ zur Verwaltung verschiedener Zertifikatstypen (ab Admin 6.4.0)
- [** `checkbox`:**](#checkbox) Kontrollkästchen für boolesche Werte
- [** `checkDocker`:**](#checkdocker) Spezielle Komponente, die prüft, ob Docker verfügbar ist, und falls ja, ein Kontrollkästchen aktivieren lässt (ab Admin 7.8.0)
- [** `checkLicense`:**](#checklicense) Sehr spezielle Komponente zur Online-Prüfung der Lizenz
- [** `chips`:**](#chips) Benutzer können Wörter eingeben, die einem Array hinzugefügt werden
- [** `color`:**](#color) Farbauswahl
- [** `coordinates`:**](#coordinates) Ermittelt den aktuellen Standort und verwendet die `system.config`-Koordinaten, falls dies nicht in der Form `latitude,longitude` möglich ist.
- [** `credential`:**](#credential) Wählt einen Zugang aus dem zentralen Zugangsspeicher aus (verwaltet in den Admin-Einstellungen)
- [** `cron`:**](#cron) Konfiguriert Cron-Ausdrücke für die Planung von Aufgaben
- [** `custom`:**](#custom) Integriert benutzerdefinierte Komponenten für bestimmte Funktionen (nur Admin 6), oder Web-Komponenten von `@iobroker/web-components`
- [** `datePicker`:**](#datepicker) Ermöglicht Benutzern, ein Datum auszuwählen
- [** `deviceManager`:**](#devicemanager) Gerätemanager anzeigen
- [** `diskSelector`:**](#diskselector) Wählt eine Datei oder einen Ordner auf dem Datenträger des Hosts aus, auf dem die Instanz läuft (nur Admin)
- [** `divider`:**](#divider) Erzeugt eine horizontale Trennlinie
- [** `file`:**](#file) Eingabefeld mit Dateiauswahl und optionalen Upload-/Download-Funktionen (nur Admin 6)
- [** `fileSelector`:**](#fileselector) Ermöglicht Benutzern, Dateien aus dem System auszuwählen (nur Admin 6)
- [** `func`:**](#func) Wählt eine Funktion aus der Liste enum.func aus (nur Admin 6)
- [** `header`:**](#header) Erzeugt eine Überschrift in verschiedenen Größen (h1-h5)
- [** `iframe`:**](#iframe) Zeigt ein iFrame mit der angegebenen URL an (Admin >= 7.7.28)
- [** `iframeSendTo`:**](#iframe) Zeigt ein iFrame mit einer URL aus dem Backend an (Admin >= 7.7.28)
- [** `image`:**](#image) Lädt ein Bild hoch oder zeigt es an
- [** `imageSendTo`:**](#imagesendto) Zeigt ein vom Backend empfangenes Bild an und sendet anhand eines Befehls Daten
- [** `instance`:**](#instance) Wählt eine Adapterinstanz aus
- [** `interface`:**](#interface) Wählt die Schnittstelle des Hosts aus, auf dem die Instanz läuft
- [** `ip`:**](#ip) Eingabefeld für IP-Adressen mit erweiterten Optionen
- [** `jsonEditor`:**](#jsoneditor) JSON-Editor für komplexe Konfigurationsdaten
- [** `language`:**](#language) Wählt die Sprache der Benutzeroberfläche aus
- [** `license`:**](#license) Zeigt die Lizenzinformationen an, sofern sie noch nicht akzeptiert wurden.
- [** `number`:**](#number) Numerisches Eingabefeld mit Min-/Max-Werten und Schrittweite
- [** `oauth2`:**](#oauth2) Führt die OAuth2-Authentifizierung für den Adapter durch (ab Admin 7.6.18)
- [** `objectId`:**](#objectid) Wählt eine Objekt-ID mit Name, Farbe und Symbol aus
- [** `panel`:**](#panel) Registerkarte mit Elementen
- [** `password`:**](#password) Passwort-Eingabefeld
- [** `pattern`:**](#pattern) Schreibgeschütztes Feld, das ein Muster anzeigt (z. B. eine URL)
- [** `port`:**](#port) Spezielle Eingabe für Ports
- [** `qrCode`:**](#qrcode) Zeigt Daten als QR-Code an (ab Admin 7.0.18)
- [** `qrCodeSendTo`:**](#qrcodesendto) Zeigt einen QR-Code mit vom Backend empfangenen Daten an
- [** `room`:**](#room) Wählt einen Raum aus der Liste `enum.room` aus (nur Admin 6)
- [** `select`:**](#select) Dropdown-Menü mit vordefinierten Optionen
- [** `selectSendTo`:**](#selectsendto) Dropdown-Menü mit Instanzwerten zum Senden von Daten
- [** `sendTo`:**](#sendto) Schaltfläche, die eine Anfrage an eine Instanz sendet
- [** `setState`:**](#setstate) Schaltfläche, die den Zustand einer Instanz setzt
- [** `slider`:**](#slider) Schieberegler zur Auswahl eines Wertes innerhalb eines Bereichs (nur Admin 6)
- [** `state`:**](#state) Zeigt ein Steuerelement oder eine Information aus dem Datenpunkt an (Admin >= 7.1.0)
- [** `staticImage`:**](#staticimage) Zeigt ein statisches Bild an
- [** `staticInfo`:**](#staticinfo) Zeigt statische Informationen in vorformatierter Form an, z. B. "Titel: Wert Einheit" (Admin >= 7.3.3)
- [** `staticLink`:**](#staticlink) Erstellt einen statischen Link
- [** `staticText`:**](#statictext) Zeigt statischen Text an (z. B. eine Beschreibung)
- [** `table`:**](#table) Tabelle mit Zeilen, die hinzugefügt, gelöscht oder neu angeordnet werden können
- [** `tabs`:**](#tabs) Tabs mit Elementen
- [** `text`:**](#text) Ein- oder mehrzeiliges Texteingabefeld
- [** `textSendTo`:**](#textsendto) Zeigt ein schreibgeschütztes Steuerelement mit den aus der Instanz übernommenen Werten an.
- [** `timePicker`:**](#timepicker) Ermöglicht es Benutzern, eine Uhrzeit auszuwählen
- [** `user`:**](#user) Wählt einen Benutzer aus der `system.user`-Liste aus
- [** `uuid`:**](#uuid) Zeigt die ioBroker-UUID an
- [** `yamlEditor`:**](#yamleditor) YAML-Editor für komplexe Konfigurationsdaten (Admin >= 7.7.30)

Mit der JSON-Konfiguration lässt sich eine benutzerfreundliche und \
anpassbare Konfigurationsoberfläche für Ihren ioBroker-Adapter erstellen.

## Beispielprojekte

| Typ                            | Link                                                                                                                                                                                               |
| ------------------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mehrere Tabs:                  | [`ioBroker.admin`](https://github.com/ioBroker/ioBroker.admin/blob/master/admin/jsonConfig.json5)                                                                                                  |
| Nur ein Panel:                 | [`ioBroker.dwd`](https://github.com/ioBroker/ioBroker.dwd/blob/master/admin/jsonConfig.json)                                                                                                       |
| Benutzerdefinierte Komponente: | [`telegram`](https://github.com/iobroker-community-adapters/ioBroker.telegram/tree/master/src-admin) oder in [`pushbullet`](https://github.com/Jens1809/ioBroker.pushbullet/tree/master/src-admin) |
| Validierung:                   |                                                                                                                                                                                                    |

## Aufteilung großer Konfigurationen

## Includes

Erfordert Admin 6.17.1 oder neuer.

Um komplexe JSON-Dateien zu schreiben, können Sie andere JSON-Dateien einbinden.
Die eingebundene Datei muss sich im selben Verzeichnis wie die Hauptdatei befinden.

```json5
{
  tabs: {
    tab1: {
      type: "panel", // data will be combined with the content of "tab1.json". If the same attribute is defined in both files, the value from the included file will be used.
      "#include": "tab1.json",
    },
  },
}
```

## i18n - Internationalisierung

Es gibt mehrere Möglichkeiten, die Übersetzungen bereitzustellen. Nur die erste ist mit unserem Community-Übersetzungswerkzeug Weblate kompatibel und sollte daher gegenüber den anderen bevorzugt werden!

Um die Übersetzungsfunktion zu aktivieren, müssen Sie die Eigenschaft i18n auf der obersten Ebene des JSON-Konfigurationsobjekts angeben und aktivieren.

```json5
{
  i18n: true,
}
```

### Übersetzung in separaten Dateien: kompatibel mit Weblate

Standardmäßig müssen die Dateien in den folgenden Verzeichnissen liegen:

```text
admin/i18n/de/translations.json
admin/i18n/en/translations.json
```

oder

```text
admin/i18n/de.json
admin/i18n/en.json
```

Zusätzlich kann der Benutzer den Pfad zu `i18n`-Dateien angeben, `i18n`: `customI18n`, und Dateien in admin bereitstellen:

```json5
  "i18n": "customI18n",
```

```text
admin/customI18n/de/translations.json
admin/customI18n/en/translations.json
```

oder

```text
admin/customI18n/de.json
admin/customI18n/en.json
```

Der Aufbau einer Datei entspricht der folgenden Struktur

**en.json:**

```json5
{
  i18nText1: "Open",
  i18nText2: "Close",
  "This is a Text": "This is a Text",
}
```

**de.json:**

```json5
{
  i18nText1: "Öffnen",
  i18nText2: "Schließen",
  "This is a Text": "Dies ist ein Text",
}
```

Bei der Suche nach einer Übersetzung wird die Information im jeweiligen Feld verwendet, um die Eigenschaft mit dem Text in den Dateien zu finden. Wird die Eigenschaft nicht gefunden, bleibt die Information aus dem Feld erhalten. Es wird empfohlen, den Text auf Englisch einzugeben.

### Übersetzung direkt in den Feldern angeben

Übersetzungen können in allen Feldern angegeben werden, die Text enthalten können. Beispiele für solche Felder sind label, title, tooltip, text usw.

```json5
   "type": "text",
   "label: {
        "en": "house",
        "de": "Haus"
    }
}
```

### Übersetzung direkt im i18n-Objekt angeben

Die Übersetzungen können auch direkt als Objekt im Attribut `i18n` auf der obersten Ebene des `jsonConfig`-Objekts angegeben werden.

Bei der Suche nach einer Übersetzung wird die Information im jeweiligen Feld verwendet, um die Eigenschaft mit dem Text im i18n-Objekt zu finden.
Wird die Eigenschaft nicht gefunden, bleibt die Information aus dem Feld erhalten.
Es wird empfohlen, den Text auf Englisch einzugeben.

## Elementtypen

Jedes Element kann [allgemeine Attribute](#common-attributes-of-controls) sowie die speziellen Attribute des jeweiligen Typs haben, wie folgt

### `tabs`

Tabs mit Elementen

| Eigentum       | Beschreibung                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------- |
| `items`        | Objekt mit Panels `{"tab1": {}, "tab2": {}...}`                                                       |
| `iconPosition` | `bottom`, `end`, `start` oder `top`. Nur für Panels, die das Attribut `icon` haben. Standard: `start` |
| `tabsStyle`    | CSS-Styles im React-Format (`marginLeft` und nicht `margin-left`) für die Mui-Tabs-Komponente         |

### `panel`

Tab mit Elementen

| Eigentum      | Beschreibung                                                                                                                                                 |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `icon`        | Tab kann ein Icon (Base64-ähnlich `data:image/svg+xml;base64,...`) oder `jpg/png`-Bilder (endet mit `.png`) haben                                            |
| `label`       | Beschriftung des Tabs                                                                                                                                        |
| `items`       | Objekt `{"attr1": {}, "attr2": {}}...`                                                                                                                       |
| `collapsable` | Nur möglich, wenn nicht Teil von Tabs[jsonConfig.json](..%2F..%2F..%2F..%2F..%2FioBroker.ring%2Fadmin%2FjsonConfig.json)                                     |
| `color`       | Farbe des einklappbaren Headers `primary` oder `secondary` oder keine                                                                                        |
| `innerStyle`  | CSS-Styles für das innere div im React-Format (`marginLeft` und nicht `margin-left`) für die Panel-Komponente. Wird nicht für einklappbare Panels verwendet. |

### `text`

Text-Komponente

| Eigentum          | Beschreibung                                                                                                           |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------- |
| `maxLength`       | maximale Länge des Textes im Feld                                                                                      |
| `readOnly`        | Schreibgeschütztes Feld                                                                                                |
| `copyToClipboard` | Schaltfläche zum Kopieren in die Zwischenablage anzeigen, aber nur, wenn disabled oder readOnly auf true gesetzt ist   |
| `trim`            | Standard ist true. Setzen Sie dieses Attribut auf `false`, wenn kein Trimmen gewünscht ist.                            |
| `minRows`         | Standard ist 1. Setzen Sie dieses Attribut auf `2` oder höher, wenn Sie ein Textarea mit mehr als einer Zeile möchten. |
| `maxRows`         | Maximale Zeilenanzahl des Textarea. Wird nur verwendet, wenn `minRows` > 1 ist.                                        |
| `noClearButton`   | Wenn true, wird die Schaltfläche zum Leeren nicht angezeigt (Admin >= 6.17.13)                                         |
| `validateJson`    | Wenn true, wird der Text als JSON validiert                                                                            |
| `allowEmpty`      | Bei true wird das JSON nur dann validiert, wenn der Wert nicht leer ist                                                |
| `time`            | Der Wert ist Zeit in ms oder ein String. Wird nur mit dem Flag readOnly verwendet                                      |
| `translate`       | Der Wert ist ein i18n-Schlüssel, siehe unten                                                                           |

Mit `translate: true` ist der Wert ein Schlüssel aus den i18n-Dateien des Adapters:

- Mit `readOnly: true` wird der Schlüssel gespeichert und in der Sprache des Benutzers übersetzt angezeigt (wie `staticText`, aber auch in einer Tabelle)
- Ohne `readOnly` wird der Schlüssel in `default` einmalig übersetzt, wenn der Standardwert in die Konfiguration geschrieben wird, und zwar in die Sprache des Benutzers. Danach ist er ein normaler Text, den der Benutzer bearbeiten kann, und er wird nicht mehr übersetzt. In einer `table` betrifft dies den `default` der Spalte (neue Zeilen) und die Zeilen in `default` der Tabelle. Der Standard wird nur verwendet, wenn das Attribut nicht in `native` von `io-package.json` vorhanden ist, daher sollte es dort nicht definiert werden.

### `number`

| Eigentum | Beschreibung | Bemerkung      |
| -------- | ------------ | -------------- |
| `min`    | Minimalwert  |                |
| `max`    | Maximalwert  |                |
| `step`   | Schrittweite |                |
| `unit`   | Einheit      | Admin >= 7.4.9 |

### `color`

Farbauswahl

| Eigentum        | Beschreibung                                                                   |
| --------------- | ------------------------------------------------------------------------------ |
| `noClearButton` | Wenn true, wird die Schaltfläche zum Leeren nicht angezeigt (Admin >= 6.17.13) |

### `checkbox`

Checkbox anzeigen

### `slider`

Schieberegler anzeigen (nur Admin6)

| Eigentum | Beschreibung                   |
| -------- | ------------------------------ |
| `min`    | (Standard 0)                   |
| `max`    | (Standard 100)                 |
| `step`   | (Standard `(max - min) / 100`) |
| `unit`   | Einheit des Schiebereglers     |

### `qrCode`

Daten in einem QR-Code anzeigen (Admin >= 7.0.18)

| Eigentum  | Beschreibung                             |
| --------- | ---------------------------------------- |
| `data`    | Die Daten, die im QR-Code kodiert werden |
| `size`    | Größe des QR-Codes                       |
| `fgColor` | Vordergrundfarbe                         |
| `bgColor` | Hintergrundfarbe                         |
| `level`   | QR-Code-Level (`L` `M` `Q` `H`)          |

### `ip`

Bind-Adresse

| Eigentum           | Beschreibung                       |
| ------------------ | ---------------------------------- |
| `listenOnAllPorts` | 0.0.0.0 zur Auswahl hinzufügen     |
| `onlyIp4`          | Nur IPv4-Adressen anzeigen         |
| `onlyIp6`          | Nur IPv6-Adressen anzeigen         |
| `noInternal`       | Interne IP-Adressen nicht anzeigen |

### `user`

Benutzer aus system.user auswählen (mit Farbe und Icon)

| Eigentum | Beschreibung      |
| -------- | ----------------- |
| `short`  | Kein system.user. |

### `room`

Raum aus `enum.room` auswählen (mit Farbe und Icon) - (nur Admin6)

| Eigentum          | Beschreibung         |
| ----------------- | -------------------- |
| `short`           | Keine `enum.rooms.`  |
| `allowDeactivate` | Leeren Raum zulassen |

### `func`

Funktion aus `enum.func` auswählen (mit Farbe und Icon) - (nur Admin6)

| Eigentum          | Beschreibung                  |
| ----------------- | ----------------------------- |
| `short`           | Keine `enum.func.`            |
| `allowDeactivate` | Leere Funktionalität zulassen |

### `select`

| Eigentum        | Beschreibung                                                                                                            |
| --------------- | ----------------------------------------------------------------------------------------------------------------------- |
| `options`       | Objekt mit Beschriftungen, optionalen Übersetzungen, optionaler Gruppierung und Werten                                  |
| `multiple`      | Mehrfachauswahl (ab 7.6.5)                                                                                              |
| `showAllValues` | Eintrag auch dann anzeigen, wenn für ihn keine Beschriftung gefunden wurde (bei Mehrfachauswahl), Standard=`true`       |
| `format`        | Darstellungsformat: `"dropdown"` (Standard) oder `"radio"`, um Optionen als Radio-Buttons statt als Dropdown anzuzeigen |
| `horizontal`    | Wenn `true`, werden Radio-Buttons horizontal angezeigt (gilt nur, wenn `format` auf `"radio"` gesetzt ist) (ab v8.3.3)  |

Jede Option in `options` kann Folgendes haben:

| Eigentum           | Beschreibung                                                                               |
| ------------------ | ------------------------------------------------------------------------------------------ |
| `label`            | Beschriftung der Option (kann ein String oder ein übersetzbares Objekt sein)               |
| `value`            | Wert der Option                                                                            |
| `color`            | Farbe des Optionstextes                                                                    |
| `hidden`           | Formel oder boolescher Wert, um die Option ein- oder auszublenden                          |
| `os`               | Option nur auf diesen Betriebssystemen des Hosts anzeigen                                  |
| `notOs`            | Option auf diesen Betriebssystemen des Hosts nicht anzeigen                                |
| `docker`           | Option nur anzeigen, wenn ioBroker in Docker läuft (`true`) oder nicht (`false`)           |
| `hiddenByAdapters` | Option ausblenden, wenn mindestens einer dieser Adapter installiert ist: `["zigbee"]`      |
| `showByAdapters`   | Option nur anzeigen, wenn mindestens einer dieser Adapter installiert ist: `["zigbee"]`    |
| `description`      | Beschreibung, die unter der Beschriftung der Option angezeigt wird (kann übersetzbar sein) |
| `icon`             | Icon-URL oder Base64-String, der neben der Option angezeigt wird (ab v8.3.3)               |
| `noTranslation`    | Beschriftung dieser Option nicht übersetzen                                                |

#### Beispiel für `select options`

```json5
[
  {"label": {"en": "option 1"}, "value": 1}, //...
]
```

oder

```json
[
   {
      "items": [
         {"label": "Val1", "value": 1},
         {"label": "Val2", "value": 2}
         ],
      "name": "group1"
   },
   {
      "items": [
         {"label": "Val3", "value": 3},
         {"label": "Val4", "value": 4}
      ],
      "name": "group2"
   },
   {"label": "Val5", "value": 5}
]
```

### `autocomplete`

| Eigentum   | Beschreibung                                                                                                                                  |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `options`  | `["value1", "value2", ...]` oder `[{"value": "value", "label": "Value1"}, "value2", ...]` (Schlüssel und Namen (Werte) müssen eindeutig sein) |
| `freeSolo` | Setzen Sie `freeSolo` auf `true`, damit das Textfeld einen beliebigen Wert enthalten kann.                                                    |

Jede Option in `options` kann `label`, `value`, `color`, `hidden`, `icon` und `noTranslation` haben (Bezeichnung dieser Option nicht übersetzen). Ein als Freitext eingegebener Wert wird niemals übersetzt.

### `image`

Speichert das Bild als Datei des `adapter.X`-Objekts oder als Base64 im Attribut

| Eigentum     | Beschreibung                                                                                                                                     |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| `filename`   | Der Dateiname ist der Strukturname. Im folgenden Beispiel ist `login-bg.png` der Dateiname für `writeFile("myAdapter.INSTANCE", "login-bg.png")` |
| `accept`     | HTML-Attribut accept, z. B. `{ 'image/**': [], 'application/pdf': ['.pdf'] }`, Standard `{ 'image/*': [] }`                                      |
| `maxSize`    | Maximale Größe der hochzuladenden Datei                                                                                                          |
| `base64`     | Wenn wahr, wird das Bild als Data-URL im Attribut gespeichert, andernfalls als Binärdaten im Dateispeicher                                       |
| `crop`       | Wenn wahr, kann der Benutzer das Bild zuschneiden                                                                                                |
| `!maxWidth`  |                                                                                                                                                  |
| `!maxHeight` |                                                                                                                                                  |
| `!square`    | Die Breite muss gleich der Höhe sein, oder das Zuschneiden muss nur Quadrate als Form zulassen                                                   |

#### Beispiel für `image`

```json
  "login-bg.png": {
       "type": "image",
       "accept": "image/png",
       "label": {
         "en": "Upload image"
       },
       "crop": true
     },
     "picture": {
       "type": "image",
       "base64": true,
       "accept": "image/*",
       "label": {
         "en": "Upload image"
       },
       "crop": true
     }
  }
```

### `oauth2`

(admin >= 6.17.18)

Zeigt die Schaltfläche OAuth2-Authentifizierung an, um die Refresh- und Access-Tokens für den Adapter zu erhalten.

Um dies zu nutzen, müssen Sie zunächst die OAuth2-Daten (Client-ID, Secret usw.) an das ioBroker-Wartungsteam übermitteln, damit diese in die Cloud aufgenommen werden können.

| Eigentum          | Beschreibung                                                                                                                                                              |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `identifier`      | OAuth2-Kennung, z. B. `spotify`, `google`, `dropbox`, `microsoft`                                                                                                         |
| `saveTokenIn`     | Optionaler Datenpunktname, unter dem das Token gespeichert wird. Standard ist `oauth2Tokens`. Der Pfad ist relativ zur Adapterinstanz, z. B. `adapterName.X.oauth2Tokens` |
| `scope`           | Optionale Scopes, durch Leerzeichen getrennt, z. B. `user-read-private user-read-email`                                                                                   |
| `refreshLabel`    | Optionale Beschriftung der Schaltfläche zum Aktualisieren des Tokens                                                                                                      |
| `ownClientId`     | Optionaler Attributname, unter dem die eigene OAuth-Client-ID des Benutzers gespeichert wird. Wenn gesetzt, wird ein Eingabefeld für die Client-ID angezeigt              |
| `ownClientSecret` | Optionaler Attributname, unter dem das eigene OAuth-Client-Secret des Benutzers gespeichert wird. Wenn gesetzt, wird ein Eingabefeld für das Client-Secret angezeigt      |

#### Beispiel für `oauth2`

```json
  "_oauth2": {
       "type": "oauth2",
       "identifier": "spotify",
       "label": "Get Spotify OAuth2 Token",
       "refreshLabel": "Refresh Spotify OAuth2 Token",
       "icon": "data:image/svg+xml;base64,...",
  }
```

Weitere Informationen finden Sie in [OAUTH2.md](OAUTH2.md).

### `objectId`

Objekt-ID: anzeigen mit Name, Farbe und Symbol

| Eigentum       | Beschreibung                                                                                                                                                                                                                                                                                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `types`        | Gewünschter Typ: `channel`, `device`, ... (standardmäßig nur `state`). Die Pluralform wird verwendet, weil `type` bereits belegt ist.                                                                                                                                                                                                                                 |
| `root`         | \[optional] Nur dieses Wurzelobjekt und seine untergeordneten Objekte anzeigen                                                                                                                                                                                                                                                                                        |
| `customFilter` | \[optional] Kann nicht zusammen mit den Einstellungen `types` verwendet werden. Es ist ein Objekt und keine JSON-Zeichenkette.                                                                                                                                                                                                                                        |
| `filterFunc`   | \[optional] Kann nicht zusammen mit den Einstellungen `types` verwendet werden. Es ist eine Funktion, die für jedes Objekt aufgerufen wird und true oder false zurückgeben muss. Beispiel: `obj.common.type === 'number'`                                                                                                                                             |
| `fillOnSelect` | \[optional] Füllt weitere Konfigurationsfelder aus, wenn eine Objekt-ID ausgewählt wird. Format: `pathInObject1=>attr1,pathInObject2=>attr2(X)`. Ein Anhängen von `(X)` überschreibt nicht leere Felder. Beispiel: `common.name=>name,common.color=>color(X)` füllt das Feld `name` mit dem Namen des Objekts aus und überschreibt `color` mit der Farbe des Objekts. |
| `showValue`    | \[optional] Zeigt den Live-Wert des ausgewählten Datenpunkts mit seiner Einheit unter dem Feld an. Der Wert leuchtet grün, wenn er steigt, und rot, wenn er fällt, wie im Objekt-Browser. Funktioniert auch in den Spalten einer `table`.                                                                                                                             |
| `digits`       | \[optional] Anzahl der Nachkommastellen des Werts. Wird nur mit `showValue` verwendet.                                                                                                                                                                                                                                                                                |

#### Beispiele für `customFilter`

##### Nur Objekte mit bestimmten benutzerdefinierten Einstellungen anzeigen

`{common: {custom: true}}`

##### Nur Objekte mit benutzerdefinierten Einstellungen von sql.0 anzeigen (nur der spezifischen Instanz)

`{common: {custom: 'sql.0'}}`

##### Nur Objekte der Adapter `influxdb` oder `sql` oder `history` anzeigen

`{common: {custom: '_dataSources'}}`

##### Nur Objekte mit benutzerdefinierten Einstellungen für einen bestimmten Adapter anzeigen (alle Instanzen)

`{common: {custom: 'adapterName.'}}`

##### Nur Kanäle anzeigen

`{type: 'channel'}`

##### Nur Kanäle und Geräte anzeigen

`{type: ['channel', 'device']}`

##### Nur Datenpunkte vom Typ „number“ anzeigen

`{common: {type: 'number'}`

##### Nur Datenpunkte vom Typ „number“ und „string“ anzeigen

`{common: {type: ['number', 'string']}`

##### Nur Datenpunkte mit Rollen anzeigen, die mit switch beginnen

`{common: {role: 'switch'}`

##### Nur Datenpunkte mit Rollen anzeigen, die mit `switch` und `button` beginnen

`{common: {role: ['switch', 'button']}`

### `password`

Dieser Feldtyp hat nur Auswirkungen auf die Benutzeroberfläche.
Passwörter und andere sensible Daten sollten verschlüsselt gespeichert werden!
Dazu muss der Schlüssel in der io-package.json unter [encryptedNative](https://github.com/ioBroker/ioBroker.js-controller#automatically-encryptdecrypt-configuration-fields) angegeben werden.
Zusätzlich können Sie diese Eigenschaft davor schützen, an andere Adapter ausgeliefert zu werden, indem Sie sie in der `protectedNative`-Datei in `io-package.json` hinzufügen. `admin` und `cloud` ausgenommen.

| Eigentum    | Beschreibung                                                                                                                 |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------- |
| `repeat`    | Das Wiederholungspasswort muss mit dem Passwort verglichen werden                                                            |
| `visible`   | True, wenn das Anzeigen des Passworts über die Ansicht-Schaltfläche erlaubt ist (nur für ein neues Passwort bei der Eingabe) |
| `readOnly`  | Das Nur-Lesen-Flag. Sichtbar wird automatisch auf true gesetzt, wenn readOnly true ist                                       |
| `maxLength` | maximale Länge des Textes im Feld                                                                                            |

### `instance`

| Eigentum          | Beschreibung                                                                                                                                                                                            |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `adapter`         | Name des Adapters. Mit dem speziellen Namen `_dataSources` erhalten Sie alle Adapter mit dem Flag `common.getHistory`.                                                                                  |
| `adapters`        | Optionale Liste von Adaptern als Array von Zeichenketten, die angezeigt werden sollen. Wenn nicht definiert, werden alle Adapter angezeigt. Nur aktiv, wenn das Attribut `adapter` nicht definiert ist. |
| `allowDeactivate` | Wenn wahr, wird die zusätzliche Option „deactivate“ angezeigt                                                                                                                                           |
| `onlyEnabled`     | Wenn wahr, werden nur aktivierte Instanzen angezeigt                                                                                                                                                    |
| `long`            | Der Wert sieht aus wie `system.adapter.ADAPTER.0` und nicht wie `ADAPTER.0`                                                                                                                             |
| `short`           | Der Wert sieht aus wie `0` und nicht wie `ADAPTER.0`                                                                                                                                                    |
| `all`             | Fügt den Optionen die Option „all“ mit dem Wert `*` hinzu                                                                                                                                               |

### `chips`

Benutzer können das Wort eingeben, und es wird hinzugefügt (siehe Cloud => Dienste => Whitelist). Die Ausgabe ist ein Array, wenn kein `delimiter` definiert ist.

| Eigentum    | Beschreibung                                                                                                                                                                 |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `delimiter` | Wenn definiert, wird die Option als Zeichenkette mit Trennzeichen statt als Array gespeichert. Z. B. erhalten Sie durch `delimiter=;` `a;b;c` anstelle von `['a', 'b', 'c']` |

### `alive`

Nur ein Hinweis, ob die Instanz aktiv ist. Er kann in „hidden“ und „disabled“ verwendet werden (wird nicht in der Konfiguration gespeichert)

Nur Text mit einer Status-LED davor: Instanz läuft, Instanz läuft nicht. Die LED leuchtet auf, wenn die Instanz startet, und wackelt, wenn sie stoppt.

| Eigentum       | Beschreibung                                                                                                                                          |
| -------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| `instance`     | Prüft, ob die Instanz aktiv ist. Wenn nicht definiert, wird die aktuelle Instanz verwendet. Sie können das `${data.number}`-Muster im Text verwenden. |
| `textAlive`    | Der Standardtext ist `Instance %s is alive`, wobei %s durch `ADAPTER.0` ersetzt wird. Die Übersetzung muss in den i18n-Dateien vorhanden sein.        |
| `textNotAlive` | Der Standardtext ist `Instance %s is not alive`, wobei %s durch `ADAPTER.0` ersetzt wird. Die Übersetzung muss in den i18n-Dateien vorhanden sein.    |

### `pattern`

Das schreibgeschützte Feld mit einem Muster wie 'https\://${data.ip}:${data.port}' (wird nicht in der Konfiguration gespeichert). Textfeld mit dem Schreibschutz-Flag, das ein Muster anzeigt.

| Eigentum          | Beschreibung                     |
| ----------------- | -------------------------------- |
| `copyToClipboard` | bei true - Schaltfläche anzeigen |
| `pattern`         | Mein Muster                      |

### `sendTo`

Schaltfläche, die eine Anfrage an die aktuelle Instanz sendet (<https://github.com/iobroker-community-adapters/ioBroker.email/blob/master/admin/index_m.html#L128>)

| Eigentum        | Beschreibung                                                                                                                                                                                                                                                                                                                                                     |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command`       | (Standard `send`)                                                                                                                                                                                                                                                                                                                                                |
| `jsonData`      | Zeichenkette - `"{\"subject1\": \"${data.subject}\", \"options1\": {\"host\": \"${data.host}\"}}"`. Sie können die speziellen Variablen `data._origin` und `data._originIp` verwenden, um die Aufrufer-URL an die Instanz zu senden, z. B. `http://127.0.0.1:8081/admin`.                                                                                        |
| `data`          | Objekt - `{"subject1": 1, "data": "static"}`. Sie können jsonData oder data angeben, aber nicht beides.                                                                                                                                                                                                                                                          |
| `result`        | `{result1: {en: 'A'}, result2: {en: 'B'}}`. Wenn die Instanz `{result: 'result1'}` antwortet, wird der Text von `result1` angezeigt. Ein Text kann ein Schlüssel der i18n-Dateien des Adapters sein. Jedes andere Ergebnis wird unverändert angezeigt, übersetzt, falls es ein Schlüssel von i18n ist.                                                           |
| `error`         | `{error1: {en: 'E'}, error2: {en: 'E2'}}`. Dasselbe wie `result` für die Antwort `{error: 'error1'}`.                                                                                                                                                                                                                                                            |
| `variant`       | `contained`, `outlined` oder nichts. Variante der Schaltfläche.                                                                                                                                                                                                                                                                                                  |
| `openUrl`       | Wenn true - URL in einem neuen Tab öffnen, wenn die Antwort das Attribut `openUrl` enthält, z. B. `{"openUrl": "http://1.2.3.4:80/aaa", "window": "_blank", "saveConfig": true}`. Wenn `saveConfig` true ist, wird der Benutzer aufgefordert, die Konfiguration zu speichern.                                                                                    |
| `reloadBrowser` | Wenn true - das aktuelle Browserfenster neu laden, wenn die Antwort das Attribut `reloadBrowser` enthält, z. B. `{"reloadBrowser": true}`.                                                                                                                                                                                                                       |
| `window`        | Wenn `openUrl` true ist, ist dies ein Name des neuen Fensters. Kann überschrieben werden, wenn die Antwort das Attribut `window` enthält. `this.props.socket.sendTo(adapterName.instance, command \|\| 'send', data, result => {});`                                                                                                                             |
| `icon`          | Falls ein Symbol angezeigt werden soll: `auth`, `send`, `web`, `warning`, `error`, `info`, `search`. Sie können `base64`-Symbole verwenden (z. B. `data:image/svg+xml;base64,...`) oder `jpg/png`-Bilder (endet mit `.png`). (Wenn Sie weitere Symbole benötigen, stellen Sie bitte ein Issue.)                                                                  |
| `useNative`     | Wenn der Adapter ein Ergebnis mit dem Attribut `native` zurückgibt, wird es für die Konfiguration verwendet. Wenn `saveConfig` true ist, wird der Benutzer aufgefordert, die Konfiguration zu speichern.                                                                                                                                                         |
| `showProcess`   | Spinner anzeigen, während die Anfrage läuft.                                                                                                                                                                                                                                                                                                                     |
| `timeout`       | Timeout für die Anfrage in ms: danach meldet die Schaltfläche einen Fehler, und eine später eintreffende Antwort der Instanz wird verworfen. Standard: keiner - die Schaltfläche wartet auf die Antwort, höchstens so lange, wie die Verbindung der GUI wartet (`callbackTimeout` des Sockets, 30 s im ws-Client von ioBroker, seit 8.3.14 10 Minuten in admin). |
| `onLoaded`      | Die Schaltflächenlogik einmalig initial ausführen.                                                                                                                                                                                                                                                                                                               |
| `controlStyle`  | Stile für die Schaltfläche.                                                                                                                                                                                                                                                                                                                                      |
| `instance`      | Instanz, an die die Anfrage gesendet wird (z. B. `"admin.0"`). Überschreibt `oContext.instance`. Wenn nicht definiert, wird die Anfrage an die aktuelle Adapter-Instanz gesendet. Sie können im Text das Muster `${data.number}` verwenden.                                                                                                                      |

Die Schaltfläche bestätigt die Antwort der Instanz kurz: Bei Erfolg zeichnet sich ein Häkchen, bei einem Fehler ein Kreuz. Ein Erfolg ohne `result`, `openUrl` oder `copyDialog` wird nicht mehr mit einer "Ok"-Meldung bestätigt.

Wenn die Antwort `audio` enthält - die URL oder eine Data-URL einer Audiodatei, z. B. `{"audio": "data:audio/mpeg;base64,...", "result": "Generated in 2 s"}` - wird der Ton unter der Schaltfläche mit dem Player des Browsers abgespielt (Pause, erneut abspielen, Position, Lautstärke), und `result` wird unter dem Player statt in einer Meldung angezeigt. `openUrl` wird dann nicht geöffnet, daher kann ein Adapter es auch für ältere Admin-Versionen senden, die `audio` ignorieren. Der Player schließt sich mit seiner Schaltfläche oder mit dem nächsten Klick auf die Schaltfläche.
Die benannten Symbole `delete`, `refresh`, `upload` und `play` sind animiert: `refresh` dreht sich, der Upload-Pfeil bewegt sich nach oben und ein Ring dreht sich um `play`, solange die Anfrage läuft; der Deckel von `delete` öffnet sich beim Überfahren und bleibt offen, während der Bestätigungsdialog angezeigt wird.

### `setState`

Schaltfläche, die den Datenpunkt der Instanz setzt.

| Eigentum  | Beschreibung                                                                                                                                             |
| --------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `id`      | `system.adapter.myAdapter.%INSTANCE%.test`. Sie können den Platzhalter `%INSTANCE%` verwenden, um ihn durch den Namen der aktuellen Instanz zu ersetzen. |
| `ack`     | false (Standard false)                                                                                                                                   |
| `val`     | `${data.myText}\_test` oder Zahl. Der Typ wird automatisch anhand des Datenpunkttyps erkannt und die Umwandlung ebenfalls automatisch durchgeführt.      |
| `okText`  | Meldung, die beim Drücken der Schaltfläche angezeigt wird.                                                                                               |
| `variant` | `contained`, `outlined`, ''                                                                                                                              |

Die Schaltfläche zeigt nach dem Schreiben des Zustands kurz ein Häkchen an (auch ohne `okText`), bei einem Fehler ein Kreuz.

### `staticText`

Statischer Text wie Beschreibung

| Eigentum       | Beschreibung                                                                                                                                                                                                                                                                                                                       |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`        | mehrsprachiger Text                                                                                                                                                                                                                                                                                                                |
| `text`         | wie Bezeichnung                                                                                                                                                                                                                                                                                                                    |
| `format`       | `text` (Standard), `html`, `json` (ab Admin-Version 7.8.4)                                                                                                                                                                                                                                                                         |
| `href`         | Link. Der Link kann dynamisch sein, z. B. `#tab-objects/customs/${data.parentId}`                                                                                                                                                                                                                                                  |
| `target`       | `_blank` oder `_self` oder Fenstername. Bei relativen Links ist der Standard `_self`, bei absoluten `_blank`                                                                                                                                                                                                                       |
| `close`        | Wenn wahr, wird die GUI geschlossen (wird nicht für JsonConfig im Admin verwendet, sondern nur für dynamische GUI, und nur, wenn das Ziel `_self` ist)                                                                                                                                                                             |
| `button`       | Link als Schaltfläche anzeigen                                                                                                                                                                                                                                                                                                     |
| `variant`      | Art der Schaltfläche (`outlined`, `contained`, `text`)                                                                                                                                                                                                                                                                             |
| `color`        | Farbe der Schaltfläche (z. B. `primary`)                                                                                                                                                                                                                                                                                           |
| `icon`         | Ob ein Symbol angezeigt werden soll: `auth`, `send`, `web`, `warning`, `error`, `info`, `search`, `book`, `help`, `upload`. Sie können `base64` Symbole verwenden (beginnend mit `data:image/svg+xml;base64,...`) oder `jpg/png`-Bilder (endend mit `.png`). (Wenn Sie weitere Symbole benötigen, reichen Sie bitte ein Issue ein) |
| `controlStyle` | CSS-Stile im React-Format für die Schaltfläche oder das Steuerelement selbst                                                                                                                                                                                                                                                       |

Genau eines von `label` oder `text` muss angegeben werden - nicht beide

### `staticLink`

| Eigentum       | Beschreibung                                                                                                                                                                                                                                                                                                                       |
| -------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `label`        | mehrsprachiger Text                                                                                                                                                                                                                                                                                                                |
| `href`         | Link. Der Link kann dynamisch sein, z. B. `#tab-objects/customs/${data.parentId}`                                                                                                                                                                                                                                                  |
| `target`       | `_blank` oder `_self` oder Fenstername. Bei relativen Links ist der Standard `_self`, bei absoluten `_blank`                                                                                                                                                                                                                       |
| `close`        | Wenn wahr, wird die GUI geschlossen (wird nicht für JsonConfig im Admin verwendet, sondern nur für dynamische GUI, und nur, wenn das Ziel `_self` ist)                                                                                                                                                                             |
| `button`       | Link als Schaltfläche anzeigen                                                                                                                                                                                                                                                                                                     |
| `variant`      | Art der Schaltfläche (`outlined`, `contained`, `text`)                                                                                                                                                                                                                                                                             |
| `color`        | Farbe der Schaltfläche (z. B. `primary`)                                                                                                                                                                                                                                                                                           |
| `icon`         | Ob ein Symbol angezeigt werden soll: `auth`, `send`, `web`, `warning`, `error`, `info`, `search`, `book`, `help`, `upload`. Sie können `base64` Symbole verwenden (beginnend mit `data:image/svg+xml;base64,...`) oder `jpg/png`-Bilder (endend mit `.png`). (Wenn Sie weitere Symbole benötigen, reichen Sie bitte ein Issue ein) |
| `controlStyle` | CSS-Stile im React-Format für die Schaltfläche oder das Steuerelement selbst                                                                                                                                                                                                                                                       |
| `format`       | `text` (Standard), `html`, `json`                                                                                                                                                                                                                                                                                                  |

### `staticImage`

| Eigentum                  | Beschreibung                                                                                                              |
| ------------------------- | ------------------------------------------------------------------------------------------------------------------------- |
| `href`                    | optionaler HTTP-Link                                                                                                      |
| `src`                     | Name des Bildes (aus dem Admin-Verzeichnis)                                                                               |
| `showInDialog`            | Wenn wahr, wird ein kleines Vorschaubild angezeigt, und ein Klick darauf öffnet einen Dialog mit dem Bild in voller Größe |
| `showInDialogButtonLabel` | Wenn `showInDialog`, eine optionale Beschriftung für eine Schaltfläche, die ebenfalls den Dialog öffnet                   |
| `showInDialogSmallSize`   | Wenn `showInDialog`, die Höhe des kleinen Vorschaubilds in Pixeln (Standard 100)                                          |

### `table`

Tabelle mit Einträgen, die gelöscht, hinzugefügt, nach oben oder nach unten verschoben werden können

| Eigentum              | Beschreibung                                                                                                                                                                                              |
| --------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `items`               | `[{"type": see above, "width": px or %, "title": {"en": "header"}, "attr": "name", "filter": false, "sort": true, "default": ""}]`                                                                        |
| `noDelete`            | Boolescher Wert, ob Löschen oder Hinzufügen deaktiviert ist. Wenn `noDelete` auf false gesetzt ist, sollten Hinzufügen, Löschen und Nach-oben/Nach-unten-Verschieben funktionieren                        |
| `allowReorder`        | \[optional] - Wenn `noDelete` wahr ist, werden die Schaltflächen zum Nach-oben/unten-Verschieben trotzdem angezeigt, sodass die Zeilen neu angeordnet, aber nicht hinzugefügt oder gelöscht werden können |
| `objKeyName`          | (veraltete Einstellung, nicht mehr verwenden!) - Name des Schlüssels in `{"192.168.1.1": {delay: 1000, enabled: true}, "192.168.1.2": {delay: 2000, enabled: false}}`                                     |
| `objValueName`        | (veraltete Einstellung, nicht mehr verwenden!) - Name des Werts in `{"192.168.1.1": "value1", "192.168.1.2": "value2"}`                                                                                   |
| `allowAddByFilter`    | Ob Hinzufügen auch dann erlaubt ist, wenn ein Filter gesetzt ist                                                                                                                                          |
| `showSecondAddAt`     | Anzahl der Zeilen, ab der am Tabellenende eine zweite Hinzufügen-Schaltfläche angezeigt wird. Standard 5                                                                                                  |
| `showFirstAddOnTop`   | Erste Plus-Schaltfläche oben über der ersten Spalte statt links anzeigen.                                                                                                                                 |
| `clone`               | \[optional] - ob die Schaltfläche zum Klonen angezeigt werden soll. Bei true wird die Klonen-Schaltfläche angezeigt. Wenn ein Attributname angegeben wird, wird dieser Name eindeutig sein.               |
| `export`              | \[optional] - Ob die Exportieren-Schaltfläche angezeigt werden soll. Exportiert als CSV-Datei.                                                                                                            |
| `import`              | \[optional] - Ob die Importieren-Schaltfläche angezeigt werden soll. Importiert aus einer CSV-Datei.                                                                                                      |
| `uniqueColumns`       | \[optional] - Liste der Spalten angeben, deren Einträge eindeutig sein müssen                                                                                                                             |
| `encryptedAttributes` | \[optional] - Liste der Spalten angeben, die verschlüsselt werden sollen                                                                                                                                  |
| `useCardFor`          | \[optional] - Breakpoint, ab dem die Tabelle als Karten dargestellt wird: \["xs", "sm", "md", "lg", "xl"]                                                                                                 |
| `titleAttribute`      | \[optional] - Name des Attributs des Eintrags, der im Kartenmodus als Titel angezeigt werden soll.                                                                                                        |
| `compact`             | \[optional] - Bei wahr wird die Tabelle in einer kompakten Darstellung angezeigt                                                                                                                          |

Die Zellen einer `text`-Spalte mit `translate: true` sind i18n-Schlüssel: Sie werden mit `readOnly` übersetzt angezeigt, andernfalls werden die Schlüssel in `default` einmalig in Texte übersetzt. Siehe [`text`](#text).

```json
{
    "type": "table",
    "attr": "columns",
    "noDelete": true,
    "allowReorder": true,
    "items": [
        { "type": "checkbox", "attr": "enabled", "title": "Enabled", "width": "20%" },
        { "type": "text", "attr": "name", "title": "Name", "width": "40%", "translate": true },
        { "type": "text", "attr": "desc", "title": "Description", "width": "40%" }
    ],
    "default": [
        { "enabled": true, "name": "First_row", "desc": "this is 100" },
        { "enabled": false, "name": "Second_row", "desc": "this is 200" }
    ]
}
```

`label`, `help`, `tooltip` und `placeholder` einer Spalte sind in jeder Zeile gleich, es sei denn, sie sind ein Muster: In einer Zelle ist `data` die Zeile (die gesamte Konfiguration ist `globalData`). Das Ergebnis des Musters wird übersetzt, sodass daraus aus einem Wert der Zeile ein i18n-Schlüssel erstellt werden kann. Schreiben Sie keine Hilfetexte in die Zeilen selbst: Die Zeilen werden in der Konfiguration gespeichert, werden nicht mit dem Adapter aktualisiert, und neue Zeilen erhalten sie nicht.

```json5
{
    "type": "text",
    "attr": "desc",
    "title": "Command description",
    // i18n keys "help_%DATETIME%", "help_%CLASS%", ... in the translations of the adapter
    "help": "help_${data.cmd}",
    // or with a fallback text for unknown commands:
    // "help": "${{'%DATETIME%': 'help_datetime', '%CLASS%': 'help_class'}[data.cmd] || 'help_other'}"
}
```

### `accordion`

Akkordeon mit Elementen, die gelöscht, hinzugefügt, nach oben verschoben und nach unten verschoben werden können (Admin 6.6.0 und neuer)

| Eigentum        | Beschreibung                                                                                                                                                                                                                                                                                                                         |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `items`         | `[{"type": see above, "attr": "name", "default": ""}]`-Elemente können wie auf einem `panel` platziert werden (xs, sm, md, lg und newLine)                                                                                                                                                                                           |
| `titleAttr`     | Schlüssel der Elementliste, der als Name verwendet werden soll                                                                                                                                                                                                                                                                       |
| `titleCheckbox` | \[optional] - `attr` eines `checkbox`-Elements von `items` (z. B. `enabled`): Es wird als Kontrollkästchen im Kopf jedes Abschnitts statt im Abschnitt selbst angezeigt, und seine `label` ist der Tooltip. Ein Klick darauf klappt den Abschnitt nicht auf. Ein älterer Admin zeigt das Kontrollkästchen wie bisher im Abschnitt an |
| `noDelete`      | Boolescher Wert, ob Löschen oder Hinzufügen deaktiviert ist. Wenn `noDelete` auf false gesetzt ist, sollten Hinzufügen, Löschen und Nach-oben/Nach-unten-Verschieben funktionieren                                                                                                                                                   |
| `clone`         | \[optional] - ob die Schaltfläche zum Klonen angezeigt werden soll. Bei true wird die Klonen-Schaltfläche angezeigt. Wenn ein Attributname angegeben wird, wird dieser Name eindeutig sein.                                                                                                                                          |

### `jsonEditor`

Schaltfläche zum Öffnen eines JSON(5)-Editors. JSON5 wird ab Admin-Version 5.7.3 unterstützt

Der Editor-Dialog enthält eine Schaltfläche "JSON formatieren", die den Text mit 2 Leerzeichen neu einrückt (nur, wenn der Text gültiges JSON / JSON5 ist).

| Eigentum              | Beschreibung                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------ |
| `validateJson`        | Bei false wird der Text nicht als JSON validiert                                                       |
| `allowEmpty`          | Bei true wird das JSON nur dann validiert, wenn der Wert nicht leer ist                                |
| `json5`               | Ob das JSON5-Format erlaubt ist (ab 7.5.3)                                                             |
| `doNotApplyWithError` | Speichern des Wertes nicht erlauben, wenn ein Fehler im JSON oder JSON5 vorliegt (ab 7.5.3)            |
| `readOnly`            | Den Editor im Nur-Lese-Modus öffnen - der Editor kann geöffnet, aber der Inhalt nicht verändert werden |

Der Editor selbst gehört nicht zu dieser Bibliothek: Der Host übergibt ihn mit der Eigenschaft `AceEditor` von `JsonConfig` / `JsonConfigComponent`. `react-ace` bringt damit das gesamte `ace-builds` mit, das andernfalls in jedem Bundle landen würde, das diese Bibliothek verwendet, einschließlich benutzerdefinierter Komponenten von Adaptern, obwohl nur drei der sechzig Steuerelemente überhaupt einen Editor anzeigen. Ohne ihn greift das Feld auf ein einfaches Textfeld zurück, das weiterhin gelesen und beschrieben werden kann.

### `yamlEditor`

Schaltfläche zum Öffnen eines YAML-Editors mit Syntaxprüfung. (Ab Admin-Version 7.7.30)

| Eigentum              | Beschreibung                                                                                           |
| --------------------- | ------------------------------------------------------------------------------------------------------ |
| `validateYaml`        | Bei false wird der Text nicht als YAML validiert                                                       |
| `allowEmpty`          | Bei true wird das YAML nur dann validiert, wenn der Wert nicht leer ist                                |
| `doNotApplyWithError` | Speichern des Wertes nicht erlauben, wenn ein Fehler im YAML vorliegt                                  |
| `readOnly`            | Den Editor im Nur-Lese-Modus öffnen - der Editor kann geöffnet, aber der Inhalt nicht verändert werden |

### `language`

Sprache auswählen

| Eigentum | Beschreibung                                                                                                                       |
| -------- | ---------------------------------------------------------------------------------------------------------------------------------- |
| `system` | Die Verwendung der Systemsprache aus `system.config` als Standard erlauben (ist bei Auswahl leer, also ein leerer String als Wert) |

### `certificate`

| Eigentum   | Beschreibung                                                                                            |
| ---------- | ------------------------------------------------------------------------------------------------------- |
| `certType` | Eines von: `public`, `private`, `chained`. Ab 6.4.0 können Sie jedoch den Typ `certificates` verwenden. |

### `certificates`

Dies ist ein universeller Typ, der die Attribute `certPublic`, `certPrivate`, `certChained` und `leCollection` für Sie verwaltet.
Beispiel:

```json
{
  "_certs": {
    "type": "certificates",
    "newLine": true,
    "hidden": "!data.secure",
    "sm": 12
  }
}
```

### `certCollection`

Wählen Sie eine Zertifikatssammlung aus oder verwenden Sie einfach alle Sammlungen oder verwenden Sie Let's Encrypt gar nicht.

| Eigentum           | Beschreibung                 |
| ------------------ | ---------------------------- |
| `leCollectionName` | Name der Zertifikatssammlung |

### `credential`

Wählen Sie ein Credential aus dem zentralen Credential-Speicher aus. Die Credentials können in den Admin-Einstellungen verwaltet werden (Einstellungen → Credentials), und die Adapterkonfiguration speichert nur die ID des ausgewählten Credentials (z. B. `system.credentials.anthropic`) im jeweiligen Attribut.

Sofern `disableCreation` nicht gesetzt ist, wird neben der Auswahl eine **➕-Schaltfläche** angezeigt, die direkt dort einen kleinen Dialog "Credential hinzufügen" öffnet - ähnlich wie im Admin-Dialog. Er bietet Vorlagen (mit Symbolen), gefiltert nach `credentialType` (z. B. Anthropic / ChatGPT / Google Gemini für `ai`, plus die allgemeinen Vorlagen "Login & Passwort" und "Schlüssel"). Die gewählte Vorlage definiert das Formular, einen vorgeschlagenen Namen und das Symbol; die geheimen Felder werden beim Speichern mit dem Systemgeheimnis verschlüsselt. Das neu erstellte Credential wird als `system.credentials.<name>` gespeichert und sofort ausgewählt.

| Eigentum          | Beschreibung                                                                                                                                         |
| ----------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------- |
| `credentialType`  | Nur Credentials dieses Typs anzeigen: `email`, `cloud`, `ai` oder `custom`. Wenn nicht definiert, werden alle Credentials aufgelistet                |
| `disableCreation` | Bei `true` wird die ➕-Schaltfläche ausgeblendet, sodass der Benutzer nur ein vorhandenes Credential auswählen kann (hier ist kein Erstellen möglich) |

Beispiel:

```json
{
  "credentialId": {
    "type": "credential",
    "credentialType": "email",
    "label": "E-Mail account",
    "disableCreation": false,
    "sm": 6
  }
}
```

Jedes Credential hat eine von zwei Formen: `login` (ein Feld `login` und ein Feld `password`) oder `key` (ein einzelnes Feld `key`, z. B. ein API-Schlüssel). Im Adapter lesen und entschlüsseln Sie das Credential mit `@iobroker/adapter-core`:

```typescript
import { Credentials } from '@iobroker/adapter-core';

const cred = await Credentials.getCredentials<Credentials.LoginPasswordCredentials>(this, this.config.credentialId);
// cred.values.login, cred.values.password (already decrypted)
// or for the key form: Credentials.KeyCredentials -> cred.values.key
```

### `custom`

Nur Admin6

| Eigentum      | Beschreibung                                                                                                                               |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------ |
| `name`        | Komponentenname, der über Props übergeben wird, z. B. `ComponentInstancesEditor`                                                           |
| `url`         | Speicherort der Komponente                                                                                                                 |
| `i18n`        | true, wenn `i18n/xx.json`-Dateien im selben Verzeichnis wie die Komponente liegen, oder ein Übersetzungsobjekt `{"text1": {"en": Text1"}}` |
| `bundlerType` | Wenn das Modul in TypeScript geschrieben ist, setzen Sie es auf `module`. Ab Admin 7.5.x                                                   |

Oder eine Web-Komponente von [`@iobroker/web-components`](https://github.com/ioBroker/web-components) - dann werden `name`, `url`, `i18n` und `guiApi` nicht verwendet, siehe [Web-Komponente](#web-component):

| Eigentum       | Beschreibung                                                                                                                     |
| -------------- | -------------------------------------------------------------------------------------------------------------------------------- |
| `webComponent` | Die Manifest-Datei der Komponente, wie `webcomponents/my-editor.json`. Wird aufgelöst wie `url`                                  |
| `settings`     | optional: die Werte der Einstellungen ihres Manifests, wie `{ "oid": "${data.stateId}", "decimals": 1 }`                         |
| `height`       | optional: Höhe des Elements, eine Zahl in px oder eine CSS-Länge. `size.height` des Manifests, falls nicht gesetzt, sonst 200 px |

#### Beispiel für URL

- `custom/customComponents.js`: In diesem Fall werden die Dateien von `/adapter/ADAPTER_NAME/custom/customComponents.js` geladen
- `https://URL/myComponent`: direkt von URL
- `./adapter/ADAPTER_NAME/custom/customComponent.js`: In diesem Fall werden die Dateien von `/adapter/ADAPTER_NAME/custom/customComponents.js` geladen

### `datePicker`

Ermöglicht dem Benutzer die Auswahl eines Datums. Das UI-Format stammt aus der konfigurierten

### `timePicker`

Ermöglicht dem Benutzer die Auswahl eines Datums. Der zurückgegebene String ist ein parsebarer Datumsstring oder hat das Format `HH:mm:ss`

| Eigentum       | Beschreibung                                                                                                          |
| -------------- | --------------------------------------------------------------------------------------------------------------------- |
| `format`       | Das an die Datumsauswahl übergebene Format ist standardmäßig `HH:mm:ss`                                               |
| `views`        | Konfiguriert, welche Ansichten den Benutzern angezeigt werden sollen. Standardmäßig `['hours', 'minutes', 'seconds']` |
| `timeSteps`    | Stellt die verfügbaren Zeitschritte für jede Ansicht dar. Standardmäßig `{ hours: 1, minutes: 5, seconds: 5 }`        |
| `returnFormat` | `fullDate` oder `HH:mm:ss`. Standardmäßig vollständiges Datum aus Gründen der Abwärtskompatibilität.                  |

### `divider`

Horizontale Linie

| Eigentum | Beschreibung                                                                 |
| -------- | ---------------------------------------------------------------------------- |
| `height` | optionale Höhe: eine Zahl in Pixeln oder eine beliebige CSS-Länge, wie `1px` |
| `color`  | optionale Trennerfarbe: eine beliebige CSS-Farbe oder `primary`, `secondary` |

### `header`

| Eigentum | Beschreibung |
| -------- | ------------ |
| `text`   |              |
| `size`   | 1-5 => h1-h5 |

### `cron`

Zeigt CRON-Einstellungen an. Sie haben 3 Optionen:

- `simple` - zeigt einfache CRON-Einstellungen
- `complex` - zeigt CRON mit "Minuten", "Sekunden" und so weiter
- Keines von `simple` oder `complex` - Der Benutzer kann im Dialog zwischen einfach und komplex wechseln

| Eigentum  | Beschreibung                                          |
| --------- | ----------------------------------------------------- |
| `complex` | CRON mit "Minuten", "Sekunden" und so weiter anzeigen |
| `simple`  | einfache CRON-Einstellungen anzeigen                  |

### `fileSelector`

Wählen Sie eine Datei aus einem Ordner als Dropdown-Menü aus. Bei Bedarf können Sie in diesen Ordner auch eine neue Datei hochladen.

Nur Admin6

| Eigentum         | Beschreibung                                                                                                                                                                                                                                                                                                                                                   |
| ---------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `pattern`        | Muster für Dateierweiterungen. Erlaubt sind `**/*.ext`, um alle Dateien auch aus Unterordnern anzuzeigen, `*.ext`, um nur aus dem Root-Ordner anzuzeigen, oder `folderName/*.ext`, um alle Dateien in einem Unterordner `folderName` anzuzeigen. Standard ist `**/*.*`. Mehrere Muster werden durch `\|` getrennt, z. B. `ttsVoices/*.onnx\|ttsVoices/*.json`. |
| `multipleUpload` | \[optional] Erlaubt das gleichzeitige Hochladen mehrerer Dateien. Der ausgewählte Wert bleibt eine Datei; nach dem Hochladen wird die erste hochgeladene Datei ausgewählt, die dem ersten Muster entspricht.                                                                                                                                                   |
| `fileTypes`      | \[optional] Dateityp: `audio`, `image`, `text`                                                                                                                                                                                                                                                                                                                 |
| `objectID`       | Objekt-ID vom Typ `meta`. Sie können den speziellen Platzhalter `%INSTANCE%` verwenden, z. B. `myAdapter.%INSTANCE%.files`                                                                                                                                                                                                                                     |
| `upload`         | Pfad, in dem die hochgeladenen Dateien gespeichert werden, z. B. `folderName`. Ist nichts definiert, wird kein Upload-Feld angezeigt. Um im Root-Verzeichnis hochzuladen, setzen Sie dieses Feld auf `/`.                                                                                                                                                      |
| `refresh`        | Zeigt eine Schaltfläche zum Aktualisieren neben der Auswahl an.                                                                                                                                                                                                                                                                                                |
| `maxSize`        | maximale Dateigröße (Standard 2 MB)                                                                                                                                                                                                                                                                                                                            |
| `withFolder`     | Ordnernamen auch dann anzeigen, wenn alle Dateien im selben Ordner liegen                                                                                                                                                                                                                                                                                      |
| `delete`         | Löschen von Dateien erlauben                                                                                                                                                                                                                                                                                                                                   |
| `noNone`         | Option `none` nicht anzeigen                                                                                                                                                                                                                                                                                                                                   |
| `noSize`         | Dateigrößen nicht anzeigen                                                                                                                                                                                                                                                                                                                                     |

### `file`

Eingabefeld mit Dateiauswahl. Es wird als Textfeld mit einer Schaltfläche daneben angezeigt, die den Dialog öffnet.
Nur Admin6.

| Eigentum            | Beschreibung                                                                                   |
| ------------------- | ---------------------------------------------------------------------------------------------- |
| `disableEdit`       | ob der Benutzer den Dateinamen manuell eingeben kann und nicht nur über den Auswahldialog      |
| `limitPath`         | Auswahl auf ein bestimmtes Objekt vom Typ `meta` und den folgenden Pfad beschränken (optional) |
| `filterFiles`       | wie `['png', 'svg', 'bmp', 'jpg', 'jpeg', 'gif']`                                              |
| `allowUpload`       | Hochladen von Dateien erlaubt                                                                  |
| `allowDownload`     | Herunterladen von Dateien erlaubt (Standard true)                                              |
| `allowCreateFolder` | Erstellen von Ordnern erlaubt                                                                  |
| `allowView`         | Kachelansicht erlaubt (Standard true)                                                          |
| `showToolbar`       | Werkzeugleiste anzeigen (Standard true)                                                        |
| `selectOnlyFolders` | Benutzer kann nur Ordner auswählen (z. B. für den Upload-Pfad)                                 |
| `trim`              | Dateinamen kürzen                                                                              |

### `diskSelector`

Wählt eine Datei oder einen Ordner auf der Festplatte des Hosts aus, auf dem die Instanz läuft, und speichert dessen absoluten Pfad, z. B. `/opt/iobroker/iobroker-data/myAdapter.0/certs/key.pem`.
Es wird als Textfeld mit einer Schaltfläche daneben angezeigt, die einen Dialog zum Durchsuchen der Ordner öffnet.

`fileSelector` und `file` wählen Dateien aus dem ioBroker-Dateispeicher aus; `diskSelector` wählt echte Dateien auf der Festplatte aus, z. B. Zertifikate, eine Konfiguration für ein serielles Gerät oder einen Ordner für Backups.

- Der Host listet die Ordner mit den Rechten des Benutzers auf, unter dem ioBroker läuft (normalerweise `iobroker`): Was dieser Benutzer nicht lesen darf, wird nicht angezeigt, ebenso wenig Ordner, die er nicht betreten darf.
- Es ist immer die Festplatte des Hosts der Instanz, auch wenn Admin auf einem anderen Host läuft.
- Erfordert einen js-controller mit dem Feature `CONTROLLER_READ_DISK_DIR` auf diesem Host sowie einen Benutzer mit der Berechtigung für `cmdExec` (Administratoren). Andernfalls zeigt der Dialog an, warum, und der Pfad kann trotzdem manuell eingegeben werden (sofern nicht `disableEdit`).
- Mit `root` kann oberhalb dieses Ordners nichts ausgewählt werden, auch nicht über `..` oder einen symbolischen Link. Der Adapter muss den erhaltenen Pfad dennoch prüfen, da die Konfiguration auch auf anderen Wegen geändert werden kann.

| Eigentum      | Beschreibung                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
| ------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| `mode`        | `file` (Standard) oder `folder`                                                                                                                                                                                                                                                                                                                                                                                                                                    |
| `root`        | Ordner oberhalb dessen nichts ausgewählt werden kann: ein absoluter Pfad auf dem Host. Er kann mit `%DATA_DIR%` (`iobroker-data`), `%INSTANCE_DATA_DIR%` (`iobroker-data/<adapter>.<instance>`), `%IOBROKER_DIR%` (z. B. `/opt/iobroker`) oder `%HOME%` (Home-Verzeichnis des Benutzers, unter dem ioBroker läuft) beginnen. `%INSTANCE%` wird durch die Nummer der Instanz ersetzt. Standard: die gesamte Festplatte (unter Windows beginnend mit den Laufwerken) |
| `pattern`     | Muster der anzuzeigenden Dateien, z. B. `*.pem` oder `*.pem;*.crt` (Groß-/Kleinschreibung wird nicht beachtet). Nur im Modus `file`                                                                                                                                                                                                                                                                                                                                |
| `showHidden`  | Dateien und Ordner anzeigen, deren Namen mit einem Punkt beginnen                                                                                                                                                                                                                                                                                                                                                                                                  |
| `disableEdit` | Der Pfad kann nur im Dialog ausgewählt, nicht eingetippt werden. Standard: `true`, wenn `root` gesetzt ist, sonst `false`                                                                                                                                                                                                                                                                                                                                          |
| `placeholder` | Platzhalter des Textfelds                                                                                                                                                                                                                                                                                                                                                                                                                                          |

```json
{
    "certFile": {
        "type": "diskSelector",
        "label": "Certificate",
        "root": "%INSTANCE_DATA_DIR%",
        "pattern": "*.pem;*.crt"
    },
    "backupFolder": {
        "type": "diskSelector",
        "mode": "folder",
        "label": "Folder for the backups"
    }
}
```

Im Dialog wählt ein Klick einen Eintrag aus, ein Doppelklick öffnet einen Ordner oder übernimmt eine Datei. Der Pfeil bei einem Ordner öffnet ihn mit einem Klick.

### `imageSendTo`

zeigt das vom Backend empfangene Bild als Base64-String an

| Eigentum           | Beschreibung                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `width`            | Breite des QR-Codes in px                                                                                                                                                                                                                   |
| `height`           | Höhe des QR-Codes in px                                                                                                                                                                                                                     |
| `command`          | sendTo-Befehl                                                                                                                                                                                                                               |
| `jsonData`         | String - `{"subject1": "${data.subject}", "options1": {"host": "${data.host}"}}`. Diese Daten werden an das Backend gesendet                                                                                                                |
| `data`             | Objekt - `{"subject1": 1, "data": "static"}`. Sie können jsonData oder data angeben, aber nicht beides. Diese Daten werden an das Backend gesendet, wenn jsonData nicht definiert ist.                                                      |
| `sendFirstByClick` | Bild wird beim Klicken zuerst angezeigt. `true` - Standardtext (Zum Anzeigen klicken) oder spezifischer Text                                                                                                                                |
| `instance`         | Instanz, an die die Anfrage gesendet wird (z. B. `"admin.0"`). Überschreibt `oContext.instance`. Wenn nicht definiert, wird die Anfrage an die aktuelle Adapter-Instanz gesendet. Sie können im Text das Muster `${data.number}` verwenden. |

#### Beispiel für Code im Backend für `imageSendTo`

```js
adapter.on("message", (obj) => {
  if (obj.command === "send") {
    const QRCode = require("qrcode");
    QRCode.toDataURL(
      "3ca4234a-fd81-fdb8-5584-08c732f70e4d",
      (err, url) =>
        obj.callback && adapter.sendTo(obj.from, obj.command, url, obj.callback)
    );
  }
});
```

### `qrCodeSendTo`

Sendet einen Befehl an die Adapter-Instanz und zeigt die zurückgegebene Zeichenkette als QR-Code an. Das Backend muss eine einfache Zeichenkette zurückgeben (die zu kodierenden Daten).

| Eigentum           | Beschreibung                                                                                                                                                                                                                                |
| ------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command`          | sendTo-Befehl (Standard: `"send"`)                                                                                                                                                                                                          |
| `alsoDependsOn`    | Array von Attributnamen - der QR-Code wird aktualisiert, sobald sich eines dieser Attribute ändert                                                                                                                                          |
| `jsonData`         | String - `{"subject1": "${data.subject}", "options1": {"host": "${data.host}"}}`. Diese Daten werden an das Backend gesendet                                                                                                                |
| `data`             | Objekt - `{"subject1": 1, "data": "static"}`. Sie können jsonData oder data angeben, aber nicht beides. Diese Daten werden an das Backend gesendet, wenn jsonData nicht definiert ist.                                                      |
| `sendFirstByClick` | QR-Code erst nach einem Klick laden. `true` - Standardtext ("Zum Anzeigen klicken") oder ein eigener String bzw. Übersetzungsobjekt als Schaltflächenbeschriftung                                                                           |
| `size`             | Größe des QR-Codes in px                                                                                                                                                                                                                    |
| `fgColor`          | Vordergrundfarbe (Standard: `"#000000"`)                                                                                                                                                                                                    |
| `bgColor`          | Hintergrundfarbe (Standard: `"#ffffff"`)                                                                                                                                                                                                    |
| `level`            | Fehlerkorrekturstufe: `L`, `M`, `Q` oder `H` (Standard: `L`)                                                                                                                                                                                |
| `instance`         | Instanz, an die die Anfrage gesendet wird (z. B. `"admin.0"`). Überschreibt `oContext.instance`. Wenn nicht definiert, wird die Anfrage an die aktuelle Adapter-Instanz gesendet. Sie können im Text das Muster `${data.number}` verwenden. |

#### Beispiel für Code im Backend für `qrCodeSendTo`

```js
adapter.on("message", (obj) => {
    if (obj.command === "send") {
        // return the string to be encoded in the QR code
        obj.callback && adapter.sendTo(obj.from, obj.command, "https://example.com/pair?token=abc123", obj.callback);
    }
});
```

### `iframe`

Zeigt ein iframe mit der angegebenen URL an. (ab Admin 7.7.28)

| Eigentum          | Beschreibung                                                                                 |
| ----------------- | -------------------------------------------------------------------------------------------- |
| `url`             | URL, die im iframe angezeigt wird. Wenn definiert, wird es ein statisches Element            |
| `allowFullscreen` | Vollbildmodus erlauben (Standard: `false`)                                                   |
| `sandbox`         | Sandbox-Attribute für Sicherheitseinschränkungen (z. B. `"allow-same-origin allow-scripts"`) |
| `loading`         | Lazy Loading: `lazy` oder `eager` (Standard: `lazy`)                                         |
| `frameBorder`     | Breite des Rahmens des iframes (Standard: `0`)                                               |
| `reloadOnShow`    | iframe neu laden, sobald es im sichtbaren Bereich erscheint                                  |

#### Beispiel für `iframe`

```json
{
  "type": "iframe",
  "url": "https://example.com",
  "allowFullscreen": true,
  "sandbox": "allow-same-origin allow-scripts",
  "loading": "lazy",
  "reloadOnShow": false
}
```

### `iframeSendTo`

Zeigt ein iframe mit einer vom Backend empfangenen URL an. (ab Admin 7.7.28)

| Eigentum   | Beschreibung                                                                                                                                                                                                                                |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command`  | sendTo-Befehl                                                                                                                                                                                                                               |
| `jsonData` | String - `{"subject1": "${data.subject}", "options1": {"host": "${data.host}"}}`. Diese Daten werden an das Backend gesendet                                                                                                                |
| `data`     | Objekt - `{"subject1": 1, "data": "static"}`. Sie können jsonData oder data angeben, aber nicht beides. Diese Daten werden an das Backend gesendet, wenn jsonData nicht definiert ist.                                                      |
| `instance` | Instanz, an die die Anfrage gesendet wird (z. B. `"admin.0"`). Überschreibt `oContext.instance`. Wenn nicht definiert, wird die Anfrage an die aktuelle Adapter-Instanz gesendet. Sie können im Text das Muster `${data.number}` verwenden. |

Das Backend muss eine URL als String zurückgeben.

#### Beispiel für `iframeSendTo`

```json
{
  "type": "iframeSendTo",
  "command": "getUrl",
  "jsonData": "{\"param\": \"${data.value}\"}",
  "height": 600
}
```

#### Beispiel für Code im Backend für `iframeSendTo`

```js
adapter.on("message", (obj) => {
  if (obj.command === "getUrl") {
    const url = "https://example.com?param=" + obj.message.param;
    adapter.sendTo(obj.from, obj.command, url, obj.callback);
  }
});
```

### `selectSendTo`

Zeigt das Dropdown-Menü mit den von der Instanz übergebenen Werten an.

| Eigentum        | Beschreibung                                                                                                                                                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command`       | sendTo-Befehl                                                                                                                                                                                                                               |
| `jsonData`      | string - `{"subject1": "${data.subject}", "options1": {"host": "${data.host}"}}`. Diese Daten werden an das Backend gesendet                                                                                                                |
| `data`          | object - `{"subject1": 1, "data": "static"}`. Sie können jsonData oder data angeben, aber nicht beides. Diese Daten werden an das Backend gesendet, wenn jsonData nicht definiert ist.                                                      |
| `manual`        | Manuelle Bearbeitung erlauben. Ohne Dropdown-Menü (wenn die Instanz offline ist). Standard `true`.                                                                                                                                          |
| `multiple`      | Mehrfachauswahl                                                                                                                                                                                                                             |
| `showAllValues` | Eintrag auch dann anzeigen, wenn für ihn keine Beschriftung gefunden wurde (bei Mehrfachauswahl), Standard=`true`                                                                                                                           |
| `noTranslation` | Beschriftungen der Auswahlfelder nicht übersetzen. Um diese Option zu verwenden, muss Ihr Adapter einen Nachrichten-Handler implementieren. Das Ergebnis des Befehls muss ein Array der Form `[{"value": 1, "label": "one"}, ...]` sein     |
| `alsoDependsOn` | Bei Änderung welcher Attribute der Befehl erneut gesendet werden muss                                                                                                                                                                       |
| `instance`      | Instanz, an die die Anfrage gesendet wird (z. B. `"admin.0"`). Überschreibt `oContext.instance`. Wenn nicht definiert, wird die Anfrage an die aktuelle Adapter-Instanz gesendet. Sie können im Text das Muster `${data.number}` verwenden. |

Wenn die Instanz nicht aktiv ist oder keine Antwort liefert, die eine Liste ist, zeigt das Steuerelement ein Textfeld (mit `manual: true`, dem Standard), sodass der Wert bearbeitbar bleibt.

Der Backend-Handler kann Einträge mit einem optionalen `description`-Feld zurückgeben: `[{"value": 1, "label": "one", "description": "Some hint"}, ...]`. Die Beschreibung wird im Dropdown unterhalb der Bezeichnung angezeigt.
Ein Eintrag mit `"noTranslation": true` wird unverändert angezeigt, auch wenn `noTranslation` des Steuerelements nicht gesetzt ist: `[{"value": "abc", "label": "My device", "noTranslation": true}, ...]`.

#### Beispiel für Code im Backend für `selectSendTo`

```js
adapter.on("message", (obj) => {
  if (obj) {
    switch (obj.command) {
      case "command":
        if (obj.callback) {
          try {
            const { SerialPort } = require("serialport");
            if (SerialPort) {
              // read all found serial ports
              SerialPort.list()
                .then((ports) => {
                  adapter.log.info(`List of port: ${JSON.stringify(ports)}`);
                  adapter.sendTo(
                    obj.from,
                    obj.command,
                    ports.map((item) => ({
                      label: item.path,
                      value: item.path,
                    })),
                    obj.callback
                  );
                })
                .catch((e) => {
                  adapter.sendTo(obj.from, obj.command, [], obj.callback);
                  adapter.log.error(e);
                });
            } else {
              adapter.log.warn("Module serialport is not available");
              adapter.sendTo(
                obj.from,
                obj.command,
                [{ label: "Not available", value: "" }],
                obj.callback
              );
            }
          } catch (e) {
            adapter.sendTo(
              obj.from,
              obj.command,
              [{ label: "Not available", value: "" }],
              obj.callback
            );
          }
        }

        break;
    }
  }
});
```

### `autocompleteSendTo`

Zeigt ein Autocomplete-Steuerelement mit den angegebenen Werten aus den Instanzwerten an.

| Eigentum        | Beschreibung                                                                                                                                                                                                                                |
| --------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `command`       | sendTo-Befehl                                                                                                                                                                                                                               |
| `jsonData`      | string - `{"subject1": "${data.subject}", "options1": {"host": "${data.host}"}}`. Diese Daten werden an das Backend gesendet                                                                                                                |
| `data`          | object - `{"subject1": 1, "data": "static"}`. Sie können jsonData oder data angeben, aber nicht beides. Diese Daten werden an das Backend gesendet, wenn jsonData nicht definiert ist.                                                      |
| `freeSolo`      | Setzen Sie `freeSolo` auf `true`, damit das Textfeld einen beliebigen Wert enthalten kann.                                                                                                                                                  |
| `options`       | Optionen, die immer angezeigt werden, zusätzlich zum Ergebnis des Befehls: `["value1", {"value": "value2", "label": "Value2"}, ...]`                                                                                                        |
| `noTranslation` | die Bezeichnungen der Optionen nicht übersetzen                                                                                                                                                                                             |
| `alsoDependsOn` | Bei Änderung welcher Attribute der Befehl erneut gesendet werden muss                                                                                                                                                                       |
| `maxLength`     | maximale Länge des Textes im Feld                                                                                                                                                                                                           |
| `instance`      | Instanz, an die die Anfrage gesendet wird (z. B. `"admin.0"`). Überschreibt `oContext.instance`. Wenn nicht definiert, wird die Anfrage an die aktuelle Adapter-Instanz gesendet. Sie können im Text das Muster `${data.number}` verwenden. |

Um diese Option zu verwenden, muss Ihr Adapter einen Message-Handler implementieren:

Das Ergebnis des Befehls muss ein Array in der Form `["value1", {"value": "value2", "label": "Value2"}, ...]` sein (Schlüssel und Namen (Werte) müssen eindeutig sein). Ein Eintrag mit `"noTranslation": true` wird unverändert angezeigt: `{"value": "abc", "label": "My device", "noTranslation": true}`. Die Optionen aus `options` können ebenfalls `noTranslation` haben. Ein als Freitext eingegebener Wert wird niemals übersetzt. Siehe `selectSendTo` für ein Beispiel des Handlers.

### `textSendTo`

Zeigt ein schreibgeschütztes Steuerelement mit den angegebenen Werten aus den Instanzwerten an.

| Eigentum          | Beschreibung                                                                                                                                                                                                                                |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `container`       | `div`, `text`, `html`                                                                                                                                                                                                                       |
| `copyToClipboard` | bei true - Schaltfläche anzeigen                                                                                                                                                                                                            |
| `alsoDependsOn`   | Bei Änderung welcher Attribute der Befehl erneut gesendet werden muss                                                                                                                                                                       |
| `command`         | sendTo-Befehl                                                                                                                                                                                                                               |
| `jsonData`        | string - `{"subject1": "${data.subject}", "options1": {"host": "${data.host}"}}`. Diese Daten werden an das Backend gesendet                                                                                                                |
| `data`            | object - `{"subject1": 1, "data": "static"}`. Sie können jsonData oder data angeben, aber nicht beides. Diese Daten werden an das Backend gesendet, wenn jsonData nicht definiert ist.                                                      |
| `instance`        | Instanz, an die die Anfrage gesendet wird (z. B. `"admin.0"`). Überschreibt `oContext.instance`. Wenn nicht definiert, wird die Anfrage an die aktuelle Adapter-Instanz gesendet. Sie können im Text das Muster `${data.number}` verwenden. |

Um diese Option zu verwenden, muss Ihr Adapter einen Message-Handler implementieren:
Das Ergebnis des Befehls muss ein String oder Objekt mit den folgenden Parametern sein:

```json5
{
  text: "text to show", // mandatory
  style: { color: "red" }, // optional
  icon: "search", // optional. It could be base64 or link to an image in the same folder as jsonConfig.json file
  // possible predefined names: edit, rename, delete, refresh, add, search, unpair, pair, identify, play, stop, pause, forward, backward, next, previous, lamp, backlight, dimmer, socket, settings, group, user, qrcode, connection, no-connection, visible
  iconStyle: { width: 30 }, // optional
}
```

#### Beispiel für `textSendTo`

```js
adapter.on("message", (obj) => {
  if (obj) {
    switch (obj.command) {
      case "command":
        obj.callback &&
          adapter.sendTo(
            obj.from,
            obj.command,
            "Received " + JSON.stringify(obj.message),
            obj.callback
          );
        // or with style
        obj.callback &&
          adapter.sendTo(
            obj.from,
            obj.command,
            {
              text: "Received " + JSON.stringify(obj.message),
              style: { color: "red" },
              icon: "search",
              iconStyle: { width: 30 },
            },
            obj.callback
          );
        // or as html
        obj.callback &&
          adapter.sendTo(
            obj.from,
            obj.command,
            `<div style="color: green">${JSON.stringify(obj.message)}</div>`,
            obj.callback
          );
        break;
    }
  }
});
```

### `coordinates`

Ermittelt den aktuellen Standort und verwendet die `system.config`-Koordinaten, falls dies nicht möglich ist, im Format `latitude,longitude`

| Eigentum        | Beschreibung                                                                                                                                                                                               |
| --------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `divider`       | Trennzeichen zwischen Breiten- und Längengrad. Standard "," (wird verwendet, wenn longitudeName und latitudeName nicht definiert sind)                                                                     |
| `autoInit`      | Feld mit den aktuellen Koordinaten initialisieren, falls leer                                                                                                                                              |
| `longitudeName` | falls definiert, wird der Längengrad in diesem Attribut gespeichert, das Trennzeichen wird ignoriert                                                                                                       |
| `latitudeName`  | falls definiert, wird der Breitengrad in diesem Attribut gespeichert, das Trennzeichen wird ignoriert                                                                                                      |
| `useSystemName` | falls definiert, wird das Kontrollkästchen mit "Use system settings" angezeigt, und Breiten- und Längengrad werden aus `system.config` gelesen, ein Boolean wird unter dem angegebenen Namen gespeichert   |
| `map`           | zeigt die Position unterhalb der Felder auf einer OpenStreetMap an. Ein Klick auf die Karte oder das Ziehen der Markierung setzt die Position (ab 10.1.16)                                                 |
| `mapHeight`     | Höhe der Karte in Pixeln. Standard 300 (ab 10.1.16)                                                                                                                                                        |
| `mapZoom`       | Zoomstufe, mit der die Karte startet: 1 - die ganze Welt, 18 - ein Haus. Standard 13 (ab 10.1.16)                                                                                                          |
| `mapStyle`      | Farben der Karte: `standard` - wie auf openstreetmap.org (Standard), `dark` - abgedunkelt, `grey` - Graustufen, `auto` - nur im dunklen Design abgedunkelt (ab 10.1.17)                                    |
| `readOnly`      | nur Anzeige der Position: Die Felder können nicht bearbeitet werden, die Schaltflächen sind ausgeblendet und die Karte ändert die Position nicht. Zeigt die Daten so an, wie sie aktuell sind (ab 10.1.16) |

Die Karte gehört nicht zu dieser Bibliothek: Der Host übergibt sie über die Eigenschaft `OsmMap` von `JsonConfig` / `JsonConfigComponent`, am besten als `React.lazy(() => import('./OsmMap'))`, damit `leaflet` nur dann geladen wird, wenn tatsächlich eine Karte angezeigt wird. Sie erhält die Props `OsmMapProps` (`position`, `center`, `zoom`, `onChange`, `mapStyle`, `themeType`, `style`); ohne `onChange` ist sie schreibgeschützt. `test-gui/src/OsmMap.tsx` ist eine Implementierung mit `leaflet`. Ohne eine Karte vom Host wird nur ein Link zur Position auf openstreetmap.org angezeigt.

```json
"position": {
    "type": "coordinates",
    "label": "Position",
    "longitudeName": "longitude",
    "latitudeName": "latitude",
    "map": true
}
```

### `interface`

Wählen Sie die Schnittstelle des Hosts aus, auf dem die Instanz läuft

| Eigentum         | Beschreibung                                                                       |
| ---------------- | ---------------------------------------------------------------------------------- |
| `ignoreLoopback` | Loopback-Schnittstelle (127.0.0.1) nicht anzeigen                                  |
| `ignoreInternal` | interne Schnittstellen nicht anzeigen (normalerweise ist dies ebenfalls 127.0.0.1) |

## Gemeinsame Attribute von Steuerelementen

### Layout-Optionen `xl`, `lg`, `md`, `sm`, `xs`

Diese Optionen dienen dazu, die Breite von Elementen auf verschiedenen Bildschirmgrößen festzulegen und so ein responsives und anpassbares Layout auf unterschiedlichen Geräten sicherzustellen.

Gültige Zahlen sind 1 bis 12.

Wenn Sie eine Zahl angeben, zum Beispiel 6, dann beträgt die Breite des Elements 6/12 (50 %) der Bildschirmbreite, oder zum Beispiel 3, dann beträgt die Breite des Elements 3/12 (25 %) der Bildschirmbreite.
Weisen Sie den verschiedenen Layout-Optionen Zahlen zu, die die Breite des Elements für die unterschiedlichen Bildschirmgrößen festlegen.

| Option | Beschreibung                                    |
| ------ | ----------------------------------------------- |
| `xl`   | Extra große Bildschirme (1536px >= Breite)      |
| `lg`   | Große Bildschirme (1200px <= Breite < 1536px)   |
| `md`   | Mittlere Bildschirme (900px <= Breite < 1200px) |
| `sm`   | Kleine Bildschirme (600px <= Breite < 900px)    |
| `xs`   | Winzige Bildschirme (Breite < 600px)            |

Die folgenden Optionen sind die empfohlenen Voreinstellungen, die für die meisten Fälle passen.

```json
"xs": 12,
"sm": 12,
"md": 6,
"lg": 4,
"xl": 4,
```

#### Empfehlung zur Überprüfung des Layouts

Das jeweilige Layout sollte für jeden Adapter überprüft werden, um sicherzustellen, dass es in allen Auflösungen angezeigt und verwendet werden kann.

Dies lässt sich zum Beispiel mit den Web-Entwicklertools testen, die in jedem Chromium-basierten Browser integriert sind.

Schritt 1: Öffnen Sie die Web-Entwicklertools mit F12.

Schritt 2: Öffnen Sie die Geräte-Symbolleiste (1).

Schritt 3: Wählen Sie verschiedene Geräte aus (2).

![Bild](../../en/dev/img/webdevtools.png)

In den Einstellungen der Web-Entwicklertools können Sie bei Bedarf eigene Geräte mit den exakten Breiten anlegen.

### Weitere Optionen

| Option                   | Beschreibung                                                                                                                                                                                                                    |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `type`                   | Hat ein Element kein Attribut `type`, wird angenommen, dass es den Standardtyp 'panel' hat. Typ eines Elements. Die derzeit verfügbaren Optionen finden Sie unter [Gemeinsame Steuerelemente:](#common-control-elements)        |
| `newLine`                | Soll in einer neuen Zeile angezeigt werden                                                                                                                                                                                      |
| `label`                  | Zeichenkette oder Objekt wie {en: 'Name', ru: 'Имя'}                                                                                                                                                                            |
| `hidden`                 | JS-Funktion, die `native.attribute` für Berechnungen verwenden kann                                                                                                                                                             |
| `hideOnlyControl`        | Wenn ausgeblendet, wird der Platz angezeigt, aber kein Steuerelement                                                                                                                                                            |
| `os`                     | Dieses Element nur auf diesen Betriebssystemen des Hosts anzeigen, auf dem die Instanz läuft: `"win32"` oder `["linux", "darwin"]`                                                                                              |
| `notOs`                  | Dieses Element auf diesen Betriebssystemen des Hosts, auf dem die Instanz läuft, nicht anzeigen: `"win32"` oder `["linux", "darwin"]`                                                                                           |
| `docker`                 | Dieses Element nur anzeigen, wenn ioBroker in einem Docker-Container läuft (`true`) oder nicht läuft (`false`)                                                                                                                  |
| `hiddenByAdapters`       | Dieses Element ausblenden, wenn mindestens einer dieser Adapter installiert ist: `["zigbee", "deconz"]`. Siehe [Elemente abhängig von installierten Adaptern anzeigen](#show-elements-depending-on-installed-adapters)          |
| `showByAdapters`         | Dieses Element nur anzeigen, wenn mindestens einer dieser Adapter installiert ist: `["zigbee", "deconz"]`. Siehe [Elemente abhängig von installierten Adaptern anzeigen](#show-elements-depending-on-installed-adapters)        |
| `disabled`               | JS-Funktion, die `native.attribute` für Berechnungen verwenden kann                                                                                                                                                             |
| `dependsOnStates`        | ioBroker-Datenpunkte, von denen dieses Element abhängt: `{"running": ".info.browsing"}`. Siehe [Elemente abhängig von ioBroker-Datenpunkten anzeigen oder deaktivieren](#show-or-disable-elements-depending-on-iobroker-states) |
| `help`                   | Hilfetext (mehrsprachig)                                                                                                                                                                                                        |
| `helpLink`               | Link zur Hilfe (kann nur zusammen mit `help` verwendet werden)                                                                                                                                                                  |
| `style`                  | CSS-Stil in ReactJS-Notation: `radiusBorder` und nicht `radius-border`.                                                                                                                                                         |
| `darkStyle`              | CSS-Stil für den Dunkelmodus                                                                                                                                                                                                    |
| `validator`              | JS-Funktion: true = kein Fehler, false = Fehler                                                                                                                                                                                 |
| `validatorErrorText`     | Text, der angezeigt wird, wenn der Validator fehlschlägt. Er wird anstelle des Hilfetextes unterhalb des Elements angezeigt, auch in den Zellen einer Tabelle.                                                                  |
| `validatorNoSaveOnError` | Speichern-Schaltfläche deaktivieren, wenn ein Fehler vorliegt                                                                                                                                                                   |
| `tooltip`                | Optionaler Tooltip                                                                                                                                                                                                              |
| `default`                | Standardwert                                                                                                                                                                                                                    |
| `defaultFunc`            | JS-Funktion zur Berechnung des Standardwerts                                                                                                                                                                                    |
| `placeholder`            | Platzhalter (für Textsteuerelemente)                                                                                                                                                                                            |
| `noTranslation`          | Auswahllisten oder andere Optionen nicht übersetzen (nicht für Hilfe, Beschriftung oder Platzhalter)                                                                                                                            |
| `onChange`               | Struktur in Form `{"alsoDependsOn": ["attr1", "attr2"], "calculateFunc": "data.attr1 + data.attr2", "ignoreOwnChanges": true}`                                                                                                  |
| `doNotSave`              | Dieses Attribut nicht speichern, da es nur für interne Berechnungen verwendet wird                                                                                                                                              |
| `noMultiEdit`            | Wenn dieses Flag auf true gesetzt ist, wird dieses Feld nicht angezeigt, wenn der Benutzer mehr als ein Objekt zum Bearbeiten ausgewählt hat.                                                                                   |
| `expertMode`             | Wenn dieses Flag auf true gesetzt ist, wird dieses Feld nur angezeigt, wenn der Expertenmodus aktiv ist (ab Admin 7.4.3).                                                                                                       |

### Elemente abhängig vom Betriebssystem anzeigen

Jedes Element (auch `panel`, `tabs`, Tabellenspalten und einzelne `select`-Optionen) kann auf das Betriebssystem des ioBroker-Hosts beschränkt werden, **auf dem die konfigurierte Instanz läuft**. Es handelt sich nicht um das Betriebssystem des Browsers.

```json5
{
    "comPort":  { "type": "text", "label": "COM port", "os": "win32" },
    "ttyPort":  { "type": "text", "label": "Serial device", "os": ["linux", "darwin"] },
    "sudoHint": { "type": "staticText", "text": "The service must be started with sudo", "notOs": "win32" }
}
```

Erlaubte Werte sind die Werte von `process.platform` aus Node.js (wie in `common.os` von `io-package.json`):
`aix`, `android`, `cygwin`, `darwin`, `freebsd`, `haiku`, `linux`, `netbsd`, `openbsd`, `sunos`, `win32`.

- Ist `os` definiert, wird das Element **nur** auf den angegebenen Betriebssystemen angezeigt.
- Ist `notOs` definiert, wird das Element auf allen Betriebssystemen angezeigt, **außer** auf den angegebenen.
- Lässt sich das Betriebssystem des Hosts nicht erkennen (z. B. weil das Host-Objekt nicht lesbar ist), wird das Element angezeigt. Es ist besser, ein Element zu viel anzuzeigen, als ein benötigtes auszublenden.
- Ein nicht angezeigtes Element wird nicht gelöscht: Der Wert bleibt in der Konfiguration unverändert, genau wie bei `hidden`. Der `default`-Wert eines solchen Elements wird jedoch nicht in die Konfiguration geschrieben.

Für komplexere Bedingungen können die Variablen `_os`, `_arch` und `_host` in jeder JS-Funktion (`hidden`, `disabled`, `validator`, `defaultFunc`, `onChange.calculateFunc`, `confirm.condition`) sowie in den Textmustern von `label`, `help` und so weiter verwendet werden:

```json5
{
    "type": "text",
    "label": "Path to the executable file",
    "disabled": "_os === 'win32'",
    "defaultFunc": "_os === 'win32' ? 'C:\\\\Program Files\\\\app.exe' : '/usr/bin/app'",
    "help": "Host ${_host.id} runs ${_os} on ${_arch}"
}
```

### Elemente abhängig von ioBroker-Datenpunkten anzeigen oder deaktivieren

Mit `dependsOnStates` kann ein Element auf die Werte von ioBroker-Datenpunkten reagieren. Die Datenpunkte werden abonniert, daher wird das Element sofort aktualisiert, sobald sich ein Datenpunkt ändert - ein Neuladen des Konfigurationsdialogs ist nicht erforderlich.

```json5
{
    "startBrowse": {
        "type": "sendTo",
        "command": "browse",
        "label": "${_states.running?.val ? 'Stop browse' : 'Start browse'}",
        "dependsOnStates": { "running": ".info.browsing" },
        "disabled": "!!_states.running?.val"
    }
}
```

- `dependsOnStates` wird als `{"<alias>": "<state ID>"}` geschrieben. Die Werte sind in **allen** JS-Funktionen verfügbar (`hidden`, `disabled`, `validator`, `defaultFunc`, `onChange.calculateFunc`, `confirm.condition`) sowie in den Textmustern von `label`, `help`, `tooltip` und so weiter als `_states.<alias>`.
- `_states.<alias>` enthält das **gesamte Datenpunktobjekt**, daher können `_states.running?.val`, `_states.running?.ts`, `_states.running?.ack` verwendet werden. Es ist `null`, wenn der Datenpunkt nicht existiert. Verwenden Sie daher immer `?.`.
- Eine Datenpunkt-ID, die mit einem Punkt beginnt, verweist auf die eigene Instanz: `.info.browsing` => `myAdapter.0.info.browsing`. Jede andere ID wird unverändert verwendet, sodass auch Datenpunkte anderer Adapter überwacht werden können.
- Die ID kann `${data.xxx}`-Muster enthalten, z. B. `"device": "${data.deviceInstance}.info.connection"`. Sie wird bei einer Änderung der Konfiguration neu aufgelöst. Platzhalter (`*`) sind **nicht** erlaubt.
- Wenn sich einer der Datenpunkte ändert, werden `hidden`, `disabled`, `label`, `help`, `validator` und `defaultFunc` dieses Elements neu berechnet. Jeder Datenpunkt wird nur einmal abonniert, unabhängig davon, wie viele Elemente (oder Tabellenzeilen) ihn verwenden.
- Die Kurzform `"dependsOnStates": ["admin.0.info.connection"]` verwendet die ID selbst als Alias: `_states['admin.0.info.connection']`.
- Das Attribut kann bei jedem Element verwendet werden, auch bei `panel`, `tabs` und Tabellenspalten.

**Hinweis:** Ältere Admin-Versionen kennen `_states` nicht und würden bei der Auswertung einer solchen Funktion einen Fehler werfen. Das Element bliebe dann sichtbar und aktiviert.

**Hinweis:** Ältere Admin-Versionen kennen `_os` nicht und würden `"hidden": "_os !== 'linux'"` zu `true` auswerten und das Element damit überall ausblenden. Daher sollten `os`/`notOs` bevorzugt werden, da sie von älteren Admin-Versionen einfach ignoriert werden (das Element wird dann angezeigt). Falls zwingend eine JS-Funktion verwendet werden muss, schreiben Sie sie defensiv: `"hidden": "!!_os && _os !== 'linux'"`.

#### Docker

Wenn ein Element davon abhängt, ob ioBroker selbst in einem Docker-Container läuft, kann das Attribut `docker` verwendet werden:

```json5
{
    "service":    { "type": "checkbox", "label": "Install as service", "docker": false },
    "volumeHint": { "type": "staticText", "text": "The directory must be mapped as volume", "docker": true }
}
```

- `"docker": true` - das Element wird nur angezeigt, wenn ioBroker in einem Docker-Container läuft.
- `"docker": false` - das Element wird nur angezeigt, wenn ioBroker nicht in einem Docker-Container läuft.
- Der Docker-Status kann nicht aus den Objekten gelesen werden, er muss von einem **laufenden** Host abgefragt werden. Antwortet der Host nicht, bleibt der Status unbekannt und das Element wird angezeigt.
- Die Abfrage wird nur gesendet, wenn die Konfiguration tatsächlich `docker` oder `_host.docker` verwendet. Alle anderen Konfigurationen verursachen also keinen zusätzlichen Datenverkehr.
- In den JS-Funktionen steht der Status als `_host.docker` zur Verfügung (`true`, `false` oder `undefined`, falls unbekannt), und die Version des offiziellen ioBroker-Docker-Images als `_host.dockerVersion`.

Verwechseln Sie dies nicht mit der Steuerung [`checkDocker`](#checkdocker): Diese prüft, ob auf dem **Host** eine Docker-Installation zur Steuerung von Containern verfügbar ist, nicht ob ioBroker selbst in Docker läuft.

### Elemente abhängig von installierten Adaptern anzeigen

Jedes Element (auch `panel`, `tabs`, Tabellenspalten sowie einzelne `select`-Optionen oder Optionsgruppen) kann je nach Installation anderer Adapter im ioBroker-System ein- oder ausgeblendet werden:

```json5
{
    "zigbeeDevice": { "type": "text", "label": "Zigbee device", "showByAdapters": ["zigbee", "zigbee2mqtt"] },
    "installHint":  { "type": "staticText", "text": "Install the zigbee adapter to use the devices", "hiddenByAdapters": ["zigbee"] }
}
```

- `showByAdapters` - das Element wird **nur** angezeigt, wenn mindestens einer der angegebenen Adapter installiert ist.
- `hiddenByAdapters` - das Element wird ausgeblendet, wenn mindestens einer der angegebenen Adapter installiert ist.
- Die Namen sind Adapternamen ohne `system.adapter.` und ohne Instanznummer: `zigbee`, nicht `zigbee.0`. Geprüft wird, ob der Adapter installiert ist, nicht, ob eine Instanz existiert oder läuft.
- Die installierten Adapter werden einmal beim Öffnen des Konfigurationsdialogs eingelesen, und zwar nur dann, wenn die Konfiguration eines dieser Attribute verwendet. Können sie nicht gelesen werden, wird das Element angezeigt.
- Ein nicht angezeigtes Element wird nicht gelöscht: Der Wert bleibt in der Konfiguration unverändert, genau wie bei `hidden`. Der `default`-Wert eines solchen Elements wird jedoch nicht in die Konfiguration geschrieben.

Für andere Bedingungen, z. B. eine bestehende Instanz, kann `getObject` in `hidden` verwendet werden:
`"hidden": "!getObject('system.adapter.zigbee.0')"`. Wenn eine Eigenschaft des Objekts benötigt wird, verwenden Sie eckige Klammern, da `await` schwächer bindet als `?.`: `"hidden": "!(await getObject('system.adapter.zigbee.0'))?.common?.enabled"`.

### Optionen mit detaillierter Konfiguration

#### `defaultSendTo`

Befehl zum Anfordern des Anfangswerts von einer laufenden Instanz, Beispiel: `"myInstance": {"type": "text", "defaultSendTo": "fill"}`

- `data` - statische Daten
- `jsonData` - statische Daten
- Wenn kein `data` und `jsonData` definiert sind, werden folgende Informationen gesendet `{"attr": "<attribute name>", "value": "<current value>"}`
- `button` - Beschriftung der Schaltfläche, um die Anforderung von der Instanz erneut auszulösen
- `buttonTooltip` - Tooltip der Schaltfläche (Standard: `Request data by instance`)
- `buttonTooltipNoTranslation` - Tooltip der Schaltfläche nicht übersetzen
- `allowSaveWithError` - Speichern der Konfiguration erlauben, auch wenn die Instanz offline ist

#### `confirm`

- `condition` - JS-Funktion: true zeigt einen Bestätigungsdialog an
- `text` - Text des Bestätigungsdialogs
- `title` - Titel des Bestätigungsdialogs
- `ok` - Text für die OK-Schaltfläche
- `cancel` - Text für die Abbrechen-Schaltfläche
- `type` - Eines von: `info`, `warning`, `error`, `none`
- `alsoDependsOn` - Array mit Attributen, um die Bedingung auch anhand dieser Attribute zu prüfen

## Autovervollständigung

`Number`, `text`, `checkbox`, `select` unterstützen Autovervollständigung, um die Auswahl von Optionen zu ermöglichen, wenn sie als benutzerdefinierte Einstellungen verwendet werden. In diesem Fall wird der Wert als Array aller möglichen Werte bereitgestellt.

Beispiel:

```json5
// ...
   "timeout": {
      "type": "number",
      "label": "Timeout"
   }
// ...

"data": {
   "timeout": [1000, 2000, 3000]
}
```

In diesem Fall muss die Eingabe ein Textfeld sein, in dem `__different__` angezeigt wird, mit der Autovervollständigungsoption der drei möglichen Werte. Benutzer können aus der Dropdown-Liste 1000, 2000 oder 3000 auswählen oder einen eigenen neuen Wert eingeben, z. B. 500.

Boolean muss Indeterminate unterstützen, wenn ein Wert \[false, true] ist.

Für nicht geänderte `__different__` muss ein anderer Wert zurückgegeben werden:

Eingabe:

```json
"data": {
   "timeout": [1000, 2000, 3000]
}
```

Ausgabe, wenn der Timeout nicht geändert wurde:

```json
"newData": {
   "timeout": "__different__"
}
```

Der Wert `__different__` ist reserviert und darf von keinem Texteingabefeld vom Benutzer akzeptiert werden.

Die Komponente muss so aussehen:

```jsx
<SchemaEditor
    style={customStyle}
    className={classes.myClass}
    schema={schema}
    customInstancesEditor={CustomInstancesEditor}
    data={common.native}
    onError={(error, attribute) => {/* error can be true/false or text. Attribute is optional */}}
    onChanged={(newData, isChanged) => console.log('Changed ' + isChanged)}
/>
```

Wenn kein Schema angegeben ist, muss das Schema automatisch aus den Daten erstellt werden.

- `boolean` => Checkbox
- `text` => Texteingabe
- `number` => Zahl
- Name `bind` => IP
- Name `port` => Zahl, min=1, max=0xFFFF
- Name `timeout` => Zahl, help="ms"

## Todo

Die folgenden Kapitel stammen aus der ursprünglichen SCHEMA.MD. Ich habe sie nicht im Detail verstanden und sie mussten von bluefox verbessert werden.

## JS-Funktionen

### Konfigurationsdialog

Die JS-Funktion lautet:

```js
const myValidator = "_alive === true && data.options.myType == 2";

const func = new Function(
  'data',          // actual obj.native or obj.common.custom['adapter.X'] object
                   // If table, so data is current line in the table
  'originalData',  // data before changes
  '_system',       // system config => 'system.config'=>common
  '_alive',        // If instance is alive
  '_common',       // common part of instance = 'system.config.ADAPTER.X' => common
  '_socket',       // socket connection
  '_instance',     // instance number
  'arrayIndex',    // filled only by table and represents the row index
  'globalData',    // filled only by table and represents the obj.native or obj.common.custom['adapter.X'] object
  '_changed',      // indicator if some data was changed and must be saved
  '_href',         // Current browser href
  'getObject',     // You can call `await getObject(data.id)` in hidden, disabled, pattern functions. Use brackets to access properties: `(await getObject(data.id))?.common?.type`
  '_os',           // Operating system of the host, where the instance runs: 'win32', 'linux', 'darwin', ...
  '_arch',         // Architecture of the host, where the instance runs: 'x64', 'arm64', ...
  '_host',         // Information about the host: {id, os, osType, arch, release, nodeVersion, controllerVersion, docker, dockerVersion}
  '_states',       // Values of the states from `dependsOnStates`: {<alias>: <state object or null>}
  myValidator.includes('return') ? myValidator : 'return ' + myValidator); // e.g. "_alive === true"

const isValid = func(data, systemConfig.common, instanceAlive, adapter.common, this.props.socket);
```

Wenn sich der Status von `alive` ändert, müssen alle Felder erneut aktualisiert, validiert, deaktiviert und ausgeblendet werden.

Die folgenden Variablen stehen in der JS-Funktion in den Adaptereinstellungen zur Verfügung:

- `data` - native Einstellungen für diese Instanz oder die aktuelle Zeile in der Tabelle (um auf alle Einstellungen zuzugreifen, verwenden Sie globalData)
- `_system` - Systemkonfiguration
- `_alive` - gibt an, ob die Instanz aktiv ist
- `_common` - allgemeine Einstellungen für diese Instanz
- `_socket` - Socket
- `_instance` - Instanznummer
- `arrayIndex` - wird nur in Tabellen verwendet und stellt die aktuelle Zeile in einem Array dar
- `globalData` - wird nur in Tabellen für alle Einstellungen und nicht nur für eine Tabellenzeile verwendet
- `_os` - Betriebssystem des Hosts, auf dem die Instanz läuft (`process.platform`), z. B. `linux`, `win32`, `darwin`. Leerer String, wenn unbekannt
- `_arch` - Architektur des Hosts, auf dem die Instanz läuft, z. B. `x64`, `arm64`
- `_host` - Informationen über den Host: `{id, os, osType, arch, release, nodeVersion, controllerVersion, docker, dockerVersion}`. `docker` ist `undefined`, wenn der Docker-Status nicht angefordert wurde oder der Host nicht geantwortet hat
- `_states` - Werte der Zustände aus [`dependsOnStates`](#show-or-disable-elements-depending-on-iobroker-states): `{<alias>: <state object>}`. `null`, wenn der Zustand nicht existiert

### Dialog für benutzerdefinierte Einstellungen

Die JS-Funktion lautet:

```js
const myValidator =
  "customObj.common.type === 'boolean' && data.options.myType == 2";

const func = new Function(
  "data",
  "originalData",
  "_system",
  "instanceObj",
  "customObj",
  "_socket",
  arrayIndex,
  "_os",
  "_arch",
  "_host",
  "_states",
  myValidator.includes("return") ? myValidator : "return " + myValidator
); // e.g. "_alive === true"

const isValid = func(
  data || this.props.data,
  this.props.originalData,
  this.props.systemConfig,
  instanceObj,
  customObj,
  this.props.socket
);
```

Die folgenden Variablen stehen in der JS-Funktion in den benutzerdefinierten Einstellungen zur Verfügung:

- `data` - aktuelle benutzerdefinierte Einstellungen oder aktuelle Zeile in der Tabelle (um auf alle Einstellungen zuzugreifen, verwenden Sie globalData)
- `originalData` - unveränderte Daten
- `_system` - Systemkonfiguration
- `instanceObj` - Objekt der Adapterinstanz
- `customObj` - aktuelles Objekt selbst
- `_socket` - Socket
- `arrayIndex` - wird nur in Tabellen verwendet und stellt die aktuelle Zeile in einem Array dar
- `globalData` - wird nur in Tabellen für alle Einstellungen und nicht nur für eine Tabellenzeile verwendet
- `_os` - Betriebssystem des Hosts, auf dem die Instanz läuft (`process.platform`), z. B. `linux`, `win32`, `darwin`. Leerer String, wenn unbekannt
- `_arch` - Architektur des Hosts, auf dem die Instanz läuft, z. B. `x64`, `arm64`
- `_host` - Informationen über den Host: `{id, os, osType, arch, release, nodeVersion, controllerVersion, docker, dockerVersion}`. `docker` ist `undefined`, wenn der Docker-Status nicht angefordert wurde oder der Host nicht geantwortet hat
- `_states` - Werte der Zustände aus [`dependsOnStates`](#show-or-disable-elements-depending-on-iobroker-states): `{<alias>: <state object>}`. `null`, wenn der Zustand nicht existiert

```json5
{
   "general": {
      // ....
      "customSettingsValidator": "customObj.common.type === 'boolean' && data.options.myType == 2",
      // ....
   }
}
```

Sie können die Anwendung der benutzerdefinierten Einstellungen auf bestimmte Zustände beschränken, indem Sie das `statesFilter` am Wurzelelement (`panel` oder `tabs`) der benutzerdefinierten Einstellungen definieren:

`jsonCustom.json`:

```json5
{
   "i18n": true,
   "type": "panel",
   "statesFilter": true, // or "^hm-rpc\\.\\d\\..*\\.STATE$" - apply on "hm-rpc.X.*.STATE" states only
   "items": {
        // ...
   }
}
```

## Benutzerdefinierte Komponente

```jsx
<CustomInstancesEditor
    common={common.data}
    alive={isInstanceAlive}
    data={data}
    socket={this.props.socket}
    themeName={this.props.themeName}
    themeType={this.props.themeType}
    theme={this.props.theme}
    name="accessAllowedConfigs"
    onChange={(newData, isChanged) => {}}
    onError={error => /* error can be true/false or text */ {}}
/>
```

Beispiele finden Sie in [`telegram`](https://github.com/iobroker-community-adapters/ioBroker.telegram/tree/master/src-admin) oder im Adapter [`pushbullet`](https://github.com/Jens1809/ioBroker.pushbullet/tree/master/src-admin).

## Webkomponente

Ein `custom`-Element mit `webComponent` zeigt ein benutzerdefiniertes Element von [`@iobroker/web-components`](https://github.com/ioBroker/web-components) - dieselbe Komponente, die vis-2, Devices und Aura anzeigen. Sie wird nicht gegen React und MUI von Admin gebaut und benötigt daher kein `guiApi` und funktioniert auch dann weiter, wenn Admin zur nächsten Generation wechselt.

```json
"schedule": {
    "type": "custom",
    "webComponent": "webcomponents/my-schedule.json",
    "label": "Schedule",
    "height": 240,
    "settings": {
        "oid": "${data.stateId}",
        "decimals": 1
    }
}
```

JSON-Config liest das Manifest, importiert dessen Modul einmal für alle Elemente, die es anzeigen, und übergibt dem Element das, was jeder Host ihm übergibt:

| Eigentum   | In JSON-Config                                                                                                                                                                                                                    |
| ---------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `socket`   | die Verbindung zu Admin                                                                                                                                                                                                           |
| `settings` | die Standardwerte aus dem Manifest, danach `settings` des Elements, typisiert so, wie das Manifest sie deklariert; ein String mit `${data.xxx}` übernimmt den Wert aus der Konfiguration. Ein neues Objekt nur bei einer Änderung |
| `theme`    | die Farben und die Schriftart von Admin (`getWebComponentTheme()`)                                                                                                                                                                |
| `dialogs`  | MUI-Dialoge von Admin: Ein Formular wird von JSON-Config selbst gerendert, ein Element wird eingerahmt                                                                                                                            |
| `value`    | der Wert des Attributs des Elements, siehe unten                                                                                                                                                                                  |

`editMode` ist nicht gesetzt. `label`, `help`, `hidden`, `disabled`, `validator` und die Größen funktionieren wie bei jedem Element; ein deaktiviertes Element ist `inert` und ausgegraut. JSON-Config hat keine Ansichten und ignoriert daher `iob-navigate`.

Das Element bearbeitet den Wert des Attributs des Elements, wie die [Werte](https://github.com/ioBroker/web-components#values) des Vertrags es beschreiben: Es erhält ihn als Eigenschaft `value` und ändert ihn mit dem Ereignis `iob-change` (`CHANGE_EVENT`), dessen `detail` der neue Wert ist - JSON, damit er gespeichert werden kann. JSON-Config speichert ihn wie den Wert jedes anderen Elements - mit `confirm`, `onChange` und dem Validator - und ruft `preventDefault()` auf, sodass `changeValue()` der Basisklasse `true` zurückgibt. Während das Element deaktiviert ist, ignoriert es das Ereignis. `value` wird erneut gesetzt, wenn der gespeicherte Wert vom Wert des Elements abweicht: durch ein anderes Element geändert oder nicht gespeichert, weil der Benutzer die Bestätigung abgelehnt hat.

```js
class MySchedule extends IobWebComponent {
    render() {
        const bars = Array.isArray(this.value) ? this.value : [];
        // ... draw the bars
    }

    #onDragEnd(bars) {
        this.changeValue(bars);
    }
}
```

Das Element füllt einen Kasten von `height` (oder `size.height` aus dem Manifest) und die Breite des Elements; mit `size.noResize` erhält es außerdem `size.width`. Dasselbe Element bleibt erhalten, während das Element ausgeblendet ist, und wird wieder angezeigt, sobald es eingeblendet wird.

## JSON-Tab in Admin

Ab Admin-Version 7.6.x können Sie den Tab (wie `backitup` oder `matter`) über die JSON-Konfiguration definieren.

Dafür müssen Sie in `io-package.json` in `common` folgenden Teil definieren:

```json5
{
   "common": {
      // ....
      "adminTab": {
         "link": "jsonTab.json", // the name could be any, but only ends with `.json` or `.json5`
         // all following parameters are optional
         "icon": "AABBCC", // base64 icon. If not provided, the adapter icon will be taken
         "name": "TabName", // String or multi-language object for menu label 
         "singleton": true, // Tab will not have an instance number, and for all instances will exist only one menu item. 
         "order": 10, // Order in the admin tab (0 is disabled, 1 - first after static menu items, 200 is last) 
      },
      // ....
   }
}
```

Die Datei `jsonTab.json5` könnte so aussehen:

```json5
{
   "i18n": "tabI18n", // folder name in admin, where the translations are stored (relative to "admin" folder)
   "command": "tab", // If defined, the tab will send a message by initializing to backend with command "tab" (string contained in "sendTo")
   "items": {
      "memHeapTotal": {
         // This will show "system.adapter.admin.0.memHeapTotal" value 
         "type": "state",
         "label": "Memory",
         "sm": 12,
         "system": true,
         "oid": "memHeapTotal"
      },
      "infoConnected": {
         // This will show "admin.0.info.connected" value
         "newLine": true,
         "type": "state",
         "label": "Info about connected socket clients",
         "sm": 12,
         "oid": "info.connected"
      },
      "dayTime": {
         // This will show "javascript.0.variables.dayTime" value
         "newLine": true,
         "type": "state",
         "label": "Aktuelle Zeit",
         "sm": 12,
         "foreign": true,
         "oid": "javascript.0.variables.dayTime"
      },
      "value": {
         // This will show "data.value" value from "sendTo" answer
         "newLine": true,
         "type": "text",
         "readOnly": "true",
         "label": "Value from sendTo answer",
         "sm": 12,
      }
   }
}
```

Wenn `sendTo` angegeben ist, erhält die Instanz eine Nachricht (`common.messagebox` muss in `io-package.json` true sein) mit dem Befehl `tab` oder mit einem Wert, der in `sendTo` gespeichert ist, sofern es ein String ist. Die Instanz muss mit einer Struktur antworten wie:

```typescript
onMessage = (obj: ioBroker.Message): void => {
    if (obj?.command === 'tab' && obj.callback) {
        // if not instance message
        this.sendTo(obj.from, obj.command, { data: { value: 5 } }, obj.callback);
    }
};
```

## Schemafehler melden

Erstellen Sie ein Issue hier: <https://github.com/ioBroker/ioBroker.admin/issues>

## Für Maintainer

Um den Speicherort des JsonConfig-Schemas zu aktualisieren, erstellen Sie einen Pull Request für diese Datei: <https://github.com/ioBroker/ioBroker.admin/blob/master/packages/jsonConfig/schemas/jsonConfig.json>

## Für Entwickler

Das Schema wird hier verwendet: <https://github.com/SchemaStore/schemastore/blob/6da29cd9d7cc240fb4980625f0de6cf7bd8dfd06/src/api/json/catalog.json#L3214>

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 10.1.28 (2026-12-23)
- (@GermanBluefox) Schema: `instance` no longer requires `adapter`, so `adapters` alone is valid
- (@GermanBluefox) `objectId`: the new option `showValue` shows the live value of the selected state with its unit under the field, green if it rises and red if it falls; `digits` sets the number of decimal places

### 10.1.27 (2026-11-28)
- (@GermanBluefox) `accordion`: the new option `titleCheckbox` shows a checkbox item (e.g. "enabled") in the header of every section, so it can be switched without opening the section

### 10.1.26 (2026-11-28)
- (@GermanBluefox) `sendTo`: an answer with `audio` (URL or data URL of a sound) plays the sound under the button with a player and shows `result` under it, instead of opening a new window, e.g. for the test of a text-to-speech engine
- (@GermanBluefox) `fileSelector`: `pattern` accepts several patterns separated by `|` and the new option `multipleUpload` allows uploading several files at once (#209)
- (@GermanBluefox) Fixed: `sendTo` showed the key of a result listed in `result` in a second alert; a result that is not listed is translated like an error (ioBroker.admin#3766)

### 10.1.25 (2026-11-24)
- (@GermanBluefox) Updated `@iobroker/gui-components` to 10.4.9: the folder buttons of the object browser do not open or close on hover anymore

### 10.1.24 (2026-11-17)
- (@GermanBluefox) Fixed: `sendTo` showed a success when the answer of the instance did not arrive in time or the connection was lost; an answer after the `timeout` of the schema is dropped (ioBroker.admin#3737)

### 10.1.23 (2026-11-16)
- (@GermanBluefox) Changed: the dialog of `diskSelector` is now `DialogSelectDiskPath` of `@iobroker/gui-components` (`@iobroker/gui-components` 10.4.7)

### 10.1.22 (2026-11-13)
- (@GermanBluefox) Fixed: `selectSendTo` showed an endless spinner when the instance it asks was not alive or gave no list - it shows a text field now, so the value stays editable; `autocompleteSendTo` shows its `options` (or a text field) instead of a spinner that never ends

### 10.1.21 (2026-11-11)
- (@GermanBluefox) Added: `translate` for `text`: i18n keys shown translated (`readOnly`) or translated once from `default`, also in tables (ioBroker/ioBroker.admin#3721)

### 10.1.20 (2026-11-08)
- (@GermanBluefox) Fixed: `cron` does not offer the wizard of schedules anymore: its OK wrote the JSON text `{}` into a field for CRON expressions

### 10.1.19 (2026-11-07)
- (@krobipd) Fixed: saving the configuration writes only the top-level settings that were changed in the dialog; every other setting keeps the value the instance object holds when saving, so a setting the adapter wrote into its native while the dialog was open (e.g. its device list) is no longer set back to the state of the opening, unless the same setting was changed in the dialog

### 10.1.18 (2026-11-07)
- (@GermanBluefox) Added the control `diskSelector`: selects a file or a folder on the disk of the host where the instance runs, with only the entries the user ioBroker may read, optionally fixed to a root folder (`mode`, `root`, `pattern`, `showHidden`, `disableEdit`). Needs js-controller with `CONTROLLER_READ_DISK_DIR`

### 10.1.17 (2026-11-05)
- (@GermanBluefox) Added: `mapStyle` for the map of `coordinates`: `standard` (as on openstreetmap.org), `dark`, `grey` or `auto` (darkened only in a dark theme). Until now the map was always darkened in a dark theme, which changed the colors of the map; now it shows the standard colors unless configured otherwise. The host gets the style as `mapStyle`

### 10.1.16 (2026-11-05)
- (@GermanBluefox) Added: `coordinates` shows the position on an OpenStreetMap with `map: true` (`mapHeight`, `mapZoom`). A click on the map or dragging the marker sets the position. The host hands the map in with the new property `OsmMap` of `JsonConfig` / `JsonConfigComponent`, lazy loaded, so that `leaflet` does not land in every bundle that uses this library. Without it a link to openstreetmap.org is shown
- (@GermanBluefox) Added: `readOnly` for `coordinates`, to only show a position: no editing, no buttons, the map does not change the position, and the shown values follow the data
- (@GermanBluefox) Fixed: the buttons of `coordinates` "Take position from browser" / "from system settings" were active also if the item was disabled

### 10.1.15 (2026-11-05)
- (@GermanBluefox) Added: `_instance` (the number of the instance) in the text patterns too, not only in the JS functions - e.g. `"settings": {"instance": "my-adapter.${_instance}"}` tells a web component which instance it belongs to

### 10.1.14 (2026-11-05)
- (@GermanBluefox) Added: `custom` shows web components of `@iobroker/web-components` with the new attribute `webComponent` (the manifest file). The element gets the connection, the theme and the dialogs of admin, the values of `settings` (also from the configuration with `${data.xxx}`) and the value of its attribute as `value`, which it changes with the event `iob-change`

### 10.1.13 (2026-11-05)
- (@GermanBluefox) Changed: the animated icons of `@iobroker/gui-components` are used everywhere: the trash can for the delete buttons (`table`, `accordion`, `fileSelector`, named icon `delete`), the upload symbol for upload, import and export, the refresh symbol, the funnel with the red cross for the filters of `table`, play/pause and the connection symbol for `state` and `textSendTo`, the menu symbol of the tabs on small displays
- (@GermanBluefox) Changed: the copy buttons of `text`, `uuid`, `pattern`, `textSendTo`, `staticInfo` and of the copy dialog of `sendTo` confirm the copy with a check mark instead of the alert "Copied"
- (@GermanBluefox) Changed: `fileSelector` shows the upload: the arrow moves up while the file is uploaded, then a check mark (or a cross) draws itself; the drop area pulses while a file is dragged over it; the refresh button turns while the files are read
- (@GermanBluefox) Changed: `image` shows the upload of the image in its corner and then a check mark or a cross; its drop area pulses while a file is dragged over it (also over an existing image) and a new image fades in (`UploadImage` of `@iobroker/gui-components` 10.4.1); the drop area of the CSV import of `table` pulses
- (@GermanBluefox) Changed: `table`: a new, cloned or moved row lights up for a moment, a deleted row slides out
- (@GermanBluefox) Changed: `sendTo` and `setState` confirm the result in the button with a check mark or a cross; `sendTo` does not show the alert "Ok" anymore. Named icons are animated while the request runs (`refresh` turns, `upload` moves up) or while the confirmation is shown (`delete`)
- (@GermanBluefox) Changed: the play button of `file` and `fileSelector` turns into pause while the sound plays, a click stops it
- (@GermanBluefox) Changed: `alive` shows a status LED, `checkDocker` with `noCheckbox` and the license dialog of `checkLicense` draw a check mark or a cross, the OAuth2 success text a check mark; tabs and accordion sections with errors get a red cross that draws itself; the import button of the instance settings confirms the import with a check mark
- (@GermanBluefox) Fixed: `fileSelector` subscribed to the folder again on unmount instead of unsubscribing, so every remount added one more handler
- (@GermanBluefox) Fixed: `image` with `base64: true` also wrote the image into a (broken) file of the instance
- (@GermanBluefox) Fixed: a `state` shown as boolean text used `falseImage` also for `true`
- (@GermanBluefox) Fixed: `sendTo` to an instance that is not alive kept the button in the running state
- (@GermanBluefox) Fixed: the CSV import into an empty `table` showed the rows, but did not take them into the settings

### 10.1.12 (2026-11-03)
- (@GermanBluefox) Docs: `checkDocker` checks the Docker connection the instance uses (`iobDockerApi`), also on the host of admin (ioBroker/ioBroker.admin#3715)
- (@GermanBluefox) Added: `noCheckbox` for `checkDocker`: shows only the state of Docker, for adapters that choose Docker with another control

### 10.1.11 (2026-10-29)
- (@GermanBluefox) Fixed: `validatorErrorText` was not shown, only the field was marked red. The text is shown now instead of the help text below the element, also in the cells of a table (ioBroker/ioBroker.admin#1911)
- (@GermanBluefox) Fixed: a `text` with `minRows` showed an empty red line instead of the help text when the validator failed

### 10.1.10 (2026-10-29)
- (@GermanBluefox) Added: `allowReorder` for `table`. With `noDelete: true` the rows can still be moved up and down, but not added or deleted (ioBroker/ioBroker.admin#3707)
- (@GermanBluefox) Fixed: in the cards mode of `table`, `noDelete` did not hide the add button and, with `titleAttribute`, the delete and clone buttons
- (@GermanBluefox) Fixed: the export/import buttons of the instance settings covered the last tabs and the right scroll button of the tab bar, so these tabs could not be reached (ioBroker/ioBroker.admin#3613, ioBroker/ioBroker.admin#3657)

### 10.1.9 (2026-10-27)
- (@GermanBluefox) Fixed: `checkDocker` showed the Docker of the host admin runs on, also for an instance on another host. The control sends the host of the instance now, and admin asks that host. If Docker cannot be checked there, the checkbox stays usable and the reason is shown

### 10.1.8 (2026-10-26)
- (@GermanBluefox) Fixed: a slider (`slider` or `state`) crashed the page if the value was not a number, e.g. a string

### 10.1.7 (2026-10-22)
- (@BenAhrdt) Fixed: the `autocomplete` does not translate the values entered as free text
- (@GermanBluefox) Added: `noTranslation` for single options of `autocomplete`, `autocompleteSendTo`, `selectSendTo` and `state` and for the groups of `select`
- (@GermanBluefox) Fixed: `selectSendTo` translates the items in the list even with `noTranslation`, and the chips of a multiple select show the translated label
- (@GermanBluefox) Fixed: the options of `state` were shown with a leading `$`, and the selected option showed its value instead of its label

### 10.1.6 (2026-10-22)
- (@GermanBluefox) Added: the attributes `hiddenByAdapters` and `showByAdapters` to show elements and select options depending on the installed adapters
- (@GermanBluefox) Fixed: the `getObject` example in the documentation
- (@GermanBluefox) Fixed: `checkLicense` checks the version of the license again; a vis-1 license is no longer reported as valid for vis-2 unless it was converted

### 10.1.3 (2026-10-15)
- (@GermanBluefox) Added: the `jsonEditor` dialog has a button "Format JSON" that re-indents the text, and settings stored as object are shown indented

### 10.1.2 (2026-10-12)
- (@GermanBluefox) Fixed: loading of `crypto-js` for encrypted settings when admin is opened via `index.html`, e.g. in the cloud
- (@GermanBluefox) Fixed: reading of `jsonConfig.json5` and i18n files delivered as `ArrayBuffer`, e.g. in the cloud

### 10.1.1 (2026-10-11)
- (@GermanBluefox) Fixed: the config validation URL when admin is opened via `index.html`, e.g. in the cloud

### 10.1.0 (2026-10-07)
- (@GermanBluefox) Fixed: an `encryptedNative` entry that reaches into `native`, like `hosts.password` for a table, was neither decrypted when the configuration was loaded nor encrypted when it was saved. The attribute name was looked up in `native` as it is, so `password` hit and `hosts.password` missed, and the secrets of a table went into the instance object as plain text - the adapter then decrypted plain text on start and got garbage. Such a path is resolved now, through every row of a table. A value that is already stored encrypted keeps working, and the plain text of an affected installation is encrypted the next time the configuration is saved, so nothing has to be entered again

### 10.0.9 (2026-10-01)
- (@krobipd) Fixed: a table with `encryptedAttributes` showed the stored secrets still encrypted and encrypted them a second time on the next save, so the adapter could no longer decrypt them. Since 8.5.0 the rows were only decrypted when the attribute was empty (`||=` instead of `&&=`); they are decrypted again when set, and a table stored as an object (`objKeyName`) no longer throws there
- (@GermanBluefox) Fixed: the same table decrypted its rows directly in the live configuration instead of in a copy. That encryption is a simple XOR, so a second pass turns a secret back into plain text: switching a tab remounts the table and encrypted the shown secrets again, and saving any other field wrote the table secrets unencrypted into the instance object. The rows are decrypted in a copy now, as the save path already did. A secret that a table stored this way since 8.5.0 should be entered once again

### 10.0.8 (2026-09-30)
- (@GermanBluefox) Corrected table and tabs layout

### 10.0.7 (2026-09-26)
- (@GermanBluefox) Fixed: a `selectSendTo` with `multiple: true` could not be used when the adapter answers with numeric values (`{ label: 'Heat', value: 9 }`). The checkbox of a menu item compared the value as text but stored it as a number, so it never appeared as checked and every click added the entry again instead of removing it - the configuration filled up with duplicates. The comparison is tolerant about the type now, which also repairs a configuration that was written this way, and the entries are sorted as numbers instead of as text (ioBroker.admin#3636)
- (@GermanBluefox) Fixed: in the same component, clicking a checkbox and clicking the text of a menu item disagreed about where the value lives. After the first click on a checkbox, selecting an item by its text no longer changed anything visible, because the rendered list was frozen on the internal state while only the data behind it changed

### 10.0.6 (2026-09-21)
- (@GermanBluefox) Added translations

### 10.0.5 (2026-09-18)
- (@GermanBluefox) Updated packages and schema

### 10.0.2 (2026-09-15)
- (@MiSchroe) Fixed: CRON schema accepts either simple or complex or none of them
- (@GermanBluefox) Updated Schema

### 10.0.1 (2026-09-12)

- (@GermanBluefox) The schema was corrected: closable to closeable.
- (@GermanBluefox) Updated packages

### 10.0.0 (2026-09-04)

- (@GermanBluefox) The schema allows the root property `command` of a JSON tab now. It was documented and honoured by admin, but every `jsonTab.json5` that uses it was reported as invalid: https://github.com/ioBroker/ioBroker.admin/issues/3610
- (@GermanBluefox) The schema of `divider` accepts any CSS color and a height as a CSS length, as the control has always rendered them. Until now only `primary`/`secondary` and a number were allowed
- (@GermanBluefox) Added `ack` to the `state` control: the value is written as a command (`ack: false`) by default, as before, and an adapter that only shows its own value can now ask for an acknowledged write
- (@GermanBluefox) Added `highlight` to the `state` control, which highlights the line on mouse over, like `staticInfo` already did
- (@GermanBluefox) **Breaking for hosts:** `react-ace` is not a dependency of this library anymore. The host hands the editor in with the new property `AceEditor` of `JsonConfig` / `JsonConfigComponent`, together with the modes `json`, `json5`, `yaml` and the themes `clouds_midnight`, `chrome`. Without it the editors are plain text areas. Until now every bundle that uses this library carried the whole `ace-builds` along, the custom components of all adapters included

### 9.1.2 (2026-09-01)
- (@GermanBluefox) Replaced `react-color` with the `ColorPicker` from `@iobroker/gui-components` in the `color` component

### 9.1.1 (2026-08-31)
- (@GermanBluefox) Do not show export import on narrow devices

### 9.1.0 (2026-08-31)
- (@GermanBluefox) Added progress bar to the state component
- (@GermanBluefox) Added the possibility to show or hide elements depending on the states: `dependsOnStates` and the JS variable `_states`

### 9.0.23 (2026-08-27)
- (@krobipd) Corrected: the object browser stayed empty after closing the object customization dialog if any object was changed while the dialog was open (ioBroker/ioBroker.admin#3391)
- (@krobipd) Changed: `ObjectBrowserClass.subscribes` and `.recordStates` are Sets instead of arrays now
- (@krobipd) Improved: object browser performance on large installations — bursts of object changes cause one tree rebuild instead of several, state-change echoes no longer trigger redraws, subscription bookkeeping is no longer quadratic, and rows outside the viewport skip layout and paint

### 9.0.22 (2026-08-21)
- (@GermanBluefox) Corrected layout of Config view

### 9.0.21 (2026-08-19)
- (@GermanBluefox) Added the possibility to show or hide elements depending on the operating system of the host: `os`, `notOs` and the JS variables `_os`, `_arch`, `_host`
- (@GermanBluefox) Added the possibility to show or hide elements depending on the docker installation: `docker` and `_host.docker`

### 9.0.20 (2026-08-13)
- (@GermanBluefox) Correcting ConfigSelect component

### 9.0.19 (2026-08-09)
- (@GermanBluefox) Correcting autocompleteSendTo component

### 9.0.18 (2026-08-07)
- (@GermanBluefox) Updated packages

### 9.0.14 (2026-07-31)
- (@GermanBluefox) Updated packages

### 9.0.9 (2026-07-30)
- (@GermanBluefox) Improvement of I18n

### 9.0.7 (2026-07-26)
- (@GermanBluefox) Breaking: React 19 + MUI 9 + TS 6
- (@GermanBluefox) Added loading of the new custom components

### 8.5.5 (2026-07-24)
- (@GermanBluefox) Trying to improve the behaviour of tabs

### 8.5.4 (2026-07-23)
- (@GermanBluefox) Corrected the displaying of zero number values
- (@GermanBluefox) Trying to improve the behaviour of tabs

### 8.5.3 (2026-07-20)
- (@GermanBluefox) Changed the handling of Tabs

### 8.5.0 (2026-07-12)
- (@GermanBluefox) No functional updates, but only strict types for all components and attributes. This will help to avoid errors in the future.

### 8.4.15 (2026-07-04)
- (@GermanBluefox) Extended Credentials Component with AWS and Azure

### 8.4.13 (2026-06-29)
- (@GermanBluefox) Corrected the file selector component
- (@GermanBluefox) Implemented no translation for the select component
- (@GermanBluefox) Implemented debug mode for components to analyze JS functions
- (@ThomasPohl) Corrected rendering of the link in the static text component

### 8.4.11 (2026-06-21)
- (@GermanBluefox) Added missing translations

### 8.4.10 (2026-06-20)
- (@GermanBluefox) Fixed state component

### 8.4.9 (2026-06-19)
- (@GermanBluefox) Moved translations from adapter-react to this repository

### 8.4.8 (2026-06-18)
- (@GermanBluefox) Allowed creating credentials directly in the `credential` component (templates with icons, filtered by `credentialType`; can be disabled with `disableCreation`)

### 8.4.7 (2026-06-07)
- (@GermanBluefox) Added a credential component

### 8.4.5 (2026-05-30)
- (@GermanBluefox) Fixing help rendering

### 8.4.4 (2026-05-29)
- (@GermanBluefox) Corrected groups in the select component

### 8.4.3 (2026-05-24)
- (@GermanBluefox) Optimization of interfaces

### 8.4.1 (2026-05-19)
- (@GermanBluefox) Allowed to use `(await getObject(data.oid))?.common?.type === 'boolean'` in hidden, pattern or disabled

### 8.3.13 (2026-05-16)
- (@GermanBluefox) Added `_href` to `jsonData`

### 8.3.11 (2026-04-29)
- (@GermanBluefox) Added `instance` option for all `sendTo` components to override the target adapter instance

### 8.3.9 (2026-04-17)
- (@GermanBluefox) Updated packages

### 8.3.8 (2026-04-13)
- (@GermanBluefox) Adjust a path to images

### 8.3.5 (2026-04-11)
- (@GermanBluefox) Extend schema for staticLink and staticImage components

### 8.3.4 (2026-04-09)
- (@GermanBluefox) Added `horizontal` option for `select` component with `format: "radio"` to display radio buttons in a row
- (@GermanBluefox) Added `icon` option for `select` component options to display icons next to labels

### 8.3.2 (2026-03-31)
- (@GermanBluefox) Added possibility to provide custom components

### 8.2.22 (2026-03-29)
- (@GermanBluefox) Corrected error for "state" component

### 8.2.19 (2026-03-27)
- (@GermanBluefox) Added option "small cards" for device manager

### 8.2.18 (2026-03-25)
- (@GermanBluefox) Added the possibility to use own Client ID for oauth authentication
- (@GermanBluefox) Added the possibility to show a small image and open it in full size by clicking on it

### 8.2.11 (2026-03-20)
- (@GermanBluefox) Correcting unit in schema
- (@GermanBluefox) Fill other config fields when an object ID is selected

### 8.2.8 (2026-03-15)
- (@GermanBluefox) Added radio button control for the state component ('select')

### 8.2.7 (2026-03-14)
- (@GermanBluefox) Made the secondary text in 'select' and 'selectSendTo' smaller, italic and semi-transparent

### 8.2.6 (2026-03-14)
- (@GermanBluefox) Added description for options in 'select' or 'selectSendTo' component

### 8.2.5 (2026-03-12)
- (@GermanBluefox) Extended the staticText component with HTML and JSON visualization

### 8.2.3 (2026-03-04)
- (@GermanBluefox) Increased the QR code padding

### 8.2.2 (2026-03-03)
- (@GermanBluefox) Added option `sendFirstByClick` to `imageSendTo`
- (@GermanBluefox) Added a new component: `qrCodeSendTo`
- (@GermanBluefox) Added option `digits` to `state` component
- (@GermanBluefox) Trying to fix indication of the problems in the table

### 8.1.11 (2026-02-12)
- (@GermanBluefox) Added the copy-to-clipboard dialog for `sendTo`

### 8.1.9 (2026-02-10)
- (@GermanBluefox) Hiding the whole line in the table if shown as card and the line is empty
- (@GermanBluefox) Added the header to the table in the card mode

### 8.1.3 (2026-02-09)
- (@GermanBluefox) Added component `yamlEditor` for editing YAML files in admin

### 8.1.1 (2026-02-06)
- (@GermanBluefox) Added `iframe` and `iframeSendTo` components

### 8.0.8 (2026-01-27)
- (@GermanBluefox) Fixing the `alive` component
- (@GermanBluefox) Fixing the `datePicker` component

### 8.0.7 (2026-01-27)
- (@GermanBluefox) Updated adapter-react-v5

### 8.0.6 (2025-11-10)
- (@GermanBluefox) Added width to many table elements

### 8.0.5 (2025-10-25)
- (@GermanBluefox) Do not translate certificates names
- (@GermanBluefox) Update packages

### 8.0.3 (2025-10-23)
- (@GermanBluefox) Do not translate certificates names

### 8.0.2 (2025-10-23)
- (@GermanBluefox) Renamed gui-components to adapter-react-v5

### 8.0.1 (2025-10-23)
- (@GermanBluefox) initial commit

## License

It shows the license information if not already accepted. One of attributes `texts` or `licenseUrl` must be defined. When the license is accepted, the defined configuration attribute will be set to `true`.

| Property     | Description                                                                                                |
|--------------|------------------------------------------------------------------------------------------------------------|
| `texts`      | array of paragraphs with texts, which will be shown each as a separate paragraph                           |
| `licenseUrl` | URL to the license file (e.g. <https://raw.githubusercontent.com/ioBroker/ioBroker.docs/master/LICENSE>)   |
| `title`      | Title of the license dialog                                                                                |
| `agreeText`  | Text of the agreed button                                                                                  |
| `checkBox`   | If defined, the checkbox with the given name will be shown. If checked, the agreed button will be enabled. |

### `checkDocker`
- (admin >= 7.7.2) initial implementation

Special component to check if Docker is installed and running.
If docker is installed, a checkbox will be shown to allow the usage of docker.

Docker is checked on the host the instance runs on, which is not necessarily the host of admin. Admin asks the
js-controller of that host, which needs the feature `CONTROLLER_CHECK_DOCKER`; the check is then done by the
`@iobroker/plugin-docker` of the adapter. So the Docker the instance uses is checked: if the adapter names a Docker
connection in `iobDockerApi` of its plugin config (`common.plugins.docker` in `io-package.json`), e.g. one of
`system.docker` on a NAS, that connection is checked. A template like `"iobDockerApi": "${config.dockerApi}"`, which
lets the user choose the connection in the instance settings, is resolved as when the instance starts (with
`@iobroker/plugin-docker` 1.3.0 or later in the adapter). The control checks once, when it is shown, with the saved
settings of the instance: a connection that was just chosen but not saved yet is not the one that is checked.

If the js-controller of the admin host cannot check it - an older js-controller, or an adapter without the plugin -
admin checks the Docker of its host itself, as an older admin always does. If Docker cannot be checked on another
host - e.g. the host is not running or its js-controller is too old - the checkbox stays usable and the reason is
shown, as Docker is unknown there and not necessarily missing.

An adapter that lets the user choose Docker with another control, e.g. a `select` between Docker and an external
server, sets `noCheckbox`: then only the label and the state are shown, e.g. `frigate: Docker version 29.9.2, api
version: 1.56`, or in orange why Docker is not available or cannot be checked. The value of `attr` is not used then,
so an attribute starting with `_` is enough, which is not saved. An older admin ignores `noCheckbox` and shows the
checkbox; set `disabled: true` as well, so it cannot be clicked there.

| Property      | Description                                                                                                                                                    |
|---------------|----------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `hideVersion` | If the information about docker version or error should be hidden (e.g. if used more than one such element on the page the error or version will be shown once |
| `noCheckbox`  | Show only the state of Docker, without the checkbox. `hideVersion` is ignored then                                                                             |

### `checkLicense`

Very special component to check the license online. It's required exactly `license` and `useLicenseManager` properties in native.

| Property  | Description   |
|-----------|---------------|
| `uuid`    | Check UUID    |
| `version` | Check version |

### `uuid`

Show iobroker UUID

### `port`

Special input for ports. It checks automatically if the port is used by other instances and shows a warning

| Property | Description                                                                                                                   |
|----------|-------------------------------------------------------------------------------------------------------------------------------|
| `min`    | minimal allowed port number. It could be 0. And if the value is then zero, the check if the port is occupied will not happen. |

### `state`

- (admin >= 7.1.0) Show control or information from the state
- (admin >= 7.6.4) attributes `showEnterButton` and `setOnEnterKey`

| Property          | Description                                                                                                                                                                                          |
|-------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `oid`             | Which object ID should be taken for the controlling. The ID is without `adapter.X.` prefix                                                                                                           |
| `system`          | If true, the state will be taken from `system.adapter.X.` and not from `adapter.X`                                                                                                                   |
| `foreign`         | The `oid` is absolute and no need to add `adapter.X` or `system.adapter.X.` to oid                                                                                                                   |
| `control`         | How the value of the state should be shown: `text`, `html`, `input`, `slider`, `select`, `button`, `switch`, `number`                                                                                |
| `controlled`      | If true, the state will be shown as switch, select, button, slider or text input. Used only if no control property is defined                                                                        |
| `unit`            | Add unit to the value                                                                                                                                                                                |
| `trueText`        | this text will be shown if the value is true                                                                                                                                                         |
| `trueTextStyle`   | Style of the text if the value is true                                                                                                                                                               |
| `falseText`       | this text will be shown if the value is false or if the control is a "button"                                                                                                                        |
| `falseTextStyle`  | Style of the text if the value is false or if the control is a "button"                                                                                                                              |
| `trueImage`       | This image will be shown if the value is true                                                                                                                                                        |
| `falseImage`      | This image will be shown if the value is false or if the control is a "button"                                                                                                                       |
| `min`             | Minimum value for control type slider or number                                                                                                                                                      |
| `max`             | Maximum value for control type slider or number                                                                                                                                                      |
| `step`            | Step value for control type slider or number                                                                                                                                                         |
| `controlDelay`    | delay in ms for slider or number                                                                                                                                                                     |
| `variant`         | Variant of button: `contained`, `outlined`, `text`                                                                                                                                                   |
| `readOnly`        | Defines if the control is read-only                                                                                                                                                                  |
| `narrow`          | Normally the title and value are shown on the left and right of the line. With this flag, the value will appear just after the label                                                                 |
| `blinkOnUpdate`   | Value should blink when updated (true or color)                                                                                                                                                      |
| `size`            | Font size: small, normal, large or number                                                                                                                                                            |
| `addColon`        | Add to label the colon at the end if not exist in label                                                                                                                                              |
| `labelIcon`       | Base64 icon for label                                                                                                                                                                                |
| `buttonValue`     | Optional value, that will be sent for button                                                                                                                                                         |
| `showEnterButton` | Show SET button. The value in this case will be sent only when the button is pressed. You can define the text of the button. Default text is "Set" (Only for "input", "number" or "slider")          |
| `setOnEnterKey`   | The value in this case will be sent only when the "Enter" button is pressed. It can be combined with `showEnterButton`                                                                               |
| `options`         | Options for `select` in form `["value1", "value2", ...]` or `[{"value": "value", "label": "Value1", "color": "red"}, "value2", ...]`. If not defiled, the `common.states` in the object must exist.  |
| `digits`          | Number of decimal places to display for numeric values in `text`/`html` mode (e.g. `2` turns `230.2764537654374` into `230.28`)                                                                      |
| `ack`             | Write the value as acknowledged. A control writes a command by default (`false`), so that the adapter reacts to it                                                                                   |
| `highlight`       | Highlight the line on mouse over                                                                                                                                                                     |

### `staticInfo`

Shows static information in preformatted form, like "Title: value unit" (admin >= 7.3.3)
This control is used mostly in dynamic forms 

| Property            | Description                                                                                                                                     |
|---------------------|-------------------------------------------------------------------------------------------------------------------------------------------------|
| `data`              | Value to be shown                                                                                                                               |
| `label`             | Label for the value (could be multi-language)                                                                                                   |
| `unit`              | (optional) unit (could be multi-language)                                                                                                       |
| `narrow`            | (optional) Normally the title and value are shown on the left and right of the line. With this flag, the value will appear just after the label |
| `addColon`          | (optional) Add to label the colon at the end if not exist in label                                                                              |
| `blinkOnUpdate`     | (optional) Value should blink when updated (true or color)                                                                                      |
| `blink`             | (optional) Value should blink continuously (true or color)                                                                                      |
| `styleLabel`        | (optional) React CSS Styles                                                                                                                     |
| `styleValue`        | (optional) React CSS Styles                                                                                                                     |
| `styleUnit`         | (optional) React CSS Styles                                                                                                                     |
| `copyToClipboard`   | (optional) Show copy to clipboard button for value                                                                                              |
| `labelIcon`         | (optional) base64 icon for label                                                                                                                |
| `size`              | (optional) font size: small, normal, large or number                                                                                            |
| `highlight`         | (optional) Highlight line on mouse over                                                                                                         |
| `booleanAsCheckbox` | (optional) Show boolean values as checkbox                                                                                                      |

### `infoBox`

Shows closable static text with optional title and icon. (From admin >= 7.6.19)

| Property       | Description                                                   |
|----------------|---------------------------------------------------------------|
| `text`         | Text to be shown                                              |
| `title`        | (optional) title for info box                                 |
| `boxType`      | (optional) `warning`, `info`, `error`, `ok`. (Default `info`) |
| `closeable`    | (optional) If the box is closeable (Default `true`)           |
| `iconPosition` | (optional) `top`, `middle`  (Default `middle`)                |
| `closed`       | (optional) Will be shown as closed at the beginning           |

### `deviceManager`

show device manager. For that, the adapter must support device manager protocol. See iobroker/dm-utils.

| Property     | Description                                                    |
|--------------|----------------------------------------------------------------|
| `smallCards` | (optional) Show small device cards in the device manager       |

Here is an example of how to show the device manager in a tab:

```json5
{
    //...
    "_deviceManager": {
        "type": "panel",
        "label": "Device manager",
        "items": {
            "_dm": {
                "type": "deviceManager",
                "sm": 12,
                "style": {
                    "width": "100%",
                    "height": "100%",
                    "overflow": "hidden"
                }
            }
        },
        "style": {
            "width": "100%",
            "height": "100%",
            "overflow": "hidden"
        },
        "innerStyle": {
            "width": "100%",
            "height": "100%",
            "overflow": "hidden"
        }
    }
}
```

## License

The MIT License (MIT)

Copyright (c) 2019-2026 @GermanBluefox <dogafox@gmail.com>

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