---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.schulportal-hessen/README.md
title: ioBroker.schulportal-hessen
hash: RGGE2+l8tAaZH5HnBerHvetEHf4fO15VxuCR7OJp/+Y=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.schulportal-hessen.svg)
![Stabil](https://iobroker.live/badges/schulportal-hessen-stable.svg)
![Anzahl der Installationen](https://iobroker.live/badges/schulportal-hessen-installed.svg)

<img src="admin/Banner.png" alt="Banner" width="50%">

# ioBroker.schulportal-hessen

## Überblick

Dieser Adapter liest Daten aus dem [Schulportal Hessen](https://schulportal.hessen.de/) in ioBroker ein. Jede Instanz verbindet sich mit einer Schule und einem Konto. Für ein weiteres Konto verwenden Sie eine andere Instanz. Welche Daten verfügbar sind, hängt von den aktivierten Modulen der Schule und Ihren Kontoberechtigungen ab.

## Anforderungen

- Node.js 22 oder neuer, js-controller 7.2.2 oder neuer und ioBroker Admin 8.3.5 oder neuer.
- Ein aktives Schulportal-Hessen-Konto und eine Schule, die im öffentlichen Schulverzeichnis aufgeführt ist.

## Aufstellen

1. Erstellen Sie unter **Admin → Einstellungen → Anmeldedaten** einen **Custom**-Eintrag mit Ihrem Portal-Benutzernamen in `login` und Ihrem Passwort in `password`.
2. Lassen Sie die Adapter-Instanz während der Konfiguration laufen. Geben Sie unter **Schulen nach Name, Ort oder ID suchen** mindestens zwei Zeichen ein und wählen Sie dann die Schule unter **Passende Schule auswählen**. Für einen Anmeldelink, der auf `i=5202` endet, suchen Sie nach `5202`.
3. Wählen Sie die Zugangsdaten aus und speichern Sie. Optional können Sie einen Anzeigenamen und ein **Aktualisierungsintervall** (5–1440 Minuten; Standard: 60) festlegen. Eine zuvor ausgewählte Schule bleibt im Auswahlfeld verfügbar, wenn sich die Suche ändert oder das Verzeichnis vorübergehend nicht erreichbar ist. Kann die Bezeichnung nicht abgerufen werden, wird stattdessen ihre ID angezeigt.

## Verwendung des Adapters

Schauen Sie im ioBroker-Objektbaum unter `schulportal-hessen.<instance>` nach:

| Objekte                                                                                                                      | Daten                                                                                                                                                                                                                                    |
| ---------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profile`                                                                                                                    | Profilinformationen, einschließlich Name und Schule, sofern verfügbar                                                                                                                                                                    |
| `students.timetable`, `students.lessons`                                                                                     | Stundenplan- und Unterrichtsdaten. Bei Elternkonten erscheinen persönliche Stundenpläne und Unterrichtsstunden unter `students.<student>`, sofern unterstützt.                                                                           |
| `students.<student>.timetable.today`, `students.<student>.timetable.tomorrow`, `students.<student>.timetable.week.<weekday>` | Jeder Tageskanal enthält schreibgeschützte Datenpunkte `schoolStart` und `schoolEnd` für den frühesten gültigen Unterrichtsbeginn bzw. das späteste gültige Unterrichtsende. Die Werte sind leer, wenn keine gültige Zeit verfügbar ist. |
| `substitutions.today.json`, `substitutions.tomorrow.json`                                                                    | Vertretungen für heute und morgen. Nur andere verfügbare Termine verwenden nach dem Datum benannte Kanäle unter `substitutions`.                                                                                                         |
| `calendar.portal`, `calendar.school`                                                                                         | Laufende und bevorstehende Ereignisse aus dem Portal und dem Schulkalender                                                                                                                                                               |
| `learningGroups`                                                                                                             | Lerngruppen und Leistungsbewertungen                                                                                                                                                                                                     |
| `inbox`                                                                                                                      | Nachrichten im Posteingang und Antworten                                                                                                                                                                                                 |
| `files`                                                                                                                      | Informationen zu Dateien und Ordnern. Dateien werden nicht heruntergeladen.                                                                                                                                                              |

Schreiben Sie `true` nach `info.refresh`, um sofort zu aktualisieren. Zur Fehlersuche prüfen Sie `info.connection`, `info.status`, `info.lastError` sowie den `status` und das `lastUpdate` des betroffenen Datenbereichs. Fehlgeschlagene oder unvollständige Abrufe behalten die zuletzt erfolgreich abgerufenen Daten desselben verifizierten Kontos. Ist die Authentifizierung bei einer Aktualisierung nicht mehr gültig, werden die verbleibenden Anfragen abgebrochen und die Verbindungsanzeige wird auf false gesetzt. Wiederholte bestätigte Anmeldeablehnungen lösen eine begrenzte Wartezeit vor weiteren Versuchen aus. Korrigieren Sie in diesem Fall die Zugangsdaten oder warten Sie bis zur nächsten Aktualisierung.

## Datenschutz und Einschränkungen

Der Adapter sendet oder bearbeitet keine Portalinhalte. Das Abrufen einer Unterhaltung **kann sie im Portal als gelesen markieren**. Der Adapter speichert personenbezogene Daten, einschließlich Nachrichten im Posteingang, in ioBroker. Beschränken Sie den Zugriff auf diese Datenpunkte und gehen Sie vorsichtig vor, wenn Sie Exporte oder Backups weitergeben. Anmeldedaten bleiben im zentralen Credential-Speicher von ioBroker.

Verwenden Sie nach Möglichkeit für ein anderes Konto eine eigene Adapterinstanz. Ändern sich die konfigurierte Schule oder die Zugangsdaten, ändert sich die aufgelöste Anmeldung oder wird ein Konto entfernt, verwirft der Adapter seine bisherigen aktuellen Daten, bevor er die neuen Kontodaten abruft. Beim ersten Upgrade werden außerdem gespeicherte aktuelle Daten ohne verifizierte Zuordnung verworfen. Objekte und benutzerdefinierte Historie bleiben erhalten. Alte Objektnamen, Historien-Datenbanken und Backups können weiterhin Informationen zu früheren Konten enthalten. Generierte Datensatz-IDs werden nach Möglichkeit beibehalten. Nicht zugehörige Objekte mit kollidierenden IDs werden weder übernommen noch überschrieben.

## Systemzustand im Admin

Auf kompatiblen Versionen des ioBroker Admin stellt der Adapter `loginRejected` (wiederholte bestätigte Anmeldeablehnung über mindestens 60 Sekunden) und `credentialUnavailable` (eine bestätigte fehlende oder ungültige konfigurierte Zugangsdatei über mindestens 60 Sekunden) bereit. Prüfen Sie die konfigurierte Schule und die zentralen Zugangsdaten. Gewöhnliche fehlende Module und vorübergehende Netzwerkfehler erzeugen diese Meldungen nicht. Der aktive Hinweis wird gelöscht, sobald das betreffende Problem behoben ist.

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.3.0 (2026-12-23)

- (Voodoo2man) Hardened authentication, account isolation, and generated state ownership; preserved school selection and improved shutdown handling.
- (Voodoo2man) Added Admin system-health reporting for sustained configuration or authentication failures and updated compatible dependencies.

### 0.2.1 (2026-11-29)

- (Voodoo2man) Kept today's and tomorrow's substitutions in their relative channels without duplicate date-named channels.

## License

[MIT License](https://github.com/Voodoo2man/ioBroker.schulportal-hessen/blob/main/LICENSE)

Copyright (c) 2026 Voodoo2man <Voodoo2man@outlook.de>