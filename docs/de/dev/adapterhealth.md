---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/dev/adapterhealth.md
title: Die Nachricht getHealth für den Systemzustand
lastChanged: 17.12.2026
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
hash: t94+Hu9kMNaVByTwiDV0iM14DRr+Tp4NuO8dwz/ejgk=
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
  `info.connection` = `false`. Das steht schon im Systemzustand; ein zweiter Befund zählt es nur doppelt.
- **Texte in der Sprache des Benutzers.** `title` und `message` in allen Sprachen angeben (`{ en, de, ... }`, mindestens
  `en`) oder als einfachen Text in der Sprache `lang` der Anfrage. Admin zeigt die Sprache des Benutzers, wenn es sie
  gibt, sonst Englisch.
- **Keine Geheimnisse in den Texten.** Alle Benutzer von Admin sehen denselben Bericht: keine Passwörter, Tokens oder
  Schlüssel, auch nicht in einer zitierten Fehlermeldung eines Servers.
- `check` zwischen den Versionen nicht ändern: Danach schaltet der Benutzer Arten von Befunden ab.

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
- Changelog, z. B.: `Added the message "getHealth": the system health of admin shows when the login is rejected or the license expires (common.supportedMessages.health)`.

Wie Admin selbst das System prüft und was der Benutzer abschalten kann, beschreibt die Dokumentation von Admin:
[System status in ioBroker Admin](https://github.com/ioBroker/ioBroker.admin/blob/master/docs/systemHealth.md).
