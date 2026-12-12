---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.monsieur-cuisine/README.md
title: ioBroker.monsieur-cuisine
hash: KHlAxuuDkFe5jDTtJxVOdChkqWq3a/cFU9a/pZc/XVA=
---
![Logo](../../../en/adapterref/iobroker.monsieur-cuisine/admin/monsieur-cuisine.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.monsieur-cuisine.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.monsieur-cuisine.svg)
![Anzahl der Installationen](https://iobroker.live/badges/monsieur-cuisine-installed.svg)
![Aktuelle Version im stabilen Repository](https://iobroker.live/badges/monsieur-cuisine-stable.svg)
![NPM](https://nodei.co/npm/iobroker.monsieur-cuisine.png?downloads=true)
![Testen und Release](https://github.com/ChangNoi79/ioBroker.monsieur-cuisine/workflows/Test%20and%20Release/badge.svg)

# ioBroker.monsieur-cuisine

## monsieur-cuisine-Adapter für ioBroker

Liest den Live-Status eines **Lidl Monsieur Cuisine Smart** (Modell MC3.0) und
**Monsieur Cuisine Compact** (MC0.5) aus der Herstellercloud (Tecpal) aus und
stellt ihn als ioBroker-Datenpunkte bereit: Zustand (running, paused, done …), Restzeit,
Temperatur, Geschwindigkeit und – beim Kochen eines geführten Rezepts – den aktuellen Rezeptschritt
einschließlich seines Textes. Mehrere Geräte in einem Konto erhalten je einen Ordner.

| Modell          | Status                                                                                                                                                   |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Smart (MC3.0)   | vom Autor getestet                                                                                                                                       |
| Compact (MC0.5) | **nicht vom Autor getestet** – Rückmeldungen sind willkommen; geführte Rezepte auf dem Compact sind ungetestet, "finished" wird abgeleitet (siehe unten) |

Gerät und Hersteller: [Monsieur Cuisine by Lidl](https://www.monsieur-cuisine.com)
(Smart: [Produktseite](https://www.monsieur-cuisine.com/de/geraete/monsieur-cuisine-smart)).

Voraussetzungen: Node.js 22 oder neuer, js-controller 6.0.11 oder neuer, admin 7.6.20 oder neuer.

Der Adapter steuert das Gerät niemals. Außer dem Auslesen des Status kann er nur
Ihre eigenen Rezepte in Ihrem Monsieur-Cuisine-Konto speichern (siehe [Eigene Rezepte](#own-recipes)).

> **Haftungsausschluss:** Dies ist ein inoffizielles Projekt. Es ist nicht mit Lidl, Tecpal oder der Marke Monsieur Cuisine verbunden, von ihnen nicht unterstützt oder anderweitig in Verbindung stehend. Die hier verwendete Cloud-Schnittstelle ist nicht dokumentiert und kann sich jederzeit ändern.
> "Monsieur Cuisine" und "Lidl" sind Marken ihrer jeweiligen Inhaber.

### Credits

Das Cloud-Protokoll (Anmeldung, Verschlüsselung, Live-Stream, Dekodierung des Status, Rezeptschritte) wurde von **MrVain74** in der Home-Assistant-Integration
[ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine) erarbeitet
(MIT-Lizenz, Copyright (c) 2026 MrVain74). Dieser Adapter ist eine TypeScript-Portierung dieser Logik. Die Unterstützung für den Compact (MC0.5) und mehrere Geräte pro Konto basiert auf dem Vorschlag von **giuseppe-falco** in
[ha-monsieur-cuisine PR 7](https://github.com/MrVain74/ha-monsieur-cuisine/pull/7). Vielen Dank!

### Login

Die Lidl-Anmeldung verwendet ein Captcha und einen SMS-Code und kann daher nicht automatisiert werden (und darf es auch nicht). Sie melden sich einmalig selbst in Ihrem Browser an. Nach der Anmeldung leitet Lidl auf eine Adresse weiter, die nur die App auf dem Smartphone öffnen kann (`lidl-com.monsieur-cuisine.Companion://login/prod?code=…`); Browser verwerfen diese Weiterleitung stillschweigend. Ein kleiner **Lesezeichen-Helfer** liest sie für Sie aus.

Einmalig:

1. Öffnen Sie die Adapter-Einstellungen und klicken Sie auf **Lesezeichen-Helfer öffnen (einmalig)**.
2. Ziehen Sie die Schaltfläche **MC-Code abrufen** in die Lesezeichenleiste Ihres Browsers.

Login:

1. Klicken Sie auf **1. Lidl-Anmeldelink erstellen**. Die Lidl-Anmeldeseite wird geöffnet.
2. Melden Sie sich mit Ihrem Lidl-Konto an (Passwort, SMS-Code). Dass Sie danach wieder auf der Anmeldeseite landen, ist normal.
3. Klicken Sie auf der Lidl-Seite auf das Lesezeichen **MC-Code abrufen**. Es zeigt die Weiterleitungsadresse an und kopiert sie in die Zwischenablage ("✓ Kopiert"). Die Schaltfläche **Adresse kopieren** kopiert sie bei Bedarf erneut.
4. Fügen Sie sie unter **2. Weiterleitungsadresse einfügen** ein und klicken Sie auf **3. Anmelden**. Die Adresse ist nur wenige Minuten gültig.

Der Helfer läuft nur in Ihrem Browser auf der Lidl-Seite; er wiederholt die Anmeldeanfrage und liest die Antwort aus, die Lidl an die App gesendet hätte. Er sendet nichts an andere Stellen. Ohne Lesezeichen finden Sie die Adresse in den Entwicklerwerkzeugen des Browsers (Registerkarte Netzwerk, "Protokoll beibehalten", Anfrage `callback` mit Status 302, Antwortheader `location`).

Danach hält der Adapter die Sitzung selbstständig aktiv. Sollte dies einmal fehlschlagen, wird `info.loginRequired` zu `true` und Sie wiederholen die Anmeldeschritte.

### Staaten

Konto:

| Zustand              | Bedeutung                                 |
| -------------------- | ----------------------------------------- |
| `info.connection`    | Live-Stream zur Cloud ist verbunden       |
| `info.loginRequired` | Eine neue Lidl-Anmeldung ist erforderlich |

Pro Gerät ein Geräteordner unterhalb, z. B. `monsieur-cuisine.0.MC3_0_a1b2c3` (Modell plus ein kurzer Code, der aus der Geräte-ID abgeleitet wird). Er ändert sich nie und enthält nicht die Seriennummer. Der Ordnername zeigt den Namen, den Sie dem Gerät in der App gegeben haben.

| Zustand                                                       | Bedeutung                                                                                           |
| ------------------------------------------------------------- | --------------------------------------------------------------------------------------------------- |
| `<device>.info.online`                                        | Das Gerät meldet sich als online                                                                    |
| `<device>.info.unreach`                                       | Umkehrung von `info.online` (für Wartungsansichten)                                                 |
| `<device>.info.model`, `<device>.info.name`                   | Von der Cloud gemeldetes Modell und Name                                                            |
| `<device>.status.state`                                       | prepare / pause / running / done / stop / …                                                         |
| `<device>.status.running`                                     | Gerät kocht gerade                                                                                  |
| `<device>.status.finished`                                    | Wird zu `true`, wenn das Gerät _done_ meldet, `false` beim nächsten Start                           |
| `<device>.status.stepFinished`                                | Ein Rezeptschritt ist abgeschlossen                                                                 |
| `<device>.status.mode`                                        | Betriebsmodus (einschließlich `clean` für das Reinigungsprogramm)                                   |
| `<device>.status.targetTemperature`                           | Zieltemperatur in °C                                                                                |
| `<device>.status.speed`, `<device>.status.direction`          | Geschwindigkeit und Drehrichtung                                                                    |
| `<device>.status.remainingTime`, `.elapsedTime`, `.totalTime` | Zeiten in Sekunden                                                                                  |
| `<device>.status.remainingTimeText`                           | Restzeit als mm:ss                                                                                  |
| `<device>.status.preheat`, `.scaleActive`, `.turbo`           | Flags                                                                                               |
| `<device>.status.lastUpdate`                                  | Zeitpunkt der letzten Nachricht                                                                     |
| `<device>.recipe.*`                                           | Rezept-ID, Name, Bild, Portionsgröße, Schrittnummer, Gesamtzahl der Schritte, Schritttext und -name |

Das Gerät meldet **nicht** die tatsächliche Temperatur, das Gewicht, den Deckelstatus oder Fehlercodes (Smart).

**Compact:** Es meldet kein "done". Wechselt es von running zurück zu prepare und lag der Countdown höchstens 15 s vor null, wird `finished` zu `true`; andernfalls gilt das Gerät als gestoppt. Was der Compact meldet, wenn er von Hand gestoppt wird, ist noch nicht bestätigt – Rückmeldungen sind willkommen.

### Eigene Rezepte

Der Adapter kann eigene Rezepte in Ihrem Monsieur-Cuisine-Konto anlegen, mit Geräteeinstellungen pro Schritt (manuelles Kochen mit Zeit, Temperatur, Geschwindigkeit und Rückwärtsdrehung oder die Waage). Senden Sie das Rezept aus einem Skript:

```js
sendTo('monsieur-cuisine.0', 'createRecipe', { recipe: {/* see examples/kirschragout.json */} }, res =>
    log(res.result),
);
```

Befehle: `previewRecipe` (lesbare Prüfung, lädt nichts hoch), `createRecipe` (neuer Entwurf oder Aktualisierung mit `recipeId`), `listRecipes`, `getRecipe` (`{ id, own }`).

Neue Rezepte werden als **Entwurf** gespeichert. Um ein Rezept auf dem Gerät zu sehen, öffnen Sie es einmal auf [monsieur-cuisine.com](https://www.monsieur-cuisine.com) → Meine Rezepte, fügen ein Bild und eine Kategorie hinzu und speichern es als **privat**. Spätere Aktualisierungen über den Adapter behalten Bild, Kategorie und Status bei. Schreibformat übernommen von [ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine).

### Helfen Sie mit, Ihr Modell zu unterstützen

Der Smart (MC3.0) und - noch ungetestet - der Compact (MC0.5) sind bisher dekodiert. Besitzer anderer Modelle können auch ohne technische Kenntnisse helfen: Klicken Sie in den Adaptereinstellungen auf **Diagnose starten**, führen Sie den Schritt aus, der am Gerät angezeigt wird (nur Wasser, etwa 10 Minuten), und klicken Sie nach jedem Schritt auf **Schritt erledigt - weiter**. Am Ende öffnet **Diagnose herunterladen** eine Seite, auf der Sie die Datei speichern und auf GitHub melden können. Die Datei enthält nur Kochwerte: Benutzer-ID, Geräte-ID, Seriennummer, Gerätename und Tokens werden entfernt. Der Adapter sendet von sich aus nichts.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.3 (2026-12-07)

- (Christian Hofmann) fix: after an update new and changed states (e.g. `info.unreach`) are created at adapter start, not only when the appliance is switched on (warning "has no existing object")
- (Christian Hofmann) fix: names of `info.*` get the new languages in existing installations too
- (Christian Hofmann) fix: warning "setTimeout called, but adapter is shutting down" when stopping the adapter

### 0.2.2 (2026-12-07)

- (Christian Hofmann) the bookmark is now called **"Get MC code"** (an existing bookmark keeps working); the bookmark helper page is English first
- (Christian Hofmann) log messages are English only; `info.unreach` added (role `indicator.maintenance.unreach`), `info.online` now has role `indicator`; `debug.lastFrame` is of type string
- (Christian Hofmann) old states are only removed when no history or other custom settings are configured on them
- (Christian Hofmann) diagnosis page works for every instance, not only `.0`
- (Christian Hofmann) names of all states in 11 languages; `status.remainingTime` has role `value.timer`, `status.totalTime` has role `value`
- (Christian Hofmann) reconnects to the cloud wait longer (5, 10, 20 s …) when connections last less than a minute
- (Christian Hofmann) diagnosis files are now called `mc-diagnosis-…json` in the folder `diagnosis`
- (Christian Hofmann) new adapter icon
- (Christian Hofmann) admin 7.6.20 or newer required; releases are built with Node.js 24

### 0.2.1 (2026-12-07)

- (Christian Hofmann) all timers run through the adapter (cleared on unload), waits use `adapter.delay()`
- (Christian Hofmann) admin 7.6.17 or newer required, tests also with Node.js 26, CI and Dependabot updated for the ioBroker repository checker, releases are published by GitHub Actions (trusted publishing)
- (Christian Hofmann) fix: at adapter start the values of the last run (e.g. state "running", remaining time) stayed until the appliance sent something; they are now reset and `info.online` is false until the first message (#8)

### 0.2.0 (2026-12-06)

- (Christian Hofmann) **Breaking – changed states:** every appliance now has its own folder, e.g. `monsieur-cuisine.0.MC3_0_a1b2c3`. Old → new: `status.*` → `<device>.status.*`, `recipe.*` → `<device>.recipe.*`, `device.online/model/name` → `<device>.info.online/model/name`. The names below `status` and `recipe` are unchanged. `info.connection`, `info.loginRequired` and `debug.lastFrame` stay where they are. The old folders `device`, `status` and `recipe` are removed automatically. **Please adjust scripts, Blockly and visualisations.**
- (Christian Hofmann) **Bookmark helper:** new button "Copy address". Drag the bookmark from the adapter settings into the bookmarks bar **again** (replace the old one) to get it.
- (Christian Hofmann) Monsieur Cuisine Compact (MC0.5): live status (not tested by the author, based on ha-monsieur-cuisine PR 7 by giuseppe-falco)
- (Christian Hofmann) several appliances per account
- (Christian Hofmann) fix: `status.elapsedTime` showed the remaining time during a countdown
- (Christian Hofmann) fix: a late "running" message right after "done" could set the state back to running (`finished` false). Older messages are now dropped (device time in the message), messages are processed strictly in order, and when the appliance goes offline `state` and `remainingTime` are reset as well (covered by tests, not yet verified with a running appliance)
- (Christian Hofmann) the device name shows the model ("Monsieur Cuisine Smart") instead of the factory name with the serial number

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Christian Hofmann <nextgen.ai.advisory@gmail.com>

Parts of this software are ported from [ha-monsieur-cuisine](https://github.com/MrVain74/ha-monsieur-cuisine),
Copyright (c) 2026 MrVain74, MIT License. Compact (MC0.5) and multi-device support based on a
contribution by giuseppe-falco ([PR 7](https://github.com/MrVain74/ha-monsieur-cuisine/pull/7)), MIT License.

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