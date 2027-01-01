---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.maro.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.maro.svg
BADGE-Number of Installations: https://iobroker.live/badges/maro-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/maro-stable.svg
BADGE-Test and Release: https://github.com/brewtalist/ioBroker.maro/workflows/Test%20and%20Release/badge.svg
---
![Logo](../../admin/maro.png)

# ioBroker.maro

## MARO Model 1 Adapter für ioBroker

**Siehe auch:** [Übersicht und Änderungsprotokoll](https://github.com/brewtalist/ioBroker.maro/blob/main/README.md) | [English documentation](https://github.com/brewtalist/ioBroker.maro/blob/main/doc/en/README.md)

> Dies ist mein allererster ioBroker-Adapter. Rückmeldungen und Fehlerberichte sind sehr willkommen.

Bindet die Espressomaschine [**MARO Model 1**](https://maro.coffee/en/products/maro-model-1) über ihre **lokale REST-API** (Firmware 2.2.0 oder neuer) an ioBroker an.

**Die Kommunikation läuft nur lokal.** Der Adapter spricht direkt in deinem Netzwerk mit der Maschine. Ein Konto bei
der MARO-Cloud und eine Internetverbindung werden (vorerst) nicht genutzt.

> **Haftungsausschluss:** Dies ist ein inoffizielles Community-Projekt. Es steht in keiner Verbindung zur
> MARO Coffee Engineering GmbH und wird von ihr weder unterstützt noch empfohlen. „MARO“ und „Model 1“ sind Namen
> ihres jeweiligen Inhabers und werden nur verwendet, um zu beschreiben, mit welchem Gerät dieser Adapter arbeitet.
>
> Die Nutzung erfolgt auf eigene Verantwortung. Der Adapter wurde nach bestem Wissen sorgfältig entwickelt und getestet
> und verwendet nur die dokumentierte lokale API der Maschine. Er wird jedoch ohne jede Gewährleistung bereitgestellt
> (siehe [Lizenz](https://github.com/brewtalist/ioBroker.maro/blob/main/README.md#license)). Soweit gesetzlich zulässig, übernimmt der Autor keine Haftung für Schäden
> an der Maschine, an anderen Geräten oder Daten sowie für sonstige Folgen der Nutzung.

### Was der Adapter kann

- Den Status der Maschine lesen: Ab Firmware 2.2.1 meldet die Maschine jede Änderung selbst (Live-Updates), bei
  Firmware 2.2.0 fragt der Adapter sie ab, während eines Bezugs häufiger
- Die Maschine aufwecken (vorheizen) und schlafen legen
- Das Bezugsprofil für den nächsten Bezug auswählen
- Die Tassenheizung ein- und ausschalten und ihre Temperatur einstellen, den Aufheiz-Fortschritt anzeigen (Firmware
  2.2.2 oder neuer)
- Bezüge erkennen: Anzeige „Bezug läuft“, Beginn, Dauer und ein Zähler
- Einen leeren Wassertank und eine Störung der Maschine melden
- Weckzeiten: heizt die Maschine zu festen Zeiten aus dem Standby vor, schaltet auf Wunsch die Tassenheizung ein, hält
  sie auf Wunsch 10–60 Minuten warm und legt sie danach wieder schlafen
- „Ausgeschaltet“, „Fehler“ und „nicht konfiguriert“ erkennen
- Keine Befehle senden, während die Maschine ein Firmware-Update herunterlädt oder installiert
- Die Maschine über ihren Netzschalter einschalten, mit einem Gerät deiner Wahl (siehe
  [„Einschalten über den Netzschalter“](#einschalten-über-den-netzschalter))
- Das TLS-Zertifikat der Maschine gegen die MARO Root CA prüfen, **bevor** der API-Token (dein Zugangsschlüssel)
  gesendet wird

Was die lokale API **nicht** bietet: die Maschine einschalten (das kann der Adapter nur mit einem zusätzlichen Gerät am
Netzschalter), einen Bezug starten, Rezepte oder Brühtemperaturen ändern oder Shot-Daten lesen.

### Voraussetzungen

- MARO Model 1 mit Firmware 2.2.0 oder neuer (Live-Updates ab 2.2.1, Tassenheizung und Aufheiz-Fortschritt ab 2.2.2)
- ioBroker Admin 8.3.15 oder neuer
- Der API-Token der Maschine. Hostname bzw. IPv4-Adresse und deinen persönlichen API-Token zeigt die Maschine unter
  „System Einstellungen/System Info/API-Token“ an.
- Die Maschine muss **am Gerät eingeschaltet** sein. Der Adapter kann sie zwar aus dem Schlaf wecken, ihre API kann
  sie aber nicht einschalten (siehe „Einschalten über den Netzschalter“).
- Eine Adapterinstanz pro Maschine. Mit [ioBroker.discovery](https://github.com/ioBroker/ioBroker.discovery) 5.10.1 oder
  neuer wird die Maschine automatisch in deinem Netzwerk gefunden und eine Instanz mit ihrer Adresse vorgeschlagen; du
  trägst nur noch den API-Token ein.
- Eine feste IP-Adresse für die Maschine im Router wird empfohlen.
  Dazu den Hostnamen der MARO unter „Einstellungen/WIFI/Details/Hostname“ ablesen, er beginnt mit „MM1-EG…“. Diesen
  kannst du z. B. in deiner FRITZ!Box unter „Netzwerk/Netzwerkverbindungen“ suchen und den Eintrag dort bearbeiten
  (Stift). In den „Details zum Gerät“ unter „Heimnetz/IPv4-Adresse“ dann die Option „IPv4-Adresse dauerhaft zuweisen“
  aktivieren (Menünamen von FRITZ!OS 8.51, bei anderen Versionen können sie abweichen).

### Getestet mit

| Komponente | Version |
|---|---|
| MARO Model 1 Firmware | 2.2.0, 2.2.1, 2.2.2 |
| js-controller | 7.2.5 |
| Admin | 8.3.27 |
| Node.js | 24.24.0 |

### Einstellungen

| Reiter | Einstellung | Vorgabe |
|---|---|---|
| Verbindung | Adresse der Maschine (IP oder Hostname), Pflichtfeld | – |
| Verbindung | Port (HTTPS) | 443 |
| Verbindung | API-Token, Pflichtfeld (verschlüsselt gespeichert) | – |
| Verbindung | Knopf „Verbindung testen“ (liest Status und Profile) | |
| Verbindung | Anzeige der verwendeten API (Live-Updates oder Abfrage) | |
| Zertifikat | Eigener Zertifikat-Fingerprint (SHA-256), optional | leer |
| Zertifikat | Knöpfe „Zertifikat der Maschine anzeigen“, „Fingerprint übernehmen“ (nur für ein Zertifikat, das nicht von der MARO Root CA ausgestellt ist, nach ausdrücklicher Bestätigung), „Eigenen Fingerprint entfernen“ | |
| Abfrage und Bezug | Abfragetakt während eines Bezugs | 1 s (1–5) |
| Abfrage und Bezug | Abfragetakt, wenn die Maschine wach ist | 2 s (2–20) |
| Abfrage und Bezug | Abfragetakt, wenn die Maschine schläft (Heizung aus) | 30 s (10–300) |
| Abfrage und Bezug | Nachprüfung bei Störung (ausgeschaltet oder Fehler) | 30 s (10–60) |
| Abfrage und Bezug | Mindestdauer für einen gezählten Bezug | 5 s (3–60) |
| Tassenheizung | Temperatur beim Aktivieren durch den Adapter | 42 °C (31–55) |
| Tassenheizung | Wenn bei schlafender MARO die Tassenheizung manuell aktiviert wird: Anforderung erst beim nächsten Aufwecken berücksichtigen oder MARO sofort aufwecken | nächstes Aufwecken |
| Netzschalter | Netzschalter-Datenpunkt, Wert zum Einschalten | leer |
| Netzschalter | MARO vor jeder geplanten Weckzeit einschalten; vor einem manuellen Wecken (`status.awake`) | aus |

Die Abfragetakte gelten nur bei Firmware 2.2.0 oder wenn die Maschine keine Live-Updates liefert. Solange Live-Updates
verwendet werden, sind sie in den Einstellungen ausgegraut. Die Mindestdauer für einen gezählten Bezug gilt immer.

Je größer der Abfragetakt im wachen Zustand, desto später wird ein Bezug erkannt und desto kürzer fällt die gemessene
Dauer aus.

Hinweise zum Verhalten der Maschine:

| Status | Heizung | Display |
|---|---|---|
| `sleeping` | aus (Energiesparmodus, Blatt-Symbol an der Maschine) | an oder aus, gesperrt oder entsperrt |
| `idle` | an | entsperrt |
| `preheating` | an, heizt noch auf | gesperrt |
| `preheated` | an, auf Temperatur | gesperrt |

- Einige Zeit nach der letzten Benutzung sperrt die Maschine ihr Display (`idle` → `preheated`), später wechselt sie in
  den Energiesparmodus (`sleeping`). Beide Zeiten stellt man an der MARO in den Energieoptionen in ganzen Minuten ein
  („Zeit bis Bildschirmsperre“ und „Zeit bis Eco-Modus“). Beobachtet mit Firmware 2.2.2: Das Display sperrt etwa eine
  Minute nach der eingestellten Zeit; der Energiesparmodus beginnt etwa die eingestellte Zeit nach der letzten
  Benutzung, bei entsperrtem Display direkt aus `idle`. Das automatische Schlafenlegen stellt man deshalb an der MARO
  ein, nicht im Adapter.
- Das Entsperren des Displays im Energiesparmodus meldet die Maschine nicht, erst das Einschalten der Heizung (`idle`).
- Den Aufheiz-Fortschritt (`status.preheatProgress`, Firmware 2.2.2) meldet sie in jedem Status mit Heizung, auch bei
  entsperrtem Display (`idle`): etwa einmal pro Prozent, aus kaltem Zustand rund 2 Minuten, bei warmer Maschine wenige
  Sekunden. Auf Temperatur wird er wieder leer; bei entsperrtem Display bleibt der Status `idle`, „auf Temperatur“
  sieht man dann nur am leeren Fortschritt.
- Wassertank: Die API meldet nur `water_empty` (Tank leer) und `water_full` (nachgefüllt, wartet auf die Bestätigung
  an der Maschine). Das Entnehmen des Tanks und die Meldung „Wassertank bald leer“ meldet sie nicht (getestet mit
  Firmware 2.2.2, im Energiesparmodus und im Wachzustand).
- Das Spülen der Brühgruppe meldet sie als `cleaning` (beobachtet mit Firmware 2.2.1).
- „Standby“ im Dialog des Netzschalters schaltet das Display aus, die API meldet aber `preheated`, nicht `sleeping`
  (beobachtet mit Firmware 2.2.2 an einer noch warmen Maschine). Nur die API-Aktion „sleep“ und der Energiesparmodus
  führen zu `sleeping`.
- Ohne Änderung wiederholt die Maschine ihren Status alle 60 s nach ihrer eigenen Uhr, für alle Verbindungen in
  derselben Sekunde; Änderungen meldet sie sofort.

Ist die WLAN-Verbindung der Maschine schwach, können einzelne Anfragen in eine Zeitüberschreitung laufen. Der Adapter
toleriert bis zu zwei fehlgeschlagene Anfragen in Folge und fragt langsamer ab, solange die Maschine langsam antwortet.
Die Antwortzeiten stehen im Debug-Log.

### Live-Updates (Firmware 2.2.1 oder neuer)

Bei jedem Start ermittelt der Adapter die API der Maschine (`info.api`):

| `info.api` | Bedeutung |
|---|---|
| `events` | API v1 mit Live-Updates: Die Maschine sendet Status und Profile bei jeder Änderung, es wird nichts abgefragt |
| `v1-polling` | API v1, aber die Maschine verweigert die Live-Updates: Status und Profile werden abgefragt, Live-Updates werden alle 5 Minuten erneut versucht |
| `legacy` | API ohne Version (Firmware 2.2.0): Status und Profile werden abgefragt |

Nach einem Firmware-Update von 2.2.0 auf 2.2.1 wechselt der Adapter von selbst auf Live-Updates. Die Zeiten folgen der
offiziellen Python-Bibliothek von MARO [maro-api](https://github.com/MARO-COFFEE/maro-python-api): Eine Verbindung, über
die 150 s lang keine Daten kommen, gilt als unterbrochen (die Maschine wiederholt ihren Status alle 60 s). Eine
unterbrochene Verbindung wird nach 1 s neu aufgebaut, dann nach 2, 4 … bis 60 s, jeweils mit einem Zufallsfaktor
zwischen 0,5 und 1. Lässt sich die Verbindung dreimal in Folge nicht aufbauen, gilt die Maschine als ausgeschaltet.

Mit dem Loglevel „debug“ schreibt der Adapter jeden Statuswechsel ins Log und ab Firmware 2.2.2 auch die Änderungen
der Tassenheizung, des aktiven Profils und der Update-Phase; den Aufheiz-Fortschritt nur bei Beginn, bei jedem Viertel
und am Ende. Mit dem Loglevel „silly“ zusätzlich die Rohdaten jedes Ereignisses, das sich vom vorigen unterscheidet.

### Firmware-Updates der Maschine

Während die Maschine ein Firmware-Update herunterlädt (`status.update` = `downloading`) oder installiert
(`installing`), sendet der Adapter keinen Befehl an sie. Er prüft das, wenn ein Befehl ausgelöst wird, und noch einmal
direkt vor dem Senden. „ready“ (das Update wartet auf die Bestätigung an der Maschine) sperrt nichts, denn bis dahin
arbeitet die Maschine normal.

| Auslöser | Während `downloading` / `installing` |
|---|---|
| Weckzeit | wartet höchstens 10 Minuten nach der Startzeit und weckt die Maschine, sobald das Update beendet ist; sonst entfällt der Eintrag samt „warm halten“ |
| „warm halten“ | pausiert, läuft nach dem Update weiter, solange der Zeitraum noch offen ist |
| „danach schlafen legen“ | wird nach dem Update gesendet, wenn die Maschine noch bereit oder vorgeheizt ist (höchstens 60 Minuten) |
| Tassenheizung (manuell, Zeitplan, Zurückstellen) | wird vorgemerkt (`cupTray.request` = 1) und nach dem Update gesendet |
| `status.awake`, `profile.active` | abgelehnt mit Warnung, der Datenpunkt wird zurückgesetzt |
| Netzschalter | wird nicht betätigt (siehe „Einschalten über den Netzschalter“) |

Das Warten und das Ende des Updates stehen als Info im Log. Bei der Installation startet die Maschine neu; der Adapter
behält die zuletzt bekannte Phase, bis sie sich wieder meldet.

### Weckzeiten

**So sind Weckzeiten gedacht:** Aktiviere an der MARO den Energiesparmodus und lass die Maschine dauerhaft
eingeschaltet. Sie schaltet dann die Brühgruppenheizung nach einiger Zeit von selbst ab, wenn sie nicht benutzt wird
(Einstellungen dazu findest du in deiner MARO). Die Weckzeiten dieses Adapters sorgen nun dafür, dass sie zu
gewünschten Zeiten vorgeheizt ist. Auf Wunsch hält der Adapter sie danach eine Weile warm (weckt sie also wieder, wenn
der in der MARO eingestellte Energiesparmodus greift) und legt sie anschließend wieder schlafen.

Im Reiter „Weckzeiten“ schaltest du die Weckzeiten ein und legst mit „+“ Einträge an:

| Spalte | Bedeutung |
|---|---|
| aktiv | Eintrag ein/aus |
| Tage | täglich, Mo–Fr, Sa+So oder ein einzelner Wochentag |
| Startzeit | Uhrzeit des Weckens |
| Tassenheizung | „Einstellung der MARO“ lässt die Tassenheizung unverändert; „Aktivieren“ schaltet sie für diesen Eintrag ein (Firmware 2.2.2 oder neuer, siehe „Tassenheizung“) |
| warm halten | schläft die Maschine in dieser Zeit ein, wird sie kurz darauf wieder geweckt |
| Dauer | 10–60 Min. (nur mit „warm halten“) |
| danach schlafen legen | die Maschine am Ende gezielt schlafen legen (nur mit „warm halten“) |

Regeln:

- Die Maschine wird nur geweckt, wenn sie erreichbar ist und schläft (Heizung aus). Ist sie zur Startzeit
  ausgeschaltet, wird dieser Weckvorgang ausgelassen, außer sie wird über ihren Netzschalter eingeschaltet (siehe
  unten). Andere Einträge und die folgenden Tage sind davon nicht betroffen.
- Ein fehlgeschlagenes Wecken (zum Beispiel weil die Maschine beschäftigt ist) wird nach 1 Minute wiederholt,
  höchstens 3-mal.
- „warm halten“ weckt die Maschine höchstens alle 30 s. Legst du die Maschine während des Zeitraums über
  `status.awake` schlafen, pausiert das Warmhalten bis zum Ende des Zeitraums. Der Adapter kann nicht unterscheiden,
  ob die Maschine am Gerät oder von ihrem Energiemanagement schlafen gelegt wurde.
- „danach schlafen legen“ wartet, bis eine laufende Tätigkeit (Bezug, Dampf …) beendet ist, höchstens 15 Minuten.
- Es gilt die Uhrzeit des ioBroker-Hosts. Der Tag bezieht sich auf die Startzeit, ein Eintrag kann also über
  Mitternacht hinaus laufen.
- Ein Start, der erst mehr als 5 Minuten zu spät bemerkt wird (zum Beispiel nach einem Sprung der Systemuhr oder einem
  pausierten System), wird ausgelassen. Ein Warmhalte-Zeitraum, der in diesem Moment noch läuft, wird fortgesetzt.
- Während eines Firmware-Updates wird nichts gesendet, siehe „Firmware-Updates der Maschine“.
- **Jedes Wecken über die API sperrt das Display der Maschine** (so ist die API MARO-seitig gebaut). Es muss am Gerät
  entsperrt werden. Mit „warm halten“ kann das mehrfach passieren.

### Tassenheizung (Firmware 2.2.2 oder neuer)

Die Zieltemperatur der Tassenheizung ist eine Einstellung der MARO, die bleibt, bis sie geändert wird (31–55 °C,
darunter aus). Der Adapter liest sie aus jedem Status und kann sie ändern:

- `cupTray.enabled` schaltet sie ein (mit der Temperatur aus dem Reiter „Tassenheizung“) oder aus.
- `cupTray.targetTemperature` setzt die Temperatur und schaltet sie damit ein.
- Ein Wert, der bei schlafender MARO gesendet wird, gilt ab dem nächsten Aufwecken (beobachtet mit Firmware 2.2.2).
  Im Schlaf kann die MARO die Tassenablage nicht beheizen, und Aufwecken heizt immer die ganze Maschine auf; eine
  Tassenheizung ohne Brühgruppe bietet die API nicht.
- Im Energiesparmodus lässt sich die Tassenheizung an der Maschine einstellen, sie ist dann aber inaktiv (dunkler
  dargestellt), und die API meldet keinen Wert. Eine Änderung am Gerät in dieser Zeit sieht man in `cupTray.*` erst,
  wenn die Heizung wieder läuft; bis dahin zeigt der Adapter die zuletzt bekannte Einstellung.
- Ist die MARO nicht erreichbar, wartet die Anforderung (`cupTray.request` = 1) und wird gesendet, sobald sie wieder
  erreichbar ist, auch nach einem Neustart des Adapters.
- Option „MARO sofort aufwecken“: Nach `cupTray.enabled` = `true` weckt der Adapter eine schlafende MARO sofort. Wurde
  sie am Netzschalter ausgeschaltet, wird sie vorher eingeschaltet, wenn das für manuelles Wecken eingerichtet ist
  (siehe „Einschalten über den Netzschalter“).

**Weckzeiten:** Mit „Tassenheizung: Aktivieren“ liest der Adapter nach dem Wecken die aktuelle Einstellung der MARO und
schaltet die Tassenheizung mit der Temperatur aus dem Reiter „Tassenheizung“ ein. Am Ende des Eintrags stellt er die
vorherige Einstellung wieder her: am Ende von „warm halten“, ohne „warm halten“, wenn die MARO einschläft oder nicht
mehr erreichbar ist. Wurde die Tassenheizung zwischendurch geändert (an der Maschine oder über `cupTray.*`), wird nichts
zurückgestellt. Ein Neustart des Adapters während eines Eintrags beendet ihn ohne Zurückstellen.

Bei älterer Firmware sind die Einstellungen der Tassenheizung ausgegraut und `cupTray.*` bleibt leer; Schreiben wird
mit einer Warnung abgelehnt. Die Firmware erkennt der Adapter am Status der Maschine (`info.cupTraySupported`).

Der Datenpunkt `schedule.enabled` (siehe unten) lässt sich mit eigenem Skript schalten (zum Beispiel für Urlaub oder
Anwesenheit), ohne den Adapter neu zu starten. Der Schalter in den Einstellungen legt nur den Anfangswert fest. Wird er
in den Einstellungen geändert, überschreibt er den Datenpunkt.

### Einschalten über den Netzschalter

Ist die MARO an ihrem Netzschalter ausgeschaltet, ist auch ihre API aus. Der Adapter kann sie dann weder wecken noch
erreichen, und eine Weckzeit verfällt. Über die API lässt sich die Maschine nicht einschalten, das geht nur über ihren
Netzschalter.

Dafür kann der Adapter vor dem Wecken einen beliebigen Datenpunkt in ioBroker schalten. Dahinter steckt zum Beispiel
ein Gerät, welches den Netzschalter der Maschine mechanisch drückt, etwa ein SwitchBot Bot.

**Ablauf**
1. Zur Weckzeit (oder beim manuellen Wecken über `status.awake` oder die Tassenheizung, wenn eingeschaltet) prüft der
   Adapter, ob die Maschine **sicher ausgeschaltet** ist (siehe unten).
2. Ist sie das, schreibt er den eingestellten Wert in den Netzschalter-Datenpunkt.
3. Er wartet 50 s, bis die Maschine gestartet ist. Danach versucht er sie alle 5 s zu erreichen, höchstens 3 Minuten
   lang.
4. Sobald sie erreichbar ist, weckt er sie wie gewohnt.

Ist sie nach 3 Minuten nicht erreichbar, schreibt der Adapter eine Warnung ins Log.

**Wann der Netzschalter betätigt wird**

Ein Druck auf den Netzschalter einer *eingeschalteten* MARO öffnet einen Dialog („Ausschalten“, „Standby“, „Abbruch“)
mit einem 14-s-Countdown; ohne Eingabe schaltet sie aus. Das gilt auch im Standby. Deshalb betätigt der Adapter den
Netzschalter nur, wenn alle drei Bedingungen erfüllt sind:
- **Die Maschine wurde an ihrem Netzschalter ausgeschaltet.** Das erkennt der Adapter daran, wie die Verbindung endet:
  Die API stoppt (die Maschine antwortet mit HTTP 503), während die Maschine noch kurz im Netz ist, und erst danach
  verschwindet sie. Einen letzten Status sendet die Maschine vorher nicht (kein `shutting_down`, beobachtet mit Firmware
  2.2.1 und 2.2.2). Bei einem WLAN-Aussetzer verschwindet sie ohne diese Spur. Der Netzschalter wird dann **nie**
  betätigt.
- **Vor dem Ausschalten war die Maschine in Ruhe:** schlafend, bereit, vorheizend oder vorgeheizt.
- **Es lief kein Firmware-Update.** Nach einem Update schaltet man die MARO laut Hersteller selbst wieder ein.

Ist eine Bedingung nicht erfüllt, etwa nach einem Stromausfall, bleibt die Maschine aus. Der Adapter nennt den Grund im
Log und in `info.powerSwitch`.

**Weitere Hinweise**
- Der Adapter schaltet nur ein, nie aus. Einen Wert zum Zurückstellen gibt es bewusst nicht, denn je nach Gerät könnte
  das ein Ausschalten bedeuten.
- Ob das Gerät den Netzschalter wirklich gedrückt hat, kann der Adapter nicht prüfen. Er merkt nur, ob die Maschine
  danach erreichbar wird.
- Nach einem erkannten Ausschalten versucht der Adapter alle 10 s statt bis zu 60 s, die Maschine wieder zu erreichen.
  So wird sie auch nach dem Einschalten von Hand schnell erkannt. Bei WLAN-Aussetzern bleiben die Zeiten der
  MARO-Bibliothek unverändert.

Die Einstellungen stehen im Reiter „Netzschalter“. Den Wert zum Einschalten wählst du aus den Werten des Datenpunkts
(boolean oder eine Werteliste), sonst gibst du ihn ein, und er wird gegen den Typ des Datenpunkts geprüft. Die Optionen
sind erst wählbar, wenn Datenpunkt und Wert eingetragen sind.

### Datenpunkte

| Datenpunkt | Typ | Zugriff | Beschreibung |
|---|---|---|---|
| `info.connection` | boolean | R | Maschine erreichbar und Anfragen erfolgreich |
| `info.lastError` | string | R | letzte Fehlermeldung |
| `info.api` | string | R | verwendete API: `events`, `v1-polling` oder `legacy` (siehe „Live-Updates“) |
| `info.certificate` | string | R | `standard` (MARO Root CA) oder `custom` (eigener Fingerprint) |
| `info.machineId` | string | R | ID der Maschine (Firmware 2.2.1 oder neuer) |
| `info.appVersion` | string | R | Version der App der Maschine (Firmware 2.2.1 oder neuer) |
| `info.osVersion` | string | R | Version des Betriebssystems der Maschine (Firmware 2.2.1 oder neuer) |
| `info.switchedOff` | boolean | R | die Maschine wurde an ihrem Netzschalter ausgeschaltet (vom Adapter erkannt) |
| `info.cupTraySupported` | boolean | R | die Firmware unterstützt die Tassenheizung (2.2.2 oder neuer), leer, bis die Maschine einmal erreicht wurde |
| `info.powerSwitch` | string | R | Einschalten über den Netzschalter: `ready`, `blockedStatus`, `blockedUpdate`, `notSwitchedOff`, `triggered`, `failed`, leer wenn die Maschine an ist (siehe „Einschalten über den Netzschalter“) |
| `status.state` | string | R | Status der Maschine, dazu `offline`, `error` und `unconfigured` vom Adapter |
| `status.update` | string | R | Firmware-Update der Maschine: `downloading`, `ready` (wird installiert, sobald an der Maschine zugestimmt wird), `installing`, leer wenn keins (Firmware 2.2.1 oder neuer) |
| `status.awake` | boolean | R/W | `true` = wecken/vorheizen, `false` = schlafen (auch `false`, solange die Heizung aus ist) |
| `status.screenLocked` | boolean | R | Display gesperrt (`preheating`/`preheated`): nach einem Wecken aus der Ferne und von der Maschine selbst nach der in ihren Energieoptionen eingestellten Zeit; Entsperren an der Maschine |
| `status.waterEmpty` | boolean | R | die Maschine meldet einen leeren Wassertank (`water_empty`); ein entnommener Tank oder „bald leer“ wird nicht gemeldet; leer, solange die Maschine nicht erreichbar ist |
| `status.fault` | boolean | R | die Maschine meldet eine Störung (`panic`) und braucht einen Neustart; leer, solange die Maschine nicht erreichbar ist |
| `status.preheatProgress` | number | R | Aufheiz-Fortschritt der Maschine in %, auch bei entsperrtem Display; leer, solange sie nicht aufheizt (Firmware 2.2.2 oder neuer) |
| `cupTray.enabled` | boolean | R/W | Tassenheizung an/aus; an verwendet die Temperatur aus den Einstellungen |
| `cupTray.targetTemperature` | number | R/W | Zieltemperatur der Tassenheizung in °C (31–55); Schreiben setzt sie und schaltet ein; behält ihren Wert, wenn ausgeschaltet |
| `cupTray.heatingPossible` | boolean | R | die Maschine kann die Tassenablage gerade beheizen (`false` im Schlaf, beim Bezug, Dampf …) |
| `cupTray.request` | number | R | Anforderung, die auf die Maschine wartet: `0` keine, `1` wartet, bis sie erreichbar ist, `2` sie wird über den Netzschalter eingeschaltet, `3` sie wird geweckt |
| `profile.active` | string | R/W | ID des aktiven Profils, mit einer Liste aller Profile (ab Firmware 2.2.2 auch mit jedem Status aktualisiert) |
| `profile.activeName` | string | R | Name des aktiven Profils |
| `profile.list` | string | R | alle Profile als JSON |
| `brew.running` | boolean | R | ein Bezug läuft |
| `brew.lastStart` | number | R | Beginn des letzten gezählten Bezugs (Zeitstempel) |
| `brew.lastDuration` | number | R | Dauer des letzten gezählten Bezugs in Sekunden |
| `brew.count` | number | R | Anzahl gezählter Bezüge (bleibt über Neustarts erhalten) |
| `brew.countReset` | boolean | W | `true` schreiben setzt `brew.count` zurück (andere Werte werden ignoriert) |
| `schedule.enabled` | boolean | R/W | Weckzeiten ein/aus (ohne Neustart) |
| `schedule.skipNext` | boolean | R/W | die nächste Weckzeit einmalig auslassen; setzt sich selbst zurück |
| `schedule.active` | boolean | R | ein Warmhalte-Zeitraum läuft |
| `schedule.current` | string | R | laufender Eintrag als Text, z. B. `Mo–Fr 06:30, warm halten 30 min`, sonst `keiner`; in der Sprache des Systems. In Skripten besser `schedule.active` verwenden. |
| `schedule.next` | number | R | Beginn der nächsten Weckzeit (Zeitstempel), 0 wenn keine |

### Verbindungsanzeige

| Situation | Mit Gerät verbunden | `status.state` |
|---|---|---|
| alles in Ordnung | ja (grün) | z. B. `idle` |
| Adresse oder Token fehlt | nein (gelb) | `unconfigured` |
| Maschine ausgeschaltet oder im Netzwerk nicht erreichbar | nein (gelb) | `offline` |
| Token abgelehnt, unerwartete Antwort, Zertifikat nicht vertrauenswürdig | nein (gelb) | `error` |

Ein nicht vertrauenswürdiges Zertifikat erzeugt zusätzlich eine ioBroker-Benachrichtigung. Der API-Token wird in diesem
Fall nie gesendet.

### Hinweise zur Sicherheit

- Die Maschine bietet nur HTTPS (TLS 1.3) mit einem Zertifikat der nicht öffentlichen „MARO Root CA“ für den Namen
  `maro-api`. Wie von MARO empfohlen, vertraut der Adapter dieser Root CA (im Adapter enthalten, SHA-256-Fingerprint
  `51:0F:C8:5E:B6:AB:CD:26:D7:13:EA:D3:83:91:06:65:BA:75:8B:8C:43:C5:C1:28:BC:6F:A8:D5:2E:2A:58:C6`), prüft das
  Zertifikat der Maschine dagegen und sendet erst danach den API-Token. Laut MARO kann sich das Zertifikat der
  Maschine ohne Ankündigung ändern; du musst dann nichts tun.
- Mit Firmware 2.2.0 verwenden alle Maschinen dasselbe Zertifikat (die getestete Maschine mit 2.2.1 verwendet es
  weiterhin). Die Prüfung schützt davor, dass sich andere Geräte in deinem Netzwerk als die Maschine ausgeben. Sie
  schützt nicht vor jemandem, der den Schlüssel einer Maschine ausgelesen hat.
- Bis Version 0.3 hat der Adapter das Zertifikat der Firmware 2.2.0 anhand seines Fingerprints geprüft. Beim ersten
  Start einer neueren Version wird dieser Wert einmalig aus den Einstellungen entfernt (die Instanz startet dabei neu).
  Ein von dir übernommener eigener Fingerprint bleibt erhalten und gilt zusätzlich zur Root CA.
- Empfehlung: Bring die Maschine in ein eigenes IoT- oder Gastnetz und erlaube nur ioBroker den Zugriff auf Port 443.

### Bekannte Probleme

**Erreichbarkeit der Maschine im Standby (Firmware 2.2.0):** Im Standby verliert die Maschine regelmäßig ihre
Netzwerkverbindung. In einem Test über Nacht **ohne den Adapter** (Ping jede Sekunde) war die Maschine 8-mal für
jeweils 20–27 Minuten nicht erreichbar, ab 03:00 Uhr fast genau alle 56 Minuten. Dazu kamen etwa alle 5 Minuten kurze
Phasen mit 1–3 s Verzögerung. Der Adapter hat darauf keinen Einfluss. Während einer solchen Phase

- wechselt `status.state` zu `offline` und die Verbindungsanzeige wird gelb,
- können Weckzeiten nicht ausgeführt werden (sie werden ausgelassen und protokolliert),
- werden keine Befehle gesendet.

Der Adapter erkennt die Rückkehr der Maschine automatisch. Beobachtest du dasselbe Verhalten, sieh bitte in den
Ereignissen deines Routers zur Maschine nach. Die Ursache liegt vermutlich bei der Maschine.

Mitschnitte an den Access Points eines FRITZ!-Mesh (Firmware 2.2.1, Dezember 2026) zeigten: Während dieser langen
Ausfälle (25–48 Minuten) bleibt die Maschine mit dem WLAN verbunden und beantwortet sogar die regelmäßigen
Schlüssel-Erneuerungen des Access Points, aber Ping, ARP und TCP kommen nicht durch; die Ausfälle beginnen und enden
ohne jedes WLAN-Ereignis. Die Access Points verhielten sich korrekt. Die Befunde sind an MARO weitergegeben. In einem
Mesh wechselt die Maschine außerdem recht oft von selbst den Access Point, jeweils mit einer kurzen Unterbrechung von
wenigen Sekunden.

### Anfragen an die Maschine

Abgesehen von der Verbindung für die Live-Updates laufen alle Anfragen einer Instanz streng nacheinander, nie
gleichzeitig. Zwischen zwei Anfragen liegen mindestens
0,5 s, nach einer Anfrage, die an einer nicht erreichbaren Maschine gescheitert ist, 5 s Pause. Befehle derselben Art
(wecken/schlafen, Profil, Tassenheizung) ersetzen sich gegenseitig, solange sie warten: Nur der neueste wird gesendet, und ein Befehl,
der länger als 30 s gewartet hat, wird mit einer Warnung verworfen. Verbindungen werden nach jeder Anfrage sauber
geschlossen.

Wecken, Schlafen und Profilwechsel nimmt die Maschine laut MARO nur an, wenn sie bereit ist. Schlafend, mit gesperrtem
Display und beim Vorheizen gilt sie als bereit. Sonst, etwa beim Bezug, Dampf oder Spülen, antwortet sie mit „busy“
(HTTP 409). Der Adapter schreibt dann eine Warnung ins Log und nach `info.lastError` und setzt den Datenpunkt auf den
tatsächlichen Wert zurück. Der Befehl wird nicht wiederholt, außer beim Wecken durch den Zeitplan (siehe oben).
Während eines Firmware-Updates wird kein Befehl gesendet (siehe „Firmware-Updates der Maschine“).

### Danksagung

Dieser Adapter wurde für ioBroker geschrieben. Das Wissen über die lokale API stammt aus der OpenAPI-Beschreibung, die
die Maschine selbst bereitstellt. Vielen Dank an:

- die MARO Coffee Engineering GmbH für die offizielle Python-Bibliothek
  [MARO-COFFEE/maro-python-api](https://github.com/MARO-COFFEE/maro-python-api) (MIT-Lizenz): Die Zeiten der
  Live-Updates und die Zertifikatsprüfung folgen ihr, die Root CA stammt aus ihr, und der Parser für die Live-Updates
  (`lib/sseParser.js`) ist eine Portierung ihrer `sse.py`, mit dem Lizenzhinweis in der Datei.

sowie an die Autoren zweier Home-Assistant-Integrationen, deren Arbeit sehr geholfen hat:

- [ressl/maro-model-1](https://github.com/ressl/maro-model-1): das Zertifikat der Firmware 2.2.0, das bis Version 0.3
  hinterlegt war, Erfahrungen mit dem Wiederholen von Anfragen nach kurzen Verbindungsabbrüchen sowie Ideen zur
  Bezugserkennung und zum morgendlichen Vorheizen, aus denen der Bezugszähler und die Weckzeiten entstanden sind.
- [Zaunei/hass_integration_maro_community](https://github.com/Zaunei/hass_integration_maro_community): der rein lokale
  Ansatz und die Idee, ein unbekanntes Zertifikat vom Benutzer bestätigen zu lassen.

### Änderungsprotokoll

Das Änderungsprotokoll steht in der [Übersicht](https://github.com/brewtalist/ioBroker.maro/blob/main/README.md#changelog).

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.6.1 (2026-12-28)
* (brewtalist) firmware update: while the machine downloads or installs an update, no command is sent; wake-up times wait at most 10 min, keeping warm pauses, cup tray requests are sent afterwards, manual commands are rejected with a warning
* (brewtalist) new states status.waterEmpty (water tank empty) and status.fault (fault, restart needed), with a line in the log
* (brewtalist) log level debug: changes of the cup tray heating, the active profile, the update phase and the preheating progress (in steps); log level silly: raw data of the machine
* (brewtalist) documentation: status and screen of the machine, its energy options (screen lock, energy-saving mode), preheating progress and water tank as measured with firmware 2.2.2

### 0.6.0 (2026-12-27)
* (brewtalist) firmware 2.2.2: cup tray heating (new channel cupTray: switch on/off, temperature, request waiting for the machine), preheating progress (status.preheatProgress), active profile with every status
* (brewtalist) wake-up schedule: new column "Cup tray" switches the cup tray heating on for an entry and restores the previous setting afterwards
* (brewtalist) new tab "Cup tray heating": temperature for switching it on, optionally wake the MARO at once; greyed out before firmware 2.2.2 (info.cupTraySupported)
* (brewtalist) power switch: clearer option texts, also used before waking the machine for the cup tray heating
* (brewtalist) documentation split: short overview with changelog in the README, the full documentation in English (doc/en) and German (doc/de)
* (brewtalist) documentation: notes on the network outages of the machine, the dialog of its power switch and ioBroker.discovery

### 0.5.0 (2026-12-19)
* (brewtalist) switching on via the power switch: a data point of your choice (e.g. a device that presses the power switch) is used before a wake-up, only if the machine was certainly switched off at its power switch while at rest
* (brewtalist) the adapter recognises when the machine is switched off at its power switch (new states info.switchedOff and info.powerSwitch) and then notices faster when it is switched on again
* (brewtalist) the debug log no longer reports "event stream opened" for a rejected event stream
* (brewtalist) README: link to the German documentation
* (brewtalist) Admin 8.3.15 or newer is required

### 0.4.0 (2026-12-18)
* (brewtalist) firmware 2.2.1: API v1 is used, with automatic fallback to the API of firmware 2.2.0
* (brewtalist) firmware 2.2.1: live updates (server-sent events) instead of polling, timings as in the official MARO python library
* (brewtalist) the certificate is verified via the MARO Root CA; a custom fingerprint is optional, the pinned standard fingerprint is removed from the settings
* (brewtalist) new states info.api, info.machineId, info.appVersion, info.osVersion and status.update
* (brewtalist) the settings show the API in use and grey out the polling intervals while live updates are in use
* (brewtalist) Admin 8.0.9 or newer is required
* (brewtalist) status texts as in the OpenAPI description of the machine
* (brewtalist) README: use at own risk, commands only while the machine is idle, firmware 2.2.1 tested

### 0.3.5 (2026-12-16)
* (brewtalist) German documentation added (doc/de/README.md)
* (brewtalist) README updated: tested versions, how to set a fixed IP address, purpose of the wake-up schedule

### 0.3.4 (2026-12-15)
* (brewtalist) `brew.countReset` only resets the counter when `true` is written
* (brewtalist) status is polled with the interval of the new status right after a command
* (brewtalist) wake-ups that are noticed more than 5 min late (clock jump, paused system) are skipped
* (brewtalist) `info.connection` and `brew.running` are set to false when the adapter stops
* (brewtalist) port of the machine can be set in the settings
* (brewtalist) names of objects changed by the user are kept
* (brewtalist) durations of the wake-up schedule are translated

### 0.3.3 (2026-12-14)
* (brewtalist) names of all channels and states translated into all languages of ioBroker
* (brewtalist) tab bar of the settings dialog readable on small screens

### 0.3.2 (2026-12-14)
* (brewtalist) messages of the settings dialog (connection test, certificate) are shown in all languages of ioBroker
* (brewtalist) unexpected database errors during polling are logged instead of stopping the adapter

### 0.3.1 (2026-12-13)
* (brewtalist) releases are published automatically from GitHub with npm provenance (trusted publishing)
* (brewtalist) older changelog entries moved to CHANGELOG_OLD.md
* (brewtalist) no functional changes

### 0.3.0 (2026-12-13)
* (brewtalist) adapter renamed from maro-community to maro, new npm package iobroker.maro. Existing installations: install maro, enter the settings again, then remove maro-community. Versions up to 0.2.6 were published as iobroker.maro-community.

Older changes (published as iobroker.maro-community) are listed in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2026 brewtalist <brewtalist@hiddessen.de>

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