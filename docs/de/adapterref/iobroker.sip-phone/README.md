---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sip-phone/README.md
title: ioBroker.sip-phone
hash: FCm5tdZyDKf+Jv8QmsbR4XKbCgNUHV7m8zBOq2N4GKk=
---
![Logo](../../../en/adapterref/iobroker.sip-phone/admin/sip-phone.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.sip-phone.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.sip-phone.svg)
![Lizenz](https://img.shields.io/github/license/sadam6752-tech/ioBroker.sip-phone.svg)
![NPM](https://nodei.co/npm/iobroker.sip-phone.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/sadam6752-tech/ioBroker.sip-phone/workflows/Test%20and%20Release/badge.svg)

# ioBroker.sip-phone

## SIP-Telefon-Adapter für ioBroker

Ein schlankes Telefon für ioBroker - kein Asterisk, kein Docker, nichts auf dem System zu installieren (ffmpeg wird mit dem Adapter mitgeliefert). Der Adapter registriert sich als IP-Telefon bei einer [AVM FRITZ!Box](https://fritz.com/) (oder einem beliebigen SIP-Registrar, der UDP und Digest-Authentifizierung unterstützt) und:

- ruft eine Nummer an und spricht einen Text (Sprachausgabe von [ioBroker.voice](https://github.com/ioBroker/ioBroker.voice)) oder spielt eine Audiodatei ab;
- fragt nach einer Bestätigungsziffer ("Wasser im Keller, drücken Sie 1") und ruft die nächste Nummer einer Liste an, wenn niemand bestätigt - ein Sprachalarm mit Eskalation;
- nimmt auch eine gesprochene Antwort entgegen ("ja" statt Taste 1);
- nimmt eingehende Anrufe nach Regeln pro Anrufernummer an: Der Anrufer spricht mit dem KI-Agenten [ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent) ("Wie warm ist es im Wohnzimmer?"), oder der Anruf wird den anderen Telefonen überlassen;
- funktioniert auch ohne KI: [ioBroker.smart-text2command](https://github.com/oweitman/ioBroker.smart-text2command) kann
  stattdessen die Befehle des Anrufers verarbeiten ("Schalte die Lampe im Wohnzimmer ein"), auf Deutsch und Englisch;
- sendet Ziffern während eines Anrufs (z. B. um eine Tür an einer Sprechanlage zu öffnen);
- beschreibt sich selbst gegenüber KI-Agenten (`help`) und nimmt an den gemeinsamen `phone.*`-Befehlen von ioBroker.assistant teil.

## Einrichtung in der FRITZ!Box

1. **Telefonie › Telefoniegeräte › Neues Gerät einrichten › Telefon › LAN/WLAN (IP-Telefon)**.
2. Vergeben Sie einen Namen (z. B. "ioBroker"), einen Benutzernamen und ein Passwort.
3. Wählen Sie die ausgehende Rufnummer. Wählen Sie für eingehende Anrufe die Rufnummern, bei denen es klingeln soll; ein interner Telefonanschluss erreicht es über seine interne Nummer (in der Liste der Telefoniegeräte angezeigt, z. B. `**621`).
4. Empfohlen: Richten Sie eine **Rufsperre** für kostenpflichtige und ausländische Nummern für dieses Gerät ein.
5. Lassen Sie "Anmeldung aus dem Internet erlauben" **ausgeschaltet**.

## Einstellungen

| Tab               | Einstellung                                                            | Bedeutung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| ----------------- | ---------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verbindung        | Registrar                                                              | Adresse der FRITZ!Box (eine IP-Adresse ist sicherer als `fritz.box`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                    |
|                   | Benutzername, Passwort                                                 | Das IP-Telefon der FRITZ!Box; das Passwort wird verschlüsselt gespeichert                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|                   | SIP-Domain, Authentifizierungsname                                     | Nur für einen Online-SIP-Anbieter statt der FRITZ!Box (siehe [unten](#online-sip-providers)): die Domain des Kontos und der Name für die Authentifizierung, wenn der Anbieter einen vorgibt; leer = Benutzername                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|                   | Transport, Audio verschlüsseln (SRTP)                                  | UDP (Standard) oder TLS: SIP und die Anmeldung über eine verschlüsselte Verbindung (siehe [unten](#encryption-tls-and-srtp)). SRTP "Ein" verschlüsselt das Audio und lehnt Anrufe ohne Verschlüsselung ab; "Aus" akzeptiert SRTP weiterhin, wenn der Anrufer es anbietet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|                   | Eigener SIP-Port                                                       | UDP-Port des Adapters, Standard 5062 (5060 ist oft belegt)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|                   | RTP-Ports                                                              | UDP-Ports für die Sprachübertragung, ein gerader Port pro Anruf (Standard 40000-40019)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|                   | Hinter einem Router (NAT)                                              | Automatisch: Der Adapter registriert sich mit der Adresse, die die FRITZ!Box sieht. Nötig, wenn ein weiterer Router zwischen ioBroker und der FRITZ!Box sitzt; eine Portweiterleitung ist nicht erforderlich                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                   | Testverbindung                                                         | Zeigt die Registrierung der laufenden Instanz an                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
| Audio             | Codecs                                                                 | G.711 A-law (PCMA) und µ-law (PCMU)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
|                   | Ziffern senden als                                                     | SIP INFO (was die FRITZ!Box verwendet) oder RFC-2833-Ereignisse; empfangene Ziffern werden in beiden Varianten erkannt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|                   | Tastentöne im Audio erkennen                                           | Ein (Standard): Tasten, die eine Leitung nur als Töne in der Sprache sendet, werden ebenfalls erkannt (manche Leitungen senden die Tasten eines Mobiltelefons auf diese Weise). Eine Taste, die auch als SIP INFO oder RTP-Event kommt, zählt nur einmal                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|                   | Sprachausgabe                                                          | **ioBroker.voice** (lokal, Piper; dessen Stimme), **ioBroker.sayit** (5.10 oder neuer; Instanz und eine ihrer Stimmen - Google, Amazon Polly, Yandex ..., aufgelistet aus den Einstellungen von sayit; Stimmen mit Schlüssel benötigen ihn dort, die meisten davon sind Online-Dienste), **OpenRouter** (z. B. `heygen/heygen-voice-1-turbo`, der Standard, oder `elevenlabs/eleven-flash-v2.5`) oder **OpenAI oder ein kompatibler Server** (`/v1/audio/speech`), mit Modell und Stimme. Der API-Schlüssel wird verschlüsselt im Adapter gespeichert oder aus dem zentralen Credential-Store von admin 8 bzw. aus den systemweiten KI-Einstellungen von admin (Systemeinstellungen, Reiter KI) übernommen, wenn diese denselben Anbieter verwenden. Die Schaltfläche **Sprachausgabe testen** spricht einen kurzen Text mit den Werten des Formulars und zeigt an, ob Server und Schlüssel funktionieren. Modelle und Stimmen werden vom Anbieter angeboten. Wenn der Server oder sayit ausfällt, spricht die Instanz von ioBroker.voice (Einstellung Ersatz-Sprachausgabe, oder keine). Bei einem Server gelangt der Text jeder gesprochenen Antwort zu diesem Dienst |
|                   | Pfad von ffmpeg                                                        | Nur für MP3, OGG und ähnliche Dateien; leer = das mit dem Adapter mitgelieferte ffmpeg ([ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)); Sprache und WAV benötigen kein ffmpeg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
|                   | Pause nach der Antwort, Pause vor der Bestätigung                      | Millisekunden vor den ersten Worten eines ausgehenden Anrufs (Standard 600) und zwischen dem Tastendruck und der Bestätigung von `ask` (Standard 0), damit das Telefon am Ohr ist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|                   | Testanruf                                                              | Ruft eine Nummer an und spricht einen Text                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| Ausgehende Anrufe | Erlaubte Nummern                                                       | Ein Muster pro Zeile, `*` = beliebige Ziffern (`**6*`, `0171*`). Leer = nur interne Nummern `**…`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|                   | Kontakte                                                               | Name, Nummer, Sprache und "Vor dem Agenten bestätigen" pro Person: `to` übernimmt den Namen, die Nummern sind erlaubt, `call` mit `agent: true` fragt zuerst "1 zum Sprechen, 2 zum Ablehnen", wenn das Kästchen angehakt ist. **Aktiv** schaltet eine Zeile ab: Der Name ist dann unbekannt, und die Nummer benötigt die Erlaubnisliste; **Sprache** Automatisch = die Sprache des Systems                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                   | Klingelzeit, Längstes Gespräch, Anrufe pro Stunde                      | Grenzen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
| Eingehende Anrufe | Regeln                                                                 | Pro Anrufernummer (Muster wie in der Erlaubnisliste, `*` allein = jeder Anrufer): **mit dem Agenten sprechen**, **an die anderen Telefone weitergeben** (der Adapter antwortet "jetzt nicht", die anderen Telefone klingeln weiter) oder **ablehnen**; Sprache und Begrüßung des Gesprächs. Die erste passende Zeile gewinnt. **Aktiv** schaltet eine Zeile ab, ohne sie zu löschen; **Sprache** Automatisch = die Sprache des Kontakts, sonst die des Systems                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|                   | Agenten-PIN                                                            | 4 bis 12 Ziffern, die der Anrufer auf dem Tastenfeld eingibt (mit `#` abschließen oder 4 s warten, `*` beginnt neu), bevor der Agent antwortet oder ein Skript den Anruf übernimmt, weil sich eine Anrufernummer fälschen lässt. Jede Regel fragt danach, sofern nicht ihre Spalte **PIN** ausgeschaltet ist. Drei Versuche pro Anruf; 5 falsche PINs einer Nummer oder 10 aller Anrufer innerhalb einer Stunde sperren weitere PIN-Anrufe für diese Stunde. Leer = keine PIN (das Log warnt beim Start): Der Agent antwortet dann ohne PIN, und eine Regel mit einem Skript und **PIN** lehnt den Anruf ab                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                   | Nummer ohne Regel                                                      | Den anderen Telefonen überlassen (Standard) oder ablehnen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
| Gespräch          | Gesprächspartner                                                       | **KI-Agent** (ioBroker.pi-agent, Standard) oder **Gerätebefehle ohne KI** (ioBroker.smart-text2command, Deutsch und Englisch), siehe [unten](#commands-without-ai-smart-text2command)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                   | KI-Agent                                                               | Die pi-agent-Instanz; jede Anrufernummer hat ihre eigene Unterhaltung (`phone:<number>`, mit dem Geschlecht der Stimme `phone:<number>-female`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|                   | Anweisungen für den Agenten                                            | Wird jedem Telefongespräch hinzugefügt; leer = in kurzen gesprochenen Sätzen antworten; dem Agenten wird immer mitgeteilt, dass er keine Objekt-IDs oder andere technische Namen vorlesen soll                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                          |
|                   | Spracherkennung, Ersatz-Spracherkennung                                | Jeweils eine aus **ioBroker.voice** (lokal), **OpenRouter** (Standardmodell `openai/whisper-large-v3-turbo`, mit dem Schlüssel aus dem Reiter Audio) oder **OpenAI oder ein kompatibler Server** (`/v1/audio/transcriptions`, z. B. speaches) mit eigener Adresse, eigenem Schlüssel und eigenem Modell. Die Ersatzlösung wird verwendet, wenn die erste nicht antwortet oder einen Fehler meldet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                       |
|                   | Pause, die einen Satz beendet, Auflegen nach Stille, Längstes Gespräch | Standardmäßig 700 ms, 20 s und 900 s (das längste Gespräch aus dem Reiter Ausgehende Anrufe gilt nur für Anrufe, die der Adapter selbst tätigt)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|                   | Stimmen pro Sprache                                                    | Die Stimme für jede Sprache bestimmt die Sprache der Antworten (der Agent antwortet in der Sprache des Anrufers). Bei einem Server außerdem ein Modell pro Sprache und das Geschlecht der Stimme, damit der Agent in der passenden Form von sich selbst spricht (russisch „выключила“ bei einer weiblichen Stimme). Eine russische Stimme für ioBroker.voice wird dort als eigene Piper-Stimme (`custom:<name>`) hochgeladen. Eine Ersatzstimme von ioBroker.voice pro Sprache (z. B. eine hochgeladene `custom:ru_RU-irina-medium`) spricht, wenn der Sprachserver ausfällt. Ihre Spalte **Spracherkennung** wählt die Spracherkennung, die diese Sprache am besten versteht – z. B. ioBroker.voice mit Canary für Russisch und den Whisper-Server für Deutsch – mit der oben festgelegten Instanz, dem Server oder dem Modell. Leer = die oben eingestellte Spracherkennung; die oben eingestellte Ersatzstimme wird ebenfalls verwendet.                                                                                                                                                                                                                             |

**Notrufnummern (110, 112, 911 …) werden niemals angerufen**, unabhängig von der Erlaubnisliste.

## Befehle (`sendTo`)

| Befehl        | Nachricht                                                                                                                                                                                                                           | Antwort                                                                                                         |
| ------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `call`        | `{to, text?, file?, voice?, repeat?, ringSec?, startDelayMs?, wait?, agent?, confirm?, agentPin?, agentGreeting?}`                                                                                                                  | `{ok, call, number, result, seconds, agent?}`; nach 15 s `{ok, pending: true, call}`, sofern nicht `wait: true` |
| `ask`         | `{to, text \| file, answers?, repeat?, timeoutSec?, ringSec?, startDelayMs?, confirmText?, confirmDelayMs?, speech?, language?, agent?, agentPin?, agentGreeting?}`; `to` kann eine Liste sein                                      | `{answer, label, text?, number, call, attempts, agent?}` oder `{error, reason: 'NO_ANSWER', attempts}`          |
| `say`         | `{text \| file, call?}`                                                                                                                                                                                                             | `{ok}` beim Sprechen                                                                                            |
| `sendDtmf`    | `{digits, call?}`                                                                                                                                                                                                                   | `{ok}`                                                                                                          |
| `route`       | `{call?, action: 'answer' \| 'play' \| 'digit' \| 'transfer' \| 'agent' \| 'voicemail' \| 'mailbox' \| 'end', text?, file?, stopOnDigit?, timeoutSec?, to?, ringSec?, pin?, callBack?, how?}` - für einen Anruf von `call.incoming` | `{ok}`; `digit`: `{ok, digit}`; `transfer`: `{ok, answered, result}`                                            |
| `hangup`      | `{call?}`                                                                                                                                                                                                                           | `{ok}`                                                                                                          |
| `getCalls`    | `{}`                                                                                                                                                                                                                                | `{calls: [...]}`                                                                                                |
| `getStatus`   | `{}`                                                                                                                                                                                                                                | `{registered, status, …}`                                                                                       |
| `getContacts` | `{}`                                                                                                                                                                                                                                | `{contacts: [{name, language?}]}` (ohne die Nummern)                                                            |
| `help`        | `{}`                                                                                                                                                                                                                                | `{help, commands}`                                                                                              |

`result` ist einer von `answered`, `confirmed`, `busy`, `no-answer`, `rejected`, `cancelled`, `missed` (ein eingehender Anrufer hat zuvor aufgelegt), `failed`. Fehler sind `{error, reason}` mit `NOT_CONNECTED`, `NOT_ALLOWED`, `BAD_REQUEST`, `BUSY`, `NOT_FOUND`, `NO_ANSWER`. Eine Mailbox, die den Anruf annimmt, zählt als `answered` – verwenden Sie `ask`, wenn eine Person die Angabe bestätigen muss.

`file` ist eine http(s)-URL, `iobfile://<instance>/<path>`, eine Data-URL oder Base64. Pfade auf dem Host werden nicht akzeptiert.

`ask` nimmt ebenfalls einen `file` statt des `text`; `confirmText` ist immer ein Text.

`startDelayMs` ist die Pause, nachdem die Person geantwortet hat, einmal pro Anruf und nicht vor Wiederholungen; `confirmDelayMs` ist die Pause zwischen dem Tastendruck und der Bestätigung von `ask` (eine gesprochene Antwort wird sofort bestätigt). Beide Werte sind in Millisekunden, 0 bis 10000, und ersetzen für diesen Anruf die Einstellungen des Reiters Audio. Die Pause zählt nicht für `timeoutSec`, und eine Taste, die während der ersten Pause gedrückt wird, wird akzeptiert.

Mit `speech: true` hört `ask` auch in den Pausen der Nachricht zu und nimmt eine gesprochene Antwort in `language` an: die Wörter einer Beschriftung (`answers: {1: 'ja', 2: 'nein'}`, und die Person sagt „ja, bitte“ → `answer: '1'`) oder Ja/Nein für Beschriftungen, die in einer anderen Sprache Ja oder Nein bedeuten. Ohne `answers` bestätigt ein gesprochenes Ja mit `answer: 'yes'`. `text` ist das, was die Spracherkennung verstanden hat.

Mit `agent: '9'` beendet die Taste 9 das Gespräch nicht: Die Person unterhält sich mit dem KI-Agenten über die Nachricht (siehe das Gespräch unten). Zuerst wird die Agenten-PIN abgefragt (`agentPin: false` überspringt sie – eventuell hat ein anderer den Anruf angenommen), dann folgt die Begrüßung (`agentGreeting` oder die eingebaute). Der Agent kennt die Nachricht, mit der die Person angerufen wurde. `ask` antwortet sofort mit `{answer: '9', label: 'agent', agent: true, …}`; das Ergebnis des Anrufs folgt in `call.result`, wenn das Gespräch endet, was bis zur längsten Gesprächszeit dauern kann.

### Anrufe zum Gespräch mit dem Agenten, Kontakte

Die Tabelle **Kontakte** (Reiter Ausgehende Anrufe) gibt Personen einen Namen: `to: 'Alex'` statt der Nummer (zuerst der genaue Name, dann ein Teil davon; `NOT_FOUND` / `AMBIGUOUS` mit `candidates`). Deren Nummern dürfen auch ohne Eintrag in der Erlaubnisliste angerufen werden, Notrufnummern niemals. Die Sprache der Zeile ist die Sprache der Anrufe an diese Person.

`call` mit `agent: true` ruft jemanden an, um mit dem KI-Agenten zu sprechen – „ruf mich an“ oder ein täglicher Bericht als Auftrag von pi-agent („ruf Alex um 18:00 an und gib einen Bericht über das System“):

- **Vor dem Agenten bestätigen** (Kontrollkästchen des Kontakts, `confirm` in der Nachricht, standardmäßig aktiv): Die Person hört den Text und dann „Drücken Sie 1, um mit dem Assistenten zu sprechen, oder 2, um den Anruf abzulehnen“. 1 startet das Gespräch, 2 verabschiedet sich und legt sofort auf; die Antwort ist die von `ask` (`{answer: '1', agent: true}`, `{answer: '2', label:
  'declined'}` oder ` NO_ANSWER`).
- Ohne diese Option beginnt das Gespräch direkt nach dem Text (`{ok, agent: true, …}`).
- Zuerst wird die Agenten-PIN abgefragt (`agentPin: false` überspringt sie in einem Skript; vom KI-Agenten selbst gesendet, wird sie mit einer Warnung ignoriert – der Agent kann die PIN nicht abschalten); der Agent kennt den Text und den Namen des Kontakts.
- Eine bekannte Person wird mit Namen und Tageszeit begrüßt („Guten Abend, Alex, hier ist ioBroker.“). Der Agent begrüßt mit dem Namen („Alex, was kann ich für Sie tun?“) und spricht die Person ab und zu mit dem Namen an. Ein Anrufer, dessen Nummer in den Kontakten steht, wird ebenfalls mit Namen erkannt – allerdings erst nach der PIN, denn die Nummer allein lässt sich fälschen.

```js
sendTo('sip-phone.0', 'call', {
    to: 'Alex',
    agent: true,
    text: 'Good evening, here is the daily report of ioBroker.',
});
```

## Gespräch mit dem KI-Agenten

Ein Anrufer eines Agenten-Rules hört eine Begrüßung und spricht: Der Adapter wartet auf eine Pause, wandelt die Äußerung in Text um, fragt pi-agent (`sendTo('pi-agent.0', 'ask', {text, conversation: 'phone:<number>', language, instructions})`) und spricht die Antwort. Während der Agent arbeitet, signalisiert alle 2 Sekunden ein leiser Doppelton dem Anrufer, dass die Leitung noch besteht. Das Telefon hört nicht zu, während es spricht, sodass die eigene Stimme nie als die des Anrufers aufgenommen wird – warten Sie, bis die Antwort gesprochen wurde.

- „Tschüss“, „auf Wiederhören“, „bye“, „пока“ … oder 20 Sekunden Stille beenden das Gespräch.
- Wenn der Agent eine Bestätigung anfordert, sagen Sie „ja“/„nein“ oder drücken Sie 1 (ja) oder 2 (nein).
- Was der Agent darf, richtet sich nach den Schreibrechten von pi-agent für die Gespräche dieses Adapters. Halten Sie diese so streng wie bei einem Messenger, denn der Anrufer wird nur anhand der Nummer identifiziert, die die FRITZ!Box anzeigt.
- Ein zweiter Anruf während eines Gesprächs erhält die Antwort „busy“.

### Befehle ohne KI: smart-text2command

Mit **Gesprächspartner** = "Gerätebefehle ohne KI" gehen die Äußerungen des Anrufers an [ioBroker.smart-text2command](https://github.com/oweitman/ioBroker.smart-text2command) (0.0.17 oder neuer) statt an pi-agent. Er läuft lokal und benötigt kein Sprachmodell; Spracherkennung und Sprachausgabe werden trotzdem benötigt.

1. Installieren Sie ihn und warten Sie, bis sein Datenpunkt `info.modelStatus` den Wert `ready` hat.
2. Geben Sie die Geräte und ihre Aktionen im Reiter **Geräte** frei und probieren Sie die Sätze im **Testlabor** aus.
3. Wählen Sie ihn im Reiter **Gespräch** von sip-phone aus.

- Er schaltet, setzt und liest die freigegebenen Geräte: "Schalte die Lampe im Wohnzimmer ein", "Wie warm ist es im Schlafzimmer?". Er führt kein Gespräch, und er kennt die Nachricht eines Alarmanrufs nicht.
- Wenn er nachfragt ("Welchen Raum meinst du?"), genügt eine kurze Antwort. "Nein" oder "Abbrechen" beendet die Frage.
- Er versteht nur Deutsch und Englisch. Bei einem Anruf in einer anderen Sprache sagt das Telefon dies und legt auf.
- Die Agenten-PIN, die Regeln sowie `agent` von `call` und `ask` funktionieren auf die gleiche Weise. Wer durchkommt, darf jede dort freigegebene Aktion ausführen: Lassen Sie die PIN aktiv.

### Beispiel: Wasseralarm mit Bestätigung

```js
on({ id: 'zigbee.0.cellar_leak.detected', val: true, change: 'ne' }, async () => {
    const r = await sendToAsync(
        'sip-phone.0',
        'ask',
        {
            to: ['0171…', '**610'], // one after another until someone confirms
            text: 'Attention! Water alarm in the cellar. Press 1 to confirm the alarm, or 9 for the assistant.',
            answers: { 1: 'confirmed', 9: 'agent' },
            agent: '9', // 9: talk to pi-agent about the alarm (after the agent PIN)
            language: 'en',
            repeat: 3,
            timeoutSec: 45,
        },
        { timeout: 5 * 60_000 },
    );
    if (r.error) {
        sendTo('telegram.0', 'send', { text: `Water alarm: nobody reached (${r.reason})` });
    }
});
```

### Beispiel: einfach etwas sagen

```js
sendTo('sip-phone.0', 'call', { to: '**9', text: 'Dinner is ready!' }); // **9 rings all phones
```

## Anrufbeantworter

Eine Regel mit der Aktion **Anrufbeantworter** (oder "Nummer ohne Regel" = Anrufbeantworter) lässt das Gespräch für die Dauer des Tabs **Anrufbeantworter** klingeln (Standard 20 s). Antwortet zuerst ein anderes Telefon, bricht die FRITZ!Box den Anruf hier ab und nichts geschieht. Andernfalls nimmt der Adapter das Gespräch an:

- **Ansage, Piepton und Aufnahme** (Standard): Die Ansage wird mit der Stimme des Tabs Audio gesprochen (eigener Text, die Ansage der Regel oder die eingebaute), oder aus einer Audiodatei (`0_userdata.0/greeting.mp3` oder eine URL) abgespielt. Die Nachricht endet, wenn der Anrufer auflegt, `#` drückt, 8 s lang schweigt oder nach 120 s.
- **KI-Agent nimmt die Nachricht entgegen**: Ein pi-Agent fragt nach dem Namen, dem Anliegen und einer Rückrufnummer, verabschiedet sich und legt auf (`[[HANGUP]]` am Ende seiner Antwort). Danach erstellt er eine kurze Zusammenfassung. Fremde sprechen ohne PIN mit diesem Agenten, daher braucht er eine **zweite pi-Agent-Instanz ohne jegliche Schreibrechte**; ohne sie wird die Nachricht wie oben aufgezeichnet, und der Agent des Haushalts wird nie verwendet. Ihm wird gesagt, nichts nachzuschlagen und nichts über den Haushalt zu verraten, er kann aber dennoch Datenpunkte lesen. Die eingebaute Ansage teilt mit, dass eine KI antwortet und das Gespräch aufgezeichnet wird: Sagen Sie dies auch in Ihrer eigenen Ansage.

Solange das Gespräch nur klingelt, bleibt die Leitung für Anrufe des Adapters frei: Ein Alarm wird sofort ausgelöst, und das klingelnde Gespräch wird den anderen Telefonen überlassen.

Jede Nachricht wird als WAV-Datei der Instanz gespeichert (`sip-phone.0/voicemail/<date>_<time>_<number>.wav`, Dateien im Admin), mit der Spracherkennung des Tabs Konversation in Text umgewandelt, in `voicemail.messages` aufgelistet und, sofern eingerichtet, mit Text und Aufnahme (MP3) an Telegram gesendet. Ältere Nachrichten jenseits von "Nachrichten behalten" (Standard 50) werden samt ihren Dateien gelöscht. Ein Anrufer, der nichts sagt, hinterlässt keine Nachricht.

**Telefonisch abhören:** Rufen Sie den Adapter von einer Nummer an, deren Regel die Aktion **Mit dem Agenten sprechen** hat (oberhalb einer `*`-Regel des Anrufbeantworters gilt: Die erste passende Regel gewinnt). Nach der PIN sagt die Ansage, wie viele neue Nachrichten vorliegen; Taste **3** spielt sie jederzeit während des Gesprächs ab, die älteste zuerst, mit Anrufer, Datum und Uhrzeit; Taste **9** überspringt den Rest der Ansage und führt direkt zum Agenten (Sprechen nach der Ansage funktioniert ebenfalls ohne Taste).

| Schlüssel | Während oder nach einer Nachricht | Am Ende                    |
| --------- | --------------------------------- | -------------------------- |
| `1`       | wiederholen                       | alte Nachrichten abspielen |
| `2`       | nächste Nachricht                 |                            |
| `5`       | löschen                           |                            |
| `9`       | zurück zum Agenten                | zurück zum Agenten         |

Eine bis zum Ende abgespielte oder mit `2` übersprungene Nachricht gilt als gehört; wird mitten darin aufgelegt, bleibt sie neu. Ohne Taste am Ende verabschiedet sich das Telefon. Nachrichten werden niemals ohne die Agenten-PIN abgespielt, auch wenn die Regel selbst keine verlangt; ohne Agenten-PIN in den Einstellungen wird Taste 3 nicht angeboten.

## Blockly

Die Blöcke des Telefons haben in dem Blockly-Editor eine eigene Kategorie **Telefon** (Skripte, die mit den älteren Blöcken aus der Kategorie SendTo erstellt wurden, funktionieren weiterhin):

- **anrufen** — Nummer oder Kontakt, Text, wie oft er gesprochen wird. Blöcke unter "wenn fertig" laufen nach dem Ende des Gesprächs.
- **anrufen und Taste abfragen** — Nummern oder Kontakte nacheinander (durch Kommas getrennt), Text, Antworten wie `1=confirmed, 2=later`, wie oft der Text gesprochen wird, wie lange auf eine Taste gewartet wird, außerdem eine gesprochene Antwort. Blöcke unter "wenn fertig" laufen mit dem Ergebnis.
- **Tasten senden** und **auflegen** für das laufende Gespräch.
- **Anrufergebnis** — innerhalb von "wenn fertig": die gedrückte Taste, deren Antwort, das Ergebnis (`answered`, `busy` …), Nummer, Dauer, erkannter Text, Versuche oder der Fehler und sein Grund (`NO_ANSWER`, wenn niemand bestätigt hat).

### Sprachmenüs: Eingehende Anrufe, die über ein Skript gesteuert werden

Eine Regel eingehender Anrufe mit der Aktion **Ein Skript entscheidet (Blockly)** übergibt das Gespräch an die Skripte: Es klingelt, der Datenpunkt `call.incoming` benennt es (`{id, number, name, time, script, adapter}`), und ein Skript entscheidet mit dem Befehl `route`. Übernimmt innerhalb von 3 s kein Skript den Anruf, gilt die Standardaktion aus den Einstellungen, damit kein Anruf verloren geht, während die Skripte gestoppt sind. Ein verbundenes Gespräch ohne Befehle wird nach 60 s beendet.

Die Spalte **Skript** der Regel wählt das Skript aus, das den Anruf erhält (Objektbrowser, Ordner `script.js`): Nur der Auslöser dieses Skripts reagiert, daher zeigen die Einstellungen, welches Skript welche Anrufer bedient, und mehrere Skripte können dieselbe Instanz für unterschiedliche Anrufer nutzen. Wird das gewählte Skript gelöscht oder gestoppt, wird eine Warnung protokolliert und die Standardaktion gilt sofort. Ohne Skript reagiert jedes Skript mit dem Auslöser der Instanz.

Die Spalte **PIN** der Regel (standardmäßig aktiviert) schützt das gesamte Menü: Nimmt das Skript den Anruf an, gibt der Anrufer zuerst die Agenten-PIN ein, und der erste Block läuft erst danach weiter. Eine falsche PIN beendet das Gespräch; Agent und Anrufbeantworter fragen innerhalb desselben Gesprächs nicht erneut. Eine Nachricht aufzunehmen (**Anrufbeantworter**) als ersten Block sowie das Beenden des Gesprächs erfordern keine PIN. Soll ein Menü für alle zugänglich sein, schalten Sie die PIN aus - fragen Sie dann in den Blöcken **an den Agenten übergeben** und **Anrufbeantworter abhören** nach der PIN.

Die Blöcke des Teils "Eingehende Anrufe" der Kategorie Telefon:

- **wenn ein Anruf eingeht bei** — der Auslöser, mit der Instanz.
- **Anruf annehmen**, **sagen** einen Text oder eine Datei, **Taste gedrückt, höchstens … s warten** (die Taste oder ein leerer Text). Auf jede Meldung folgt eine kurze Pause (0,8 s). Eine während einer Meldung gedrückte Taste beendet sie, und die restlichen Meldungen des Menüs werden übersprungen, bis der nächste Block **Taste gedrückt** die Taste auswertet (deaktivieren Sie "eine Taste unterbricht", um eine Meldung in jedem Fall vollständig zu sprechen). Schreiben Sie Zahlen als Wörter ("drücken Sie zwei"): Eine Text-zu-Sprache-Engine liest "die 3." sonst als "die dritte".
- **Weiterleiten an** – Das Telefon wählt die Nummer (sie muss in der Erlaubnisliste oder den Kontakten stehen), der Anrufer hört den Freiton, und wenn abgehoben wird, werden beide Anrufe verbunden, bis eine Seite auflegt. Wahr, wenn abgehoben wurde. Ein solcher Anruf zählt auf die Anrufe pro Stunde der Einstellungen.
- **An den Agenten übergeben** (mit oder ohne PIN), **Anrufbeantworter** mit einer eigenen Begrüßung. Mit PIN wird der Anruf abgelehnt, solange auf dem Reiter Eingehende Anrufe keine Agenten-PIN gesetzt ist.
- **Anrufbeantworter abhören** (mit oder ohne PIN): die neuen Nachrichten mit Anrufer und Uhrzeit, 1 wiederholt, 2 die nächste, 3 ruft den Anrufer zurück, 5 löscht, am Ende 1 für die alten Nachrichten; die Stern-Taste führt zurück zum Skript, das nach dem Block weiterläuft. Mit PIN wird nichts abgespielt, solange keine Agenten-PIN gesetzt ist (der Befehl antwortet `NO_PIN`).
- **Zurückrufen** (Taste 3) verbindet den Anrufer mit der Nummer der Nachricht, wie **Weiterleiten an**; wenn diese Seite auflegt, geht es mit den Nachrichten weiter. Es werden die erlaubten Nummern und die Kontakte angerufen, **alle Nummern** (niemals Notrufnummern) nur zusammen mit der PIN, oder **aus**.
- **Anruf beenden**: auflegen, ablehnen, besetzt oder an die anderen Telefone weiterleiten.
- **Anrufer** – Nummer oder Name.

Menüs sind Funktionen von Blockly: Ein Untermenü kehrt zum Hauptmenü zurück, wenn seine Funktion endet, daher braucht "Taste 1 für das Hauptmenü" keine zusätzlichen Blöcke. Beispiel für ein Hauptmenü als Funktion, die sich wiederholt, bis der Anrufer auflegt:

```
when a call comes in at sip-phone.0
    answer the call
    say "Welcome"
    call main menu
    end the call: hang up

to main menu
    repeat while true
        say "For the time press 1, for the weather 2, to hang up the star key"
        set key to (key pressed, wait at most 10 s)
        if key = 1:  say "It is " + time
        else if key = 2:  call weather menu        ← returns here at its end
        else:  break out of the loop
```

Ein vollständiges Menü in Blockly (Deutsch, von ipod86): der Auslöser, das Hauptmenü und die Untermenüs für Wetter, Haus und Anrufbeantworter:

![Sprachmenü in Blockly: Hauptmenü mit Untermenüs für Wetter, Haus und Anrufbeantworter](../../../en/adapterref/iobroker.sip-phone/docs/img/blockly-voice-menu.jpg)

Das Skript, das Blockly daraus erzeugt, zum Kopieren: [docs/examples/voice-menu.js](https://github.com/sadam6752-tech/ioBroker.sip-phone/blob/main/docs/examples/voice-menu.js).

#### Beispiel: Sprachmenü als JavaScript-Skript

Ein kürzeres Menü, von Hand geschrieben mit `sendTo` und dem Befehl `route`. Erstellen Sie das Skript und wählen Sie es dann in der Spalte **Skript** einer Regel mit der Aktion **Ein Skript entscheidet (Blockly)**; diese Regel muss über einer Regel `*` stehen. Passen Sie die Nummern und die Zustände an.

```js
const PHONE = 'sip-phone.0';

// one step of the call; the answer has `error` when the caller hung up or did not pass the PIN
const route = msg => new Promise(resolve => sendTo(PHONE, 'route', msg, { timeout: 3600000 }, resolve));

on({ id: `${PHONE}.call.incoming`, change: 'any', ack: true }, async obj => {
    const incoming = JSON.parse(obj.state.val || '{}');
    // empty, or a call for another script
    if (!incoming.id || (incoming.script && incoming.script !== scriptName)) {
        return;
    }
    const call = incoming.id;
    const say = text => route({ call, action: 'play', language: 'en', text });

    // asks for the PIN first when it is on in the rule
    if ((await route({ call, action: 'answer' })).error) {
        return;
    }
    await say('Welcome to ioBroker.');

    for (let round = 0; round < 5; round++) {
        await say('For the time press one. For the temperature outside press two.');
        await say('To be put through press three. For the assistant press nine. To hang up press the star key.');
        const { digit, error } = await route({ call, action: 'digit', timeoutSec: 10 });
        if (error) {
            return; // the caller hung up
        }
        if (digit === '1') {
            await say(`It is ${formatDate(new Date(), 'hh:mm')}.`);
        } else if (digit === '2') {
            const state = await getStateAsync('0_userdata.0.outside.temperature');
            await say(`It is ${Math.round(state.val)} degrees outside.`);
        } else if (digit === '3') {
            // the number must be in the allow list or the contacts
            const { answered } = await route({ call, action: 'transfer', to: '**611', ringSec: 20 });
            if (answered) {
                return; // both calls end together
            }
            await say('Nobody answered.');
        } else if (digit === '9') {
            await route({ call, action: 'agent' }); // asks for the PIN, unless it was typed in this call already
            return;
        } else if (digit === '*') {
            break;
        }
    }
    await say('Goodbye.');
    await route({ call, action: 'end' });
});
```

## Staaten

| Zustand                                                                                 | Bedeutung                                                                                                    |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `info.connection`                                                                       | `true` während der Registrierung                                                                             |
| `info.status`, `info.lastError`                                                         | Registrierungsstatus und letzter Fehler                                                                      |
| `call.state`                                                                            | `idle`, `dialing`, `ringing`, `connected`, `ended`                                                           |
| `call.direction`                                                                        | `out` oder `in`                                                                                              |
| `call.number`, `call.name`, `call.id`, `call.startedAt`, `call.duration`, `call.result` | Der aktuelle oder letzte Anruf                                                                               |
| `call.dtmf`                                                                             | Im aktuellen Anruf empfangene Ziffern                                                                        |
| `call.incoming`                                                                         | Ein an die Skripte übergebener Anruf (Regelaktion "Ein Skript entscheidet"), JSON                            |
| `call.heard`, `call.answer`                                                             | In einem Gespräch: die letzten Worte des Anrufers und die letzte Antwort des Agenten                         |
| `call.dial` (beschreibbar)                                                              | Schreiben Sie eine Nummer, um sie anzurufen; ein kurz zuvor in `call.say` geschriebener Text wird gesprochen |
| `call.say`, `call.play` (beschreibbar)                                                  | Text oder Audio-URL: wird in den laufenden Anruf gesprochen oder für den nächsten `call.dial` gespeichert    |
| `call.sendDtmf` (beschreibbar)                                                          | Zu sendende Ziffern                                                                                          |
| `call.hangup` (beschreibbar)                                                            | Beendet den Anruf                                                                                            |
| `history.lastCalls`                                                                     | Die letzten 20 Anrufe als JSON                                                                               |
| `voicemail.messages`                                                                    | Nachrichten des Anrufbeantworters als JSON, neueste zuerst: Zeit, Nummer, Text, Datei …                      |
| `voicemail.last`, `voicemail.unread`                                                    | Hinweis und Text der letzten Nachricht, Anzahl neuer Nachrichten                                             |
| `voicemail.markRead` (Schaltfläche), `voicemail.delete` (beschreibbar)                  | Markiert alle Nachrichten als gehört; löscht eine Nachricht (ihre `id`) oder `all`                           |

## Netzwerk

Der Adapter verwendet einen UDP-Port für SIP (Standard 5062) und einen UDP-Port pro Anruf aus dem RTP-Bereich. Hinter einem zweiten Router (z. B. einem UniFi-Gateway vor der FRITZ!Box) funktioniert er ohne Portweiterleitung: Er registriert sich mit der Adresse, die die FRITZ!Box sieht, hält diese Zuordnung alle 15 Sekunden offen und sendet Sprache vorrangig. SIP-Pakete von anderen Adressen als dem Registrar werden ignoriert.

## Online-SIP-Anbieter

Anstatt der FRITZ!Box kann sich der Adapter direkt bei einem Online-SIP-Anbieter registrieren: Geben Sie die **SIP-Domain** des Kontos ein. Der Registrar kann leer bleiben: Die Server werden über DNS SRV (`_sip._udp.<domain>`) gefunden, und SIP von jedem dieser Server wird akzeptiert, ebenso von den Servern der SIP-Domain, wenn ein Registrar (Proxy) eingetragen ist. Die Route-Menge des Anbieters (Record-Route) wird für ACK, BYE und INFO beibehalten. Die kürzeste Registrierungsdauer, die der Anbieter verlangt (423 Interval Too Brief), wird verwendet. Schlägt die Registrierung fehl, werden die Server erneut gesucht, sodass eine neue Adresse des Anbieters ohne Neustart gefunden wird. Beim Start und Stopp meldet sich nur dieses Telefon ab; die anderen Geräte des Kontos bleiben angemeldet.

| Anbieter                             | Registrar       | SIP-Domain         | Benutzername        | Passwort                                     |
| ------------------------------------ | --------------- | ------------------ | ------------------- | -------------------------------------------- |
| Deutsche Telekom (eigener Anschluss) | leer            | `tel.t-online.de`  | die Nummer, `+49…`  | leer: der Anschluss selbst ist die Anmeldung |
| Linphone (kostenlos, nur SIP)        | leer            | `sip.linphone.org` | der Name des Kontos | das Passwort des Kontos                      |
| dus.net                              | `proxy.dus.net` | `dus.net`          | das Konto, `000…`   | das Passwort des Kontos                      |

Bei der Telekom registriert sich der Adapter zusätzlich zur FRITZ!Box, und eingehende Anrufe können beiden angeboten werden. Lassen Sie die Regel für unbekannte Nummern auf "an die anderen Telefone weiterleiten", damit die FRITZ!Box weiterklingelt. Die Telekom kann einen Anruf an dasselbe Konto mehrfach anbieten (ein INVITE pro Registrierung, z. B. nach einem Neustart, während eine ältere Registrierung noch gültig ist): Der Adapter nimmt den ersten an und lehnt die anderen mit 482 ab, damit der Anruf nicht als "anderweitig angenommen" beendet wird. Schlüssel werden anhand des Nutzlasttyps aus dem SDP einer der beiden Seiten übernommen.

## Verschlüsselung (TLS und SRTP)

Mit dem Transport **TLS** hält der Adapter eine verschlüsselte Verbindung zum Server (SIP über TLS, Port 5061): Die Anmeldung, die Nummern und der Verbindungsaufbau sind verschlüsselt, und das Zertifikat des Servers wird geprüft. Der Server wird über DNS SRV (`_sips._tcp.<domain>`) gefunden oder als Registrar eingetragen. **SRTP** verschlüsselt das Audio (AES-128 im Counter-Modus, HMAC-SHA1, Schlüssel im SDP wie in RFC 4568); verwenden Sie es nur zusammen mit TLS, sonst wären die Schlüssel im Klartext übertragen.

| Anbieter | Registrar        | Hafen | Transport | SRTP |
| -------- | ---------------- | ----- | --------- | ---- |
| dus.net  | `secure.dus.net` | 5061  | TLS       | An   |

Die FRITZ!Box spricht mit ihren IP-Telefonen nur UDP: Belassen Sie es bei UDP ohne SRTP.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.2.2 (2026-12-26)

- (@Brainbug01) Keys of a mobile phone that arrive only as tones in the voice are recognized, e.g. for a PIN; can be switched off on the tab Audio

### 0.2.1 (2026-12-26)

- (@sadam6752-tech) Voice menus: the column PIN of a rule with a script is no longer ignored, the PIN is asked before the menu; for a menu that everybody may use, switch it off in the rule
- (@ipod86, @sadam6752-tech) README: a complete voice menu in Blockly and as a script

### 0.2.0 (2026-12-26)

- (@ipod86) Online SIP providers: SIP domain and authentication name, servers from DNS SRV, registration time of the provider; Record-Route; a call offered twice to the same account and keys of the Telekom; tested with the Telekom, Linphone and dus.net
- (@ipod86) Encryption: SIP over TLS and the audio over SRTP; tested with dus.net
- (@ipod86) Voice menus: incoming calls routed by a script, putting through, listening to the answering machine; own Blockly category Phone; a call rings at least 1 s before a script answers it (Telekom)
- (@sadam6752-tech) Rules for incoming calls and contacts can be switched off with a checkbox, the language is chosen from a list

### 0.1.9 (2026-12-24)

- (@ipod86) Answering machine: answers after a ring time, greeting or AI agent, recording with text, list in states, notice to Telegram
- (@sadam6752-tech) Answering machine: listen to the messages by phone with key 3 after the PIN

### 0.1.8 (2026-12-23)

- (@sadam6752-tech) Phone conversations without AI: commands for devices through ioBroker.smart-text2command (German and English)

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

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