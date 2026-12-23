---
BADGE-npm version: https://img.shields.io/npm/v/iobroker.hueemu
BADGE-stable: https://iobroker.live/badges/hueemu-stable.svg
BADGE-Installations: https://iobroker.live/badges/hueemu-installed.svg
BADGE-npm downloads: https://img.shields.io/npm/dt/iobroker.hueemu
BADGE-Test and Release: https://github.com/krobipd/ioBroker.hueemu/actions/workflows/test-and-release.yml/badge.svg
BADGE-Node: https://img.shields.io/badge/node-%3E%3D22-brightgreen
BADGE-TypeScript: https://img.shields.io/badge/TypeScript-strict-blue
BADGE-License: https://img.shields.io/badge/license-MIT-green
BADGE-Sentry: https://img.shields.io/badge/error%20reporting-Sentry-362d59?logo=sentry&logoColor=white
BADGE-Ko-fi: https://img.shields.io/badge/Ko--fi-Support-ff5e5b?style=for-the-badge&logo=ko-fi
BADGE-PayPal: https://img.shields.io/badge/Donate-PayPal-blue.svg?style=for-the-badge
---
# hueemu — eine Philips-Hue-Bridge für Geräte, die nur Hue sprechen

Dieser Adapter lässt ioBroker im lokalen Netz wie eine **Philips-Hue-Bridge**
aussehen (eine v2-Bridge, Modell BSB002). Alles, was Hue-Lampen über die Hue-API
steuern kann — ein Logitech-Harmony-Hub, ein älterer Echo, ein Wandpanel, eine
eingestellte Dashboard-App — sieht die von dir veröffentlichten Lampen und schaltet sie.
Clients, die das Netz per SSDP absuchen (Alexa, Harmony), finden die Bridge selbst;
jedem anderen Client gibst du ihre IP-Adresse. Hinter jeder dieser „Lampen" steckt ein
ioBroker-Datenpunkt deiner Wahl.

Es ist das Gegenstück zu einer echten Bridge: statt Philips-Hardware antwortet deine
ioBroker-Instanz — und die Lampen, die sie anbietet, können alles sein, was der
Objektbaum kennt, von der Zigbee-Lampe über den KNX-Dimmer bis zum Relais in einer
Heizungssteuerung.

> **Unterstützt dein Sprachassistent Matter, nimm den [Matter-Adapter](https://github.com/ioBroker/ioBroker.matter).**
> Aktuelle Geräte von Alexa, Google Home und Apple Home sprechen alle Matter, und das
> ist in jeder Hinsicht der bessere Weg. Dieser Adapter ist für Geräte da, die kein
> Matter können und es auch nie bekommen werden.

## Voraussetzungen

- Node.js 22 oder neuer
- js-controller 7.2.5 oder neuer
- Admin 8.3.5 oder neuer
- Client und ioBroker-Rechner im **selben lokalen Netz**

## Einrichten

### 1. Instanz anlegen

Adapter installieren, eine Instanz anlegen. Die Instanz wird **gestoppt** angelegt:
erst Host / IP-Adresse und Port wählen (Schritte 2 und 3), dann starten. Sie lauscht auf
Port 8080, solange du keinen anderen wählst.

### 2. Host / IP-Adresse

Lass **Host / IP** auf `0.0.0.0` („[IPv4] 0.0.0.0 - Zugriff von allen IPs zulassen“). Die
Bridge lauscht dann in jedem Netz deines ioBroker-Rechners und nennt jedem Client die Adresse
des Rechners in dessen Netz — sie wählt nie selbst eine Adresse aus.

Eine feste Adresse wählst du nur, wenn die Bridge **nur ein Netz** bedienen soll: dann
lauscht und antwortet sie allein dort. Die Liste ist die von ioBroker und zeigt jede
IPv4-Adresse des Rechners, auch 127.0.0.1 — damit gewählt, erreicht nur der ioBroker-Rechner
selbst die Bridge.

### 3. Port

`8080` ist die Vorgabe und funktioniert mit einem Harmony-Hub.

**Alexa braucht Port 80, und neuere Echo-Geräte versuchen zusätzlich HTTPS auf 443.**
Für Alexa stellst du **Port** auf `80`; für einen neueren Echo schaltest du zusätzlich
**HTTPS verwenden** ein und stellst **HTTPS-Port** auf `443`. Ein Port unter 1024 braucht
das Recht, ihn zu belegen — der ioBroker-Installer gibt es Node.js unter Linux; meldet
das Protokoll, dass der Port nicht belegt werden kann, fehlt dieses Recht.

**HTTPS** ist eine Option für genau diesen Fall, und sie ist deine Sache:

- HTTPS ist nur für neuere Echos da, die zusätzlich Port 443 versuchen — der HTTPS-Port
  muss dafür `443` sein.
- Die Harmony nutzt nur HTTP, ebenso die Ansage im Netz und ältere Echos: HTTPS
  einzuschalten bringt der Harmony nichts, und HTTP läuft immer weiter.
- HTTPS schützt hier nichts: Der Echo prüft das Zertifikat nicht, und HTTP bleibt
  daneben offen.

Mit **HTTPS verwenden** nimmt die Bridge das in den Zertifikatsfeldern gewählte Zertifikat
von ioBroker (Systemeinstellungen → Zertifikate; ohne Auswahl ioBrokers eigenes Paar, auf
Wunsch Let's-Encrypt-Sammlungen des acme-Adapters). Ein Zertifikat, das ioBroker nicht
hat, oder HTTPS ohne HTTPS-Port stoppt die Instanz mit einer Benachrichtigung, bis du die
Einstellungen korrigierst. Hat eine frühere Version HTTPS bedient, schaltet das Update
**HTTPS verwenden** einmal selbst ein.

**X-Forwarded-\* Header vertrauen** bleibt aus, außer der Adapter steht hinter einem
Reverse-Proxy, dem du vertraust und der vom Client mitgeschickte Weiterleitungs-Header
entfernt. Es ändert nur, welche Client-Adresse das Debug-Protokoll zeigt.

**Löschen von Datenpunkten** — stellt der Adapter einen Datenpunkt nicht mehr bereit (eine
auf ihrer Karte gelöschte Lampe, ein Objekt einer früheren Version), löscht er ihn.
**Datenpunkte mit Aufzeichnung löschen** (an) entscheidet, ob das auch für einen Datenpunkt
gilt, den du aufzeichnest (history, sql, influxdb); aus, bleibt er stehen und das Log zählt
ihn. **Auch die aufgezeichneten Daten löschen** (aus, nur bei der ersten Option sichtbar)
lässt jede aufzeichnende Instanz vorher ihre Daten löschen.

### 4. Lampen veröffentlichen

Öffne den Reiter **Geräte**. Jede Karte ist eine Lampe, die die Bridge anbietet.

**Automatisch** — auf **Lichter suchen** klicken. Der Adapter durchsucht deinen
Objektbaum nach allem, was sich wie eine Lampe verhält (Schalter, Dimmer,
Farbtemperatur-Lampe, Farblampe) und legt das Gefundene als Auswahlliste vor. Hake an,
was du willst; nur das wird übernommen. Was er gefunden, aber nicht zuordnen konnte,
steht anschließend als Anzahl in der Meldung — es verschwindet also nichts stillschweigend.

**Von Hand** — auf **Licht hinzufügen** klicken, Namen vergeben, Lampentyp wählen und
jedes Feld per Objektauswahl auf einen ioBroker-Datenpunkt zeigen lassen.

| Lampentyp           | Was der Client sieht                        |
| ------------------- | ------------------------------------------- |
| **Ein/Aus**         | ein und aus (als dimmbare Lampe gezeigt)    |
| **Dimmbar**         | ein/aus und Helligkeit                      |
| **Farbtemperatur**  | ein/aus, Helligkeit, Warm-/Kaltweiß         |
| **Farbe**           | ein/aus, Helligkeit, volle Farbe            |
| **Farbe ohne Weiß** | ein/aus, Helligkeit, Farbe, kein Weißregler |

Eine Lampe mit Farbe, aber ohne Weißtemperatur, etwa ein Lichtstreifen, wird von Hand
auf **Farbe ohne Weiß** gestellt; die Suche bietet jede Farblampe als **Farbe** an.

Jede Lampe behält ihre Nummer dauerhaft: Lampen löschen oder umsortieren ändert für die
anderen nichts, Alexas Routinen zeigen weiter auf die Lampen, mit denen sie eingerichtet
wurden. Eine Änderung in den Karten wirkt sofort, ohne Neustart. Eine Lampe darf auch auf einen Datenpunkt zeigen, den kein Gerät bestätigt — aus
`0_userdata`, einem Skript oder einer Visualisierung — die Bridge folgt jeder Änderung
daran genauso.

### 5. Client koppeln

Ein Client darf sich erst verbinden, wenn du das Kopplungsfenster öffnest — das
entspricht dem Knopfdruck auf einer echten Bridge.

1. In den ioBroker-**Objekten** `hueemu.0.startPairing` auf `true` setzen
2. Innerhalb von **50 Sekunden** die Gerätesuche im Client starten
3. Ein neuer Eintrag unter `hueemu.0.clients.` bestätigt die Kopplung

**Alexa (älterer Echo):** Alexa-App → Geräte → `+` → Philips Hue → **Philips Hue V1**.
Hast du mehrere Echos, lass nur einen suchen. Echo-Geräte der ersten Generation können
diesen Weg nicht mehr. Alexa verwaltet höchstens 49 Lampen je Bridge — bei mehr findet
sie keine. Nimm eine emulierte Bridge je Alexa-Konto: zwei Instanzen melden ihre Lampen
unter denselben Kennungen, und Alexa verwechselt sie.

**Harmony:** MyHarmony-Desktop-Software → Geräte → Gerät hinzufügen → Nach Geräten
suchen (oder Beleuchtung → Philips Hue).

## Werteskalen — was du prüfst, wenn eine Farbe falsch aussieht

ioBroker-Adapter speichern denselben Wert in unterschiedlichen Einheiten. Den Farbton
hält der eine in Grad (0–360), der andere im Hue-eigenen Bereich 0–65535; die
Farbtemperatur steht hier in Kelvin und dort in Mired; die Helligkeit ist mal Prozent,
mal roh 0–254.

Der Adapter liest Einheit und Wertebereich aus dem Datenpunkt, den er anbindet, und legt
die Skala bei jedem Start selbst fest — für Lampen aus der Suche genauso wie für von Hand
angelegte, und in beide Richtungen: beim Lesen wie beim Schreiben. Sagt ein Datenpunkt
nichts über seine Einheit oder seinen Bereich, was etwa bei der Farbtemperatur des
Zigbee-Adapters der Fall ist, geht der Adapter nach dem Wert selbst — und schreibt ihn so
zurück, wie er ihn gelesen hat.

Reagiert eine Lampe also, zeigt aber die falsche Farbe, den falschen Weißton, oder
springt sie auf volle Helligkeit: öffne ihre Karte und stell die Skala von Hand ein.
„Automatisch (aus dem Datenpunkt)" ist die Einstellung, mit der der Adapter entscheidet.

- **Helligkeit / Sättigung** — `Prozent (0..100)` bei einem üblichen `level.dimmer`,
  `Normalisiert (0..1)`, `Hue-Roh (1..254)` bei einer Quelle im Hue-eigenen Bereich,
  oder `Byte (0..255)`
- **Farbton** — `Grad (0..360)` bei einem normalen ioBroker-Farbdatenpunkt,
  `Nativ (keine Umrechnung)` bei 0–65535
- **Farbtemperatur** — `Kelvin` bei Werten wie 2700–6500, `Nativ (keine Umrechnung)`
  bei Mired (etwa 153–500), `Prozent (0..100, 0 = kalt)` bei einem Datenpunkt, der in
  Prozent von kalt nach warm läuft

Eine eingestellte Skala gehört zu dem Datenpunkt, für den sie gilt: Bindest du in der
Karte einen anderen Datenpunkt an und lässt die Skala stehen, springt sie auf
„Automatisch" zurück — wähl im selben Schritt eine Skala, um eine zu behalten.

## Lampen ohne Ein/Aus-Datenpunkt

Manche Dimmer bieten nur einen Helligkeitswert und keinen eigenen Schalter — ein
HomeMatic-Dimmerkanal ist der häufigste Fall. Die funktionieren: die Helligkeit trägt
Ein/Aus. Ein Quellwert von 0 gilt als aus, alles darüber als an. Ausschalten schreibt
0; Einschalten schreibt volle Helligkeit, denn eine Quelle, die auf 0 steht, weiß ihren
früheren Wert nicht mehr.

## Was im Objektbaum entsteht

```
hueemu.0.
├── info/
│   ├── connection — ob die Bridge Hue-Clients antwortet
│   └── error      — warum nicht (leer, solange alles läuft)
├── startPairing   — öffnet das Kopplungsfenster für 50 Sekunden (Taster)
├── disableAuth    — jede Anfrage ohne Kopplung annehmen (Schalter)
├── clients/       — ein Eintrag je gekoppeltem Client
│   └── <modell>-<xxxx> — der Gerätetyp, mit dem sich dieser Client gekoppelt hat; xxxx sind die letzten vier Zeichen seines Schlüssels, der im Datenordner der Instanz bleibt
└── lights/        — die Lampen, die die Bridge anbietet
    └── <n>        — eine Lampe, benannt wie auf ihrer Karte; n ist ihre Hue-Lampennummer
```

`info.connection` ist die schnelle Antwort auf „läuft es überhaupt?". Ein Start kann aus
Gründen scheitern, die man der Instanzliste nicht ansieht. Ein Fehler des Systems — etwa
ein schon belegter Port — steht dann unverändert in `info.error`; bei einem Problem, das
der Adapter selbst erkennt (kein Port gesetzt, keine brauchbare Netzwerkadresse), zeigt
`info.error` `Unknown`, und das Protokoll trägt die Erklärung.

Einen gekoppelten Client entfernst du, indem du seinen Eintrag unter `hueemu.0.clients`
löschst — sein Schlüssel gilt ab sofort nicht mehr.

Hue-Clients sehen eine Lampe als nicht erreichbar, solange der Datenpunkt, der sie
schaltet — ohne einen solchen ihr Helligkeitsdatenpunkt —, nicht existiert (gelöscht oder
ein Tippfehler in der Karte), und für eine Lampe ohne jeden gebundenen Datenpunkt. Ein
fehlender Farbdatenpunkt allein lässt sie erreichbar. Eine unter `hueemu.0.lights`
gelöschte Lampe ist sofort aus der Bridge verschwunden, wie eine auf ihrer Karte gelöschte.

`disableAuth` ist eine Wartungshilfe, keine Dauereinstellung: damit kann jedes Gerät in
deinem Netz deine Lampen ohne Kopplung steuern, und jede Kopplungsanfrage wird
angenommen.

## Ports, die der Adapter benutzt

| Port | Protokoll | Wofür                                    | Einstellbar                                  |
| ---- | --------- | ---------------------------------------- | -------------------------------------------- |
| 8080 | TCP       | die Hue-Schnittstelle selbst (Alexa: 80) | ja — Clients erfahren ihn per SSDP           |
| 1900 | UDP       | Erkennung, damit Clients dich finden     | nein — vom UPnP-Standard festgelegt          |
| —    | TCP       | optionales HTTPS (Alexa: 443)            | ja, aus, solange **HTTPS verwenden** aus ist |

## Wenn etwas nicht geht

**Der Client findet die Bridge nicht.** Prüfe, ob UDP-Port 1900 zwischen Client und
ioBroker-Rechner offen ist und beide im selben Netzsegment liegen — ein Gastnetz oder
ein eigenes VLAN funktioniert ohne zusätzliche Wegeleitung nicht: die Bridge antwortet
nur Clients in einem Netz, in dem der ioBroker-Rechner selbst hängt. Für Alexa siehe
Port 80 und HTTPS 443 oben.

**Die Kopplung schlägt fehl.** `startPairing` muss `true` sein, **bevor** du die Suche
im Client startest, und das Fenster ist nur 50 Sekunden offen. Ein Client, der sich per
Schlüsselanfrage koppelt, schließt es wieder — genau wie bei einer echten Bridge; ein
Client, der beim Abfragen der Lampen aufgenommen wird, lässt es bis zum Ende der 50
Sekunden offen.

**Eine Lampe erscheint, reagiert aber nicht.** Prüfe, ob der angebundene Datenpunkt
überhaupt beschreibbar ist. Ein Status-Datenpunkt (eine Rückmeldung dessen, was ein
Gerät berichtet) lässt sich lesen, aber nicht schreiben — die Lampe zeigt dann einen
Wert an und ignoriert jeden Befehl.

**Eine Lampe zeigt die falsche Farbe oder Helligkeit.** Siehe „Werteskalen" oben.

**Zurück auf eine ältere Version** wird nicht unterstützt. Version 1.19.0 und älter
halten die Bridge-Identität und die Lampen in den Instanz-Einstellungen und finden beide
an ihrem neuen Ort nicht: sie legen eine neue Identität an, jeder Client muss die Bridge
dann neu suchen und koppeln, und sie bieten keine Lampe an, bis du sie neu anlegst. Unter 1.18.0 findet die ältere Version außerdem die Lauschadresse unter
ihrem neuen Schlüssel nicht mehr und nummeriert die Lampen neu, Alexa sieht dann andere
Lampen.

**Du kommst vom alten `createLight`-Aufbau.** Deine Lampen werden beim ersten Start
automatisch umgestellt, ohne Neustart. Von Hand ist nichts zu tun. Lohnend im Anschluss: der alte Weg nutzte adapter-eigene Datenpunkte als
Zwischenschritt, wofür ein Skript nötig war, um das echte Gerät zu fahren. Du kannst
jede Lampe jetzt direkt auf den Gerätedatenpunkt zeigen lassen und dieses Skript weglassen.

## Datenschutz

Der Adapter spricht ausschließlich mit Geräten in deinem eigenen Netz; er hat keine
Cloud-Anbindung und schickt von sich aus nichts ins Internet.

Die Fehlermeldung über Sentry ist ab Werk aktiv; was sie sendet und wie man sie abschaltet, steht im [Abschnitt Sentry der Haupt-README](https://github.com/krobipd/ioBroker.hueemu/blob/main/README.md#sentry--error-reporting).

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->

### 2.0.0 (2026-11-20) — stable

- New: Two new options decide whether a vanished datapoint you record is deleted and whether its recorded data goes too.
- Changed: The bridge now answers only clients in its own networks, with a chosen address only those in that network.
- Changed: Saving the settings can no longer reset the bridge identity.
- Changed: A damaged identity file stops the start with an error.
- Changed: The lights moved from the settings into the object tree (lights) — a change in the device manager takes effect without a restart.
- Changed: A paired client's object is now named after its device type, e.g. clients.harmony-hub-ac37; every pairing stays.
- Improved: The keys of paired clients no longer show in the object tree.
- Changed: An alias on a paired client's object follows it to the new object.
- Changed: Going back to 1.19.0 or older is not supported — that version creates a new bridge identity and finds no lights.
- Changed: The undocumented /health route is gone.
- Changed: Pairing has no limit any more — every device that asks within the 50 seconds is paired.
- Fixed: A text switch (e.g. EIN/AUS) that a client switched on is now read back as on.
- Fixed: A light bound to another datapoint no longer keeps the old datapoint's scale.
- Fixed: A client's pairing date no longer changes with every rename or object update.
- Fixed: A UDN or MAC that is not text no longer stops the start.
- Fixed: A stray write to one of the adapter's read-only datapoints is no longer confirmed.
- Fixed: Opening the device manager right after the instance started no longer fails.
- Fixed: A new instance shows "Unknown" as the reason until its first start instead of an empty text.
- Fixed: A bridge that cannot start, for example on a taken port, now ends with an error and js-controller restarts it.
- New: A wrong setting, for example an invalid port, stops the instance with a notification in the admin — it starts again when you save the settings.
- Changed: Listening on all addresses, the bridge now works in every network of the host.
- Fixed: A message the adapter does not know (sendTo from a script) now gets an error answer instead of none.
- New: Light type "Color without white".
- Improved: A chosen address the host does not have no longer stops the bridge — it listens on every address and warns once.
- Improved: The settings always open on the first tab, Configuration.
- Changed: HTTPS is switched on with the new option "Use HTTPS" and takes a certificate ioBroker holds instead of its own; an HTTPS port set before keeps HTTPS on.

### 1.19.0 (2026-09-25) — stable

- Fixed: With an HTTPS port the instance no longer restarts endlessly — the certificate key is now really stored encrypted, and a key that does not fit its certificate is replaced.
- Fixed: Clients that send no or another content type (phue, curl) can pair and switch again instead of getting error 901 from the bridge.
- Fixed: The number of a deleted light is never handed out again, not even the highest one — Alexa no longer mistakes a new lamp for the old one.
- New: Color temperature in percent (e.g. tradfri) and brightness from 0 to 255 are recognized and converted, and both can be chosen by hand on the light's card.
- Improved: Values are fitted to the target datapoint — clamped to its range, never written into a read-only state, and a text switch gets its own ON/OFF.
- Fixed: Switching off with a brightness in the same command now stays off for every light, and a group the bridge does not have no longer switches all lights.
- Fixed: Deleting a paired client in the admin now revokes its access at once instead of only at the next restart of the instance.
- Improved: The light search also finds relays and dimmers assigned to the function Light, and offers a lamp with a device and channel level only once.
- Fixed: openHAB's Hue binding can read the bridge again (time stamps in the bridge's format), and a color set by hue and saturation is shown as such in apps.

### 1.18.0 (2026-09-15) — stable

- Changed: The listen address and port are now stored under the standard keys the admin's port-conflict check reads — another adapter set to the bridge's port is warned before it collides.
- Improved: Your configured Host / IP address survives the update unchanged — nothing to re-enter, and the bridge keeps listening where it did before.
- Fixed: Every light now keeps its number for good — deleting or reordering a light no longer shifts the others, so Alexa keeps switching the lamp it was set up with (numbered once, one restart).
- Fixed: A light whose datapoint is written by a script, vis or 0_userdata now follows every change — the bridge used to ignore values no device had confirmed.
- Fixed: A dimmer without an on/off state is no longer offered and stored again on every "Search lights" run, and a light named by a translated object name is offered under that name instead of its id.
- Fixed: Two lights bound to the same datapoint get two separate cards — deleting the second one used to remove the first.
- Fixed: A client that pairs while the bridge is still loading its client list no longer risks being refused until the next restart.
- Fixed: A light whose datapoint was deleted now reports itself unreachable with default values instead of serving the last value it had seen.
- Changed: A state attribute no Hue light has is answered with the bridge's own error 6 instead of a success — for single lights and groups alike.

### 1.17.1 (2026-09-07)

- Improved: The switch that turns off authentication now warns what it really does — every client on the network is then served without a key and can pair itself.

### 1.17.0 (2026-09-06)

- Fixed: Brightness and saturation left on "Auto" are now written in the unit the datapoint really uses — a percent dimmer no longer receives Hue values like 127 or 254.
- Fixed: The scale of a light added by hand is now determined from the datapoint as well, exactly like a light found by the search.
- Fixed: A pairing that could not be stored is no longer reported as successful — the client retries instead of losing access at the next restart.
- Fixed: A client key is now checked exactly as it was issued; a key that merely resembles a paired one is rejected.
- New: The instance now shows in the object tree whether the bridge is answering, and why not when it is not.
- Fixed: On a host with Docker or a VPN, the automatically announced address is now the real network address instead of a virtual one.
- Fixed: A light whose configured datapoint does not exist is reported as unreachable instead of pretending to work.
- Fixed: Edit and delete in the devices tab always act on the light you clicked, even when the list changed in the meantime.
- Improved: The first start after this update completes the scales of lights added earlier — if it finds anything to complete, the instance restarts once.

## License

MIT License

Copyright (c) 2020-2021 Christopher Holomek <holomekc.github@gmail.com>  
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