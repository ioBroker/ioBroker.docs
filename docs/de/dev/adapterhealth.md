---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/dev/adapterhealth.md
title: Die Nachricht getHealth für den Systemzustand
lastChanged: 17.12.2026
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
hash: y+nCucEx/sxfoHl7p3HyzWwGbOmiB8JguNqcceGPwWs=
---
# Die Nachricht `getHealth`: was nur der Adapter weiß

Die Seite „System health“ von Admin (Menüpunkt „Gesundheit“, die Katze Mio) prüft das ganze System: Hosts, die nicht
laufen, Instanzen, die stehen, Geräte ohne Verbindung, Objekte, die ins Leere zeigen, zu alte Backups. Das alles sieht
Admin von außen, in den Objekten und Zuständen.

Manches weiß nur der Adapter: dass seine Lizenz in einer Woche abläuft, dass die Cloud seine Anmeldung nicht mehr
annimmt, dass ein Skript wegen Fehlern angehalten wurde, dass ein Gerät ein Firmware-Update braucht. Dafür meldet der
Adapter `common.supportedMessages.health` an und beantwortet die Nachricht `getHealth` mit einer Liste von Befunden.
Admin zeigt sie auf der Seite „System health“, zählt sie in die Bewertung und meldet einen Fehler als
ioBroker-Benachrichtigung, genau wie seine eigenen Befunde.

## Was in den Systemzustand gehört

Der Systemzustand beantwortet eine Frage: Arbeitet ioBroker so, wie er soll, und wenn nicht, was muss der Benutzer tun?
Er ist kein zweiter Weg, zu melden, was im Haus geschieht. Was ein Gerät im Haus misst oder meldet, kommt in
Datenpunkte, und der Benutzer entscheidet mit Skripten, Szenen und Benachrichtigungs-Adaptern, wer davon erfährt und
wie.

Ein Befund gehört in den Systemzustand, wenn all das zutrifft:

1. **Es geht um die Installation:** den Adapter, seine Konfiguration, sein Konto oder seine Lizenz, seine Verbindung zu
   einem Dienst oder einem Gerät, oder ein Gerät als Teil der Installation (nicht erreichbar, nicht unterstützt, seine
   Firmware). Nicht darum, was das Gerät über das Haus meldet.
2. **Jemand muss etwas tun,** in ioBroker, am Gerät oder beim Anbieter, und die Meldung sagt, was. Was der Adapter
   innerhalb von Minuten selbst behebt, z. B. mit einer neuen Verbindung, ist kein Befund. Klappt es danach immer noch
   nicht, ist es einer.
3. **Es dauert an:** ein Zustand, kein Ereignis (siehe die Regeln unten).
4. **Eine Stunde später reicht.** Admin fragt in der Voreinstellung einmal pro Stunde. Was innerhalb von Minuten eine
   Reaktion braucht (Wasser, Rauch, ein Einbrecher), ist ein Alarm: ein Datenpunkt, auf den die Automatisierung des
   Benutzers reagiert, nie nur ein Befund.
5. **Admin sieht es nicht selbst** in den Datenpunkten (siehe die Regeln unten).

Faustregel: Würde sich der Benutzer dafür in einem Skript eine Benachrichtigung bauen, geht es um das Haus, und es
gehört nicht hierher. Würde er sonst im Forum fragen, warum etwas nicht funktioniert, gehört es hierher.

| Situation                                                                                                              | In den Systemzustand?                                                                                                                                      |
|------------------------------------------------------------------------------------------------------------------------|------------------------------------------------------------------------------------------------------------------------------------------------------------|
| Dem Drucker (Adapter ipp) geht das Papier oder der Toner aus                                                           | Nein: Datenpunkte des Geräts, z. B. der Füllstand des Toners, für Skripte und Benachrichtigungen.                                                         |
| Ein Wassermelder erkennt Wasser                                                                                        | Nein: ein Alarm. Der Adapter setzt den Datenpunkt sofort (z. B. Rolle `sensor.alarm.flood`), die Automatisierung des Benutzers reagiert darauf.           |
| Die Batterie des Wassermelders ist leer, oder er hat sich seit einem Tag nicht gemeldet                                | Ja, aber das findet Admin selbst, wenn der Adapter die Datenpunkte für Batterie und Erreichbarkeit mit ihren Rollen schreibt. Dann kein eigener Befund.   |
| Die Waschmaschine ist fertig, und die Wäsche liegt zu lange darin                                                      | Nein: was im Haus geschieht, für Skripte und Benachrichtigungen.                                                                                           |
| Der Adapter (z. B. shelly) hat ein neues Gerät gefunden                                                                | Nein: Es erscheint in den Objekten oder im Geräte-Manager.                                                                                                 |
| Ein Gerät meldet sich beim Adapter, aber der Adapter kann es nicht nutzen (unbekanntes Modell, Firmware, die er nicht kennt) | Ja: `info` oder `warning` in `devices`, mit dem, was zu tun ist (Adapter oder Firmware aktualisieren, das Modell melden).                             |
| Die Cloud nimmt die Anmeldung nicht mehr an                                                                            | Ja: `error` in `running`.                                                                                                                                  |
| Die Lizenz oder das Abo endet in zwei Wochen                                                                           | Ja: `warning`, ein `error`, sobald sie abgelaufen ist.                                                                                                     |
| Der Anbieter lehnt Anfragen bis morgen ab, weil das Tageslimit verbraucht ist                                          | Ja: `warning` in `running`, z. B. mit dem Rat, seltener abzufragen.                                                                                        |
| Eine Anfrage ist einmal fehlgeschlagen und hat beim nächsten Versuch geklappt                                          | Nein: das Log.                                                                                                                                             |
| Für ein Gerät gibt es ein Firmware-Update                                                                              | `info` in `devices`; `warning` in `security`, wenn es eine bekannte Sicherheitslücke schließt.                                                            |
| Die Konfiguration kann nicht funktionieren: Ein Pflichtfeld ist leer, ein eingetragenes Gerät gibt es nicht            | Ja: `error` oder `warning` in `config`.                                                                                                                    |
| Objekte von Geräten, die der Adapter nicht mehr kennt                                                                  | Ja: `info` in `tidy`, mit einem Link dorthin, wo sie gelöscht werden.                                                                                      |
| Ein Gerät, das der Benutzer in den Einstellungen des Adapters abgeschaltet hat                                         | Nein: Das weiß der Benutzer.                                                                                                                               |

## io-package.json

```json
"common": {
    "supportedMessages": {
        "health": true
    }
}
```

Gibt es `common.supportedMessages` noch nicht, bleiben `messagebox`, `getHistory` und `supportStopInstance` stehen und
ihre Einträge kommen dazu, wie bei [der Nachricht help](/docs/dev/adapterhelp.md) beschrieben.

!> Sobald `common.supportedMessages` ein Objekt ist, ignoriert der js-controller `common.messagebox`. Er legt das
Nachrichtenfach der Instanz an, wenn mindestens ein Eintrag von `supportedMessages` nicht `false` ist.

Die Nachricht geht von Admin direkt an die Instanz, der js-controller tut damit nichts. Das Schema der
`io-package.json` und die Typings (`ioBroker.HealthRequest`, `ioBroker.HealthFinding`, `ioBroker.HealthAnswer`) kennen
`supportedMessages.health` ab der Version des js-controllers nach 8.0.2, Admin fragt ab der Version nach 8.3.30. Mit
älteren `@iobroker/types` die Typen nach der Beschreibung unten selbst deklarieren.

## Wann Admin fragt

Admin fragt bei seiner gründlichen Prüfung: jede Stunde (Voreinstellung), wenn die Seite „System health“ geöffnet wird
und die letzte Prüfung älter als 5 Minuten ist, bei „Erneut prüfen“ und nach einer Reparatur.

- Nur Instanzen, die aktiviert sind und laufen (`system.adapter.<instanz>.alive` ist `true`). Eine Instanz, die nicht
  läuft, wird nicht gefragt: Das meldet der Systemzustand selbst.
- Die Nachricht ist `{ lang }`, die Sprache des Systems (`ioBroker.HealthRequest`).
- Die Antwort muss innerhalb von **10 Sekunden** kommen. Sonst steht die Instanz als „keine Antwort“ in der Liste, ohne
  Befunde.
- Unter „Was Mio prüft“ bekommt jeder Adapter, der Befunde meldet, einen Schalter, und einen Schalter je Art von Befund,
  die er gemeldet hat. Ein dort abgeschalteter Adapter wird nicht mehr gefragt.

## Die Antwort

Eine Liste von Befunden oder `{ findings: [...] }`. Ist alles in Ordnung: eine leere Liste.

```ts
interface HealthFinding {
    check: string;
    severity: 'error' | 'warning' | 'info';
    lens?: 'running' | 'config' | 'devices' | 'security' | 'recovery' | 'tidy';
    subject?: string;
    title: ioBroker.StringOrTranslated;
    message: ioBroker.StringOrTranslated;
    link?: string;
}
```

| Feld       | Bedeutung                                                                                                                                                                                                                                                    |
|------------|--------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------|
| `check`    | Die Art des Befunds, z. B. `licenseExpires`: Buchstaben, Ziffern, `_` und `-`, höchstens 64 Zeichen. Befunde einer Art stehen zusammen unter einem `title`, auch die von zwei Instanzen desselben Adapters.                                                  |
| `severity` | `error`: etwas funktioniert nicht. `warning`: es wird bald nicht mehr funktionieren oder funktioniert schlecht. `info`: gut zu wissen. Alles andere zählt als `warning`.                                                                                    |
| `lens`     | Der Bereich der Bewertung: `running` (Betrieb), `config` (Konfiguration), `devices` (Geräte), `security` (Sicherheit), `recovery` (Backup), `tidy` (Ordnung). `config`, wenn nicht gesetzt oder unbekannt.                                                 |
| `subject`  | Worum es geht, z. B. `script.js.Heating` oder der Name eines Geräts; ohne Angabe die Instanz. Zwei Befunde einer Art brauchen verschiedene `subject`, sonst wird nur der erste gezeigt. Höchstens 200 Zeichen.                                              |
| `title`    | Die Überschrift aller Befunde dieser Art, z. B. „Lizenzen, die bald ablaufen“. Höchstens 120 Zeichen.                                                                                                                                                       |
| `message`  | Was nicht stimmt, z. B. „Die Lizenz läuft am 3. Januar ab“. Höchstens 500 Zeichen.                                                                                                                                                                          |
| `link`     | Wo es behoben wird: mit `#` am Anfang eine Route in Admin (z. B. `#tab-javascript/script.js.Heating`), sonst eine `http://`- oder `https://`-Adresse. Ohne Angabe oder mit etwas anderem: die Einstellungen der Instanz (`#tab-instances/config/system.adapter.<instanz>`). |

Admin nimmt höchstens **20** Befunde einer Instanz und kürzt zu lange Texte: Die Bewertung darf nicht davon abhängen,
wie viel ein Adapter meldet. Ein Befund ohne `check`, `title` oder `message` fällt weg. Eine Antwort `{ error: '...' }`
führt die Instanz mit diesem Fehler und ohne Befunde.

### Regeln

- **Ein Befund ist ein Zustand, kein Ereignis.** Er wird gemeldet, solange er zutrifft, und ist weg, sobald der Adapter
  ihn nicht mehr meldet. Der Adapter muss sich nicht merken, was er gemeldet hat, und muss nichts löschen. „Die
  Anmeldung ist um 3:12 fehlgeschlagen“ ist ein Ereignis und gehört ins Log; „die Cloud lehnt die Anmeldung ab“ ist ein
  Zustand.
- **Antworten aus dem, was der Adapter schon weiß.** `getHealth` fragt keinen Server und kein Gerät. Eine Prüfung, die
  lange dauert, macht der Adapter nach seinem eigenen Plan (z. B. die Lizenz einmal am Tag), und `getHealth` antwortet
  mit dem, was er dabei gefunden hat.
- **Nicht melden, was Admin selbst sieht:** eine Instanz, die nicht läuft, eine verlorene Verbindung zum js-controller,
  `info.connection` = `false`. Bei Geräten: nicht erreichbar (`indicator.unreach`, `indicator.reachable`), eine
  schwache Batterie (`indicator.lowbat` oder ein Ladestand unter 15 %), ein Sensor, der sich seit mehr als 25 Stunden
  nicht gemeldet hat, ein Befehl ohne `ack` nach 10 Minuten, ein schwaches Funksignal (`value.rssi`). Das steht schon
  im Systemzustand; ein zweiter Befund zählt es nur doppelt. Stattdessen diese Datenpunkte mit ihren Rollen schreiben:
  Dann prüft Admin sie, und Skripte und Visualisierungen können sie auch nutzen.
- **Wenige Befunde, mit der Schwere, die sie verdienen.** `error` nur, wenn etwas, das der Benutzer eingerichtet hat,
  jetzt nicht funktioniert: Das wird eine ioBroker-Benachrichtigung und hält die Bewertung unter 80. `warning`, wenn es
  bald nicht mehr oder nur schlecht funktioniert, `info` für den Rest. Ein Befund je Art und Objekt, nicht einer je
  Datenpunkt. Haben viele Objekte dieselbe Ursache, z. B. alle Geräte nach einer Änderung beim Anbieter, sagt ein
  Befund mit der Anzahl mehr als 20 einzelne.
- **Texte in der Sprache des Benutzers.** `title` und `message` in allen Sprachen angeben (`{ en, de, ... }`, mindestens
  `en`) oder als einfachen Text in der Sprache `lang` der Anfrage. Admin zeigt die Sprache des Benutzers, wenn es sie
  gibt, sonst Englisch.
- **Keine Geheimnisse in den Texten.** Alle Benutzer von Admin sehen denselben Bericht: keine Passwörter, Tokens oder
  Schlüssel, auch nicht in einer zitierten Fehlermeldung eines Servers.
- `check` zwischen den Versionen nicht ändern: Danach schaltet der Benutzer Arten von Befunden ab (siehe unten).

## Befunde abschalten

Der Benutzer schaltet Befunde in Admin ab, nicht in jedem Adapter. Unter „Was Mio prüft“ auf der Seite „System health“
schaltet ein Administrator ab:

- einen Adapter mit allen seinen Befunden: Er wird nicht mehr gefragt,
- eine Art von Befunden eines Adapters, nach ihrem `check`,
- einen einzelnen Befund mit „Nicht mehr melden“, nach Instanz, `check` und `subject`: Er steht dann unter „Nicht
  gemeldet“ und kann dort wieder eingeschaltet werden,
- Objekte unter „Ausnahmen“: Ein Befund, dessen `subject` eine solche Objekt-ID ist oder auf ein Muster wie
  `shelly.0.*` passt, fällt weg.

Das ist eine Stelle für alle Adapter, und sie zeigt, was abgeschaltet ist. Ein Adapter braucht deshalb keine eigene
Einstellung, um seine Befunde abzuschalten, und sollte auch keine nur dafür bekommen: Der Benutzer müsste an zwei
Stellen suchen, warum etwas nicht gemeldet wird, und ein im Adapter abgeschalteter Befund lässt sich auf der Seite
„System health“ nicht wieder einschalten. Der Adapter sorgt stattdessen dafür, dass die Schalter von Admin greifen:

- **Ein `check` je Art, die der Benutzer vielleicht einzeln abschalten möchte:** `firmwareUpdate` und
  `deviceUnsupported`, nicht ein `problems` für alles. Wen Firmware-Updates nicht interessieren, der schaltet diese Art
  ab und behält die anderen.
- **`check` und `subject` bleiben gleich, solange das Problem dasselbe ist.** Ein `subject` mit einem Wert darin
  („Batterie bei 12 %“) ist bei jeder Änderung ein neuer Befund, und „Nicht mehr melden“ hält nicht. Der Wert gehört in
  `message`.
- **Die Objekt-ID als `subject`,** wo es eine gibt, z. B. die ID des Geräts (`shelly.0.SHSW-1#1234#1`) oder des
  Skripts: Dann kann der Benutzer sie unter „Ausnahmen“ eintragen, auch mit einem Muster. Der Name des Geräts für
  Menschen gehört in `message`.
- **Was der Benutzer im Adapter eingestellt hat, gilt:** Ein Gerät, das in den Einstellungen des Adapters deaktiviert
  ist oder das der Benutzer als „im Winter aus“ markiert hat, wird nicht gemeldet.

Eine Einstellung im Adapter ist richtig, wenn sie ändert, was der Adapter prüft, nicht, ob er meldet: z. B. wie viele
Tage vor dem Ende der Lizenz er warnt.

## Beispiel

Der Adapter merkt sich bei seiner normalen Arbeit, was nicht stimmt; `getHealth` macht daraus nur Befunde:

```ts
/** Set when the cloud rejects the login, reset after a successful one */
private loginRejected = false;
/** End of the license in ms, read once a day from the license server */
private licenseEnd = 0;

private getHealth(lang: ioBroker.Languages): ioBroker.HealthFinding[] {
    const findings: ioBroker.HealthFinding[] = [];
    if (this.loginRejected) {
        findings.push({
            check: 'loginRejected',
            severity: 'error',
            lens: 'running',
            title: { en: 'Login rejected', de: 'Anmeldung abgelehnt' },
            message: {
                en: 'The cloud no longer accepts the login. Enter the password again in the settings.',
                de: 'Die Cloud akzeptiert die Anmeldung nicht mehr. Bitte das Passwort in den Einstellungen neu eingeben.',
            },
            // no link: the settings of the instance
        });
    }
    const days = Math.floor((this.licenseEnd - Date.now()) / 86_400_000);
    if (this.licenseEnd && days < 14) {
        const date = new Date(this.licenseEnd).toLocaleDateString(lang);
        findings.push({
            check: 'licenseExpires',
            severity: days < 0 ? 'error' : 'warning',
            title: { en: 'Licenses that expire soon', de: 'Lizenzen, die bald ablaufen' },
            message:
                days < 0
                    ? { en: `The license expired on ${date}.`, de: `Die Lizenz ist am ${date} abgelaufen.` }
                    : { en: `The license expires on ${date}.`, de: `Die Lizenz läuft am ${date} ab.` },
            link: 'https://example.com/account/licenses',
        });
    }
    return findings;
}
```

Im Nachrichten-Handler (den ganzen Handler zeigt [die Nachricht help](/docs/dev/adapterhelp.md)):

```ts
case 'getHealth':
    respond(this.getHealth((obj.message as ioBroker.HealthRequest | undefined)?.lang || 'en'));
    break;
```

Ein Befund je Objekt braucht ein `subject`. Eine Skript-Engine zum Beispiel meldet jedes angehaltene Skript für sich:
`{ check: 'scriptStopped', subject: 'script.js.Heating', link: '#tab-javascript/script.js.Heating', ... }`. Mit
demselben `check` stehen sie zusammen unter einer Überschrift, eine Zeile je Skript.

## Ausprobieren

- Aus einem Skript: `sendTo('example.0', 'getHealth', { lang: 'de' }, answer => log(JSON.stringify(answer)));`
- In Admin: Seite „System health“, „Erneut prüfen“. Die Befunde erscheinen in ihrem Bereich, der Adapter mit seinem
  Symbol unter „Was Mio prüft“.

## README und Changelog

- Beantwortet der Adapter [`help`](/docs/dev/adapterhelp.md), kommt `getHealth` in seine Liste der Befehle, mit
  `write: false`.
- Die Arten von Befunden in der README aufführen, jede mit ihrer Bedeutung und was dagegen zu tun ist: Danach
  entscheidet der Benutzer, welche Arten er abschaltet.
- Changelog, z. B.: `Added the message "getHealth": the system health of admin shows when the login is rejected or the license expires (common.supportedMessages.health)`.

Wie Admin selbst das System prüft und was der Benutzer abschalten kann, beschreibt die Dokumentation von Admin:
[System status in ioBroker Admin](https://github.com/ioBroker/ioBroker.admin/blob/master/docs/systemHealth.md).