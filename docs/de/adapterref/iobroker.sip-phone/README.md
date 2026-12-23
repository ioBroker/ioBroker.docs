---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sip-phone/README.md
title: ioBroker.sip-phone
hash: xvp2DssMIbDG1I7dWnnX4r7jHrDdqMXNzoQCsyqEAjE=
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
- sendet Ziffern während eines Anrufs (z. B. um eine Tür an einer Sprechanlage zu öffnen);
- beschreibt sich selbst gegenüber KI-Agenten (`help`) und nimmt an den gemeinsamen `phone.*`-Befehlen von ioBroker.assistant teil.

## Einrichtung in der FRITZ!Box

1. **Telefonie › Telefoniegeräte › Neues Gerät einrichten › Telefon › LAN/WLAN (IP-Telefon)**.
2. Vergeben Sie einen Namen (z. B. "ioBroker"), einen Benutzernamen und ein Passwort.
3. Wählen Sie die ausgehende Rufnummer. Wählen Sie für eingehende Anrufe die Rufnummern, bei denen es klingeln soll; ein interner Telefonanschluss erreicht es über seine interne Nummer (in der Liste der Telefoniegeräte angezeigt, z. B. `**621`).
4. Empfohlen: Richten Sie eine **Rufsperre** für kostenpflichtige und ausländische Nummern für dieses Gerät ein.
5. Lassen Sie "Anmeldung aus dem Internet erlauben" **ausgeschaltet**.

## Einstellungen

| Tab               | Einstellung                                                            | Bedeutung                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| ----------------- | ---------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Verbindung        | Registrar                                                              | Adresse der FRITZ!Box (eine IP-Adresse ist sicherer als `fritz.box`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                        |
|                   | Benutzername, Passwort                                                 | Das IP-Telefon der FRITZ!Box; das Passwort wird verschlüsselt gespeichert                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                   | Eigener SIP-Port                                                       | UDP-Port des Adapters, Standard 5062 (5060 ist oft belegt)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
|                   | RTP-Ports                                                              | UDP-Ports für die Sprachübertragung, ein gerader Port pro Anruf (Standard 40000-40019)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                   | Hinter einem Router (NAT)                                              | Automatisch: Der Adapter registriert sich mit der Adresse, die die FRITZ!Box sieht. Nötig, wenn ein weiterer Router zwischen ioBroker und der FRITZ!Box sitzt; eine Portweiterleitung ist nicht erforderlich                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|                   | Testverbindung                                                         | Zeigt die Registrierung der laufenden Instanz an                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                            |
| Audio             | Codecs                                                                 | G.711 A-law (PCMA) und µ-law (PCMU)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
|                   | Ziffern senden als                                                     | SIP INFO (was die FRITZ!Box verwendet) oder RFC-2833-Ereignisse; empfangene Ziffern werden in beiden Varianten erkannt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                   | Sprachausgabe                                                          | **ioBroker.voice** (lokal, Piper; dessen Stimme), **OpenRouter** (z. B. `heygen/heygen-voice-1-turbo`, der Standard, oder `elevenlabs/eleven-flash-v2.5`) oder **OpenAI oder ein kompatibler Server** (`/v1/audio/speech`), mit Modell und Stimme. Der API-Schlüssel wird verschlüsselt im Adapter gespeichert oder aus dem zentralen Credential-Store von Admin 8 bzw. aus den systemweiten KI-Einstellungen von Admin (Systemeinstellungen, Reiter KI) übernommen, sofern diese denselben Anbieter verwenden. Die Schaltfläche **Sprachausgabe testen** spricht einen kurzen Text mit den Werten des Formulars und zeigt, ob Server und Schlüssel funktionieren. Modelle und Stimmen werden vom Anbieter angeboten. Wenn der Server ausfällt, spricht die ioBroker.voice-Instanz (Einstellung Ersatz-Sprachausgabe oder keine). Bei einem Server gelangt der Text jeder gesprochenen Antwort zu diesem Dienst                             |
|                   | Pfad von ffmpeg                                                        | Nur für MP3, OGG und ähnliche Dateien; leer = das mit dem Adapter mitgelieferte ffmpeg ([ffmpeg-static](https://github.com/eugeneware/ffmpeg-static)); Sprache und WAV benötigen kein ffmpeg                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                |
|                   | Testanruf                                                              | Ruft eine Nummer an und spricht einen Text                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| Ausgehende Anrufe | Erlaubte Nummern                                                       | Ein Muster pro Zeile, `*` = beliebige Ziffern (`**6*`, `0171*`). Leer = nur interne Nummern `**…`                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|                   | Kontakte                                                               | Name, Nummer, Sprache und "Vor dem Agenten bestätigen" pro Person: `to` übernimmt den Namen, die Nummern sind erlaubt; `call` fragt mit `agent: true` zuerst "1 zum Sprechen, 2 zum Ablehnen", wenn das Kästchen angehakt ist                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                               |
|                   | Klingelzeit, Längstes Gespräch, Anrufe pro Stunde                      | Grenzen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| Eingehende Anrufe | Regeln                                                                 | Pro Anrufernummer (Muster wie in der Erlaubnisliste, `*` allein = jeder Anrufer): **mit dem Agenten sprechen**, **den anderen Telefonen überlassen** (der Adapter antwortet "jetzt nicht", die anderen Telefone klingeln weiter) oder **ablehnen**; Sprache und Begrüßung des Gesprächs. Die erste passende Zeile gewinnt                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
|                   | Agenten-PIN                                                            | 4 bis 12 Ziffern, die der Anrufer auf dem Tastenfeld eingibt (mit `#` beenden oder 4 s warten, `*` startet erneut), bevor der Agent antwortet, da eine Anrufernummer gefälscht werden kann. Jede Regel verlangt sie, außer wenn ihre Spalte **PIN** ausgeschaltet ist. Drei Versuche pro Anruf; 5 falsche PINs einer Nummer oder 10 von allen Anrufern innerhalb einer Stunde sperren weitere PIN-Anrufe für diese Stunde. Leer = keine PIN (das Log warnt beim Start)                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
|                   | Nummer ohne Regel                                                      | Den anderen Telefonen überlassen (Standard) oder ablehnen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                   |
| Gespräch          | KI-Agent                                                               | Die pi-agent-Instanz; jede Anrufernummer hat ihre eigene Unterhaltung (`phone:<number>`, mit dem Geschlecht der Stimme `phone:<number>-female`)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                   | Anweisungen für den Agenten                                            | Wird jedem Telefongespräch hinzugefügt; leer = in kurzen gesprochenen Sätzen antworten; dem Agenten wird immer mitgeteilt, dass er keine Objekt-IDs oder andere technische Namen vorlesen soll                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
|                   | Spracherkennung, Ersatz-Spracherkennung                                | Jeweils eine aus **ioBroker.voice** (lokal), **OpenRouter** (Standardmodell `openai/whisper-large-v3-turbo`, mit dem Schlüssel aus dem Reiter Audio) oder **OpenAI oder ein kompatibler Server** (`/v1/audio/transcriptions`, z. B. speaches) mit eigener Adresse, eigenem Schlüssel und eigenem Modell. Die Ersatzlösung wird verwendet, wenn die erste nicht antwortet oder einen Fehler meldet                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
|                   | Pause, die einen Satz beendet, Auflegen nach Stille, Längstes Gespräch | Standardmäßig 700 ms, 20 s und 900 s (das längste Gespräch aus dem Reiter Ausgehende Anrufe gilt nur für Anrufe, die der Adapter selbst tätigt)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                             |
|                   | Stimmen pro Sprache                                                    | Die Stimme für jede Sprache bestimmt die Sprache der Antworten (der Agent antwortet in der Sprache des Anrufers). Bei einem Server außerdem ein Modell pro Sprache und das Geschlecht der Stimme, damit der Agent in der passenden Form von sich selbst spricht (russisch „выключила“ bei einer weiblichen Stimme). Eine russische Stimme für ioBroker.voice wird dort als eigene Piper-Stimme (`custom:<name>`) hochgeladen. Eine Ersatzstimme von ioBroker.voice pro Sprache (z. B. eine hochgeladene `custom:ru_RU-irina-medium`) spricht, wenn der Sprachserver ausfällt. Ihre Spalte **Spracherkennung** wählt die Spracherkennung, die diese Sprache am besten versteht – z. B. ioBroker.voice mit Canary für Russisch und den Whisper-Server für Deutsch – mit der oben festgelegten Instanz, dem Server oder dem Modell. Leer = die oben eingestellte Spracherkennung; die oben eingestellte Ersatzstimme wird ebenfalls verwendet. |

**Notrufnummern (110, 112, 911 …) werden niemals angerufen**, unabhängig von der Erlaubnisliste.

## Befehle (`sendTo`)

| Befehl        | Nachricht                                                                                                                                    | Antwort                                                                                                         |
| ------------- | -------------------------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------- |
| `call`        | `{to, text?, file?, voice?, repeat?, ringSec?, wait?, agent?, confirm?, agentPin?, agentGreeting?}`                                          | `{ok, call, number, result, seconds, agent?}`; nach 15 s `{ok, pending: true, call}`, sofern nicht `wait: true` |
| `ask`         | `{to, text, answers?, repeat?, timeoutSec?, confirmText?, speech?, language?, agent?, agentPin?, agentGreeting?}`; `to` kann eine Liste sein | `{answer, label, text?, number, call, attempts, agent?}` oder `{error, reason: 'NO_ANSWER', attempts}`          |
| `say`         | `{text \| file, call?}`                                                                                                                      | `{ok}` beim Sprechen                                                                                            |
| `sendDtmf`    | `{digits, call?}`                                                                                                                            | `{ok}`                                                                                                          |
| `hangup`      | `{call?}`                                                                                                                                    | `{ok}`                                                                                                          |
| `getCalls`    | `{}`                                                                                                                                         | `{calls: [...]}`                                                                                                |
| `getStatus`   | `{}`                                                                                                                                         | `{registered, status, …}`                                                                                       |
| `getContacts` | `{}`                                                                                                                                         | `{contacts: [{name, language?}]}` (ohne die Nummern)                                                            |
| `help`        | `{}`                                                                                                                                         | `{help, commands}`                                                                                              |

`result` ist einer von `answered`, `confirmed`, `busy`, `no-answer`, `rejected`, `cancelled`, `missed` (ein eingehender Anrufer hat zuvor aufgelegt), `failed`. Fehler sind `{error, reason}` mit `NOT_CONNECTED`, `NOT_ALLOWED`, `BAD_REQUEST`, `BUSY`, `NOT_FOUND`, `NO_ANSWER`. Eine Mailbox, die den Anruf annimmt, zählt als `answered` – verwenden Sie `ask`, wenn eine Person die Angabe bestätigen muss.

`file` ist eine http(s)-URL, `iobfile://<instance>/<path>`, eine Data-URL oder Base64. Pfade auf dem Host werden nicht akzeptiert.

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

## Staaten

| Zustand                                                                                 | Bedeutung                                                                                                    |
| --------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `info.connection`                                                                       | `true` während der Registrierung                                                                             |
| `info.status`, `info.lastError`                                                         | Registrierungsstatus und letzter Fehler                                                                      |
| `call.state`                                                                            | `idle`, `dialing`, `ringing`, `connected`, `ended`                                                           |
| `call.direction`                                                                        | `out` oder `in`                                                                                              |
| `call.number`, `call.name`, `call.id`, `call.startedAt`, `call.duration`, `call.result` | Der aktuelle oder letzte Anruf                                                                               |
| `call.dtmf`                                                                             | Im aktuellen Anruf empfangene Ziffern                                                                        |
| `call.heard`, `call.answer`                                                             | In einem Gespräch: die letzten Worte des Anrufers und die letzte Antwort des Agenten                         |
| `call.dial` (beschreibbar)                                                              | Schreiben Sie eine Nummer, um sie anzurufen; ein kurz zuvor in `call.say` geschriebener Text wird gesprochen |
| `call.say`, `call.play` (beschreibbar)                                                  | Text oder Audio-URL: wird in den laufenden Anruf gesprochen oder für den nächsten `call.dial` gespeichert    |
| `call.sendDtmf` (beschreibbar)                                                          | Zu sendende Ziffern                                                                                          |
| `call.hangup` (beschreibbar)                                                            | Beendet den Anruf                                                                                            |
| `history.lastCalls`                                                                     | Die letzten 20 Anrufe als JSON                                                                               |

## Netzwerk

Der Adapter verwendet einen UDP-Port für SIP (Standard 5062) und einen UDP-Port pro Anruf aus dem RTP-Bereich. Hinter einem zweiten Router (z. B. einem UniFi-Gateway vor der FRITZ!Box) funktioniert er ohne Portweiterleitung: Er registriert sich mit der Adresse, die die FRITZ!Box sieht, hält diese Zuordnung alle 15 Sekunden offen und sendet Sprache vorrangig. SIP-Pakete von anderen Adressen als dem Registrar werden ignoriert.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 0.1.5 (2026-12-19)

- (@sadam6752-tech) Speech recognition per language in the table "Voices per language": e.g. Canary of ioBroker.voice for Russian, Whisper for German; the language of the call chooses

### 0.1.4 (2026-12-16)

- (@sadam6752-tech) The digits of the agent PIN stay out of `call.dtmf` also right before the prompt and after the last try
- (@sadam6752-tech) Every audio source is limited to 20 MB: also `iobfile://`, data URL and base64; a download stops at the limit
- (@sadam6752-tech) Needs admin 8 (the central credential store of the settings)
- (@sadam6752-tech) README and the help for AI agents in English only

### 0.1.3 (2026-12-15)

- (@sadam6752-tech) The digits of the agent PIN (wrong tries too) no longer appear in `call.dtmf`
- (@sadam6752-tech) Connection type `cloud`: speech output and recognition can use OpenRouter or OpenAI (optional)
- (@sadam6752-tech) A second call can no longer start while the speech of the first one is made
- (@sadam6752-tech) A failed start (registrar name not found, no route at boot, port in use) is tried again every minute
- (@sadam6752-tech) Stop time 4 s, so hang-up and de-registration finish; `info.connection` is set to false on stop
- (@sadam6752-tech) The speech test of the settings answers only admin and sends a stored key only to the saved server address
- (@sadam6752-tech) README examples in English

### 0.1.2 (2026-12-13)

- (@sadam6752-tech) The last labels that were still in English are translated
- (@sadam6752-tech) Background tasks (hang up, registration retry) log their errors

### 0.1.1 (2026-12-12)

- (@sadam6752-tech) `ask` can hand the call over to the AI agent: with `agent: '9'` the key 9 starts a conversation about the message (after the agent PIN)
- (@sadam6752-tech) `call` with `agent: true` calls someone to talk with the agent, with "1 to talk, 2 to decline" first or at once
- (@sadam6752-tech) Contacts: people are called by name (`to: 'Alex'`), their numbers are allowed; new command `getContacts`
- (@sadam6752-tech) The agent greets and addresses a person of the contacts by name, also in incoming calls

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