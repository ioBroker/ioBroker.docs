---
chapters: {"pages":{"en/adapterref/iobroker.grohe-smarthome/README.md":{"title":{"en":"ioBroker.grohe-smarthome"},"content":"en/adapterref/iobroker.grohe-smarthome/README.md"},"en/adapterref/iobroker.grohe-smarthome/docs/en/README.md":{"title":{"en":"ioBroker Grohe Smarthome Adapter"},"content":"en/adapterref/iobroker.grohe-smarthome/docs/en/README.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.grohe-smarthome/docs/en/README.md
title: ioBroker Grohe Smarthome-Adapter
hash: N3q8HXNj14hupxNWLuc6SrS8DhORkkBY3PAPlf5q/mM=
---
# ioBroker Grohe Smarthome-Adapter

Dieser Adapter verbindet ioBroker mit der **Grohe Smarthome / Ondus**-Cloud und stellt Grohe-Geräte als Datenpunkte und Steuerelemente innerhalb von ioBroker bereit.

Unterstützte Geräte:

| Gerät                       | Typ   |
| --------------------------- | ----- |
| **Grohe Sense**             | `101` |
| **Grohe Sense Guard**       | `103` |
| **Grohe Blue Home**         | `104` |
| **Grohe Blue Professional** | `105` |

Der Adapter meldet sich über den OIDC/Keycloak-Ablauf von Grohe an, speichert ein **verschlüsseltes** Refresh-Token in einem Datenpunkt und fragt die Grohe-Cloud-API in einem einstellbaren Intervall ab.

Idee und Konzept stammen von der Home-Assistant-Integration **ha-grohe\_smarthome**. Besonderer Dank gilt **Flo-Schilli**.

---

## Konfiguration

Die Adapterkonfiguration ist in zwei Reiter aufgeteilt.

### Registerkarte „Einstellungen“

| Einstellung                     | Beschreibung                                                                                                                                                                   |
| ------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| **E-Mail**                      | E-Mail-Adresse Ihres Grohe / Ondus-Kontos                                                                                                                                      |
| **Passwort**                    | Passwort Ihres Grohe / Ondus-Kontos                                                                                                                                            |
| **Abfrageintervall (Sekunden)** | Abfrageintervall - Minimum **60 s**, Standard **300 s**                                                                                                                        |
| **Rohdatenpunkte**              | Schreibt die vollständige Struktur der API-Antwort zur Diagnose in das Protokoll. Die Abfrage wird nach 3 Zyklen gestoppt. Für den Normalbetrieb deaktivieren und neu starten. |

> Der Adapter speichert das Refresh-Token verschlüsselt im Datenpunkt `auth.refreshToken`, **nicht** in der Konfiguration. Ein Schreiben der Konfiguration würde einen Neustart auslösen und den Token-Ablauf unterbrechen.

### Reiter Benachrichtigungen

Aktivieren Sie Push-Benachrichtigungen, um über Geräteereignisse informiert zu werden. Die Nachrichten werden in der in Ihrem ioBroker-System eingestellten Sprache gesendet.

#### Benachrichtigungskategorien

| # | Kategorie                        | Beispiele                                                                                                                                |
| - | -------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| 1 | **Kritische Alarme**             | Überflutung erkannt, Sensorfehler, Systemfehler                                                                                          |
| 2 | **Warnungen**                    | Batterie schwach, Temperatur / Luftfeuchtigkeit außerhalb des Bereichs, WLAN verloren, Gerät online / offline, Blue-Filter / CO₂ niedrig |
| 3 | **Ventil- und Steuerereignisse** | Ventil geöffnet / geschlossen, Wasserentnahme                                                                                            |
| 4 | **Verbindungsfehler**            | HTTP-Abfragefehler (z. B. HTTP 403), werden bei jedem Fehler gesendet                                                                    |

#### ioBroker-Benachrichtigungen

Mit **In den ioBroker-Benachrichtigungen anzeigen** (standardmäßig aktiviert) erscheinen alle vier Kategorien auch im Benachrichtigungssystem von ioBroker (Glocke in der Admin-Oberfläche), jeweils mit ihrer Schwere: kritische Alarme, Warnungen (einschließlich Geräte, die offline oder wieder online gehen, sowie Verbindungsfehler zur Grohe-Cloud) und Informationen (Ventil- und Steuerungsereignisse). Der Adapter [notification-manager](https://github.com/foxriver76/ioBroker.notification-manager) kann diese an einen Messenger weiterleiten. Dies funktioniert auch ohne die unten aufgeführten Anbieter; die oben genannten Kategorien legen fest, welche Ereignisse angezeigt werden.

| ioBroker-Kategorie             | Schwere         | Ausgelöst für                                                                                               |
| ------------------------------ | --------------- | ----------------------------------------------------------------------------------------------------------- |
| Alarm                          | Alarm           | Grohe-Alarm (Kategorie 30)                                                                                  |
| Warnung                        | benachrichtigen | Grohe-Warnung (Kategorie 20)                                                                                |
| Gerät offline/online           | benachrichtigen | Ein Gerät geht offline oder ist wieder online                                                               |
| Grohe-Cloud-Verbindung         | benachrichtigen | Erste fehlgeschlagene Abfrage einer Serie und wenn die Abfrage wieder funktioniert                          |
| Ventil- und Steuerungsereignis | Info            | Ventil geöffnet / geschlossen oder Wasserentnahme über den Adapter (Kategorie 3, standardmäßig deaktiviert) |

#### Benachrichtigungssymbole

| Symbol | Bedeutung                                                  |
| ------ | ---------------------------------------------------------- |
| 🚨     | Kritischer Alarm (Grohe-Kategorie 30)                      |
| ⚠️     | Warnung (Grohe-Kategorie 20), Gerät offline, Abfragefehler |
| ✅      | Gerät online, Abfrage wieder erfolgreich                   |
| 🔓     | Ventil geöffnet                                            |
| 🔒     | Ventil geschlossen                                         |
| 💧     | Wasser entnommen                                           |
| ℹ️     | Letzte Benachrichtigungsnachricht geändert                 |

#### Unterstützte Anbieter

| Anbieter                      | Anmerkungen                             |
| ----------------------------- | --------------------------------------- |
| **Telegramm**                 | Instanz; optional Benutzer oder Chat-ID |
| **Leichtgläubig**             | Instanz; optional Titel, Gerät          |
| **WhatsApp** (`whatsapp-cmb`) | Instanz; optional Telefonnummer         |
| **E-Mail**                    | Instanz; optional Empfänger, Betreff    |
| **Signal** (`signal-cmb`)     | Instanz; optional Telefonnummer         |
| **Matrix** (`matrix-org`)     | Beispiel                                |
| **Synology-Chat**             | Instanz; Raumname (erforderlich)        |

---

## Gerätemanager

Der Adapter wird in den ioBroker **Device Manager** integriert: pro Grohe-Gerät eine kleine Karte, wie beim Shelly-Adapter.

### Gerätekarte

Die Karte zeigt Statusanzeigen und die wichtigsten Messwerte in kleiner Schrift. Darunter hat jede Funktion des Geräts ein eigenes Symbol (siehe [Funktionen](#functions)).

| Gerät                 | Statusanzeigen                       | Kartenwerte                                                                                        | Funktionssymbole                                                    |
| --------------------- | ------------------------------------ | -------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------- |
| **Grohe Sense**       | Online, WLAN-Qualität, Batterie      | Temperatur, Luftfeuchtigkeit (als Text ohne Balken, Wert beim Laden der Karten)                    | –                                                                   |
| **Grohe Sense Guard** | Online, WLAN-Qualität, Ventilwarnung | Wassertemperatur, Durchflussmenge, Druck, Tagesverbrauch                                           | Ventil, Leitungscheck, Schlummermodus, Wasserlimit, Beregnungsmodus |
| **Grohe Blue**        | Online, WLAN-Qualität                | CO₂-Restmenge, Filter-Restmenge (als Text ohne Balken, Wert beim Laden der Karten), letzte Messung | Zapfen, CO₂ zurücksetzen, Filter zurücksetzen                       |

### Detailansicht

Klicken Sie auf die Karte, um die Detailansicht zu öffnen: eine kompakte Liste wie beim Shelly-Adapter - jeder Punkt fett mit seinem Wert, sobald die Ansicht geöffnet wird (✓ / ✗ für Ja / Nein; Punkte ohne Wert werden weggelassen; die Geräte-ID kann kopiert werden), Unterpunkte (Benachrichtigungszeit, CO₂ und Filter in Litern) klein und abgeschwächt unter dem jeweiligen Punkt. Sie zeigt

- Geräte-ID, Gerätetyp, Online-Status, verfügbares Update, WLAN-Qualität
- Letzte Benachrichtigungsnachricht und Zeitstempel
- Gerätespezifische Messwerte (siehe die Abschnitte zu den einzelnen Geräten unten)

### Funktionen

Jedes Symbol öffnet einen kleinen Dialog für seine Funktion mit einer farbigen Leiste über jedem Teil oder fordert eine Bestätigung an. Die Funktionen schreiben dieselben `controls.*`-Datenpunkte wie Skripte. Solange das Gerät offline ist, zeigen sie nur eine Meldung an.

**Grohe Sense Guard:**

| Symbol              | Dialog                                                                                                                                                                                      |
| ------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Ventil**          | Bestätigung: schließt das offene Ventil bzw. öffnet das geschlossene. Bei geschlossenem Ventil ist das Symbol ein orangefarbenes Sperrschild; nach dem Befehl werden die Karten neu geladen |
| **Leitungscheck**   | Bestätigung, danach wird der Leitungscheck gestartet - nur bei geschlossenem Ventil _(siehe Hinweis unten)_                                                                                 |
| **Schlummermodus**  | Dauer (1-240 min) und **Starten**; während der Schlummermodus aktiv ist: **Stoppen**                                                                                                        |
| **Wasserlimit**     | Entnahmemenge (0-2000 l) und **Speichern**                                                                                                                                                  |
| **Beregnungsmodus** | Start und Stopp (Stunde + Minute), Tage (Mo-So, vier pro Zeile) und **Speichern** - alle Werte in einem einzigen API-Aufruf                                                                 |

> **Hinweis zur Druckmessung:** Der Leitungscheck (Leitungscheck) wird automatisch vom Gerät durchgeführt - typischerweise nachts, wenn kein Wasser fließt. Das Starten sendet den Befehl `measure_now`, den das Gerät nur ausführt, wenn das **Ventil geschlossen** ist und kein Wasser fließt. Die Ergebnisse werden immer in den Datenpunkten `pressureMeasurement.*` angezeigt, unabhängig davon, ob der Test manuell oder automatisch ausgelöst wurde.

> **Hinweis zu den Beregnungseinstellungen (Skripte):** Änderungen an einzelnen Beregnungs-Datenpunkten (Zeiten, Tage) werden lokal bestätigt, aber **nicht** sofort an die API gesendet. Setzen Sie `controls.sprinkler.save`, um alle Werte in einem einzigen API-Aufruf zu senden. So werden bei jedem Umschalten der Wochentage nicht 7 oder mehr API-Aufrufe ausgelöst. Der Dialog der Karte erledigt dies in einem Schritt.

> **Hinweis zur Entnahmemengen-Grenze und den Beregnungseinstellungen:** Diese Werte werden bei jeder Abfrage aus den Dashboard-Daten übernommen (ohne zusätzlichen API-Aufruf). Enthalten die Dashboard-Daten keine Konfiguration, wird sie alle 10 Abfragen über `/details` gelesen. Änderungen in der Grohe-App erscheinen daher meist bei der nächsten Abfrage in ioBroker. Solange `controls.sprinkler.pending` auf `true` steht (ungespeicherte Änderungen), werden die Beregnungsfelder **nicht** von der API überschrieben.

**Grohe Blue Home / Professional:**

| Symbol                  | Dialog                                                            |
| ----------------------- | ----------------------------------------------------------------- |
| **Zapfen**              | Art (Still / Medium / Sprudel), Menge (50-2000 ml) und **Zapfen** |
| **CO₂ zurücksetzen**    | Bestätigung - nur nach dem Einsetzen einer neuen CO₂-Flasche      |
| **Filter zurücksetzen** | Bestätigung - nur nach dem Einsetzen eines neuen Filters          |

---

## Webkomponente

Der Adapter stellt die Web-Komponente **Grohe appliance** bereit (`<iob-grohe-device-card>`, [ioBroker web-components](https://github.com/ioBroker/web-components)).
Hosts wie devices, vis-2 oder admin bieten sie in ihrer Palette an; sie sieht aus wie die kleine Gerätemanager-Kachel.

| Teil                  | Inhalt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
| --------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Kopfzeile             | Gerätesymbol, Name, Typ; Statussymbole: Verbindung / WLAN-Qualität, Batterie (Sense), geschlossenes Ventil (Sense Guard), verfügbares Update. Rot, wenn offline                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
| ⓘ-Schaltfläche        | Dialog mit Informationen, die die Karte nicht zeigt, Punkte in Fettschrift, Details (Kategorie und Zeitpunkt der Benachrichtigung) klein: Geräte-ID, Typ, online, WLAN-Qualität, Update, letzte Messung, letzte Benachrichtigung mit Kategorie und Zeitpunkt; Sense Guard: durchschnittlicher Tages- / Monatsverbrauch, letzte Entnahme, Druckmessung (Zeitpunkt, Abfall, Leckage), Stummschaltungsdauer; Blue: Wartung (Filter in der App, letzte Reinigung / CO₂ / Filterwechsel, Zähler) und Betrieb (Betriebs- und Pumpenzeiten, Zapfzyklen, Laufzeiten des Wassers, Leerlaufzeit, Stromausfälle). Die Punkte sind in zwei Spalten angeordnet (schmal: eine). Die Zustände werden einmal beim Öffnen des Dialogs gelesen; Zeilen ohne Wert werden weggelassen. Funktioniert, während das Gerät offline ist |
| Werte                 | die Werte der Gerätemanager-Kachel als kleine Zeilen (Sense: Temperatur, Luftfeuchtigkeit – die Batterie wird über ihr Statussymbol angezeigt; Sense Guard: Ventil, Wassertemperatur, Durchflussmenge, Druck, täglicher / gesamter Verbrauch, Druckabfall; Blue: CO₂ und Filter in % und Litern)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Symbole (Sense Guard) | ein Symbol pro Funktion, jeweils mit einem kleinen Dialog mit einem farbigen Balken pro Teil, wie im Gerätemanager: Ventil (öffnen / schließen nach einer Rückfrage; ein orangefarbenes Verbotszeichen, solange das Ventil geschlossen ist), Rohrprüfung (nur bei geschlossenem Ventil), Stummschaltung (**Start** mit Dauer / **Stopp**), Wassergrenze, Sprinklermodus (Start, Stopp, Tage vier pro Zeile; in einem Aufruf gespeichert)                                                                                                                                                                                                                                                                                                                                                                       |
| Symbole (Blue)        | Ausgabe (Art und Menge 50–2000 ml), Zurücksetzen von CO₂ / Filter nach einer Rückfrage                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |

| Einstellung | Bedeutung                                                                                       |
| ----------- | ----------------------------------------------------------------------------------------------- |
| Beispiel    | Adapterinstanz (leer: `grohe-smarthome.0`)                                                      |
| Gerät       | Gerät der Instanz (leer: das erste); die Liste kommt vom Adapter (`sendTo`-Befehl `getDevices`) |

Befehle laufen über dieselben `controls.*`-Datenpunkte wie beim Gerätemanager, daher behandelt der Adapter sie wie gewohnt:
zuerst die Werte (z. B. `controls.snooze.duration`, `controls.tapType`, `controls.tapAmount`), zuletzt der Auslöser. Die Karte
sendet keine zusätzlichen Anfragen an die Grohe-Cloud und ändert die Abfragestrategie nicht. Während ein Gerät offline ist,
sind die Symbole deaktiviert; im Editor eines Hosts schreibt die Karte nichts.

| Gastgeber       | Notiz                                                                                                                                                                                                                             |
| --------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| devices (≥ 4.3) | Bearbeitungsmodus → „Widget hinzufügen“ → „Grohe Smarthome“ → „Grohe appliance“; die Größe 2×2 passt am besten. Nach einem Update die Adapterdateien erneut hochladen (`iobroker upload grohe-smarthome`) und die Seite neu laden |
| Aura            | In den Widget-Einstellungen **Klick auf die Komponente** auf **Komponente** setzen, sonst behält Aura die Klicks                                                                                                                  |

Quelle: `src-webcomponents/`; `npm run build` bündelt sie in `admin/webcomponents/device-card.js` (die erzeugte Datei ist committet).
`common.webComponents` in `io-package.json` listet den einfachen Manifestpfad auf, weil devices 4.4 die Kurzform als Objekt ignoriert.

---

## MCP und Agenten-Hilfe

Der Adapter beantwortet die Nachricht `help` (`common.supportedMessages.help`). Agenten wie
[pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent#commands-to-other-adapters) lesen sie mit ihrem Werkzeug
`adapter_help` und erfahren, welche Datenpunkte der Geräte sie lesen und schreiben können, wie die Steuerung funktioniert (zuerst Werte, zuletzt der Auslöser) und worauf sie achten müssen (Ventil, Ausgabe, Ratenbegrenzungen). Der Befehl liest nur.

```javascript
sendTo('grohe-smarthome.0', 'help', {}, response => log(response.help));
```

Die Antwort enthält den Text `help` und die Liste `commands` (`help`, `getHealth`, `getStateUsages` und `getDevices`,
alle mit `write: false`). Die Geräte werden über ihre beschreibbaren `controls.*`-Datenpunkte mit `ack: false` gesteuert.

## Systemzustand von Admin

Der Adapter beantwortet die Nachricht `getHealth` (`common.supportedMessages.health`). Admin fragt sie während seiner Tiefenprüfung ab und
zeigt die Ergebnisse auf der Seite "Systemzustand" (Mio) an; ein Fehler wird zusätzlich als ioBroker-Benachrichtigung gemeldet. Die Antwort
enthält nur, was Admin selbst nicht sehen kann, und wird aus dem bereits Bekannten des Adapters erstellt, ohne Anfrage an
Grohe. Eine verlorene Cloud-Verbindung (`info.connection`) und offline Geräte (`status.online`) werden von Admin gemeldet.

| Überprüfen           | Schwere | Bereich       | Wann                                                                                                                            |
| -------------------- | ------- | ------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| `credentialsMissing` | Fehler  | Konfiguration | Weder E-Mail/Passwort noch ein gespeicherter Refresh-Token: Der Adapter liest nichts                                            |
| `loginRejected`      | Fehler  | Betrieb       | Grohe lehnt die E-Mail-Adresse oder das Passwort ab                                                                             |
| `rateLimited`        | Warnung | Betrieb       | Die letzte Abfrage ist mit HTTP 403 / 429 fehlgeschlagen; der Adapter fragt seltener ab (siehe [Backoff](#exponential-backoff)) |
| `rawStatesStopped`   | Warnung | Konfiguration | Der Modus für Roh-Datenpunkte hat nach 3 Abfragen die Abfrage beendet                                                           |
| `updateAvailable`    | Hinweis | Geräte        | Ein Gerät meldet ein Firmware-Update (ein Befund pro Gerät)                                                                     |

Ein Befund verschwindet, sobald der Zustand vorbei ist, z. B. nach der nächsten erfolgreichen Abfrage.

```javascript
sendTo('grohe-smarthome.0', 'getHealth', { lang: 'en' }, findings => log(JSON.stringify(findings)));
```

## Wo Datenpunkte verwendet werden

Der Adapter beantwortet die Nachricht `getStateUsages` (`common.supportedMessages.stateUsages`). Admin zeigt die Antwort im
Objekte-Tab ("Verwendet in", Warnung vor dem Löschen). Der einzige fremde Datenpunkt in den Einstellungen ist der `message`-Datenpunkt der
Synology-Chat-Instanz, in die die Benachrichtigungen geschrieben werden (`<instance>.<channel>.message`, Zugriff `write`). Solange
die Benachrichtigungen deaktiviert sind, wird die Verwendung als inaktiv markiert.

Solange die Instanz nicht läuft, beantwortet js-controller (8.0.1 oder neuer) dieselbe Anfrage aus den Einstellungen mit dem Collector
`lib/stateUsagesCollector.js` (`common.stateUsagesCollector`).

---

## Datenpunktstruktur in ioBroker

Geräte werden unter dem Namensraum des Adapters angelegt:

```
grohe-smarthome.0.<applianceId>.*
```

### Datenpunkte, die allen Geräten gemeinsam sind

```
<applianceId>.status.online                 boolean
<applianceId>.status.unreachable            boolean (inverse of online)
<applianceId>.status.updateAvailable        boolean
<applianceId>.status.wifiQuality            number (if available)

<applianceId>.notifications.latestMessage       string
<applianceId>.notifications.latestTimestamp     string (date)
<applianceId>.notifications.latestCategory      number
<applianceId>.notifications.latestCategoryName  string
<applianceId>.notifications.latestType          number
```

Grohe-Benachrichtigungskategorien: `0` Werbung · `10` Information · `20` Warnung · `30` Alarm · `40` WebURL

---

## Grohe Sense (Typ 101)

### Messwerte

```
<applianceId>.temperature           °C
<applianceId>.humidity              %
<applianceId>.battery               %
<applianceId>.lastMeasurement       date string
```

---

## Grohe Sense Guard (Typ 103)

### Messwerte

```
<applianceId>.temperature           °C    water temperature
<applianceId>.flowRate              l/min
<applianceId>.pressure              bar
<applianceId>.lastMeasurement       date string
<applianceId>.valveOpen             boolean (indicator – read only)
```

### Verbrauchskanal

```
<applianceId>.consumption.daily                  l
<applianceId>.consumption.averageDaily           l
<applianceId>.consumption.averageMonthly         l
<applianceId>.consumption.totalWaterConsumption  l   (calculated, see note)
<applianceId>.consumption.totalWaterConsumptionSync  (internal sync data, JSON)
<applianceId>.consumption.lastWaterConsumption   l
<applianceId>.consumption.lastMaxFlowRate        l/min
```

> ** `totalWaterConsumption`:** Die Grohe-Dashboard-API liefert keinen verlässlichen Gesamtwert. Der Adapter berechnet ihn aus `/data/aggregated`:
>
> - Die Historie seit dem Installationsdatum wird **nur einmal** in Kalenderjahresblöcken abgerufen (eine Zeitüberschreitung kostet nur einen Block; der nächste Versuch setzt dort fort). Das Ergebnis wird in `totalWaterConsumptionSync` gespeichert und übersteht Neustarts des Adapters.
> - Danach werden nur der aktuelle und der vorherige Monat abgerufen, **einmal pro Tag** (so werden verspätete Uploads vom Gerät erfasst).
> - Bei jeder 5. Abfrage wird der Verbrauch des laufenden Tages hinzugerechnet.
> - Schlägt eine Anfrage fehl, behält der Datenpunkt seinen letzten Wert – er wird nie auf 0 gesetzt.
>
> Die erste Berechnung nach Installation oder Update des Adapters kann bei älteren Geräten einige Abfragen dauern. Um die Gesamtsumme neu zu berechnen, löschen Sie `totalWaterConsumptionSync`.

### Kanal für die Druckmessung

Wird alle 10 Abfragen aktualisiert. Nur vorhanden, wenn die API Daten liefert (anfangs möglicherweise nicht vorhanden).

```
<applianceId>.pressureMeasurement.dropOfPressure   bar
<applianceId>.pressureMeasurement.isLeakage        boolean
<applianceId>.pressureMeasurement.leakageLevel     string
<applianceId>.pressureMeasurement.startTime        date string
```

> Die Rohrprüfung läuft automatisch (typischerweise nachts). Die Schaltfläche `startPressureMeasurement` kann sie manuell auslösen, aber das **Ventil muss geschlossen** sein und es darf kein Wasser fließen, damit das Gerät den Befehl annimmt und ausführt. Die Benachrichtigung `20_333` (Rohrprüfung abgeschlossen) wird gesendet, wenn die Prüfung beendet ist.

### Bedienelemente

Steuerelemente sind als Funktionssymbole auf der Gerätemanager-Karte sowie als beschreibbare ioBroker-Datenpunkte verfügbar.

**Ventil:**

```
<applianceId>.controls.valveOpen       boolean button – opens the valve
<applianceId>.controls.valveClose      boolean button – closes the valve
```

**Druckmessung:**

```
<applianceId>.controls.startPressureMeasurement   boolean button
```

> Das Ventil muss vor dem Auslösen geschlossen sein. Das Gerät führt die Prüfung automatisch aus, sobald die Bedingungen erfüllt sind.

**Snooze** - unterdrückt Alarme vorübergehend:

```
<applianceId>.controls.snooze.active     boolean (read-only) – snooze currently active
<applianceId>.controls.snooze.duration   number  1–240 min
<applianceId>.controls.snooze.start      boolean button – activates snooze for the set duration
<applianceId>.controls.snooze.stop       boolean button – deactivates snooze immediately
```

Der Datenpunkt `active` wird alle 3. Abfrage über die Grohe-API gelesen und unmittelbar nach Start-/Stopp-Aktionen aktualisiert.

**Wasserlimits:**

```
<applianceId>.controls.withdrawalAmountLimit   number  0–2000 l
```

Ein geänderter Wert wird nach **3 Sekunden** ohne weitere Änderungen an die Grohe-API gesendet (nur der letzte Wert zählt, z. B. während der Eingabe). Der Datenpunkt übernimmt den Wert aus der API-Antwort. Der Wert wird bei jeder Abfrage aus den Dashboard-Daten aktualisiert. Ein gerade geschriebener Wert wird bis zu 15 Minuten lang nicht durch ältere Werte aus der API überschrieben (gilt auch für die Bewässerungseinstellungen), bis Grohe den neuen Wert bestätigt.

**Bewässerungsmodus** - Zeitplan für Gießen/Bewässerung:

```
<applianceId>.controls.sprinkler.startHour      number  0–23 h
<applianceId>.controls.sprinkler.startMinute    number  0–59 min
<applianceId>.controls.sprinkler.stopHour       number  0–23 h
<applianceId>.controls.sprinkler.stopMinute     number  0–59 min

<applianceId>.controls.sprinkler.activeMonday     boolean switch
<applianceId>.controls.sprinkler.activeTuesday    boolean switch
<applianceId>.controls.sprinkler.activeWednesday  boolean switch
<applianceId>.controls.sprinkler.activeThursday   boolean switch
<applianceId>.controls.sprinkler.activeFriday     boolean switch
<applianceId>.controls.sprinkler.activeSaturday   boolean switch
<applianceId>.controls.sprinkler.activeSunday     boolean switch

<applianceId>.controls.sprinkler.save     boolean button – sends all sprinkler values to the API
<applianceId>.controls.sprinkler.pending  boolean indicator (read-only) – true = unsaved changes
```

> Start- und Stoppzeiten werden als getrennte Datenpunkte für Stunde (0-23) und Minute (0-59) gespeichert. Der Adapter fasst diese beim Senden an die API intern zu Minuten seit Mitternacht zusammen. Änderungen einzelner Felder werden lokal bestätigt, aber **nicht** an die API gesendet, bis **Speichern** gedrückt wird.

Der Bewässerungszeitplan wird bei jeder Abfrage aus den Dashboard-Daten aktualisiert - außer solange `pending` auf `true` steht. Nach dem Speichern werden die Datenpunkte aus der API-Antwort gesetzt und `pending` wird zurückgesetzt. Beim Start des Adapters hat die Gerätekonfiguration immer Vorrang.

---

## Grohe Blue Home / Professional (type 104 / 105)

### Messwerte

```
<applianceId>.remainingCo2              %
<applianceId>.remainingFilter           %
<applianceId>.remainingFilterApp        %
<applianceId>.remainingCo2Liters        l
<applianceId>.remainingFilterLiters     l

<applianceId>.cyclesCarbonated
<applianceId>.cyclesStill

<applianceId>.operatingTime             min
<applianceId>.pumpRunningTime           min
<applianceId>.maxIdleTime               min
<applianceId>.timeSinceRestart          min

<applianceId>.waterRunningCarbonated    min
<applianceId>.waterRunningMedium        min
<applianceId>.waterRunningStill         min

<applianceId>.dateCleaning              date string
<applianceId>.dateCo2Replacement        date string
<applianceId>.dateFilterReplacement     date string
<applianceId>.lastMeasurement           date string

<applianceId>.cleaningCount
<applianceId>.filterChangeCount
<applianceId>.powerCutCount
<applianceId>.pumpCount
```

> **Aktualität der Messwerte:** Grohe-Blue-Geräte senden Messwerte **nicht** automatisch. Der Adapter sendet alle 3. Abfragezyklus einen `get_current_measurement`-Befehl. Anschließend fragt eine Hintergrundschleife `/details` alle 10 s erneut ab (bis zu 3 Versuche / insgesamt 30 s), bis ein aktueller Zeitstempel erscheint. Nach dem Start des Adapters kann es 1-2 Abfragezyklen dauern, bis aktuelle Werte angezeigt werden.

> ** `remainingFilter` vs. `remainingFilterApp`:** Die Grohe-App zeigt für den Filter nicht den reinen, verbrauchsbasierten API-Wert (`remainingFilter`) an. Zusätzlich begrenzt sie ihn anhand einer festen Lebensdauer von 360 Tagen seit dem letzten Filterwechsel (`dateFilterReplacement`), sodass Nutzer unabhängig vom tatsächlichen Verbrauch etwa nach einem Jahr zum Filterwechsel aufgefordert werden. `remainingFilterApp` bildet dieses Verhalten nach (Minimum aus verbrauchs- und zeitbasiertem Wert) und entspricht der Anzeige in der Grohe-App.

### Bedienelemente

```
<applianceId>.controls.tapType        number  1 = still · 2 = medium · 3 = carbonated
<applianceId>.controls.tapAmount      number  ml, 50–2000 in steps of 50
<applianceId>.controls.dispenseTrigger  boolean button

<applianceId>.controls.resetCo2       boolean button
<applianceId>.controls.resetFilter    boolean button
```

Wenn `dispenseTrigger` auf `true` gesetzt wird, werden `tapType` und `tapAmount` gelesen, die Entnahme ausgeführt und anschließend `dispenseTrigger` auf `false` zurückgesetzt. `tapType` und `tapAmount` behalten ihre Werte für die nächste Entnahme.

---

## Abfragestrategie

Um API-Aufrufe zu minimieren und Ratenbegrenzungen (HTTP 403) zu vermeiden, werden unterschiedliche Endpunkte in unterschiedlichen Abständen abgefragt:

| Endpunkt                               | Frequenz                         | Geräte      | Anmerkungen                                                                               |
| -------------------------------------- | -------------------------------- | ----------- | ----------------------------------------------------------------------------------------- |
| `/dashboard`                           | bei jeder Abfrage                | Alle        | Kernsensordaten                                                                           |
| `/status`                              | alle 5. Abfrage                  | Alle        | Online-/WLAN-/Update-Status ändert sich langsam                                           |
| `/command` (lesen)                     | alle 3. Abfrage                  | Sense Guard | Ventilzustand; wird zusätzlich unmittelbar nach Befehlen zurückgelesen                    |
| `/snooze` (lesen)                      | alle 3. Abfrage                  | Sense Guard | Snooze-Status; HTTP 404 = kein aktives Snooze                                             |
| `/command` (`get_current_measurement`) | alle 3. Abfrage                  | Blau        | Löst eine neue Messung am Gerät aus                                                       |
| `/details` (Prüfung)                   | bis zu 3× nach dem Aktualisieren | Blau        | Hintergrundabfrage nach aktuellen Daten (Intervalle von 10 s, maximal 30 s)               |
| `/details` (Konfiguration)             | alle 10. Abfrage                 | Sense Guard | Nur, wenn das Dashboard kein `config` enthält; Bewässerungszeitplan, Entnahmelimit        |
| `/data/aggregated` (heute)             | alle 5. Abfrage                  | Sense Guard | Heutiger Verbrauch für `totalWaterConsumption`                                            |
| `/data/aggregated` (Verlauf)           | einmalig                         | Sense Guard | Vollständiger Verlauf in Kalenderjahr-Blöcken, gespeichert in `totalWaterConsumptionSync` |
| `/data/aggregated` (letzte Monate)     | einmal täglich                   | Sense Guard | Aktueller und vorheriger Monat für `totalWaterConsumption`                                |
| `/pressuremeasurement`                 | alle 10. Abfrage                 | Sense Guard | Ändert sich nur nach einer Leitungsprüfung                                                |

> **Tipp:** Treten HTTP-403-Fehler auf, erhöhen Sie das Abfrageintervall. Die Grohe-Cloud-API unterliegt Ratenbegrenzungen.

### Exponentielles Backoff

Bei Abfragefehlern erhöht der Adapter das Intervall automatisch:

1. Jeder aufeinanderfolgende Fehler **verdoppelt** das Intervall (300 → 600 → 1200 → 2400 → 3600 s).
2. Maximum: **1 Stunde**.
3. Nach Erreichen von 1 Stunde wird bis **12:00** (Mittag) pausiert, bzw. wenn es bereits nach Mittag ist, bis **00:00** (Mitternacht).
4. Nach einer **erfolgreichen** Abfrage wird das Intervall auf den konfigurierten Wert zurückgesetzt.

---

## Authentifizierung

Beim Start:

1. Der gespeicherte Refresh-Token wird aus `auth.refreshToken` gelesen.
2. Falls verfügbar, aktualisiert der Adapter die Tokens automatisch.
3. Wird der Refresh-Token abgelehnt oder existiert kein Token, erfolgt eine vollständige Anmeldung mit E-Mail-Adresse und Passwort.
4. Der neue Refresh-Token wird **verschlüsselt** (`enc:<...>`) in `auth.refreshToken` gespeichert.

Schlägt die Anmeldung beim Start fehl (z. B. weil noch kein Netzwerk verfügbar ist oder Grohe Anfragen vorübergehend ablehnt), beendet sich der Adapter **nicht**: Er versucht es mit dem regulären [exponentiellen Backoff](#exponential-backoff) erneut.

Unverschlüsselte Tokens aus älteren Versionen werden automatisch in den verschlüsselten Speicher übernommen.

Während des Betriebs:

- Bei **HTTP 401** (oder einem abgelaufenen Access-Token) werden die Tokens aktualisiert und die Anfrage einmal wiederholt.
- Lehnt Grohe den Refresh-Token selbst ab, meldet sich der Adapter mit E-Mail-Adresse und Passwort **erneut an** - ein Neustart ist nicht nötig.
- Netzwerkfehler, HTTP 429 und Serverfehler (5xx) während der Aktualisierung lösen keine neue Anmeldung aus; die nächste Abfrage versucht es erneut.
- Erneuerte Refresh-Tokens werden in `auth.refreshToken` gespeichert.

---

## Fallback-Erkennung

Gibt `/dashboard` HTTP 404 zurück (bei einigen älteren Konten), wechselt der Adapter zur Fallback-Erkennung:

1. Extrahiert die Benutzer-ID aus dem JWT-Access-Token.
2. Ruft `/users/{userId}` auf, um die Standorte abzurufen.
3. Ruft `/rooms` → `/appliances` + `/details` + `/notifications` pro Gerät ab.

Der Fallback-Modus wird beim Start einmalig erkannt und für die gesamte Lebensdauer der Instanz beibehalten.

---

## Fehlerbehandlung

| Situation                                                            | Verhalten                                                                                                                                                                                                                                                                                                                                                  |
| -------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fehler beim Polling                                                  | `info.connection` → `false`; exponentielles Backoff                                                                                                                                                                                                                                                                                                        |
| Anmeldung schlägt beim Start fehl                                    | Wird mit exponentiellem Backoff erneut versucht                                                                                                                                                                                                                                                                                                            |
| HTTP 401                                                             | Token wird erneuert und die Anfrage einmal wiederholt; wird der Refresh-Token abgelehnt, erfolgt eine neue Anmeldung mit E-Mail / Passwort                                                                                                                                                                                                                 |
| HTTP 403                                                             | Warnung wird protokolliert; empfiehlt, das Grohe-Konto bzw. die Grohe-App zu prüfen                                                                                                                                                                                                                                                                        |
| HTTP 404 bei `/pressuremeasurement`                                  | Nur Debug-Protokoll (noch keine Messdaten vorhanden ist normal)                                                                                                                                                                                                                                                                                            |
| HTTP 404 bei `/dashboard`                                            | Wechselt zur Fallback-Erkennung                                                                                                                                                                                                                                                                                                                            |
| HTTP 408 bei einem Ventilbefehl                                      | Das Gerät hat nicht rechtzeitig bestätigt. Der Adapter liest den Ventilzustand zurück: Zeigt dieser den gewünschten Zustand, wird nur eine Warnung protokolliert und der Befehl gilt als ausgeführt; andernfalls wird ein Fehler protokolliert und, bei Kategorie 2, eine Warnbenachrichtigung gesendet. Der Schalter wird in beiden Fällen zurückgesetzt. |
| Fehlgeschlagener Befehl (HTTP 408, 403/429, 5xx, Zeitüberschreitung) | Wird mit einer Erklärung und einer Handlungsempfehlung statt des rohen `Request failed with status code …` protokolliert                                                                                                                                                                                                                                   |
| Keine Verbindung hinter einem Proxy                                  | Node.js `fetch` verwendet `HTTPS_PROXY` nur zusammen mit `NODE_USE_ENV_PROXY=1` (Node.js 22.21+ / 24+), z. B. in der Umgebung des ioBroker-Dienstes; andernfalls werden Anfragen direkt gesendet                                                                                                                                                           |

---

## Modulübersicht

| Datei                                               | Zweck                                                                                                                                |
| --------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------ |
| `main.js`                                           | Adapter-Kern: Polling, Zustandsverwaltung, Befehlsverarbeitung, Nachrichten des Device Managers                                      |
| `lib/device-manager.js`                             | Integration in den Device Manager: Karten, Detailansicht, gerätespezifische Vorlagen                                                 |
| `lib/dm-actions.js`                                 | Funktionen der Device-Manager-Karten: je ein Symbol und ein Dialog pro Funktion                                                      |
| `lib/web-components.js`                             | Backend der Web-Komponente: Geräteliste für deren Einstellungen (`getDevices`)                                                       |
| `lib/help.js`                                       | Beantwortet die Nachricht `help` für Agenten (MCP, pi-agent `adapter_help`)                                                          |
| `lib/health.js`                                     | Antwort auf die Nachricht `getHealth` für den Systemzustand von Admin                                                                |
| `lib/stateUsages.js`, `lib/stateUsagesCollector.js` | Antwort auf die Nachricht `getStateUsages` (laufende Instanz und Collector)                                                          |
| `src-webcomponents/`                                | Web-Komponente-Quelle (Browser-ESM); wird von `npm run build` in `admin/webcomponents/` gebündelt                                    |
| `admin/webcomponents/`                              | Manifest der Web-Komponente (handgeschrieben), Symbol und erzeugtes Modul                                                            |
| `lib/groheClient.js`                                | Grohe-API-Client: authentifizierte Anfragen, Token-Erneuerung bzw. erneute Anmeldung bei 401                                         |
| `lib/waterConsumptionTracker.js`                    | Persistenter Gesamtwasserverbrauch des Sense Guard                                                                                   |
| `lib/auth.js`                                       | OAuth-/Keycloak-Anmeldung und Token-Erneuerung                                                                                       |
| `lib/httpClient.js`                                 | Kleiner HTTP-Client auf Basis des integrierten `fetch` von Node.js                                                                   |
| `lib/notificationManager.js`                        | Versendet Push-Benachrichtigungen an die konfigurierten Anbieter                                                                     |
| `lib/systemNotification.js`                         | Löst die Benachrichtigungen des ioBroker-Benachrichtigungssystems aus                                                                |
| `lib/commandError.js`                               | Erklärt fehlgeschlagene Befehle (z. B. HTTP 408) und entscheidet nach einer Zeitüberschreitung, ob ein Ventilbefehl funktioniert hat |
| `lib/notificationMessages.js`                       | Lokalisierte Nachrichtenvorlagen und Texte der Grohe-Benachrichtigungstypen (11 Sprachen)                                            |
| `lib/apiDump.js`                                    | Vollständiger Dump der API-Struktur für die Diagnose (ausgelöst durch die Option Raw states)                                         |