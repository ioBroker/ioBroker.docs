---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.amazon-kids/README.md
title: ioBroker.amazon-kids
hash: dyr4uRsOVZDCZymhsqAFhobLlO8jP9M9J943S1o/wes=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.amazon-kids.svg)
![Lizenz: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

<p align="center"><img src="admin/amazon-kids.png" alt="Logo" width="400"></p>

# ioBroker.amazon-kids

Inoffizielle Kindersicherung für Amazon-Kids-Profile (Fire-Tablets, Fire-Kids-Tablets) in ioBroker.

## ⚠️ Wichtig: Inoffiziell, kann unter Umständen nicht mehr funktionieren

Dafür verwende ich die Web-Endpunkte des [Amazon Kids Parent Dashboards](https://parents.amazon.com). Amazon bietet keine öffentliche API an, daher kann der Adapter jederzeit aufhören zu funktionieren, sobald Amazon das Dashboard ändert. Die Endpunkte stammen aus dem Python-Projekt [amazon\_parent\_dashboard](https://github.com/GrantGMiller/amazon_parent_dashboard) und aus dem Dashboard selbst.

Dieser Adapter ist weder mit Amazon verbunden noch wird er von Amazon unterstützt.

---

## Merkmale

- Kinderprofile, Zeitfenster, Bildschirmzeitlimit, verbrauchte und verbleibende Zeit, Nutzung nach App
- Geräte eines Kindes oder aller Kinder pausieren und wieder freigeben, Bonuszeit hinzufügen oder entfernen
- Zeitfenster, das Limit, Lernen-zuerst und die Lernziele von heute ändern
- Wochenvorlage, die jede Nacht zurückgeschrieben wird, sodass einmalige Änderungen nicht bestehen bleiben
- Zugriff auf Smart Home, expliziter Sprachfilter, gesperrte und erlaubte Websites pro Kind
- Maximallautstärke, Prime Video, Musik und der Filter für explizite Liedtexte pro Kids-Gerät (experimentell)

## Installation

Installation über die ioBroker-Admin-Benutzeroberfläche.

## Konfiguration

1. Wählen Sie in den Instanzeinstellungen die Adresse des Parent Dashboards Ihres Landes aus (Deutschland: `https://eltern.amazon.de`) und starten Sie die Instanz.
2. Lesen Sie die Anmeldeadresse aus dem Log oder aus dem Datenpunkt `info.loginUrl` ab. Sie sieht etwa so aus: `http://192.168.1.10:3457`.
3. Öffnen Sie diese Adresse auf einem Telefon oder Computer in Ihrem Heimnetzwerk und melden Sie sich bei Amazon an.
4. Warten Sie, bis die Seite erscheint, die Ihnen die erfolgreiche Anmeldung bestätigt. Danach beginnt der Adapter, das Dashboard auszulesen.

Die Anmeldung funktioniert genauso wie im Alexa2-Adapter: Ich verwende die Bibliothek [alexa-cookie2](https://github.com/Apollon77/alexa-cookie), die den Adapter als App-Gerät im Amazon-Konto registriert und die Session-Cookies mit dem Refresh-Token dieser Anmeldung erneuert. Die Anmeldedaten werden verschlüsselt im Datenverzeichnis der Instanz gespeichert.

Die Anmeldeseite ist nur verfügbar, solange eine Anmeldung aussteht. Sie verwendet einfaches HTTP, öffnen Sie sie daher nur in Ihrem eigenen Netzwerk. Um sich jederzeit erneut anzumelden, schreiben Sie `true` in `info.login`.

### Alternative: Session-Cookies einfügen

Verwenden Sie diese Methode, wenn die Anmeldeseite für Ihr Konto nicht funktioniert.

1. Öffnen Sie das Parent Dashboard in einem Desktop-Browser und melden Sie sich an.
2. Öffnen Sie die Entwicklerwerkzeuge (F12) und wechseln Sie zum Tab "Netzwerk".
3. Laden Sie die Seite neu und klicken Sie auf die erste Anfrage in der Liste.
4. Kopieren Sie den vollständigen Wert des Request-Headers `cookie`.
5. Fügen Sie den Wert in den Instanzeinstellungen unter "Session cookies" ein.

Eingefügte Cookies werden nicht erneuert. Beendet Amazon die Sitzung, schreibt der Adapter einen Fehler ins Log und Sie müssen neue Cookies einfügen.

## Datenpunkte

| Zustand                                                                       | Beschreibung                                                                                                                                       |
| ----------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------- |
| `info.connection`                                                             | Letzte Anfrage an das Dashboard war erfolgreich                                                                                                    |
| `info.loginUrl`                                                               | Adresse der Anmeldeseite, solange eine Anmeldung aussteht                                                                                          |
| `info.login`                                                                  | Taste: neue Amazon-Anmeldung starten                                                                                                               |
| `info.discover`                                                               | Taste: Dashboard-Seite nach ihren Web-Endpunkten durchsuchen und einige davon auslesen (Diagnose, ändert nichts)                                   |
| `info.endpoints`                                                              | Ergebnis dieser Suche als JSON                                                                                                                     |
| `children.<name>.limits.enabledToday`                                         | Heute ist ein Gesamtlimit für die Bildschirmzeit aktiv                                                                                             |
| `children.<name>.limits.minutesToday`                                         | Gesamtlimit der Bildschirmzeit von heute in Minuten                                                                                                |
| `children.<name>.limits.raw`                                                  | Vollständige Konfiguration der Zeitlimits als JSON                                                                                                 |
| `children.<name>.today.allowedWindows`                                        | Zeitfenster, in denen die Geräte heute genutzt werden dürfen, z. B. `06:00-07:30, 10:00-17:00`                                                     |
| `children.<name>.today.allowedNow`                                            | Die aktuelle Uhrzeit liegt innerhalb eines dieser Zeitfenster (wird jede Minute aktualisiert)                                                      |
| `children.<name>.today.nextChange`                                            | Nächster Beginn oder nächstes Ende eines Zeitfensters heute                                                                                        |
| `children.<name>.today.learnFirst`                                            | Lernziele müssen vor der Unterhaltung erreicht werden                                                                                              |
| `children.<name>.today.usedMinutes`                                           | Heute verbrauchte Bildschirmzeit                                                                                                                   |
| `children.<name>.today.remainingMinutes`                                      | Heute verbleibende Bildschirmzeit: Limit plus Bonus minus verbrauchte Zeit                                                                         |
| `children.<name>.today.usage`                                                 | Heute genutzte Inhalte als JSON-Liste mit Titel, Kategorie und Minuten                                                                             |
| `children.<name>.today.goals.*`                                               | Tägliche Lernziele in Minuten pro Kategorie                                                                                                        |
| `children.<name>.limits.bonusMinutes`                                         | Derzeit gewährte Bonuszeit                                                                                                                         |
| `children.<name>.schedule.windowsToday`                                       | Neue Zeitfenster für diesen Wochentag schreiben, z. B. `06:00-07:30, 10:00-18:00`                                                                  |
| `children.<name>.schedule.limitToday`                                         | Neues Gesamtlimit der Bildschirmzeit für diesen Wochentag schreiben                                                                                |
| `children.<name>.schedule.learnFirstToday`                                    | Schalter: Lernziele müssen an diesem Wochentag vor der Unterhaltung erreicht werden                                                                |
| `children.<name>.schedule.limitEnabledToday`                                  | Schalter: Gesamtlimit der Bildschirmzeit an diesem Wochentag aktiv                                                                                 |
| `children.<name>.schedule.goalAppToday`, `goalVideoToday`, `goalAudibleToday` | Neues tägliches Lernziel in Minuten für diesen Wochentag schreiben                                                                                 |
| `children.<name>.schedule.saveTemplate`                                       | Taste: aktuelle Wochenregeln als Vorlage speichern                                                                                                 |
| `children.<name>.schedule.restoreTemplate`                                    | Taste: Vorlage zurück an Amazon schreiben                                                                                                          |
| `children.<name>.schedule.restoreDaily`                                       | Schalter: Vorlage jede Nacht kurz nach Mitternacht wiederherstellen                                                                                |
| `children.<name>.schedule.template`                                           | Die gespeicherte Vorlage als JSON                                                                                                                  |
| `children.<name>.schedule.backup`                                             | Wochenregeln vor der letzten Änderung durch den Adapter                                                                                            |
| `children.<name>.control.pause`                                               | Minuten schreiben, um alle Geräte des Kindes zu pausieren, 0 gibt sie wieder frei. Wird nach dem Senden wieder auf 0 gesetzt                       |
| `children.<name>.control.paused`                                              | Geräte sind durch eine über ioBroker gesetzte Pause pausiert                                                                                       |
| `children.<name>.control.pausedUntil`                                         | Ende dieser Pause als Zeitstempel, 0 wenn nicht pausiert                                                                                           |
| `children.<name>.control.resume`                                              | Taste: Geräte wieder freigeben                                                                                                                     |
| `children.<name>.control.bonusTime`                                           | Minuten schreiben, um Bonuszeit hinzuzufügen. Wird nach dem Senden wieder auf 0 gesetzt                                                            |
| `children.<name>.control.clearBonus`                                          | Taste: gewährte Bonuszeit entfernen                                                                                                                |
| `children.<name>.access.smartHome`                                            | Schalter: Das Kind darf Alexa-Smart-Home-Geräte steuern                                                                                            |
| `children.<name>.access.explicitFilter`                                       | Schalter: expliziter Sprachfilter des Kindes (Amazon kann nicht ausgelesen werden, zeigt den zuletzt gesendeten Wert)                              |
| `children.<name>.access.blockedWebsites`, `allowedWebsites`                   | Gesperrte und erlaubte Websites als JSON-Liste                                                                                                     |
| `children.<name>.access.blockWebsite`, `unblockWebsite`                       | Website-Adresse schreiben, um sie zu sperren oder freizugeben. Wird nach dem Senden wieder leer gesetzt                                            |
| `children.<name>.access.allowWebsite`, `disallowWebsite`                      | Website-Adresse schreiben, um sie zur Liste der erlaubten Websites hinzuzufügen oder daraus zu entfernen. Wird nach dem Senden wieder leer gesetzt |
| `devices.<name>.volume`                                                       | Maximallautstärke des Kids-Geräts, 10 bis 100                                                                                                      |
| `devices.<name>.videoEnabled`, `musicEnabled`, `musicFilter`                  | Schalter: Prime Video, Musik und Filter für explizite Liedtexte auf dem Kids-Gerät                                                                 |
| `household.pause`                                                             | Minuten schreiben, um die Geräte aller Kinder zu pausieren, 0 gibt sie wieder frei. Wird nach dem Senden wieder auf 0 gesetzt                      |
| `household.resume`                                                            | Taste: Geräte aller Kinder wieder freigeben                                                                                                        |

## Wochenregeln beibehalten

Ich ändere die Zeiten für einzelne Tage oft und möchte am nächsten Tag wieder die üblichen Regeln haben. So richten Sie das ein:

1. Legen Sie die Regeln im Parent Dashboard so fest, wie sie normalerweise gelten sollen.
2. Drücken Sie für das Kind `schedule.saveTemplate`.
3. Schalten Sie `schedule.restoreDaily` ein.

Jede Nacht vergleicht der Adapter die Regeln bei Amazon mit der Vorlage und schreibt die Vorlage zurück, falls sie sich unterscheiden.

## Einschränkungen

- Die Anmeldung registriert ein App-Gerät namens "ioBroker Amazon Kids" im Amazon-Konto.
- Amazon speichert die Regeln pro Wochentag. Eine Änderung über `schedule.windowsToday`, `schedule.limitToday` oder `schedule.learnFirstToday` gilt daher auch für denselben Wochentag in den folgenden Wochen, bis die Vorlage wiederhergestellt wird.
- Die nächtliche Wiederherstellung läuft bis zu fünf Minuten nach Mitternacht und nur, während der Adapter läuft.
- `today.allowedNow` zeigt nur die Zeitfenster an. Er berücksichtigt weder die verbrauchte Bildschirmzeit noch Bonuszeit oder eine Pause.
- Die verbrauchte Zeit stammt aus dem Aktivitätsbericht des Dashboards. Das Tablet lädt diesen mit Verzögerung hoch, daher können `today.usedMinutes` und `today.remainingMinutes` nachlaufen.
- Amazon bietet keine Möglichkeit, auszulesen, ob Geräte pausiert sind. `control.paused` und `control.pausedUntil` kennen nur Pausen, die über ioBroker gesetzt wurden.
- Die Einstellungen der Kids-Geräte (`devices.<name>.*`) sind experimentell. Die Antwort von Amazon für die Lautstärke und die Schalter ist noch nicht verifiziert.

## Changelog

### **WORK IN PROGRESS**

### 0.1.3 (2026-11-27)

- (backfisch88) Fix: commands rejected with HTTP 403 renew the session and are sent again
- (backfisch88) Changed: a failed scheduled session refresh is logged as warning

### 0.1.2 (2026-11-17)

- (backfisch88) Fix: device states are only created for devices that support the setting
- (backfisch88) Fix: existing states also get updated units, ranges and defaults
- (backfisch88) Changed: Amazon answers are shortened in the debug log
- (backfisch88) Fix: profile and device IDs are unique when the case is ignored
- (backfisch88) Changed: one contact email in package.json and io-package.json

### 0.1.1 (2026-11-15)

- (backfisch88) Maintenance: dependencies, translation format

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Henrik Schönhofen (backfisch88) <henrik.schoenhofen@icloud.com>

See [LICENSE](https://github.com/backfisch88/ioBroker.amazon-kids/blob/main/LICENSE) for the full license text.