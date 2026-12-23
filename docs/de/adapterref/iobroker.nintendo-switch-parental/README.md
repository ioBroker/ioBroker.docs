---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.nintendo-switch-parental/README.md
title: ioBroker.nintendo-switch-parental
hash: EJBNbfwnGvd0KDz3xuB8INCmWnYsAX1nv+3ozzYERWA=
---
![Logo](../../../en/adapterref/iobroker.nintendo-switch-parental/admin/nintendo-switch-parental.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.nintendo-switch-parental.svg)
![Lizenz: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)

# ioBroker.nintendo-switch-parental

Inoffizielle [Nintendo Switch Parental Controls](https://www.nintendo.com/switch/parental-controls/)-Integration für ioBroker. Ich verwende sie, um Spielzeit, Tageslimit, Zusatzzeit, Schlafenszeit und mehr zu lesen und zu ändern. Sie funktioniert mit Nintendo Switch und Nintendo Switch 2 und kommuniziert mit der Cloud von Nintendo, demselben Dienst, den auch die offizielle Smartphone-App nutzt. Die Cloud-API und der Anmeldeablauf wurden von [pynintendoparental](https://github.com/pantherale0/pynintendoparental) übernommen, der Bibliothek hinter der Home-Assistant-Integration.

**Nintendo** und **Nintendo Switch** sind Marken von Nintendo. Dieses Projekt steht in keiner Verbindung zu Nintendo und wird nicht von Nintendo unterstützt oder gebilligt. Die API ist nicht öffentlich, und Nintendo kann sie jederzeit ändern oder blockieren.

## Merkmale

- Spielzeit heute und in diesem Monat, verbleibende Zeit, letzte Synchronisierung pro Konsole
- Tageslimit, Timer-Modus (täglich / pro Wochentag) und Modus „Software anhalten“
- Zusatzzeit: hinzufügen oder abbrechen
- Beginn und Ende der Schlafenszeit
- Vorlage: Spielzeitregeln speichern und jede Nacht zurückschreiben
- Heute pausieren: Spielen bis Mitternacht blockieren
- Beschränkungsstufe (Altersfreigabe)
- Spielzeit pro Person und optional pro Spiel (mit Erlaubnisliste)
- Abfrage alle 1-60 Minuten (Standard 5), Befehle werden sofort gesendet

## Anforderungen

- Node.js 22 oder neuer, js-controller 6.0.11 oder neuer, admin 7.6.20 oder neuer
- Ein Nintendo Account, der Elternteil oder Erziehungsberechtigter mindestens einer Konsole in der App Nintendo Switch Parental Controls ist
- Die Konsole muss online sein, damit Nintendo die aktuelle Spielzeit empfangen kann

## Installation

Installation über die ioBroker-Admin-Benutzeroberfläche.

## Konfiguration

Öffnen Sie die Instanzeinstellungen und melden Sie sich mit Ihrem Nintendo Account an:

1. Klicken Sie auf **Login-Link erstellen**. Eine Nintendo-Anmeldeseite wird geöffnet.
2. Melden Sie sich an. Klicken Sie auf der Seite _Linking an External Account_ mit der rechten Maustaste auf **Select this person** und kopieren Sie die Linkadresse. Klicken Sie nicht auf die Schaltfläche selbst.
3. Fügen Sie den Link in **Kopierter Link** ein und klicken Sie auf **Anmeldung abschließen**.

Der Session-Token wird verschlüsselt gespeichert und der Adapter wird neu gestartet. Falls Nintendo den Token jemals widerruft, weist Sie das Log darauf hin, sich erneut anzumelden.

| Einstellung                           | Beschreibung                                                                 |
| ------------------------------------- | ---------------------------------------------------------------------------- |
| Umfrageintervall                      | Sekunden zwischen Cloud-Abfragen (60-3600, Standard 300)                     |
| Zeitzone                              | Wird für „heute“ und die Wochentagslimits verwendet (Standard Europe/Berlin) |
| Sprache                               | Sprache der Nintendo-Cloud (Standard de-DE)                                  |
| Datenpunkte für jedes Spiel erstellen | Erstellt `apps.<applicationId>.*` pro Spiel                                  |

## Datenpunkte

Pro Konsole unter `devices.<deviceId>`:

| Zustand                     | Zugang | Beschreibung                                                                                                                                  |
| --------------------------- | ------ | --------------------------------------------------------------------------------------------------------------------------------------------- |
| `name`, `model`, `firmware` | R      | Konsolenbezeichnung, Modell (Switch / Switch 2) und Firmware (leer, wenn Nintendo sie nicht meldet)                                           |
| `lastSync`                  | R      | Zeitpunkt der letzten Synchronisierung der Einstellungen der Konsole mit Nintendo (`0`, wenn Nintendo ihn nicht meldet)                       |
| `lastUpdate`                | R      | Letzter Zeitpunkt, zu dem der Adapter neue Daten von Nintendo erhalten hat                                                                    |
| `playTimeToday`             | R      | Heute gespielte Minuten (alle Personen)                                                                                                       |
| `timeRemaining`             | R      | Heute verbleibende Minuten, berücksichtigt Limit, Zusatzzeit und Schlafenszeit                                                                |
| `playTimeMonth`             | R      | In diesem Monat gespielte Minuten                                                                                                             |
| `limit`                     | R/W    | Tageslimit in Minuten, `-1` = kein Limit, maximal 360. Gilt für die heutige Regel (im Wochentagsmodus für den jeweiligen Wochentag)           |
| `extraTime`                 | R      | Heute gewährte Zusatzzeit in Minuten, `-1` = unbegrenzt                                                                                       |
| `addExtraTime`              | W      | Heute hinzuzufügende Zusatzzeit in Minuten, `-1` = unbegrenzt. Nintendo gewährt pro Anfrage 60 Minuten, daher wird mehr in Schritten gesendet |
| `cancelExtraTime`           | W      | Schaltfläche, entfernt die heutige Zusatzzeit                                                                                                 |
| `bedtimeAlarm`              | R/W    | Beginn der Schlafenszeit `HH:MM` (16:00-23:59), `00:00` = Schlafenszeit aus                                                                   |
| `bedtimeEnd`                | R/W    | Ende der Schlafenszeit `HH:MM` (05:00-09:00), `00:00` = Schlafenszeit aus                                                                     |
| `suspendSoftware`           | R/W    | `true`: Software wird angehalten, wenn die Zeit abgelaufen ist, `false`: nur Alarm                                                            |
| `timerMode`                 | R/W    | `DAILY` oder `EACH_DAY_OF_THE_WEEK`                                                                                                           |
| `restrictionLevel`          | R/W    | `NONE`, `CHILDREN`, `YOUNG_TEENS`, `OLDER_TEENS` oder `CUSTOM`                                                                                |
| `alarmsEnabled`             | R      | Ob Wecker auf der Konsole angezeigt werden (`false`, wenn Nintendo dies nicht meldet, zählt die Schlafenszeit trotzdem für `timeRemaining`)   |
| `saveTemplate`              | W      | Schaltfläche, speichert die aktuellen Spielzeitregeln als Vorlage                                                                             |
| `restoreTemplate`           | W      | Schaltfläche, schreibt die Vorlage auf die Konsole zurück                                                                                     |
| `restoreDaily`              | R/W    | Schalter, schreibt die Vorlage jede Nacht kurz nach Mitternacht zurück                                                                        |
| `template`                  | R/W    | Die gespeicherte Vorlage als JSON                                                                                                             |
| `pauseToday`                | W      | Schaltfläche, setzt das heutige Limit bis Mitternacht auf 0                                                                                   |
| `resumeToday`               | W      | Schaltfläche, beendet die Pause und stellt das vorherige Limit wieder her                                                                     |
| `pausedLimit`               | R      | Das Limit vor der Pause, leer wenn nicht pausiert                                                                                             |
| `players.<playerId>.*`      | R      | Spitzname, Profilbild und heutige Spielzeit pro Person                                                                                        |
| `apps.<applicationId>.*`    | R/W    | Nur mit _Datenpunkte für jedes Spiel erstellen_: Titel, heutige Spielzeit und `allowed` (Erlaubnisliste, ignoriert Altersbeschränkungen)      |

Instanz: `info.connection` ist `true`, solange die Nintendo-Cloud erreichbar und die Anmeldung gültig ist.

Solange Zusatzzeit aktiv ist, lehnt der Adapter Änderungen an Limit, Schlafenszeit, Modus „Software anhalten“ und Timer-Modus ab. Brechen Sie die Zusatzzeit daher zuerst ab. Ungültige Werte werden mit einer Warnung abgelehnt, und der Datenpunkt springt direkt danach auf den tatsächlichen Wert zurück.

## Vorlage und Pause

Die Vorlage enthält den gesamten Zeitplan: Timer-Modus, Modus „Software anhalten“, die Limits aller Tage und die Schlafenszeit.

1. Legen Sie die Regeln in der Nintendo-App so fest, wie sie normalerweise gelten sollen.
2. Drücken Sie `saveTemplate` einmal pro Konsole.
3. Schalten Sie `restoreDaily` ein.

Jede Nacht kurz nach Mitternacht vergleicht der Adapter die Regeln bei Nintendo mit der Vorlage und schreibt die Vorlage zurück, falls sie voneinander abweichen. Einmalige Änderungen, etwa ein längeres Limit für einen einzelnen Tag, bleiben daher nicht bestehen. `restoreTemplate` erledigt dasselbe auf Abruf. Die Vorlage kann außerdem als JSON in `template` bearbeitet werden.

`pauseToday` setzt das heutige Limit auf 0, sodass die Konsole nicht genutzt werden kann. Das bisherige Limit wird in `pausedLimit` gespeichert. `resumeToday` oder Mitternacht stellt es wieder her. Im Wochentagsmodus gehört das Limit zu einem bestimmten Wochentag. Würde die Pause nicht enden, bliebe die 0 deshalb in den folgenden Wochen erhalten.

## Anmerkungen

- Hier vorgenommene Änderungen gelangen auf die Konsole, sobald sie das nächste Mal mit dem Internet verbunden ist.
- Solange Zusatzzeit aktiv ist, lehnt der Adapter Änderungen an Limit, Schlafenszeit, Modus „Software anhalten“ und Timer-Modus ab. Brechen Sie zuerst die Zusatzzeit ab.
- Ungültige Werte werden mit einer Warnung abgelehnt, und der Datenpunkt springt auf den tatsächlichen Wert zurück.
- Das Ändern der PIN wird nicht unterstützt.
- Die nächtliche Wiederherstellung läuft bis zu fünf Minuten nach Mitternacht. Eine fehlgeschlagene Wiederherstellung wird zweimal im Abstand von 15 Minuten wiederholt. Wenn der Adapter um Mitternacht nicht lief, werden alte Pausen beim nächsten Start beendet und die Vorlage wird wiederhergestellt (`info.lastNightlyRun` enthält den Tag des letzten Laufs).
- Pause und Wiederherstellung werden abgelehnt, solange Zusatzzeit aktiv ist.

## Credits

Die Cloud-API und der Anmeldeablauf folgen [pynintendoparental](https://github.com/pantherale0/pynintendoparental) (MIT, Justin Hammond) und [pynintendoauth](https://pypi.org/project/pynintendoauth/).

## Changelog

### 0.1.8 (2026-12-20)
- (backfisch88) Change: shortened the news list in `io-package.json`

### 0.1.7 (2026-12-20)
- (backfisch88) Fix: `timeRemaining` counts the bedtime again when Nintendo's `/v3/` console list does not report the alarm setting

### 0.1.6 (2026-12-20)
- (backfisch88) Fix: Nintendo moved the console list and setting to `/v3/`, the adapter now falls back between `/v2/` and `/v3/` on its own

### 0.1.5 (2026-11-27)
- (backfisch88) Fix: Nintendo rejected the old app version (`update_required`), now sends 2.7.0 (740)
- (backfisch88) New: `lastUpdate` shows when the adapter last got data from Nintendo
- (backfisch88) Change: `lastSync` is described as the last settings sync of the console

### 0.1.3 (2026-11-18)
- (backfisch88) Fix: roles of `limit` and `addExtraTime` (`level`)
- (backfisch88) Fix: a nightly run that failed on the last attempt is caught up at the next start
- (backfisch88) Change: the nightly run reads a console again only if it changed something

### 0.1.2 (2026-11-17)
- (backfisch88) Fix: size attributes for all admin settings
- (backfisch88) Fix: a missed midnight (pause end, template restore) is caught up at the next start
- (backfisch88) Fix: nightly run loads the console list itself if the first poll failed
- (backfisch88) Fix: extra time 0 is ignored, `addExtraTime` has a maximum of 360
- (backfisch88) Change: existing states get updated definitions, admin messages use all translations
- (backfisch88) Change: translated adapter description, same contact address everywhere

### 0.1.1 (2026-11-16)
- (backfisch88) Fix: extra time above 60 minutes is sent in steps

### 0.1.0 (2026-11-16)
- (backfisch88) New: template (save, restore, nightly restore)
- (backfisch88) New: pause today

Older changes can be found in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 Henrik Schönhofen (backfisch88) <henrik.schoenhofen@icloud.com>

See [LICENSE](https://github.com/backfisch88/ioBroker.nintendo-switch-parental/blob/main/LICENSE) for the full license text.