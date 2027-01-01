---
BADGE-npm version: https://img.shields.io/npm/v/iobroker.govee-smart
BADGE-stable: https://iobroker.live/badges/govee-smart-stable.svg
BADGE-Installations: https://iobroker.live/badges/govee-smart-installed.svg
BADGE-npm downloads: https://img.shields.io/npm/dt/iobroker.govee-smart
BADGE-Test and Release: https://github.com/krobipd/ioBroker.govee-smart/actions/workflows/test-and-release.yml/badge.svg
BADGE-Node: https://img.shields.io/badge/node-%3E%3D22-brightgreen
BADGE-TypeScript: https://img.shields.io/badge/TypeScript-strict-blue
BADGE-License: https://img.shields.io/badge/license-MIT-green
BADGE-Sentry: https://img.shields.io/badge/error%20reporting-Sentry-362d59?logo=sentry&logoColor=white
BADGE-Ko-fi: https://img.shields.io/badge/Ko--fi-Support-ff5e5b?style=for-the-badge&logo=ko-fi
BADGE-PayPal: https://img.shields.io/badge/Donate-PayPal-blue.svg?style=for-the-badge
---
# Govee Smart

Steuert Govee-WLAN-Geräte aus ioBroker: LED-Streifen, Lampen und Panels, Thermo- und Hygrometer,
Luftgüte-Monitore, Steckdosen, Batterie-Taster und Fernbedienungen sowie Geräte wie Heizer,
Luftbefeuchter, Duftspender, Wasserkocher, Eiswürfelbereiter, Ventilatoren und Luftreiniger.

Der Adapter spricht mit deinen Geräten **lokal, wann immer es geht**. Eine Lampe mit aktivierter
lokaler Schnittstelle antwortet im eigenen Netz in Millisekunden, und die Cloud darf niemals
überschreiben, was das Gerät gerade lokal gemeldet hat. Die Cloud liefert nur, was sie allein
weiß — Gerätenamen, Fähigkeiten, Szenen und Snapshots — und übernimmt die Steuerung für Geräte
ohne lokale Schnittstelle.

## Was du bekommst, je nachdem was du einträgst

Alles ist freiwillig: ohne Eintrag findet und schaltet der Adapter die Lampen im eigenen Netz lokal;
ein kostenloser Govee-API-Schlüssel bringt Namen, Fähigkeiten, Szenen, Snapshots und Segmente; das
Govee-Konto bringt Echtzeit-Status — was jede Stufe im Einzelnen bringt, steht auf der Wiki-Seite
[Einrichtung](https://github.com/krobipd/ioBroker.govee-smart/wiki/Einrichtung).

**Die lokale Schnittstelle muss je Gerät in der Govee-Home-App eingeschaltet werden**
(Geräte-Einstellungen → LAN Control). Ohne sie läuft das Gerät über die Cloud — das funktioniert,
dauert aber einige Sekunden je Befehl und ist von Govee mengenmäßig begrenzt.

## Einrichten

1. Adapter installieren und eine Instanz anlegen.
2. Die Instanz-Einstellungen öffnen. Die Karte **Verbindung** führt durch die drei Stufen oben und
   sagt, was läuft und was nicht — samt Anmelde-Test, der sich wirklich anmeldet und nicht nur das
   Formular prüft.
3. Verlangt Govee einen Bestätigungscode (das tut es bei einem neuen Client), fragt die Karte
   danach. Mehr ist nicht nötig: der Adapter merkt sich die Anmeldung über Neustarts hinweg, es
   werden also keine weiteren Codes verschickt.
4. Geräte erscheinen unter `devices.<modell>-<kennung>` — das Modell und die letzten vier Zeichen
   der eigenen Kennung des Geräts, zum Beispiel `devices.h61be-525f`. Enden zwei Geräte eines Modells
   auf dieselben vier Zeichen, bekommt das zweite seine ganze Kennung. In der Govee-App angelegte
   Gruppen erscheinen unter `groups.`.

## Deine Geräte

Die Einstellungsseite zeigt jedes Gerät als Karte: Modell, Adresse, ob es erreichbar ist, und die
Wege, über die es läuft — LAN, Govee-Account, API.

- **Lampen finden** legt fest, wohin die Suche nach Lampen geht: Netzwerksuche und eingetragene
  Adressen, nur die Netzwerksuche oder nur die eingetragenen Adressen. Mit Govee-Konto fragt die
  Netzwerksuche zusätzlich die Adresse, die das Konto für jede Lampe kennt.
- **Lampe per IP-Adresse hinzufügen**, wenn die Netzwerksuche sie nicht erreicht — etwa wenn ioBroker
  im Docker läuft oder die Lampe in einem anderen Netz steht. Der Adapter fragt die Adresse einmal,
  die Lampe antwortet mit ihrem Modell. Auf der Karte einer Lampe lässt sich die Adresse ändern oder
  entfernen.
- **Löschen** auf einer Karte entfernt das Gerät samt Datenpunkten. Es bleibt draußen, auch wenn Govee
  oder die Netzwerksuche es wieder meldet, bis du es unter **Ausgeschlossene Geräte…** anhakst oder
  seine Adresse wieder einträgst.
- Geht ein Gerät oder ein Datenpunkt, bleibt ein Datenpunkt, den du aufzeichnest (History, InfluxDB,
  SQL) — außer **Datenpunkte löschen** ist an. Mit **Auch die History-Werte löschen** gehen auch seine
  aufgezeichneten Daten.

## Umstieg von 2.x

Version 3.0.0 gibt jedem Gerät einmal eine neue Objekt-ID: aus `devices.h61be_525f` wird
`devices.h61be-525f`, mit Bindestrich wie bei den anderen Geräte-Adaptern dieses Entwicklers. Der
Umzug passiert beim ersten Start von selbst: Werte, Aufzeichnungs-Einstellungen, Räume, Funktionen
und Aliase ziehen mit, aufgezeichnete Verläufe laufen in ihrer bisherigen Reihe weiter. Skripte und
Visualisierungen mit den alten IDs müssen angepasst werden.

## Ein Problem melden

Im Reiter **Experte** des Adapters auf **Diagnose** drücken, Gerät wählen und den Knopf drücken:
Der Adapter erstellt einen Bericht, und der Browser legt ihn als Datei ab. Diese Datei an ein
GitHub-Issue anhängen — das Formular für Geräte-Unterstützung fragt genau nach dieser Datei.

Die Geräteliste zeigt alle Geräte, erreichbar oder nicht — ein Bericht wird gerade dann gebraucht,
wenn etwas klemmt. Ein Bericht schreibt keinen Datenpunkt.

Der Bericht ist **anonymisiert**: Adressen, E-Mail-Adressen, Gerätenamen, deine eigenen Snapshot-
und DIY-Namen und Hardware-Kennungen werden durch gleichbleibende Marken ersetzt, und Zugangsdaten
tauchen gar nicht erst auf. Derselbe echte Wert bekommt innerhalb einer Datei immer dieselbe Marke —
der Bericht bleibt also nachvollziehbar, ohne etwas über dein Zuhause preiszugeben.

Ein Bericht ist das, was ein Gerät einpflegen oder einen Fehler finden lässt, ohne dass jemand
deine Hardware braucht. Reicht er dafür nicht, liegt das am Bericht und nicht an dir — bitte sag es
im Issue.

## Wo mehr steht

Das Wiki hat die Tiefe, auf Deutsch und Englisch:

- **Einrichtung** — die drei Stufen, die lokale Schnittstelle, Bestätigungscodes, was tun, wenn ein Kanal aus bleibt
- **Verhalten** — welcher Kanal was macht, wie Erreichbarkeit entschieden wird, was bei Cloud-Ausfall passiert
- **Datenpunkte** — jeder Datenpunkt, wer ihn schreibt und was du selbst schreiben darfst
- **Szenen und Snapshots** — Szenen, DIY-Szenen, Cloud-Snapshots und lokal gespeicherte Snapshots
- **Segmente** — Segmentsteuerung, der Erkennungs-Assistent, gekürzte Streifen und manuelle Segmentlisten
- **Gruppen** — wie sich Govee-App-Gruppen hier verhalten
- **Sensoren und Geräte** — Messwerte, Ereignisse und was die Cloud-Grenzen bedeuten
- **Geräte** — jedes unterstützte Modell, erzeugt aus dem Katalog des Adapters

→ <https://github.com/krobipd/ioBroker.govee-smart/wiki>

## Gerät nicht dabei?

Schick einen Diagnosebericht, dann kommt das Modell dazu. Genau dafür gibt es ihn — der Katalog
wächst aus Nutzer-Meldungen, und niemand muss Hardware verschicken.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### **WORK IN PROGRESS**

- Fixed: the diagnostics report contains the object tree again
- New: the diagnostics report carries the device's own answer to its live status request, not only how fast it came
- Fixed: older lights such as the H6110 switch again when controlled over the Govee account
- Fixed: the colour temperature no longer keeps its old value while the light shows a colour, and the colour no longer shows Govee's placeholder in colour-temperature mode
- New: a white tone set in the Govee app also shows as colour temperature, at every step of the app's table from 1000 to 10000 K within the light's own range
- Fixed: local snapshots and the segment wizard restore a colour as a colour and a colour temperature as a colour temperature
- Fixed: a device renamed in the Govee app also shows its new name after a restart
- Fixed: a device's IP address is no longer emptied when the adapter starts before it finds the device on the network again
- Fixed: after a rate-limit answer from Govee, no further call goes to that server until the wait Govee asks for has passed
- Improved: the adapter settings page loads about 8 MB less and opens faster
- Fixed: scenes that showed the wrong animation over LAN, such as Halloween and Sweet on the H612F, run like in the Govee app
- Fixed: a music mode chosen over LAN starts the chosen effect, now also with its sensitivity and colour
- New: with a Govee account a light's music mode, sensitivity and automatic colour follow the light's own report, also after a change in the Govee app
- Fixed: a mode chosen right after a colour or another mode stays selected instead of jumping back to ---
- Fixed: a light whose scene list Govee refused with too many requests at the start gets its scenes in the same run
- Fixed: the refresh button of a light is confirmed only when Govee sent its scene list
- Changed: catalog corrections now apply without the experimental switch
- New: an untested device says so in the log and asks for a diagnostics report
- Changed: the colour and brightness of each segment carry the segment's number in their name
- New: each Govee app group shows in info.online whether all its members are reachable
- Fixed: the brightness of a light and of its segments uses the range Govee reports for that light, for example 1 to 100
- Changed: scene, snapshot, music and mode lists are now text datapoints
- Changed: each device shows its test status in info.tier; the separate diag folder is gone
- Changed: if you record with the sql adapter, restart it once after the update
- Changed: every brightness in percent carries ioBroker's role for it, level.dimmer instead of level.brightness
- Fixed: the night light brightness of the H7131 heater shows its unit, percent
- Changed: a verification code stays in the settings after use; the adapter no longer clears it and restarts itself
- Changed: Govee's limits are kept as sliding windows per endpoint and device, and every limit counts on across a restart
- Changed: needs js-controller 8.0.2 and Admin 8.3.27
- New: every device shows as a card in the admin's device manager, with its connection ways LAN, Govee account and API
- New: add a light by its IP address, and change a light's address on its card
- New: setting "Find lights": network search and entered addresses, only the network search, or only entered addresses
- New: with a Govee account, the network search also asks the address the account knows for each light
- New: delete a device on its card; it stays out until it is admitted again from the excluded devices
- New: two settings decide whether a deleted datapoint with a recording goes, and whether its recorded data goes with it
- Fixed: a start that fails ends with an error line, and ioBroker starts the instance again
- Changed: temperatures stand in the unit set for the device in the Govee app, °C or °F, and the datapoint names it; °C while the setting is not known
- Changed: the measured temperature comes only with a Govee account, because the API does not name its unit; without an account the datapoint goes
- Changed: a sensor reading is written only when its value changes, with the time it was measured
- New: heaters, kettles, the H5106 and the H5140 report their measured temperature themselves; this needs a Govee account
- New: the temperature calibration set in the Govee app counts in the measured temperature
- Fixed: a new sensor datapoint no longer stays at 0 when a second report arrives while the first one creates it
- New: the datapoints in the object tree carry a description
- Fixed: the H1741 battery shows the bars of the Govee app as 0, 25, 50, 75 or 100 % instead of the raw byte as a percentage
- Fixed: lights such as the H6199 and the H605C no longer get a segment they do not have; a tree that has one gets back to the right number
- Fixed: a segment no longer disappears when a light reports its number of segments while its datapoints are still being created
- Fixed: a light's own report writes only the segments that changed, and one that arrives during the start is kept until the datapoints exist
- Fixed: the log no longer asks for a diagnostics report for a group of the Govee app
- Fixed: a group of the Govee app also shows a member as unreachable that went offline without anyone reporting it
- New: the H7073 projector gets its laser and its aurora as folders of their own, each with its switches and sliders; this needs a Govee account
- New: the main light and the ring of the H60A6 ceiling light are set one by one as segments; this needs a Govee account
- Changed: the part switches of the H607C and H1252 lamps, such as pillar and base, go over LAN instead of the API
- Changed: the segments of light panels such as the H6061 and of the H60B0 and H60B3 floor lamps are set over LAN the way the Govee app does it
- Changed: older lights such as the H6104, H6159 and the first H6199 get brightness and colour over the Govee account in the form their hardware expects
- Fixed: the H6022 and H6052 lamps no longer show segments, they are one light surface; an update removes the ones they had
- Fixed: scenes of the H6022 table lamp such as Aurora and Summer, which only glowed red or blinked over LAN, now play
- Fixed: scenes and snapshots of the H60A6 ceiling light start over the API, because the light ignores them over LAN
- Fixed: the full water tank of dehumidifiers such as the H7152 has a translated name and an explanation
- Fixed: after a failed command an appliance is asked for its real state too, also without a Govee account
- Fixed: a scene, segment or gradient command that could not be sent over LAN is no longer shown as confirmed, and the light is asked for its real state
- Fixed: a device behind a Govee gateway is reachable as long as its gateway is; the time of a reading shows how old it is
- Fixed: a sensor behind a Govee gateway is no longer asked itself over the Govee account
- Fixed: the connection card in the settings always shows the current state of the connections, also when one changes while the page opens

### 3.2.1 (2026-10-15) — stable

- Fixed: the H1771 table lamp no longer offers a DreamView switch that Govee refuses for this model

### 3.2.0 (2026-10-15)

- New: lights without a local connection switch through your Govee account, faster than through the Cloud
- Changed: a command shows as confirmed only when it really reached the device
- Changed: a group command shows as confirmed only when every light of the group took it
- New: a diagnostics report for each device in the Expert tab, with your personal data replaced by placeholders
- Changed: the datapoint diag.lastExport is removed from every device
- Improved: a device that does not answer no longer holds up the others
- Fixed: a device reached only through the Cloud shows offline while the Cloud is not connected
- Fixed: a heater's target temperature is shown and set in °C, also on models that work in °F
- Fixed: the refresh button of a light is confirmed only when Govee answered
- Changed: an untested model asks for a diagnostics report and never claims that it works
- New: seven models added as untested: Smart Gateway 1s (H5044, R5044), Wi-Fi Gateway (H5151), Smart Light (H610E, H610F), Outdoor String Lights 2 (H7030), Smart Fan (H7108)
- Improved: an outage of a Govee service is shown as a status instead of a stream of warnings
- Fixed: the network address chosen in the settings now applies to every connection to Govee

### 3.1.1 (2026-10-01)

- Fixed: a cloud command that fails because the Govee server name cannot be resolved is sent again within 10 seconds instead of being lost after one try
- Fixed: after a failed command the light's real state is read back right away, so its datapoint no longer stays on the wrong value — also without a Govee account
- Fixed: calls that never reached Govee (DNS or connection errors) no longer use up the daily budget, so an appliance is not blocked for the rest of the day
- Fixed: a group command that only some of its lights took now names the lights that did not switch and why, so a dark light no longer goes unnoticed
- Improved: connection errors in the log are written in plain words, e.g. that the Govee server name could not be resolved and the DNS is the likely cause

### 3.1.0 (2026-10-01)

- Fixed: a rejected background token refresh of the Govee account now counts toward the login protection and asks to check email/password instead of retrying silently
- Fixed: "Test login" in the connection card counts toward the account's login limit (3 per hour) and says when the next test is possible
- Fixed: segment colours and brightness are confirmed only after the command went out — a refused Cloud command no longer leaves them acked
- Fixed: stopping the adapter while it is still starting really stops it — it no longer goes on to search the network or log in to your Govee account afterwards
- Fixed: a light found on the network before the saved data loads keeps its scene speed and remembered libraries after a restart
- Fixed: a group offers only the colour temperatures every member supports, so no member is sent a value outside its range
- Fixed: when Govee no longer accepts the account session, scene, music and DIY libraries, snapshots and groups ask for a fresh login instead of reading as empty
- Fixed: a Cloud rate limit or rejected API key is reported once, with the real waiting time — no longer three times or with a wrong retry hint
- Fixed: moving a 2.x device tree to its new id no longer loses recordings or room assignments when the move fails or is interrupted
- Fixed: a light whose scene library has not loaded yet keeps its `scenes.scene_speed` datapoint, value and recording — a start without saved data deleted and re-created it
- Improved: a restart leaves the object tree untouched when nothing changed, so scripts and history that watch object changes no longer see needless updates
- Fixed: a mode or level dropdown only takes a value the device declares — a fan speed no longer shows `50`, an air purifier's level no longer `0` in Auto mode
- Fixed: the manual device sync after a failed start shows the Cloud connected and stops the pending retry; a device it adds gets its first values without a log warning
- Fixed: a Govee e-mail or password of spaces only counts as not entered — at start, in the sensor hint and in the connection card's test
- Fixed: the refresh button of a light keeps its scene list across restarts and corrects a wrong segment count; devices that are not lights no longer use up Cloud calls
- Fixed: a temperature reading carries °C whichever way it arrives — a model that declares Fahrenheit no longer flips the unit to °F (the value is always °C)
- Fixed: a segment colour above 255 is sent as 255 — it wrapped to 0 before; a segment brightness is rounded like the light's brightness
- Improved: a lamp that is unplugged or unreachable on your network leaves one warning in the log instead of a new warning for every command you send to it
- Fixed: a group that is switched off or set to a colour clears its scene and music dropdowns the same way a single light already does
- Fixed: a heater that declares no temperature unit shows none instead of an invented °F; a command delivered after the device came back shows the value that was sent
- Fixed: an untested model without catalog corrections no longer warns to turn on the experimental switch — it works as it is; the log only asks for a diagnostics report
- Fixed: the settings describe the experimental switch for what it does — it turns on the catalog corrections of untested models; every device appears without it
- Improved: after you press the device sync or the refresh button, the log tells you what it found, for example which new devices were added to the object tree
- Fixed: the connection card words every answer in the admin's language — a full login window shows the time on your own clock, and a repeated login test no longer claims a code was just requested
- Fixed: the music mode read from Govee's state answer showed the mode at that position instead of the reported one; a mode the device never declared is no longer written
- Fixed: the segment detection wizard no longer counts a dark segment at the end when the measurement runs all the way to the longest strip Govee supports
- Improved: appliance modes and levels and the device type show readable names in your ioBroker language; scripts may still write the names Govee uses, such as Auto

### 3.0.1 (2026-09-27)

- Improved: the note the Admin shows before an update to 3.x is short now: the warning, one example old → new and a link to the details

## License

MIT License

Copyright (c) 2026 krobi <krobi@power-dreams.com>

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

---

_Developed with assistance from Claude.ai_