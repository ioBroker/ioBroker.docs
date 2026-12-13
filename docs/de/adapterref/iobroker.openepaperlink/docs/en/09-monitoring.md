---
chapters: {"pages":{"en/adapterref/iobroker.openepaperlink/README.md":{"title":{"en":"ioBroker.openepaperlink"},"content":"en/adapterref/iobroker.openepaperlink/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/README.md":{"title":{"en":"OpenEPaperLink adapter: user guide"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/README.md"},"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md":{"title":{"en":"Requirements"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/01-requirements.md"},"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md":{"title":{"en":"Installation"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/02-installation.md"},"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md":{"title":{"en":"Instance and access points"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/03-instance-and-access-points.md"},"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md":{"title":{"en":"Tags"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/04-tags.md"},"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md":{"title":{"en":"Layout editor and library"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/05-layout-editor.md"},"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md":{"title":{"en":"Images"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/06-images.md"},"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md":{"title":{"en":"AI picture"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md"},"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md":{"title":{"en":"States"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/08-states.md"},"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md":{"title":{"en":"Monitoring"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md"},"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md":{"title":{"en":"Script interface"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md"},"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md":{"title":{"en":"Sentry and privacy"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/11-sentry-and-privacy.md"},"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md":{"title":{"en":"Troubleshooting"},"content":"en/adapterref/iobroker.openepaperlink/docs/en/12-troubleshooting.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.openepaperlink/docs/en/09-monitoring.md
title: Überwachung
hash: YVsIsCJJnn3iqjh0t46ReDwsGrLUP27wqjwMdOxcBKY=
---
# Überwachung

[Zurück zur Übersicht](/#/docs/adapterref/iobroker.openepaperlink/docs/en/README.md) | Vorher: [Zustände](/#/docs/adapterref/iobroker.openepaperlink/docs/en/08-states.md) | Nächste:
[Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/docs/en/10-script-interface.md)

Der Adapter überwacht Access Points und Tags. Er warnt im Log und in den Benachrichtigungen von ioBroker, wenn

- ein Access Point abstürzt,
- sein Funkmodul offline bleibt,
- kein Tag mehr an einem Access Point meldet oder
- ein einzelner Tag dauerhaft still bleibt.

Sie müssen hierfür nichts einrichten. Die Schalter befinden sich im Reiter **Monitoring** in den Instanzeinstellungen.

![Reiter "Monitoring"](../../../../../en/adapterref/iobroker.openepaperlink/docs/images/en/monitoring.png)

| Feld                                                                                                      | Standard | Bedeutung                                       |
| --------------------------------------------------------------------------------------------------------- | -------- | ----------------------------------------------- |
| Warnen, wenn kein Tag an einem AP meldet (Minuten nach der erwarteten Meldung, 0 = automatisch, -1 = aus) | 0        | Puffer nach der erwarteten Meldung, siehe unten |
| Hinweis auf neue Firmware (GitHub)                                                                        | aus      | einmal täglich nach neuer Firmware fragen       |

## Benachrichtigungen

Diese Ereignisse gehen an das Benachrichtigungssystem von ioBroker (Glocke im Admin), eine Nachricht pro Ereignis:

| Kategorie                                   | Wann                                                                                         |
| ------------------------------------------- | -------------------------------------------------------------------------------------------- |
| Kein Tag meldet sich (`apNoCheckin`)        | Alle überwachten Tags eines AP sind überfällig.                                              |
| Access Point abgestürzt (`apCrash`)         | Ein AP wurde nach einem Absturz neu gestartet.                                               |
| Funk nicht online (`apRadioDown`)           | Das Funkmodul eines AP ist seit mehr als 10 Minuten offline.                                 |
| Ein Tag meldet sich nicht (`tagNoCheckin`)  | Ein Tag bleibt still, während andere Tags am selben AP melden.                               |
| KI-Bild benötigt Aufmerksamkeit (`aiImage`) | Siehe [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/docs/en/07-ai-picture.md#errors). |

Der Adapter `notification-manager` kann sie weiterleiten, zum Beispiel an Telegram (Bereich `openepaperlink`). Hinweis:
`notification-manager` entfernt eine Nachricht nach der Weiterleitung aus dem Admin, und `telegram` liefert sie nur an Benutzer, die Systemmeldungen eingeschaltet haben. Andernfalls geht sie ohne Fehlermeldung verloren.

## Kein Tag meldet sich an einem AP

Ein Tag gilt an einem Access Point als überfällig, wenn seine Uhr über die erwartete Meldung plus Puffer hinaus ist. Automatisch beträgt der Puffer die längste Schlafzeit des AP + 5 Minuten, mindestens jedoch 10 Minuten. Die erwartete Meldung ist diejenige, die der AP bei der letzten Meldung angegeben hat.

Sind alle überwachten Tags überfällig, wird `aps.<key>.health.noCheckin` auf true gesetzt, mit einer Warnung. Nur eine neuere Meldung nimmt dies wieder zurück. Überwacht werden die Tags, die in den letzten 24 Stunden an diesem AP gemeldet haben, sowie die Tags, die seit ihrer letzten Meldung an diesem AP nirgendwo mehr gemeldet haben. Tags, die zu einem anderen AP gewechselt sind, zählen hier mit ihrer letzten Meldung noch 24 Stunden lang mit. So wird ein ausgefallenes Funkmodul bemerkt.

## Einzelner stiller Tag

Meldet sich ein Tag 60 Minuten nach seiner erwarteten Meldung nicht (oder nach seinem üblichen Intervall, falls dieses länger ist, höchstens jedoch 24 Stunden), während andere Tags desselben AP weiterhin melden, wird `tags.<MAC>.status.noCheckin` auf true gesetzt, mit einer Warnung, einmal pro Tag bis zur nächsten Meldung. Häufige Ursachen: leerer Akku, Tag außer Reichweite, Tag an einem anderen AP angelernt.

Der Wert -1 im Feld "Warnen, wenn kein Tag an einem AP meldet" schaltet beide Warnungen (AP und einzelner Tag) aus. Ein Wert in Minuten ersetzt nur den automatischen Puffer der AP-Warnung. Die Warnung für einzelne Tags bleibt bei 60 Minuten.

## Neustarts und Abstürze

Der Adapter erkennt einen Neustart anhand der Startzeit des AP, auch über einen stillen Verbindungsabbruch und einen Neustart des Adapters hinweg. `/sysinfo` und das Log des AP nennen den Grund (höchstens zweimal pro Stunde ausgelesen).

- Ein **Absturz** (Panic, Watchdog, Brownout) setzt `health.crashed`, `lastCrash`, `lastCrashText` und `crashCount`, mit einer Warnung und einer Benachrichtigung.
- Nächtliche Neustarts, Neustarts auf Anforderung und Updates erscheinen nur im Log.
- Abstürze aus der Zeit, bevor der Adapter den AP kannte, werden nicht gemeldet.
- Ist das **Funkmodul** länger als 10 Minuten offline, wird `health.radioDown` auf true gesetzt.

Im Modus "Polling" (Reiter **Verbindung**) wird nur eine neue Absturzmarkierung bemerkt.

## Versionen

Der Adapter liest Firmware-, Commit- und Funkmodul-Version jedes AP aus `/sysinfo` aus: beim Verbinden, nach einem Neustart, wenn das Funkmodul wieder online meldet, und einmal pro Stunde. Die Werte stehen in `aps.<key>.info.*`.

## Hinweis auf neue Firmware

Mit dem Schalter **Hinweis auf neue Firmware (GitHub)** (Standard: aus) fragt der Adapter einmal täglich ohne Zugangsdaten bei GitHub nach der neuesten Veröffentlichung (ohne Entwürfe und Vorabversionen) des im AP hinterlegten Repositorys und nach der Liste der Tag-Firmware ab, insgesamt drei Anfragen. GitHub sieht dabei die Adresse Ihres Hosts. Die Ergebnisse stehen in `aps.<key>.update.*` und `tags.<MAC>.info.firmwareLatest`/`firmwareUpdate`.

**Der Adapter lädt oder installiert niemals Firmware.** Das Update führen Sie selbst in der Weboberfläche des AP durch.