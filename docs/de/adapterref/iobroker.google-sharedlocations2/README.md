---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.google-sharedlocations2/README.md
title: ioBroker.google-sharedlocations2
hash: Ohx++bmtiKVqWvAEt1rBNBBsYRY3tTWsGF4vI01joKo=
---
![Logo](../../../en/adapterref/iobroker.google-sharedlocations2/admin/google-sharedlocations2.png)

![NPM-Version](https://img.shields.io/npm/v/iobroker.google-sharedlocations2.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.google-sharedlocations2.svg)
![Anzahl der Installationen](https://iobroker.live/badges/google-sharedlocations2-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/google-sharedlocations2-stable.svg)
![NPM](https://nodei.co/npm/iobroker.google-sharedlocations2.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/Garfonso/ioBroker.google-sharedlocations2/workflows/Test%20and%20Release/badge.svg)

# ioBroker.google-sharedlocations2

## google-sharedlocations2-Adapter für ioBroker

Teilen Sie Ihren Standort mit ioBroker über Google Maps. Erstellen Sie hierfür ein separates Google-Konto, also ein Konto speziell für Ihre ioBroker-Installation. Verwenden Sie NICHT Ihr privates Konto.

### Konfiguration

In den Konfigurationseinstellungen können Sie die Anmeldedaten des Google-Kontos eingeben, das Sie für ioBroker erstellt haben. Der Adapter erledigt dann alles Weitere für Sie. Geben Sie **NICHT** Ihre **persönlichen** Kontodaten ein.

Teilen Sie anschließend Ihren Standort von Ihrem Mobilgerät (und Ihrem Konto) mit diesem ioBroker-Google-Konto. Der Adapter liest den geteilten Standort und erstellt in ioBroker für jede Person, die ihren Standort mit dem Google-Konto teilt, einen entsprechenden Status.

Sie können das Abfrageintervall konfigurieren. Werte unter einer Minute werden jedoch ignoriert, um eine Blockierung durch Google zu vermeiden.

Wenn Sie Benutzername und Passwort nicht eingeben möchten, ist dies möglich. Lesen Sie [dazu weiter unten](#use-a-cookie) .

### Einen Cookie verwenden

Manchmal treten Anmeldeprobleme auf. Da der Adapter lediglich einen Browser öffnet und versucht, sich anzumelden (da er aber mehr oder weniger „blind“ arbeitet und auf bereits vorhandene Informationen angewiesen ist), kann dies fehlschlagen, und ich kann nicht viel dagegen tun. Gelegentlich erhalten Sie eine Warnung bezüglich einer erneuten Anmeldung. Manchmal müssen Sie sich mit einem zweiten Faktor erneut anmelden. Sollten Sie auf ein solches Problem stoßen, kopieren Sie einen gültigen Cookie für google.com in den entsprechenden Zustand. `google-sharedlocations2.0.info.currentCookies` von einem echten Browser.

Sie können Benutzername und Passwort in der Konfiguration sogar leer lassen, und der Adapter wird dann versuchen, diesen Cookie so gut wie möglich aufrechtzuerhalten (ähnlich wie meine Abspaltung des alten google-sharedlocations-Adapters), ohne jemals zu versuchen, sich anzumelden (aber die gelegentliche Verwendung des Browsers zum Laden der gesamten Seite scheint zu helfen, angemeldet zu bleiben).

### Chrome

Der Adapter lädt seinen eigenen Chrome herunter. Falls dieser auf Ihrem System nicht läuft, tragen Sie in den Anmeldeeinstellungen den Pfad zu einem anderen Chrome oder Chromium ein. Auf 32-Bit-ARM gibt es keinen Chrome zum Herunterladen. Installieren Sie in diesem Fall Chromium mit dem Paketmanager Ihres Systems. Der Adapter findet es in `/usr/bin` selbstständig.

### Fehlgeschlagene Anmeldungen

Um Ihr Konto zu schützen, gibt der Adapter das Passwort nach 4 fehlgeschlagenen Anmeldungen in Folge nicht erneut ein. Er versucht aber weiterhin, die Cookies im Browser zu aktualisieren, wofür kein Passwort nötig ist. Um eine neue Anmeldung zu starten, setzen Sie den Datenpunkt `google-sharedlocations2.0.info.currentCookies` auf eine leere Zeichenkette oder starten Sie den Adapter neu.

Dieses Produkt steht in keiner Verbindung zu Google. Die Nutzung dieses Adapters kann gegen die Nutzungsbedingungen von Google verstoßen. Die Nutzung erfolgt auf eigene Gefahr.

Urheberrecht und Markenrecht von Google sind Eigentum von Google.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
* (Garfonso/Claude) updated puppeteer to 26.3 and @iobroker/adapter-core to 3.5.
* (Garfonso/Claude) fences now have the role sensor.presence, so visualizations and voice assistants can recognize them as presence sensors. Existing fences are updated.
* (Garfonso/Claude) added a setting for the path to Chrome or Chromium. On 32-bit ARM an installed Chromium is used automatically.
* (Garfonso/Claude) if Chrome cannot start because a system library is missing (typical for Docker), the log now names the library and what to do.
* (Garfonso/Claude) the login page is recognized by its host name, so other Google pages that only mention the login in their address are not mistaken for it.
* (Garfonso/Claude) fixed: stopping the adapter during a login ends the login. Before, closing the browser looked like a failed login and could start the next one. An error while closing the browser no longer blocks all later logins.
* (Garfonso/Claude) the screenshot of the login browser is deleted as soon as the login works. Before, only the states were cleared and the file, which can show account data, stayed.
* (Garfonso/Claude) the password is only entered once per login attempt and not anymore after 4 failed logins in a row, to protect the account. Clearing info.currentCookies or restarting the adapter starts a new login.
* (Garfonso/Claude) fixed: the login failed if Google already knew the account and offered it for selection, because the adapter then waited for a button that only exists after typing in the username.
* (Garfonso/Claude) fixed: new cookies from the browser are checked before they are stored. Before, a refresh or login that did not really work could overwrite cookies that were still fine.
* (Garfonso/Claude) switched from ESLint and Prettier to Oxlint and Oxfmt with the shared @iobroker/ox-config. This also brings TypeScript 7.1, and tsx replaces ts-node for the unit tests.
* (Garfonso/Claude) removed a leftover oversized copy of the logo, which made the npm package about 40% bigger for nothing.

### 0.5.2 (2026-12-14)
* (Garfonso/Claude) fixed: a single answer from Google without shared locations no longer starts a cookie refresh. Only three of them in a row count as "not logged in" now, single ones happen while the cookies are fine (issue #70).
* (Garfonso/Claude) running without username and password is a supported setup, so it is no longer reported as a warning on every failed cookie refresh.
* (Garfonso/Claude) updated @iobroker/testing to 6.3.5. Older versions make all CI runs fail.
* (Garfonso/Claude) updated puppeteer to 26.x, which brings Chrome 159.
* (Garfonso/Claude) updated the remaining development dependencies (@iobroker/types 8, @iobroker/adapter-dev 2).

### 0.5.1 (2026-10-17)
* (Garfonso/Claude) fixed: after one failed login the adapter never tried to log in again and kept polling without being logged in until it was restarted. Login attempts are now retried with a growing delay.
* (Garfonso/Claude) fixed: a login confirmation that was not answered in time no longer overwrites working cookies.
* (Garfonso/Claude) cookies are only treated as a login if the Google session cookie is really there. Before, a few cookies for anonymous visitors were long enough to pass as valid.
* (Garfonso/Claude) a network outage no longer starts a login: errors like ERR_NAME_NOT_RESOLVED or "fetch failed" are recognized as "Google not reachable" and simply retried later.

### 0.5.0 (2026-09-29)
* (Garfonso/Claude) added settings for how long to wait for a Google login confirmation and for remote debugging of the login browser.
* (Garfonso/Claude) fixed several issues in the login: only google cookies are stored again, the faked user agent now matches the Chrome that is really used and login pages are no longer dumped to the console.
* (Garfonso/Claude) updated puppeteer and test dependencies.
* (Garfonso/Claude) internal cleanup of the cookie handling, no functional change.
* (Garfonso/Claude) fixed starting main.ts directly (for example from an IDE debug configuration), which failed with ERR_MODULE_NOT_FOUND.
* (Garfonso/Claude) fixed the automatic Chrome download, which failed with "require is not defined".
* (Garfonso/Claude) the adapter is now compiled to JavaScript instead of running the TypeScript sources directly, which avoids a whole class of module loading problems.

### 0.4.0 (2026-07-03)
- (ioBroker-Bot) Adapter requires admin >= 7.8.23 now.
* (Garfonso) minor fixes and improvements.
* (Garfonso/Claude) added self heal if wrong chrome version is installed (e.g. after update of puppeteer).

### 0.3.6 (2026-04-25)
* (Garfonso) somehow the old improve cookie call does not work anymore (since switch to fetch). Don't see why. -> So we just run the browser once a day.
* (Garfonso) Login with browser no tries to clear cookies in browser, if normal login does not work.

## License
MIT License

Copyright (c) 2026 Garfonso <garfonso@mobo.info>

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