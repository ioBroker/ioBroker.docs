---
chapters: {"pages":{"de/adapterref/iobroker.openepaperlink/README.md":{"title":{"de":"ioBroker.openepaperlink"},"content":"de/adapterref/iobroker.openepaperlink/README.md"},"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md":{"title":{"de":"Sentry und Datenschutz"},"content":"de/adapterref/iobroker.openepaperlink/11-sentry-and-privacy.md"},"de/adapterref/iobroker.openepaperlink/01-requirements.md":{"title":{"de":"Voraussetzungen"},"content":"de/adapterref/iobroker.openepaperlink/01-requirements.md"},"de/adapterref/iobroker.openepaperlink/02-installation.md":{"title":{"de":"Installation"},"content":"de/adapterref/iobroker.openepaperlink/02-installation.md"},"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md":{"title":{"de":"Instanz und Access Points"},"content":"de/adapterref/iobroker.openepaperlink/03-instance-and-access-points.md"},"de/adapterref/iobroker.openepaperlink/04-tags.md":{"title":{"de":"Etiketten"},"content":"de/adapterref/iobroker.openepaperlink/04-tags.md"},"de/adapterref/iobroker.openepaperlink/05-layout-editor.md":{"title":{"de":"Layout-Editor und Bibliothek"},"content":"de/adapterref/iobroker.openepaperlink/05-layout-editor.md"},"de/adapterref/iobroker.openepaperlink/06-images.md":{"title":{"de":"Bilder"},"content":"de/adapterref/iobroker.openepaperlink/06-images.md"},"de/adapterref/iobroker.openepaperlink/07-ai-picture.md":{"title":{"de":"KI-Bild"},"content":"de/adapterref/iobroker.openepaperlink/07-ai-picture.md"},"de/adapterref/iobroker.openepaperlink/08-states.md":{"title":{"de":"Datenpunkte"},"content":"de/adapterref/iobroker.openepaperlink/08-states.md"},"de/adapterref/iobroker.openepaperlink/09-monitoring.md":{"title":{"de":"Überwachung"},"content":"de/adapterref/iobroker.openepaperlink/09-monitoring.md"},"de/adapterref/iobroker.openepaperlink/10-script-interface.md":{"title":{"de":"Skript-Schnittstelle"},"content":"de/adapterref/iobroker.openepaperlink/10-script-interface.md"},"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md":{"title":{"de":"Fehlerbehebung"},"content":"de/adapterref/iobroker.openepaperlink/12-troubleshooting.md"}}}
---
# Überwachung

[Zurück zur Übersicht](/#/adapters/openepaperlink) | Zurück: [Datenpunkte](/#/docs/adapterref/iobroker.openepaperlink/08-states.md) | Weiter:
[Skript-Schnittstelle](/#/docs/adapterref/iobroker.openepaperlink/10-script-interface.md)

Der Adapter beobachtet Access Points und Etiketten. Er warnt im Log und in den Benachrichtigungen von ioBroker, wenn

- ein Access Point abstürzt,
- sein Funkmodul offline bleibt,
- sich an einem Access Point kein Etikett mehr meldet oder
- ein einzelnes Etikett still bleibt.

Einrichten musst du nichts. Die Schalter stehen im Reiter **Überwachung** der Instanzeinstellungen.

![Reiter "Überwachung"](../../docs/images/de/monitoring.png)

| Feld | Vorgabe | Bedeutung |
|---|---|---|
| Warnen, wenn sich an einem AP kein Etikett meldet (min nach dem erwarteten Check-in, 0 = automatisch, -1 = aus) | 0 | Puffer nach dem erwarteten Check-in, siehe unten |
| Hinweis auf neue Firmware (GitHub) | aus | einmal am Tag nach neuer Firmware fragen |

## Benachrichtigungen

Diese Ereignisse gehen an das Benachrichtigungssystem von ioBroker (Glocke im Admin), eine Meldung je Ereignis:

| Kategorie | Wann |
|---|---|
| Kein Etikett meldet sich (`apNoCheckin`) | Alle beobachteten Etiketten eines AP sind überfällig. |
| Access Point abgestürzt (`apCrash`) | Ein AP ist nach einem Absturz neu gestartet. |
| Funkmodul nicht online (`apRadioDown`) | Das Funkmodul eines AP ist länger als 10 min nicht online. |
| Ein Etikett meldet sich nicht (`tagNoCheckin`) | Ein Etikett bleibt still, während andere am selben AP sich melden. |
| KI-Bild braucht Aufmerksamkeit (`aiImage`) | Siehe [KI-Bild](/#/docs/adapterref/iobroker.openepaperlink/07-ai-picture.md#fehler). |

Der Adapter `notification-manager` kann sie weiterleiten, etwa an Telegram (Scope `openepaperlink`). Hinweis:
`notification-manager` entfernt eine Meldung nach dem Weiterleiten aus dem Admin, und `telegram` stellt sie nur Nutzern
mit eingeschalteten Systemmeldungen zu; sonst geht sie ohne Fehler verloren.

## Kein Etikett meldet sich an einem AP

Ein Etikett ist an einem Access Point überfällig, wenn dessen Uhr nach dem erwarteten Check-in plus Puffer steht.
Automatisch ist der Puffer die längste Schlafzeit laut AP + 5 min, mindestens 10 min. Erwartet ist der Check-in, den der
AP mit der letzten Meldung genannt hat.

Sind alle beobachteten Etiketten überfällig, wird `aps.<schlüssel>.health.noCheckin` true, mit einer Warnung. Nur eine
neuere Meldung nimmt das zurück. Beobachtet sind die Etiketten, die sich in den letzten 24 h an dem AP gemeldet haben,
und die Etiketten, die sich seit ihrer letzten Meldung an diesem AP nirgends mehr gemeldet haben.
Etiketten, die zu einem anderen AP gewandert sind, zählen hier noch 24 h mit ihrer letzten Meldung; so fällt ein totes
Funkmodul auf.

## Ein einzelnes stilles Etikett

Meldet sich ein Etikett 60 min nach seinem erwarteten Check-in nicht (oder nach seinem üblichen Abstand, wenn der länger
ist, höchstens 24 h), während sich andere Etiketten seines AP weiter melden, wird `tags.<MAC>.status.noCheckin` true,
mit einer Warnung, einmal je Etikett bis zur nächsten Meldung. Häufige Gründe: Batterie leer, Etikett außer Reichweite,
Etikett an einem anderen AP angelernt.

Der Wert -1 im Feld "Warnen, wenn sich an einem AP kein Etikett meldet" schaltet beide Warnungen ab (AP und einzelnes
Etikett). Ein Wert in Minuten ersetzt nur den automatischen Puffer der AP-Warnung; die Einzelwarnung bleibt bei 60 min.

## Neustarts und Abstürze

Einen Neustart erkennt der Adapter an der Startzeit des AP, auch über einen stummen Verbindungsabbruch und einen
Neustart des Adapters hinweg. Den Grund liefern `/sysinfo` und das Log des AP (höchstens zweimal je Stunde gelesen).

- Ein **Absturz** (Panic, Watchdog, Brownout) setzt `health.crashed`, `lastCrash`, `lastCrashText` und `crashCount`, mit
  einer Warnung und einer Benachrichtigung.
- Nächtliche Neustarts, Neustarts auf Wunsch und Updates stehen nur im Log.
- Abstürze aus der Zeit, bevor der Adapter den AP kannte, meldet er nicht.
- Ist das **Funkmodul** länger als 10 min nicht online, wird `health.radioDown` true.

Im Modus "Abfrage" (Reiter **Verbindung**) fällt nur eine neue Absturz-Marke auf.

## Versionen

Firmware, Commit und Funkmodul-Version jedes AP liest der Adapter aus `/sysinfo`: beim Verbinden, nach einem Neustart,
wenn das Funkmodul wieder online meldet, und einmal je Stunde. Die Werte stehen in `aps.<schlüssel>.info.*`.

## Hinweis auf neue Firmware

Mit dem Schalter **Hinweis auf neue Firmware (GitHub)** (Vorgabe aus) fragt der Adapter einmal am Tag GitHub ohne
Zugangsdaten nach der neuesten Release (ohne Entwürfe und Vorabversionen) des im AP eingestellten Repositorys und nach
der Liste der Etikett-Firmware, zusammen drei Anfragen. GitHub sieht dabei die Adresse deines Hosts. Ergebnisse stehen
in `aps.<schlüssel>.update.*` und `tags.<MAC>.info.firmwareLatest`/`firmwareUpdate`.

**Der Adapter lädt und spielt nie Firmware ein.** Das Update machst du selbst in der Weboberfläche des AP.