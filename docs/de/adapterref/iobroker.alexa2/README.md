---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.alexa2/README.md
title: ioBroker.alexa2
hash: YU0xsAquH2pEdiBn/aE7BCEX7JjQxypCVQBZSF609pQ=
---
![Logo](../../../en/adapterref/iobroker.alexa2/admin/alexa.png)

![Anzahl der Installationen](https://iobroker.live/badges/alexa2-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.alexa2.svg)
![Testen und Veröffentlichen](https://github.com/Apollon77/iobroker.alexa2/workflows/Test%20and%20Release/badge.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/alexa2/svg-badge.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.alexa2.svg)

# ioBroker.alexa2

**Dieser Adapter nutzt die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in [der Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry) ! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Mit diesem Adapter können Sie Ihre Alexa-Geräte (Amazon Echo) fernsteuern.

Ein großes Dankeschön geht an `@soef` für Version 1 des Adapters sowie an Hauke und ruhr70 für Ideen aus ihren Skripten aus dem ioBroker-Forum (insbesondere die Medienfortschrittsaktualisierungen)!
Außerdem ein großes Dankeschön an `@meicker` für die Unterstützung bei der Dokumentation all dessen sowie an zahlreiche Nutzer aus dem ioBroker-Forum für ihre Unterstützung beim Testen!

## Haftungsausschluss

**Alle Produkt- und Firmennamen sowie Logos sind Marken™ oder eingetragene® Marken ihrer jeweiligen Inhaber. Ihre Verwendung impliziert weder eine Zugehörigkeit zu noch eine Unterstützung durch diese oder verbundene Tochtergesellschaften! Dieses private Projekt wird in der Freizeit betrieben und verfolgt keine geschäftlichen Ziele.** **ALEXA ist eine Marke von AMAZON TECHNOLOGIES, INC.**

## Staaten und ihre Bedeutungen:

Im Adapter-Namespace (z. B. `alexa2.0`) werden einige Kanäle angelegt

### Alexa 2.0

| Staatsname           | Bedeutung                                                     |
| -------------------- | ------------------------------------------------------------- |
| Echo-Geräte.\*       | Status pro Echo-Gerät, siehe unten                            |
| Geschichte.\*        | Informationen zum Befehlsverlauf finden Sie unten.            |
| Smart-Home-Geräte.\* | Statusangaben pro Smart-Home-Gerät und allgemein siehe unten  |
| Info.\*              | Allgemeine Informationen zum Adapterstatus                    |
| requestResult        | Fehlerinformationen für TuneIn- und Smart-Home-Geräteanfragen |

### alexa2.0.Contacts.ContactId.\*

Alle Alexa-Kontakte, an die Textnachrichten gesendet werden können, einschließlich des eigenen Kontakts. Der eigene Kontakt erhält ein spezielles „(Selbst)“ hinter seinem Namen.

| Staatsname             | Bedeutung                                                                                                                                                                                            |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #EigeneNachrichtenklar | Existiert nur im eigenen Kontakt und ein Auslöser löscht alle Nachrichten, die an ihn selbst gesendet werden (einschließlich Nachrichten, die über Apps oder Geräte an ihn selbst gesendet werden!). |
| Textnachricht          | Sendet diesen Text als Nachricht an den Benutzer. Er wird auf allen Geräten dieses Benutzers mit einem „gelben Ring“ angezeigt.                                                                      |

### alexa2.0.Echo-Devices.CommandsAll.\*

Befehle, die an alle Geräte im Konto gesendet werden sollen.

| Staatsname         | Bedeutung                                        | Kommentare                                                                                                                                                             |
| ------------------ | ------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Gerät stoppen      | Alle Aktionen auf dem Gerät stoppen.             | Taste                                                                                                                                                                  |
| Gerät Nicht stören | „Nicht stören“ für alle Geräte ein-/ausschalten. | Wahr/Falsch oder Anzahl der Sekunden bis zur Aktivierung (maximal 12 Stunden) oder Zeichenkette im Format "HH:MM", bis zu diesem Zeitpunkt ist die Funktion aktiviert. |

### alexa2.0.Echo-Geräte.Seriennummer.\*

Unter „Echo-Geräte“ ist jedes Amazon Echo-Gerät mit seiner Seriennummer aufgelistet. Nicht jedes Gerät zeigt alle Status an. Jedes Gerät hat seine eigenen Status, wie unten beschrieben:

### alexa2.0.Echo-Geräte.Seriennummer.Alarm.\*

Alarmeinstellungen (Wecker) für jedes Gerät, sofern verfügbar.

| Staatsname             | Bedeutung                                                                                                                                                                                                                                                                                                                                                                                                                                      | Wert                                                                                                                                                                                                                                                                                                                                      |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <id> .customVolume     | Legen Sie für diese Erinnerung eine benutzerdefinierte Lautstärke fest. Die Lautstärke wird 2 Sekunden vor dem Auslösen der Erinnerung eingestellt und auf den vorherigen Wert zurückgesetzt, sobald der Timer (oder der Adapter) gestoppt wird – spätestens nach 120 Sekunden! Wenn sich benutzerdefinierte Lautstärken und Auslösezeiten überschneiden, wird die Lautstärke am Ende einmalig wiederhergestellt!                              | Nummer 0..100                                                                                                                                                                                                                                                                                                                             |
| <id> .Datum            | Überschreiben Sie das Datum eines bestehenden Alarms, um ein neues Datum für diesen Alarm festzulegen. Falls Sie bereits einen Alarm haben, können Sie das Datum hier ändern, indem Sie einfach die Uhrzeit im Format JJJJ-MM-TT überschreiben. Dies hat möglicherweise keine Auswirkung, wenn mehrmals täglich wiederkehrende Einstellungen verwendet wurden!                                                                                 | Datumsausgabe                                                                                                                                                                                                                                                                                                                             |
| <id> .löschen          | Schaltfläche zum Löschen des Alarms                                                                                                                                                                                                                                                                                                                                                                                                            | Löschen mit wahr                                                                                                                                                                                                                                                                                                                          |
| <id> .ermöglicht       | Zeigt den Alarmstatus an und ermöglicht dessen Änderung: Alarm aktivieren mit „true“ – Alarm deaktivieren mit „false“                                                                                                                                                                                                                                                                                                                          | wahr / falsch                                                                                                                                                                                                                                                                                                                             |
| <id> .musicEntity      | Zeigt die Titelinformationen an, falls es sich um einen Musikwecker handelt.                                                                                                                                                                                                                                                                                                                                                                   | Zeichenkette oder null                                                                                                                                                                                                                                                                                                                    |
| <id> .musicProvider    | Zeigt den Musikanbieter an, falls es sich bei diesem Wecker um einen Musikwecker handelt.                                                                                                                                                                                                                                                                                                                                                      | Zeichenkette oder null                                                                                                                                                                                                                                                                                                                    |
| <id> .nextTriggerDate  | Enthält den Zeitpunkt der nächsten erwarteten Auslösung als Unix-Epoche in Millisekunden.                                                                                                                                                                                                                                                                                                                                                      | Nummer                                                                                                                                                                                                                                                                                                                                    |
| <id> .recurringDays    | Zeigt die Liste der konfigurierten Tage an, falls der Alarm wiederkehrende Einstellungen hat.                                                                                                                                                                                                                                                                                                                                                  | US-amerikanische Notation der Wochentage (z. B. MO, DI, MI, DO, FR, SA, SO)                                                                                                                                                                                                                                                               |
| <id> .recurringPattern | Zeigt das wiederkehrende Alarmmuster                                                                                                                                                                                                                                                                                                                                                                                                           | 0 = einmalig, keine Wiederholung<br> P1D = täglich<br> XXXX-WD = an Wochentagen<br> XXXX-WE = an Wochenenden<br> XXXX-WXX-1 = jeden Montag<br> XXXX-WXX-2 = jeden Dienstag<br> XXXX-WXX-3 = jeden Mittwoch<br> XXXX-WXX-4 = jeden Donnerstag<br> XXXX-WXX-5 = jeden Freitag<br> XXXX-WXX-6 = jeden Samstag<br> XXXX-WXX-7 = jeden Sonntag |
| <id> .geschlummert     | Trifft zu, wenn der Wecker momentan auf Schlummern gestellt ist.                                                                                                                                                                                                                                                                                                                                                                               | wahr/falsch                                                                                                                                                                                                                                                                                                                               |
| <id> .Klang            | Enthält den voreingestellten Alarmton. Kann geändert werden. Außerdem kann zwischen Musikeingabe und integrierten Tönen umgeschaltet werden.                                                                                                                                                                                                                                                                                                   | ID aus der Liste                                                                                                                                                                                                                                                                                                                          |
| <id> .Zeit             | Zeit für den Wecker. Überschreiben Sie die Uhrzeit des bestehenden Weckers, um eine neue Uhrzeit für diesen Wecker festzulegen. Falls Sie bereits einen Wecker haben, können Sie die Uhrzeit hier ändern, indem Sie sie einfach im Format hh:mm:ss überschreiben. Sekunden werden nicht benötigt. Bei mehrmals täglich wiederkehrenden Weckern kann dies wirkungslos bleiben.                                                                  | Zeiteingabe                                                                                                                                                                                                                                                                                                                               |
| <id> .ausgelöst        | Wird ausgelöst, wenn der Alarm erreicht ist. Die Uhrzeit muss mit Amazon und iobroker synchronisiert sein. Verwenden Sie diese Einstellung, um weitere Aktionen auszulösen, sobald die Alarmzeit erreicht ist.                                                                                                                                                                                                                                 | wahr / falsch                                                                                                                                                                                                                                                                                                                             |
| Neu                    | Daten zum Erstellen einer neuen Erinnerung als Zeichenkette im folgenden Format, getrennt durch Semikolon: "Zeitstempel;\[Bezeichnung];\[Ton];\[Wiederkehrend". Zeitstempel als Unix-Zeitstempel in Millisekunden, Bezeichnung als Text, Ton als Ton-ID, Wiederkehrend entweder leer für einmalig, "TÄGLICH" für täglich oder "WÖCHENTLICH=MO,DI,MI,DO,FR,SA,SO" mit durch Komma getrennter Wochentagsliste. Felder in Klammern sind optional. | Zeichenkette                                                                                                                                                                                                                                                                                                                              |
| ausgelöst              | ID des Alarms, der zuletzt auf diesem Gerät ausgelöst wurde                                                                                                                                                                                                                                                                                                                                                                                    | AUSWEIS                                                                                                                                                                                                                                                                                                                                   |

Wenn das Ändern eines Alarms nicht funktioniert, stellen Sie bitte sicher, dass der Alarmzeitpunkt in der Zukunft liegt – das Ändern beispielsweise des „Tons“ eines Alarms in der Vergangenheit funktioniert also _nicht_ !

### alexa2.0.Echo-Geräte.Seriennummer.Bluetooth.\*

Hier finden Sie alle verbundenen oder bekannten Bluetooth-Geräte mit ihren MAC-Adressen. Der Status jedes Geräts:

| Staatsname | Bedeutung                                                                                                                    |
| ---------- | ---------------------------------------------------------------------------------------------------------------------------- |
| verbunden  | Zeigt den aktuellen Verbindungsstatus an und ermöglicht das Verbinden (auf „true“ setzen) oder Trennen (auf „false“ setzen). |
| entpaaren  | Taste zum Entkoppeln dieses Geräts vom Echo-Gerät                                                                            |

### alexa2.0.Echo-Geräte.Seriennummer.Befehle.\*

Mit Sprachbefehlen können Sie Aktionen auf Ihrem Alexa-Gerät auslösen. Wenn Sie diese auf einem Multiroom-System verwenden, werden sie unabhängig voneinander ausgeführt und laufen _nicht_ synchron auf den einzelnen Geräten!

| Staatsname               | Bedeutung                                                                                                                                                                                                                 | Wert                                                                                                                                                                   |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Nicht stören             | Schaltet "Nicht stören" für dieses Gerät oder diese Gruppe ein bzw. aus. Der Wert wird per Push aktualisiert, sobald er sich ändert, sowie bei Aktualisierungen der Gerätekonfiguration aus der Cloud                     | Wahr/Falsch oder Anzahl der Sekunden bis zur Aktivierung (maximal 12 Stunden) oder Zeichenkette im Format "HH:MM", bis zu diesem Zeitpunkt ist die Funktion aktiviert. |
| Kurzbriefing             | Kurzzusammenfassung in 100 Sekunden – Nachrichten etc.pp                                                                                                                                                                  | Taste                                                                                                                                                                  |
| Guten Morgen             | Guten Morgen von Alexa ...                                                                                                                                                                                                | Taste                                                                                                                                                                  |
| Funfact                  | Wissenswertes von Alexa ... (Derzeit nur in den USA verfügbar)                                                                                                                                                            | Taste                                                                                                                                                                  |
| Witz                     | Witz von Alexa ...                                                                                                                                                                                                        | Taste                                                                                                                                                                  |
| Aufräumarbeiten          | Spielt einen „Gong“-Ton ab, ähnlich dem Start/Ende des Hörmodus ...                                                                                                                                                       | Taste                                                                                                                                                                  |
| curatedtts               | Zufälliger Satz aus dem ausgewählten Bereich von Alexa ...                                                                                                                                                                | Text (erlaubt: "Auf Wiedersehen", "Bestätigungen", "Guten Morgen", "Komplimente", "Geburtstag", "Gute Nacht", "Ich bin zu Hause")                                      |
| Mitsingen                | Alexa singt ein Lied ...                                                                                                                                                                                                  | Taste                                                                                                                                                                  |
| sprechen                 | Alexa sagt, was Sie hier eingeben ...                                                                                                                                                                                     | Texteingabe                                                                                                                                                            |
| speak-volume             | Passen Sie die Sprechlautstärke von Alexa an. Diese Lautstärke wird vor dem Sprechen eingestellt und anschließend zurückgesetzt.                                                                                          | 0-100                                                                                                                                                                  |
| Fähigkeit                | Starten Sie eine definierte Fähigkeit                                                                                                                                                                                     | Skill-ID als Zeichenkette                                                                                                                                              |
| skillYours               | Starten Sie eine definierte Fähigkeit – diese ist bereits mit „Ihren Fähigkeiten“ vorausgefüllt, wie sie auch in der Alexa-App angezeigt werden.                                                                          | Skill-ID als Zeichenkette                                                                                                                                              |
| erzähle deine Geschichte | Alexa erzählt eine Geschichte                                                                                                                                                                                             | Taste                                                                                                                                                                  |
| Verkehr                  | Verkehrsmeldungen                                                                                                                                                                                                         | Taste                                                                                                                                                                  |
| Wetter                   | Wetternachrichten                                                                                                                                                                                                         | Taste                                                                                                                                                                  |
| Gerät stoppen            | Alle Aktionen auf dem Gerät stoppen.                                                                                                                                                                                      | Taste                                                                                                                                                                  |
| Neustart                 | Gerät neu starten. Nur für Geräte verfügbar, die dies unterstützen                                                                                                                                                        | Taste                                                                                                                                                                  |
| Benachrichtigung         | Sende eine SMS-Benachrichtigung an den Kunden des Geräts                                                                                                                                                                  | Text, optional Titel angeben "title;text"                                                                                                                              |
| Bekanntmachung           | Ansage abspielen (ähnlich wie sprechen, aber mit Bing vor dem Text)<br> _Hinweis: Funktioniert nur, wenn Benachrichtigungen (für dieses Gerät) aktiviert sind und sich das Gerät nicht im „Nicht stören“-Modus befindet._ | Text                                                                                                                                                                   |
| ssml                     | SSML-XML-Zeichenkette sprechen<br> _Hinweis: Funktioniert nur, wenn Benachrichtigungen (für dieses Gerät) aktiviert sind und sich das Gerät nicht im „Nicht stören“-Modus befindet._                                      | Text                                                                                                                                                                   |
| textCommand              | Sende einen Textbefehl an Alexa. Verwende unbedingt nur Text (z. B. „drei“ → „drei“ usw.), sonst reagiert Alexa möglicherweise nicht richtig!                                                                             | Text                                                                                                                                                                   |
| Klang                    | Spiele einen Ton auf dem Gerät ab.                                                                                                                                                                                        | Text                                                                                                                                                                   |

Detaillierte Informationen zu Sprachausgabe und Ansage: Geben Sie hier ein, was Alexa sagen soll. Sie können die Lautstärke von Alexa anpassen, indem Sie vor Ihrem Text einen Prozentwert angeben. Beispiel: 10; Alexa spricht mit 10 % Lautstärke, 100; Alexa spricht mit 100 % Lautstärke. Normalerweise können Sie nur 250 Zeichen pro Sprachbefehl senden. Mit einem Semikolon können Sie beliebig viel schreiben, solange Sie die 250 Zeichen durch ein Semikolon trennen. Alexa spricht den Text dann nacheinander mit einer kurzen Pause aus. Sie können die Lautstärke auch mit mehreren 255-Zeichen-Blöcken kombinieren, indem Sie #Lautstärke;#Block1;#Block2 usw. eingeben. Eine hier festgelegte Lautstärke wird über einer definierten Sprechlautstärke verwendet.

Teilweise funktionieren auch Sounds von <https://developer.amazon.com/en-US/docs/alexa/custom-skills/ask-soundlibrary.html> . Geben Sie dies in speak oder ssml an. `<audio src="soundbank://soundlibrary/animals/amzn_sfx_bear_groan_roar_01"/>` Weitere Details und Diskussionen finden Sie unter <https://forum.iobroker.net/topic/27509/ssml-audio>

### alexa2.0.Echo-Geräte.Seriennummer.FireTVBefehle.\*

Wenn es sich bei einem Gerät um einen Amazon Fire TV handelt, können Sie folgende Befehle verwenden:

| Staatsname       | Bedeutung                        | Wert  |
| ---------------- | -------------------------------- | ----- |
| Einschalten      | Fire TV und TV einschalten       | Taste |
| Ausschalten      | Schalten Sie Fire TV und TV aus. | Taste |
| VideoPause       | Das laufende Video anhalten      | Taste |
| Video-Lebenslauf | Das aktuelle Video fortsetzen    | Taste |
| Startseite       | Zur Startseite navigieren        | Taste |

### alexa2.0.Echo-Geräte.Seriennummer.Info.\*

Informationen zum Alexa-Gerät

| Staatsname             | Bedeutung                                                                                                       | Wert                       |
| ---------------------- | --------------------------------------------------------------------------------------------------------------- | -------------------------- |
| Fähigkeiten            | Funktionen des Alexa-Geräts                                                                                     | Information                |
| Gerätetyp              | Gerätetyp von Amazon                                                                                            | Information                |
| Gerätetyp-Zeichenfolge | Gerätetyp als Zeichenfolge                                                                                      | Information                |
| istMultiroomGerät      | Multiroom-Gerät – Multiroom ist eine virtuelle Gerätegruppe                                                     | Information, wahr / falsch |
| istMultiroomMitglied   | Ist Mitglied einer Multiroom-Gruppe? – Falls ja, ist das Gerät Teil einer Multiroom-Gerätegruppe.               | Information, wahr / falsch |
| MultiroomParents       | Wenn dieses Gerät Teil einer Multiroom-Gerätegruppe ist, zeigt dieser Status das übergeordnete Gruppengerät an. | Information                |
| Name                   | Name des Alexa-Geräts                                                                                           | Information                |
| Seriennummer           | Seriennummer des Alexa-Geräts                                                                                   | Information                |

### alexa2.0.Echo-Geräte.Seriennummer.Musikanbieter.\*

Sagen Sie Alexa direkt, sie soll Musik oder eine Playlist von unterstützten Musikanbietern abspielen. Unterstützt werden: Meine Bibliothek, Amazon Music und TuneIn. Sie können auch den Namen einer Multiroom-Gerätegruppe in den Befehl einfügen, um die Musik auf dieser Gruppe abzuspielen (z. B. „SWR3 auf Erdgeschoss“).

| Staatsname                | Bedeutung                                          | Wert        |
| ------------------------- | -------------------------------------------------- | ----------- |
| Amazon Music              | Phrase zum Spielen mit Amazon Music                | Texteingabe |
| Amazon-Musik-Playlist     | Wiedergabeliste zum Abspielen mit Amazon Music     | Texteingabe |
| Meine Bibliothek          | Phrase zum Spielen mit Meine Bibliothek            | Texteingabe |
| Meine-Bibliothek-Playlist | Wiedergabeliste zum Abspielen mit Meine Bibliothek | Texteingabe |
| Einschalten               | Phrase zum Spielen mit TuneIn                      | Texteingabe |
| Tune-In-Playlist          | Playlist zum Abspielen mit TuneIn                  | Texteingabe |

### alexa2.0.Echo-Geräte.Seriennummer.Player.\*

Zustände, um die Wiedergabe des Geräts zu steuern und den aktuellen Status und die Medieninformationen anzuzeigen.

| Staatsname                  | Bedeutung                                                                                                                                                                                                                                  | Wert                                                                                      |
| --------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------- |
| allowNext                   | Ist die Aktion „Nächster/Vorwärts“ zulässig?                                                                                                                                                                                               | Information                                                                               |
| Wiedergabe/Pause zulassen   | Ist die Wiedergabe-/Pause-Funktion erlaubt?                                                                                                                                                                                                | Information                                                                               |
| vorherige zulassen          | Ist die vorherige Aktion zulässig?                                                                                                                                                                                                         | Information                                                                               |
| Wiederholung zulassen       | Kann die Wiederholungsfunktion verwendet werden?                                                                                                                                                                                           | Information                                                                               |
| Zufälliges Mischen zulassen | Kann die Zufallswiedergabefunktion verwendet werden?                                                                                                                                                                                       | Information                                                                               |
| contentType                 | Textfeld zum Eingeben des gewünschten Inhalts, der auf diesem Gerät abgespielt werden soll                                                                                                                                                 | Information                                                                               |
| Steuerung Vorwärts          | Taste zum Auslösen des Spielerbefehls „Vorwärts“ (30 Sekunden)                                                                                                                                                                             | Taste                                                                                     |
| controlNext                 | Schaltfläche zum Auslösen des Befehls "Nächster" für den Spieler                                                                                                                                                                           | Taste                                                                                     |
| SteuerungPause              | Taste zum Auslösen des "Pause"-Befehls des Players                                                                                                                                                                                         | Taste                                                                                     |
| controlPlay                 | Schaltfläche zum Auslösen des Player-Befehls „Wiedergabe“.                                                                                                                                                                                 | Taste                                                                                     |
| KontrolleVorherige          | Taste zum Auslösen des Spielerbefehls "Zurück".                                                                                                                                                                                            | Taste                                                                                     |
| controlRepeat               | Taste zum Auslösen des "Wiederholen"-Befehls des Spielers                                                                                                                                                                                  | wahr / falsch                                                                             |
| controlRepeatMode           | Wiederholungsmodus als Zahl: 0 = aus, 1 = alle. Amazon kennt kein "Einen wiederholen", daher wird 2 wie 1 behandelt                                                                                                                        | 0 - 2                                                                                     |
| controlRewind               | Taste zum Auslösen des Spieler-Befehls "Zurückspulen" (30 Sekunden)                                                                                                                                                                        | Taste                                                                                     |
| controlShuffle              | Schalten Sie diesen Schalter, um den Zufallswiedergabemodus für den Spieler zu aktivieren oder zu deaktivieren.                                                                                                                            | wahr / falsch                                                                             |
| controlStop                 | Stoppt alles, was das Gerät gerade tut, wie `Commands.deviceStop`. Nur für Geräte mit Befehlen                                                                                                                                             | Taste                                                                                     |
| aktuellesAlbum              | Das aktuell abgespielte Album                                                                                                                                                                                                              | Information                                                                               |
| aktueller Künstler          | Der aktuelle Künstler spielt                                                                                                                                                                                                               | Information                                                                               |
| aktuellerZustand            | Wenn spielt -> wahr, sonst falsch                                                                                                                                                                                                          | wahr / falsch                                                                             |
| aktueller Titel             | Aktuell gespielter Titel                                                                                                                                                                                                                   | Information                                                                               |
| imageURL                    | URL zum Albumcover                                                                                                                                                                                                                         | Information                                                                               |
| mainArtUrl                  | URL zum aktuellen Hauptbild                                                                                                                                                                                                                | Information                                                                               |
| mediaId                     | Medien-ID des aktuell abgespielten Mediums (normalerweise queueID):<number>                                                                                                                                                                | Zeichenkette, die so eingestellt werden kann, dass sie zur angegebenen Medien-ID springt. |
| Medienlänge                 | Länge des aktuellen Titels                                                                                                                                                                                                                 | Information                                                                               |
| mediaLengthStr              | Länge des aktiven Mediums im Format (HH:)MM:SS                                                                                                                                                                                             | Information                                                                               |
| mediaProgress               | aktive Medien verstrichene Zeit                                                                                                                                                                                                            | Information                                                                               |
| mediaProgressPercent        | Verstrichene Zeit der aktiven Medien in Prozent                                                                                                                                                                                            | Information                                                                               |
| mediaRemaining              | verbleibende Zeit des aktiven Mediums in Sekunden                                                                                                                                                                                          | Information                                                                               |
| mediaRemainingStr           | verbleibende Zeit des aktiven Mediums im Format (HH:)MM:SS                                                                                                                                                                                 | Information                                                                               |
| mediaProgressStr            | aktive Medienentwicklung als (HH:)MM:SS                                                                                                                                                                                                    | Information                                                                               |
| miniArtURL                  | URL zum Kunstwerk (Mini)                                                                                                                                                                                                                   | Information                                                                               |
| stummgeschaltet             | Status 'STUMM'                                                                                                                                                                                                                             | Information, wahr / falsch, Lautstärke = 0 wird als stummgeschaltet betrachtet.           |
| spieltenInGruppe            | Wird das Medium in einer Gruppe gespielt?                                                                                                                                                                                                  | Information                                                                               |
| spieltInGruppen-ID          | ID der Spielgruppe                                                                                                                                                                                                                         | Information                                                                               |
| playerName                  | Name des Geräts                                                                                                                                                                                                                            | Information                                                                               |
| playerType                  | Typ des Geräts                                                                                                                                                                                                                             | Information                                                                               |
| providerId                  | Kennung des aktuellen Musikanbieters                                                                                                                                                                                                       | Information                                                                               |
| Anbietername                | Name des aktuellen Musikanbieters                                                                                                                                                                                                          | Information                                                                               |
| Qualität                    | Qualitätsbezeichnung des aktuellen Mediums (kann leer sein)                                                                                                                                                                                | Information                                                                               |
| Qualitätscodec              | Codec des aktuellen Mediums (kann leer sein)                                                                                                                                                                                               | Information                                                                               |
| Qualitätsdatenrate          | Datenrate (kbps) des aktuellen Mediums (kann leer sein)                                                                                                                                                                                    | Information                                                                               |
| Qualitäts-Stichprobenrate   | Abtastrate (Hz) des aktuellen Mediums (kann leer sein)                                                                                                                                                                                     | Information                                                                               |
| Warteschlangen-ID           | Warteschlangen-ID der aktuellen Wiedergabeliste                                                                                                                                                                                            | Information                                                                               |
| Radiosender-ID              | Kennung des TuneIn-Radiosenders                                                                                                                                                                                                            | Information                                                                               |
| Service                     | Name des aktuellen Musikdienstes                                                                                                                                                                                                           | Information                                                                               |
| reachable                   | true, wenn das Gerät online ist; entspricht dem Wert `online` des Geräts                                                                                                                                                                   | Information                                                                               |
| TuneIn-Station              | Textfeld zur Eingabe eines Sendernamens, um diesen Sender auf diesem Gerät abzuspielen. Alternativ kann auch die Sendernummer (s123456...), eine Sendungs-/Podcast-ID (p1234567...) oder eine Themen-ID (t123456789...) eingegeben werden. | Texteingabe                                                                               |
| Volumen                     | Wiedergabelautstärke. Sie können einen Wert zwischen 0 und 100 % eingeben.                                                                                                                                                                 | Eingangslautstärke                                                                        |

### alexa2.0.Echo-Geräte.Seriennummer.Einstellungen.\*

Hier finden Sie einige Geräteeinstellungen.

| Staatsname                          | Bedeutung                                                                                                                                                                                                                     | Wert                                                                                                   |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| Ringbenachrichtigungen aktiviert    | Zeigt an, ob Klingelbenachrichtigungen aktiviert sind und ermöglicht die Bearbeitung (true/false). Der Status wird in einem Gerätekonfigurationsintervall aus der Cloud aktualisiert.                                         | Boolescher Wert                                                                                        |
| Benachrichtigungslautstärke         | Die für das Gerät festgelegte Benachrichtigungslautstärke. Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden.                        | Nummer 0..100                                                                                          |
| aufsteigender Alarmzustand          | Der für das Gerät festgelegte Alarmzustand (steigender Alarm). Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden.                    | Boolescher Wert                                                                                        |
| auxPort-\*-Richtung                 | Die Richtung des AuxPorts (sofern unterstützt). Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden.                                   | "EINGABE" oder "AUSGABE"                                                                               |
| angeschlossener Lautsprecher        | Der Lautsprecher wird für die Geräteausgabe verwendet. Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden.                            | "Interner Lautsprecher", "Bluetooth" oder "Aux" (sofern vom Gerät unterstützt! Überprüfen Sie die App) |
| Standard-Alarmbenachrichtigungston  | Der standardmäßig für das Gerät eingestellte Alarmton. Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden.                            | ID aus einer Liste                                                                                     |
| Standard-Timer-Benachrichtigungston | Der standardmäßig für das Gerät eingestellte Timer-Ton. Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden.                           | ID aus einer Liste                                                                                     |
| displayAdaptiveBrightnessEnabled    | Ist die adaptive Helligkeitsanpassung für das Gerätedisplay aktiviert oder nicht? Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden. | wahr/falsch                                                                                            |
| Anzeige aktiviert                   | Ist das Display des Geräts aktiviert oder deaktiviert? Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden.                            | wahr/falsch                                                                                            |
| Displayhelligkeit                   | Helligkeit des Displays. Der Wert wird einmalig beim Start des Adapters geladen und anschließend nicht mit Cloud-Diensten synchronisiert, kann aber geändert werden.                                                          | 0..100%                                                                                                |
| EqualizerBass                       | Bass-Equalizer-Einstellung. Der Wert wird bei Änderung aktualisiert, sofern eine Push-Verbindung aktiviert ist.                                                                                                               | Nummer                                                                                                 |
| Equalizer Mittelbereich             | Mittenbereichseinstellung des Equalizers. Der Wert wird bei Änderung aktualisiert, sofern eine Push-Verbindung aktiviert ist.                                                                                                 | Nummer                                                                                                 |
| Equalizer Höhen                     | Höhenregler-Einstellung. Der Wert wird bei aktivierter Push-Verbindung aktualisiert.                                                                                                                                          | Nummer                                                                                                 |

### alexa2.0.Echo-Geräte.Seriennummer.Erinnerung.\*

Erinnerungen-Einstellungen für jedes Gerät, sofern verfügbar.

| Staatsname             | Bedeutung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Wert                                                                                                                                                                                                                                                                                                                                      |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| <id> .customVolume     | Legen Sie für diese Erinnerung eine benutzerdefinierte Lautstärke fest. Die Lautstärke wird 2 Sekunden vor dem Auslösen der Erinnerung eingestellt und auf den vorherigen Wert zurückgesetzt, sobald der Timer (oder der Adapter) gestoppt wird – spätestens nach 120 Sekunden! Wenn sich benutzerdefinierte Lautstärken und Auslösezeiten überschneiden, wird die Lautstärke am Ende einmalig wiederhergestellt!                                                                                                                                                                                | Nummer 0..100                                                                                                                                                                                                                                                                                                                             |
| <id> .Datum            | Überschreiben Sie das Datum eines bestehenden Alarms, um ein neues Datum für diesen Alarm festzulegen. Falls Sie bereits einen Alarm haben, können Sie das Datum hier ändern, indem Sie einfach die Uhrzeit im Format JJJJ-MM-TT überschreiben. Dies hat möglicherweise keine Auswirkung, wenn mehrmals täglich wiederkehrende Einstellungen verwendet wurden!                                                                                                                                                                                                                                   | Datumsausgabe                                                                                                                                                                                                                                                                                                                             |
| <id> .löschen          | Schaltfläche zum Löschen des Alarms                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              | Löschen mit wahr                                                                                                                                                                                                                                                                                                                          |
| <id> .ermöglicht       | Zeigt den Alarmstatus an und ermöglicht dessen Änderung: Alarm aktivieren mit „true“ – Alarm deaktivieren mit „false“                                                                                                                                                                                                                                                                                                                                                                                                                                                                            | wahr / falsch                                                                                                                                                                                                                                                                                                                             |
| <id> .nextTriggerDate  | Enthält den Zeitpunkt der nächsten erwarteten Auslösung als Unix-Epoche in Millisekunden.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        | Nummer                                                                                                                                                                                                                                                                                                                                    |
| <id> .recurringDays    | Zeigt die Liste der konfigurierten Tage an, falls der Alarm wiederkehrende Einstellungen hat.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | US-amerikanische Notation der Wochentage (z. B. MO, DI, MI, DO, FR, SA, SO)                                                                                                                                                                                                                                                               |
| <id> .recurringPattern | Zeigt das wiederkehrende Alarmmuster                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             | 0 = einmalig, keine Wiederholung<br> P1D = täglich<br> XXXX-WD = an Wochentagen<br> XXXX-WE = an Wochenenden<br> XXXX-WXX-1 = jeden Montag<br> XXXX-WXX-2 = jeden Dienstag<br> XXXX-WXX-3 = jeden Mittwoch<br> XXXX-WXX-4 = jeden Donnerstag<br> XXXX-WXX-5 = jeden Freitag<br> XXXX-WXX-6 = jeden Samstag<br> XXXX-WXX-7 = jeden Sonntag |
| <id> .geschlummert     | Trifft zu, wenn der Wecker momentan auf Schlummern gestellt ist.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 | wahr/falsch                                                                                                                                                                                                                                                                                                                               |
| <id> .Klang            | Enthält den voreingestellten Alarmton. Kann angepasst werden.                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    | ID aus der Liste                                                                                                                                                                                                                                                                                                                          |
| <id> .Zeit             | Zeit für den Wecker. Überschreiben Sie die Uhrzeit des bestehenden Weckers, um eine neue Uhrzeit für diesen Wecker festzulegen. Falls Sie bereits einen Wecker haben, können Sie die Uhrzeit hier ändern, indem Sie sie einfach im Format hh:mm:ss überschreiben. Sekunden werden nicht benötigt. Bei mehrmals täglich wiederkehrenden Weckern kann dies wirkungslos bleiben.                                                                                                                                                                                                                    | Zeiteingabe                                                                                                                                                                                                                                                                                                                               |
| <id> .ausgelöst        | Wird ausgelöst, wenn der Alarm erreicht ist. Die Uhrzeit muss mit Amazon und iobroker synchronisiert sein. Verwenden Sie diese Einstellung, um weitere Aktionen auszulösen, sobald die Alarmzeit erreicht ist.                                                                                                                                                                                                                                                                                                                                                                                   | wahr / falsch                                                                                                                                                                                                                                                                                                                             |
| Neu                    | Daten zum Erstellen einer neuen Erinnerung als Zeichenkette im folgenden Format, getrennt durch Semikolon: "Zeitstempel;Bezeichnung;\[Ton];\[Wiederkehrend". Zeitstempel als Unix-Zeitstempel in Millisekunden oder als Text im Format "HH:MM", Bezeichnung als Text (erforderlich), Ton als Ton-ID, Wiederkehrend entweder leer für einmalig, "TÄGLICH" für täglich oder "WÖCHENTLICH=MO,DI,MI,DO,FR,SA,SO" mit durch Komma getrennter Wochentagsliste. Für maximale Flexibilität kann "Wiederkehrend" auch ein JSON-Objekt mit allen übergebenen Daten sein. Felder in Klammern sind optional! | Zeichenkette                                                                                                                                                                                                                                                                                                                              |
| ausgelöst              | ID des Alarms, der zuletzt auf diesem Gerät ausgelöst wurde                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      | AUSWEIS                                                                                                                                                                                                                                                                                                                                   |

Wenn das Ändern einer Erinnerung nicht funktioniert, stellen Sie bitte sicher, dass der Zeitpunkt der Erinnerung in der Zukunft liegt – das Ändern beispielsweise des „Tons“ einer Erinnerung, die in der Vergangenheit liegt, funktioniert also _nicht_ !

### alexa2.0.Echo-Geräte.Seriennummer.Routinen.\*

Übersicht der in der Alexa App eingerichteten Routinen. Selbst erstellte Routinen haben eine Seriennummer, Amazon zeigt sie als „vorkonfiguriert:…“ an. Jede Routine kann per Knopfdruck einmalig ausgeführt werden.

| Staatsname                             | Bedeutung        | Wert  |
| -------------------------------------- | ---------------- | ----- |
| Serien- oder interner Name der Routine | Name der Routine | Taste |

### alexa2.0.Echo-Geräte.Seriennummer.Timer.\*

Auf jedem Alexa-Gerät können ein oder mehrere Timer gleichzeitig laufen. Da Timer sehr dynamisch funktionieren, werden keine weiteren Objekte wie bei Alarmen oder Erinnerungen erstellt. Es gibt jedoch eine Möglichkeit, Benachrichtigungen über ausgelöste Timer zu erhalten.

| Staatsname        | Bedeutung                                                                                                                             | Wert         |
| ----------------- | ------------------------------------------------------------------------------------------------------------------------------------- | ------------ |
| aktiveTimerliste  | JSON-Array mit der Liste der aktiven Timer, die ID, Bezeichnung und Auslösezeitpunkt als Unix-Zeitstempel in Millisekunden enthalten. | JSON-Array   |
| nächsterZeitpunkt | Enthält den Zeitpunkt der nächsten erwarteten Auslösung als Unix-Epoche in Millisekunden.                                             | Nummer       |
| nextTimerId       | ID des nächsten Timers, der ausgelöst werden soll                                                                                     | Zeichenkette |
| stopTimerId       | Mit einer Timer-ID steuern, um den Timer zu stoppen (stoppt auch, wenn der Timer gerade klingelt!).                                   | Zeichenkette |
| ausgelöst         | Ein Timer wurde ausgelöst – genauer gesagt, der Timer mit der „nextTimerId“.                                                          | wahr/falsch  |

**Bitte beachten Sie, dass es wichtig ist, dass die Zeitzone des iobroker-Hosts mit Ihrer lokalen Zeitzone übereinstimmt, da die Erkennung des Auslösezeitpunkts sonst möglicherweise fehlerhaft ist!**

### alexa2.0.Echo-Geräte.Seriennummer.online

Ist dieses Alexa-Gerät online und mit der Amazon-Cloud verbunden?

| Staatsname | Bedeutung             | Wert          |
| ---------- | --------------------- | ------------- |
| online     | Ist das Gerät online? | Wahr / Falsch |

### Alexa 2.0.History

| Staatsname            | Bedeutung                                                                                                                                                                                                   | Wert                                                                                                                                                                                                                            |
| --------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| #auslösen             | Schaltfläche zum Abrufen des aktuellen Verlaufs (aktueller als der Zeitstempel in creationTime), nur erforderlich, wenn keine Push-Verbindung verwendet wird oder die automatische Abfrage deaktiviert ist. | Taste                                                                                                                                                                                                                           |
| Karteninhalt          | Weitere Informationen werden in der Alexa-App/im Echo Show angezeigt.                                                                                                                                       | Information                                                                                                                                                                                                                     |
| cardJson              | Zusätzliche Informationen, wie sie in der Alexa-App/auf dem Echo Show im JSON-Format angezeigt werden.                                                                                                      | Information                                                                                                                                                                                                                     |
| Erstellungszeit       | Datum dieses Verlaufseintrags; neue Verlaufseinträge werden erst berücksichtigt, wenn sie nach diesem Zeitpunkt liegen.                                                                                     | Information                                                                                                                                                                                                                     |
| domainApplicationId   | Zusätzliche Informationen wie Skill-ID oder Ähnliches sind optional.                                                                                                                                        | Information                                                                                                                                                                                                                     |
| Domänenanwendungsname | Zusätzliche Informationen wie z. B. der Name der Fertigkeit sind optional.                                                                                                                                  | Information                                                                                                                                                                                                                     |
| json                  | JSON-Daten des letzten Befehls, um alle Informationen z. B. in eigenen JavaScripts verarbeiten zu können.                                                                                                   | JSON                                                                                                                                                                                                                            |
| Name                  | Name des Geräts, das die letzte Anfrage erhalten hat                                                                                                                                                        | Information                                                                                                                                                                                                                     |
| Seriennummer          | Seriennummer des Geräts, das die letzte Anfrage erhalten hat                                                                                                                                                | Information                                                                                                                                                                                                                     |
| Status                | Status des letzten Alexa-Befehls                                                                                                                                                                            | ERFOLG / FEHLER / VERWORFENE\_NICHT\_GERÄTE\_DIREKTE\_ABSICHT; Letzteres wird generiert, wenn das Gerät durch Sprechen des Aktivierungsworts aktiviert wird oder wenn das Gerät die Eingabe als "nicht für mich" verworfen hat. |
| Zusammenfassung       | Vom Gerät empfangener Text/Zusammenfassung/Aktion                                                                                                                                                           | Information                                                                                                                                                                                                                     |

### alexa.0.Smart-Home-Geräte

Beinhaltet alle Smart-Home-Geräte, die Alexa durch Ihre Skills kennt. Für alle bekannten Geräte gilt Folgendes:

| Staatsname       | Bedeutung                                                                                             | Wert  |
| ---------------- | ----------------------------------------------------------------------------------------------------- | ----- |
| deleteAll        | Entfernt alle Smart-Home-Geräte aus Alexa, genau wie die entsprechende Schaltfläche in der Alexa-App. | Taste |
| Geräte entdecken | Findet neue Smart-Home-Geräte, genau wie die Schaltfläche in der Alexa-App.                           | Taste |
| queryAll         | Fragt alle Geräte ab, ist aber nur sichtbar, wenn mindestens ein Gerät Informationen abrufen kann.    | Taste |

### alexa.0.Smart-Home-Devices.SerialNumber.\*

| Staatsname         | Bedeutung                                                                                                                                                                                 | Wert                                 |
| ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------------------------ |
| #löschen           | Smart-Home-Gerät aus Alexa löschen                                                                                                                                                        | Taste                                |
| #ermöglicht        | Ist das Smart-Home-Gerät aktiv? Status und Steuerung zum Aktivieren/Deaktivieren. Der Status wird im gleichen Intervall wie die Daten des Smart-Home-Geräts mit der Cloud synchronisiert. | wahr / falsch                        |
| #includeInAllQuery | Soll dieses Gerät bei der Abfrage aller Gerätezustände berücksichtigt werden?                                                                                                             | wahr / falsch                        |
| #Abfrage           | Abfragedaten für dieses Gerät, nur sichtbar, wenn das Smart-Home-Gerät/die Smart-Home-Funktion das Abrufen von Informationen unterstützt.                                                 | Taste                                |
| aktiv              | werden für Szenen angezeigt, in denen sie aktiviert/deaktiviert werden können.                                                                                                            | wahr / falsch                        |
| Energiezustand     | Strom ein-/ausschalten                                                                                                                                                                    | veränderbar, wahr / falsch           |
| ...                | Je nach Art des Smart-Home-Geräts sind viele weitere Zustände möglich.                                                                                                                    | Informationen können sich ändern :-) |

**-> Spezielle Zustände für Farb-/Lichtgeräte**

| Staatsname               | Bedeutung                                                                         | Wert                           |
| ------------------------ | --------------------------------------------------------------------------------- | ------------------------------ |
| Helligkeit               | Helligkeit des HUE-Lichts                                                         | veränderbar 0-100%             |
| Farbhelligkeit           | Helligkeit zur Farbdefinition (zusammen mit Farbton und Sättigung, HSV)           | Information, 0-1%              |
| Farbton                  | Farbtonwert der Farbe (zusammen mit Helligkeit und Sättigung, HSV)                | Information, 0-360°            |
| Farbsättigung            | Farbsättigung (zusammen mit Helligkeit und Farbton, HSV)                          | Information, 0-1               |
| RGB-Farbe                | Der RGB-Code der tatsächlichen Farbe wird aus den Farb-\*-Werten zusammengesetzt. | Information, #rrggbb           |
| Farbname                 | Name der Farbe gemäß Alexa-Definition – feste Werte                               | Farbe einstellbar, 0-144       |
| Farbtemperatur in Kelvin | Farbtemperatur in Kelvin                                                          | Informationen, 1000-10000K     |
| Farbtemperaturname       | Farbtemperaturbezeichnung gemäß Alexa-Definition – feste Werte                    | veränderbar, einstellbar, 0-18 |

Mit #brightness können Sie die Helligkeit Ihrer Lampe anpassen, mit #colorName wählen Sie eine vordefinierte Farbe (0–144). Für HUE-Umgebungslicht stehen Ihnen unter #colorTemperatureName 19 Werte von 0 bis 18 zur Auswahl. Alle Lampen lassen sich mit #powerState ein- und ausschalten.

### alexa2.0.Info.\*

| Staatsname | Bedeutung                                                                                                         | Wert                         |
| ---------- | ----------------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Verbindung | Wenn die Verbindung zu Alexa funktioniert                                                                         | Information -> wahr / falsch |
| Plätzchen  | Alexa-Cookie, Verwendung mit verschiedenen externen Skripten, die ebenfalls auf die Alexa-APIs zugreifen möchten. | Information                  |
| CSRF       | Alexa CSRF, Verwendung mit mehreren externen Skripten, die ebenfalls auf Alexa-APIs zugreifen möchten.            | Information                  |

## Installation

Wie üblich über das stabile oder das neueste Repository. Eine Installation direkt von GitHub ist nicht möglich, da der Adapter in TypeScript geschrieben ist und der kompilierte Code nur Bestandteil des npm-Pakets ist.

## Sende Alexa-Gerätebefehlssequenzen über Nachrichten

Alle Befehle an die Alexa-Geräte können über den Adapter an einzelne Geräte oder Gruppen gesendet werden. Der Adapter unterstützt das Senden dieser Befehle und kombiniert sie bei Bedarf auch, um vor der Sprachausgabe eine bestimmte Lautstärke einzustellen und anschließend die ursprüngliche Lautstärke wiederherzustellen.

Wenn Sie benutzerdefinierte Sequenzen an Alexa-Geräte senden möchten, können Sie eine Routine erstellen und diese Routine auch über die Zustände auslösen.

Falls dies nicht flexibel genug ist, bietet der Adapter seit Version 3.14.0 die Möglichkeit, Befehle über Nachrichten zu senden.

Sie stellen eine Array-Struktur bereit, die in Befehle umgewandelt wird. Es gibt zwei Arten von Optionen für ein Array-Element:

**Ein Befehl**

```json5
{
    "command": "speak", // command like the state name in Commands states
    "value": "This is a test speak.", // value like value you set on state
    "device": "..." // optional: serialNumber of the device to send this command to
}
```

**Eine Sequenzdefinition**

```json5
{
    "sequenceType": "...", // "SerialNode" or "ParallelNode"
    "nodes": [...] // array of commands or sequences
}
```

Das Senden der Nachricht, z. B. mithilfe eines JavaScript-Adapters, sieht folgendermaßen aus:

```javascript
adapter.sendTo(
    "alexa.0", // target
    "sendSequenceCommand", // command
    { // value
        "deviceSerialNumber": "...", // Serial number of one device to get Meta data which will be used if no device is pecified on the commands
        "sequenceNodes": [...], // list of sequences or commands
        "sequenceType": "SerialNode" // "SerialNode" or "ParallelNode" for the provided sequenceNodes on main level. Default is "SerialNode"
    }, (err, res) => {
        console.log(err);
        console.log(JSON.stringify(res));
    }
);
```

Befehle werden als „ParallelNode“ parallel ausgeführt, was hauptsächlich sinnvoll ist, um Befehle an verschiedene Geräte zu senden. Befehle als „SerialNode“ werden nacheinander ausgeführt – **Amazon kümmert sich darum, nicht der Adapter!**

Eine Struktur wie die folgende ist möglich:

```json5
... // use ParallelNode on main level
"sequenceNodes": [
    {
        "sequenceType": "SerialNode",
        "nodes": [
            {
                "command": "speak",
                "value": "This is a test speak.",
                "device": "DeviceA"
            },
            {
                "command": "speak",
                "value": "This is a second test speak.",
                "device": "DeviceA"
            }
        ]
    },
    {
        "sequenceType": "SerialNode",
        "nodes": [
            {
                "command": "speak",
                "value": "This is a test speak.",
                "device": "DeviceB"
            },
            {
                "command": "speak",
                "value": "This is a second test speak.",
                "device": "DeviceB"
            },
            {
                "sequenceType": "ParallelNode",
                "nodes": [
                    {
                        "command": "flashbriefing",
                        "device": "DeviceC"
                    },
                    {
                        "command": "flashbriefing",
                        "device": "Device B"
                    }
                ]
            }
        ]
    }
]

```

## Nachrichten für Skripte und KI-Agenten

`sendTo('alexa2.0', 'help', {})` beantwortet `{ help, commands }`: eine Beschreibung der Nachrichten und der wichtigsten Befehlsdatenpunkte für KI-Agenten (z. B. pi-agent) und Skriptautoren sowie die Liste der Nachrichten mit `write` (`true`, wenn die Nachricht Auswirkungen auf ein Gerät hat).

## Fehlerbehebung

### Problem bei der Cookie-Ermittlung im SMS-basierten 2FA-Verfahren

Falls Sie noch den SMS-/E-Mail-basierten 2FA-Ablauf verwenden, funktioniert dies möglicherweise nicht. Bitte aktualisieren Sie die 2FA-/OTP-Methode in den Amazon-Einstellungen auf das aktuelle Verfahren! Eine Fehlfunktion kann auch bedeuten, dass ein Fehler 404 bzw. die Meldung "Seite nicht gefunden" angezeigt wird. Prüfen und aktualisieren Sie in diesem Fall außerdem die OTP-Einstellungen!

### Die Alexa-App öffnet sich, wenn ich versuche, mich anzumelden.

Wenn Sie die Proxy-URL von einem Mobilgerät aus öffnen, auf dem auch die Alexa-App installiert ist, kann es sein, dass sie nicht funktioniert, da Amazon möglicherweise die Alexa-App öffnet. Verwenden Sie daher bitte ein Gerät oder einen PC, auf dem die Alexa-App nicht installiert ist!

### Mir wird eine Seite mit einem QR-Code angezeigt, der mich zum Scannen auffordert.

Wenn Sie eine Seite sehen, die Ihnen mitteilt, dass „alexa.amazon.xx veraltet ist“ und Sie die Alexa-App verwenden sollten, und die beim Eingeben der Proxy-URL einen QR-Code anzeigt“, dann bedeutet dies, dass Sie die Proxy-URL mit einer anderen IP-Adresse/einem anderen Domainnamen aufrufen als dem, den Sie in den Einstellungen „Proxy eigene IP“ eingegeben haben, oder dass Sie die in der Adapterkonfiguration angezeigte IP-Adresse angepasst haben.

Die Einstellung „eigene IP“ **muss** mit der IP-Adresse/dem Domänennamen übereinstimmen, den Sie zum Aufrufen der Proxy-URL verwenden!

### Probleme bei der Cookie-Ermittlung über E-Mail/Passwort

Manchmal verwendet Amazon ungewöhnliche Sicherheitsvorkehrungen, um unerwartet hohen Traffic beim Login zu erkennen. Dies kann dazu führen, dass ein Captcha zum Anmelden gelöst werden muss. In der Regel muss dieses Captcha nur einmal beantwortet werden; danach funktioniert die Anmeldung ohne weitere Eingabe.

Wenn Sie ein solches Captcha beantworten müssen, versuchen Sie Folgendes:

- Verwenden Sie einen gängigen Browser (z. B. Chrome).
- JavaScript deaktivieren!
- Löschen Sie alle möglicherweise vorhandenen Amazon-Cookies oder verwenden Sie den privaten/Inkognito-Modus Ihres Browsers.
- Rufen Sie <https://alexa.amazon.de> an
- Sie sollten ein Anmeldeformular erhalten (normalerweise angezeigt bei älteren mobilen Browsern).
- Melden Sie sich dort mit Ihren Amazon-Zugangsdaten an, wo Ihr Echo/Alexa-Gerät registriert ist.
- Möglicherweise müssen Sie sich zweimal anmelden oder ein Captcha lösen.
- Am Ende sollte die URL " <https://alexa.amazon.de/spa/index.html> " lauten, allerdings ohne Inhalt (da JavaScript weiterhin deaktiviert ist). DAS IST ABER VÖLLIG IN ORDNUNG!
- Versuche nun erneut, den Cookie zu erhalten.
- Falls es immer noch nicht funktioniert, versuchen Sie es erneut und überprüfen Sie den User-Agent und die Accept-Language Ihres Browsers. Verwenden Sie diese Werte beim nächsten Versuch im Adapter.

Darüber hinaus muss der Accept-Language-Header (Standardwert: "de-DE") mit Ihrer Sprache/der Sprache Ihres Browsers/der Sprache der Amazon-Seite, auf der Sie sich anmelden, übereinstimmen.

Sie können auch mit dem User-Agent experimentieren und einen verwenden, der besser zu Ihrem Systemtyp passt. Beispielsweise wurde berichtet, dass die Verwendung von „Mozilla/5.0 (X11; Linux x86\_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/51.0.2704.103 Safari/537.36“ als User-Agent auf Linux-Systemen besser funktioniert.

Sie können alle diese Parameter in der Adapterkonfiguration überschreiben.

### Push-Verbindungen stellen keine Verbindung her.

Es kann mitunter vorkommen, dass Amazon aufgrund zu vieler Verbindungsversuche den Push-Verbindungsendpunkt für eine bestimmte IP-Adresse und ein bestimmtes „Gerät“ blockiert.

Wenn die Push-Verbindung nicht hergestellt werden kann, können Sie Folgendes versuchen:

- Löschen Sie die Instanz des Adapters.
- Prüfen Sie, ob Dateien wie /opt/iobroker/node\_modules/iobroker.alexa2/formerDataStore\*.json vorhanden sind – falls ja, löschen Sie diese bitte.
- Neue Instanz hinzufügen und neues Cookie abrufen

Dann sollte es wieder funktionieren.

### Ich habe zu viele App-/„Dieses Gerät“-Geräte in meiner Liste der Echo-Geräte.

Der Adapter liest alle von Amazon gemeldeten Daten. Manchmal bleiben ungenutzte und alte Apps oder andere Verbindungen in dieser Liste erhalten. Um diese Liste zu bereinigen, müssen Sie die Amazon-Website besuchen und die entsprechenden Geräte dort entfernen.

Link: <https://www.amazon.de/hz/mycd/digital-console/devicedetails?deviceFamily=ALEXA_APP>

Nach dem Löschen eines nicht verwendeten Geräts starten Sie bitte den Adapter neu, um auch diese Geräte dort zu entfernen.

### 🌍 Regionsspezifische Amazon-Konfiguration

Bei einigen Benutzern kann es bei der erstmaligen Konfiguration des Adapters zu Abstürzen kommen.\
&#x20;Dies wird häufig dadurch verursacht, dass der Adapter **für die deutsche Amazon-Region (amazon.de) vorkonfiguriert** ist.\
&#x20;Wenn Ihr Alexa-Konto in einem anderen Amazon-Marktplatz registriert ist, müssen Sie einige Einstellungen aktualisieren, damit der Adapter mit den richtigen regionalen Endpunkten kommuniziert.

Wenn diese Werte nicht angepasst werden, funktionieren Authentifizierung und Cookie möglicherweise, beim Abrufen Ihrer Geräte kommt es jedoch zu einem Fehler. Dies führt zu Startfehlern des Adapters und zum Empfang eines Terminate-Signals TERMINATE\_YOURSELF.

Um die regionalen Endpunkte zu korrigieren, gehen Sie zu `Instances > alexa2.x > Settings > Cookie` und konfigurieren Sie die Werte wie folgt.

| Region / Land             | Alexa-Basis-URL   | Accept-Sprache | Amazon-URL-Cookie |
| ------------------------- | ----------------- | -------------- | ----------------- |
| **Frankreich** 🇫🇷       | `alexa.amazon.fr` | `fr-FR`        | `amazon.fr`       |
| _(Weitere hinzufügen...)_ |                   |                |                   |

Falls Ihre Region nicht aufgeführt ist und Sie den Wert herausfinden, zögern Sie nicht, diese Dokumentation mit Ihren Erkenntnissen zu ergänzen.

## Changelog
### 4.0.0 (2026-12-22)
* (@GermanBluefox) Breaking change: Node.js >= 22.19.0, js-controller >= 6.0.11 and admin >= 8.3.15 are required now. The adapter cannot be installed from GitHub anymore
* (@GermanBluefox) Added the message `help`: a description of all messages and the most important states for AI agents and script authors
* (@GermanBluefox, @Apollon77) Added the states `controlStop`, `controlRepeatMode`, `playerName`, `playerType` and `reachable` to the channel `Player`, so that adapters using the type-detector get a complete media player
* (@GermanBluefox) Added the device manager: every Echo shows its status, "do not disturb", announcements, voice commands, alarms and its voice history; every Echo and multiroom group with a player has a player card with cover, title, play/pause, previous/next, volume, shuffle and repeat. The devices are also shown in the tab "Devices" of the instance settings
* (@Apollon77) `Player.volume` is set to `null` (unknown) and not to -1 anymore when Amazon reports a negative volume, e.g. for some TVs
* (@Apollon77) A write with the wrong data type to a writable state is answered with the last confirmed value (`ack`). The same applies to invalid values of `Player.volume` and `Commands.speak-volume` (outside 0–100 after removing the decimals), `Commands.doNotDisturb` (empty), the `Preferences` states `notificationVolume`, `displayBrightness`, `connectedSpeaker`, `auxPort-*-Direction` and the default sounds, the `label` and `sound` of alarms and reminders, and `Timer.stopTimerId`. `Lists.*.#New` is reset to empty after every write, also after an empty one. A stored `Commands.speak-volume` outside 0–100 is reset to `null` at the start
* (@Apollon77) `Smart-Home-Devices.*.#enabled` and the states of Smart-Home groups are confirmed (`ack`) when Amazon accepted the change
* (@Apollon77) Fixed a crash of the adapter about 2 seconds after Amazon accepted a change of a readable state of a Smart-Home group. The member devices of the group are no longer queried right after the change; this query never ran because of the crash
* (@Apollon77) Fixed the deletion of existing objects (e.g. `Lists.*`) at the start of the adapter when the objects database is slow, for example after a reboot of the host
* (@Apollon77) Updated alexa-remote2 to 9.0. A recurring alarm stays recurring when its time, date or sound is changed or when it is switched on
* (@Apollon77) `Commands.doNotDisturb` is now updated by push when "Do not Disturb" is changed in the Alexa app or by voice
* (@Apollon77) Added the device types Amazon Ember Mini-LED TV, Samsung TV 2020-Q (Q90) and Echo Dot Max
* (@Apollon77) `Player.mediaLengthStr` contains the length of the title and not the remaining time. The remaining time is in `Player.mediaRemainingStr`
* (@Apollon77) Fixed `Commands.speak` and `Commands.announcement` with a volume: the volume now also works for texts with line breaks and for all members of a multiroom group
* (@reloxx13) Command and trigger states that are only written (`Commands.speak`, `Commands.announcement`, `Commands.ssml`, `Music-Provider.*`, `Reminder.New`, `Alarm.New`, `Contacts.*.textMessage`, list item `#delete`) are now `read: false`, so the system health of admin no longer reports them as unconfirmed commands. Admin does not show a value for them anymore
* (@Apollon77) `Routines.*` is confirmed (`ack`) when Amazon accepted the start of the routine. `Player.controlShuffle` and `Player.controlRepeat` are readable (`read: true`), they show the current mode
* (@GermanBluefox) Reports to the system health of admin 8.4: a login to Amazon that is needed, a cookie without CSRF token and a login that is no longer renewed

### 3.29.0 (2026-12-13)
* (@Apollon77, @reloxx13, @fkhr79) Optimize cookie, login and cookie refresh handling
* (@GermanBluefox, @Apollon77) Fix lost push updates, e.g. for player state and media
* (@Apollon77) Detect a lost push connection and reconnect, and retry when the first push connection fails
* (@dmunozfer) Fix updating of list items
* (@Voodoo2man) Add `Commands.reboot` to restart Echo devices that support it

### 3.28.3 (2026-07-06)
* (@Apollon77) Fix the proxy login process when no static port is specified

### 3.28.2 (2026-07-05)
* (@fkhr79, @blabond, @Apollon77) Fix Amazon login proxy auth flow and refreshs

### 3.28.1 (2026-05-22)
* (MiRo1310) Adds durationMillis to the activeTimerList
* (Apollon77) Added some more device types

## License

The MIT License (MIT)

Copyright (c) 2018-2026 Ingo Fischer <iobroker@fischer-ka.de>, 2017-2018 soef <soef@gmx.net>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.