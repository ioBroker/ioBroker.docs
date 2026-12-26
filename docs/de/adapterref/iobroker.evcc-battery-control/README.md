---
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.evcc-battery-control.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.evcc-battery-control.svg
BADGE-Number of Installations: https://iobroker.live/badges/evcc-battery-control-installed.svg
BADGE-Current version in stable repository: https://iobroker.live/badges/evcc-battery-control-stable.svg
BADGE-Test and Release: https://github.com/Schimi1983/ioBroker.evcc-battery-control/workflows/Test%20and%20Release/badge.svg
BADGE-GitHub Sponsors: https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white
BADGE-PayPal: https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white
---
# ioBroker.evcc-battery-control – Anleitung

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Spenden-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Verbindet deine Hausakkus mit [evcc](https://evcc.io) und hält die Leistung an deinem Netzzähler bei **0 W**: Bezieht das Haus Strom aus dem Netz, entladen die Akkus; speist die Solaranlage ins Netz ein, laden sie. Funktioniert mit einem oder mehreren Akkus, auch von verschiedenen Herstellern. evcc entscheidet, was die Akkus tun sollen (z. B. nachts günstig aus dem Netz laden, beim Schnellladen des Autos nicht entladen). Ohne evcc macht der Adapter reine Nulleinspeisung.

> ℹ️ Ein Community-Projekt, kein Teil von evcc und nicht der [evcc-Adapter](https://github.com/Newan/ioBroker.evcc) (der zeigt Ladepunkte und Fahrzeuge von evcc in ioBroker).

> ⚠️ **Frühe Version (0.x).** Teste sie, während du deine Anlage beobachtest. Lass nie zwei Regelungen gleichzeitig auf denselben Akku schreiben (z. B. diesen Adapter und die Automatik eines anderen Adapters oder ein Skript).

> ⚠️ **Nutzung auf eigene Gefahr.** Der Adapter steuert das Laden und Entladen deiner Akkus. Es gibt keine Gewährleistung und keine Haftung für Schäden an Akkus, Wechselrichtern oder anderen Geräten, für den Verlust der Herstellergarantie, für Kosten (z. B. Netzbezug, entgangene Einspeisevergütung) oder für sonstige Folgen der Nutzung. Zendure, evcc und alle anderen Produktnamen gehören ihren Inhabern; dieses Projekt steht in keiner Verbindung zu ihnen.

## Was du brauchst

- Einen **Netzzähler** in ioBroker, der die Leistung am Hausanschluss in Watt zeigt: **positiv = Bezug, negativ = Einspeisung** – z. B. ein Shelly 3EM, ein Tibber Pulse (lokal) oder ein Lesekopf am Stromzähler (Smartmeter-Adapter).
- Einen oder mehrere **Akkus, deren Leistung sich in ioBroker einstellen lässt**, zum Beispiel:
    - **Zendure** (SolarFlow 2400 AC / AC+, 800 Pro, Hyper 2000 …) mit dem offiziellen lokalen MQTT von Zendure: in der Zendure-App einschalten und auf einen MQTT-Broker in ioBroker zeigen lassen (z. B. den MQTT-Adapter als Server). Keine Cloud, kein Zendure-Konto. Zendure kann diese Schnittstelle mit einem Firmware-Update ändern. Meldet das Log fehlende Befehls-Topics (z. B. `Zendure/select/<Seriennummer>/acMode/set`), trage sie in der MQTT-Instanz unter „Topics beim Start anlegen“ ein.
    - einen Akku, den **ein anderer Adapter** schon einbindet: zendure-solarflow, victron-gx, Fronius GEN24 oder Marstek Venus über den modbus-Adapter,
    - **jeden anderen Akku**, dessen Ladestand du in ioBroker lesen und dessen Leistung du einstellen kannst.
- Optional: **evcc**, per MQTT mit ioBroker verbunden.

## Einrichtung

Adapter installieren, **Instanz starten** und ihre Einstellungen öffnen. Gerätelisten und Suchknöpfe funktionieren nur, wenn die Instanz läuft. Felder mit **ⓘ** zeigen eine Erklärung, wenn du mit der Maus darüberfährst.

### 1. Allgemein: Netzzähler

**Netzzähler suchen** drücken. Der Knopf trägt den Zähler ein, wenn er eindeutig ist: ein Tibber Pulse (lokale Daten im Tibberlink-Adapter eingeschaltet), ein Smartmeter-Lesekopf oder ein einzelner Shelly 3EM. Bitte prüfen, ob er den ganzen Hausanschluss misst. Sonst den Datenpunkt über den Objektbrowser auswählen. Zeigt dein Zähler Einspeisung als Plus, **Vorzeichen umkehren** anhaken.

### 2. Akkus

Je Akku ein Eintrag – mit **+** anlegen:

1. **Anzeigename**, z. B. `Garage`. Unter diesem Namen erscheinen die Werte des Akkus (`devices.Garage`).
2. **Geräteart** – wie der Akku eingebunden ist:

   | Geräteart | Was du wählst / brauchst |
   |---|---|
   | Zendure (lokales MQTT oder eigener Broker) | das Gerät aus der Liste (Modell und Seriennummer); ein Gerät am eigenen Broker zeigt „own broker“, siehe [eigener MQTT-Broker](#zendure-am-eigenen-mqtt-broker-experimentell) |
   | Zendure über Adapter **zendure-solarflow** | das Gerät aus der Liste; dessen eigene Automatik für das Gerät ausschalten |
   | Victron GX über Adapter **victron-gx** | das Gerät aus der Liste; ESS-Modus 3 (externe Steuerung), „Modbus-Steuerung“ in victron-gx an; einphasige Anlagen |
   | Fronius GEN24 über den **modbus**-Adapter | das Gerät aus der Liste; Speichersteuerung freigeschaltet, Vorlage Fronius GEN24 des modbus-Adapters, `StorCtl_Mod` = 3; evcc darf diesen Akku nicht steuern. Die SunSpec-Skalierungsfaktoren (Register `…_SF`) werden automatisch berücksichtigt, wenn sie abgefragt werden; im modbus-Adapter muss kein Faktor eingetragen werden |
   | Marstek Venus über den **modbus**-Adapter (ungetestet) | das Gerät aus der Liste. Nur ein Programm sollte gleichzeitig per Modbus auf den Marstek zugreifen (z. B. nicht zusätzlich evcc oder ein Skript). Im modbus-Adapter (pro Akku eine Instanz): im Reiter „Holding-Register“ auf „Aus der Vorlagenbibliothek laden“ klicken, „Marstek“ und dein Modell wählen und in den allgemeinen Einstellungen „Maximale Adresslücke zum Zusammenfassen“ auf 0 stellen. Wer sie lieber von Hand einträgt: Register 42000, 42010, 42020, 42021 (beschreibbar) und der Ladestand – 34002 bei Generation 3 (Venus E 3.0), 32104 bei Venus E / E Gen 2.0 / Venus C sowie Venus A / Venus D; optional die Leistung (30006 bei Venus E 3.0, A und D, sonst 32202). Sie werden über ihre Adresse gefunden. Solange die Regelung läuft, übernimmt der Adapter den Akku (RS485-Steuerung, Force-Modus); schaltest du die Regelung aus, kehrt der Akku in seinen eigenen Modus zurück. evcc darf diesen Akku nicht steuern |
   | Andere – Datenpunkte selbst wählen | die Datenpunkte, siehe [Eigene Datenpunkte](#eigene-datenpunkte) |
   | Regelt sich selbst – nur beobachten | ein Hausakku, den sein eigener Wechselrichter schon regelt, z. B. Fronius GEN24 mit BYD, von evcc gesteuert; siehe [Akku, der sich selbst regelt](#akku-der-sich-selbst-regelt) |

   Bei einem Gerät aus einer Liste werden Datenpunkte, Vorzeichen und Einheiten automatisch eingetragen. Die Vorlagen für andere Adapter sind als *ungetestet* markiert, bis jemand mit dem Gerät sie bestätigt hat.
3. **Leistung und Kapazität:** höchste Lade-/Entladeleistung (Zendure: 0 = was das Gerät kann), **Kapazität** (nutzbar, z. B. `8,04` kWh – Komma oder Punkt) und außer bei Zendure **Min./Max. Ladestand** in %.
4. **Vorrang** (nur bei mehreren Akkus): Akkus mit *zuerst* bekommen die Leistung zuerst, die nächsten nur, was übrig bleibt – z. B. wenn der erste voll oder leer ist. Alle gleich = Ausgleich nach Ladestand.
5. **Diesen Akku einbeziehen:** Haken weg = der Adapter lässt den Akku außen vor (z. B. bei Wartung) – der Eintrag bleibt.

> Du kommst von 0.4.x? Deine Einträge aus den alten Reitern „Zendure“ und „Andere Akkus“ landen beim ersten Start automatisch unter „Akkus“ – Namen und Werte bleiben gleich.

#### Zendure

- **IP-Adresse** (empfohlen): Dann beachtet der Adapter eine in der Zendure-App gesenkte Ladeleistung (das Gerät meldet sie nicht per MQTT) und prüft direkt am Gerät, ob smartMode an bleibt. Mit neuerer Firmware (das Gerät zeigt unter dieser Adresse eine eigene Webseite) liest der Adapter zusätzlich die Energiezähler und meldet Fehler und Neustarts des Geräts im Log. Meldet das Log HTTP 404, hat das Gerät keine lokale Schnittstelle – Feld leer lassen.
- Fehlt dein Gerät in der Liste, trägst du es von Hand als `<MQTT-Ordner>.<Seriennummer>` ein, z. B. `mqtt.0.Zendure.ABC123`.
- **smartMode** schaltet der Adapter selbst ein: Das Gerät hält die häufigen Änderungen im Arbeitsspeicher und nutzt seinen Flash-Speicher nicht ab.
- **Geräte ohne smartMode** (ältere Modelle, z. B. Hyper 2000 oder ACE 1500) schreiben jeden Befehl in ihren Flash-Speicher. Der Adapter erkennt das und schickt dann höchstens alle 20 s und nur bei Änderungen ab 30 W einen Befehl – die Regelung ist dadurch träger, eine Warnung im Log weist darauf hin.
- **Was du zusätzlich siehst** unter `devices.<Name>`: Modell und Firmware, Akkuzustand und Restlaufzeit laut Gerät, kältestes/wärmstes Akkupack und den Unterschied der Zellspannungen. Mit neuerer Firmware und IP-Adresse außerdem `energyFromGrid` (kWh aus dem Netz geladen) und `energyToHome` (kWh ans Haus abgegeben) – vom Gerät selbst gezählt, z. B. für Statistiken oder den Wirkungsgrad. Unter `devices.<Name>.packs.<Seriennummer>` stehen die Werte jedes Akkupacks. Diese Werte dienen nur der Anzeige, die Regelung nutzt sie nicht.

#### Eigene Datenpunkte

| Feld | Was eintragen |
|---|---|
| Ladestand | Datenpunkt mit dem Ladestand in % |
| Steuerung über | **ein Sollwert (+/-)**: ein Wert in Watt, + Laden / − Entladen („Umkehren“ anhaken, wenn dein Gerät + Entladen erwartet) – oder **Laden + Entladen**: je ein Wert |
| Gemessene Leistung | optional, aber empfohlen: ruhigere Regelung bei vollem/leerem Akku, und die Test-Knöpfe können die Richtung prüfen. Ein Wert + Laden / − Entladen, oder – mit **Leistung kommt als** „zwei Datenpunkte“ – je ein Wert für Laden und Entladen |
| Erweitert → Einheit des Sollwerts | Watt, oder **Prozent** einer Bezugsleistung („100 % entsprechen“) – für Geräte, die Prozent erwarten |
| Erweitert → Erneut schreiben alle | 0 = nur bei Änderungen; bei Geräten, die nach einer Zeit selbst auf ihre eigene Regelung zurückfallen, kürzer als diese Zeit einstellen |
| Erweitert → Richtungswechsel nur über 0 W | für Geräte mit einem Relais zwischen Laden und Entladen: Der Akku geht erst auf 0 W, die neue Richtung kommt, wenn die gemessene Leistung nahe 0 W ist (bei der Vorlage zendure-solarflow automatisch an) |

**Kleinste Leistung und Schritte:** Manche Geräte nehmen nur bestimmte Werte an, z. B. lädt ein EcoFlow erst ab 200 W und in Schritten von 100 W. Nutzt du je einen Datenpunkt für Laden und Entladen und nennen diese solche Grenzen (Minimum, Maximum, Schrittweite), hält sich der Adapter von selbst daran – du musst nichts einstellen. Solarüberschuss unter der kleinsten Leistung wird nicht geladen. 0 W heißt weiterhin „Stopp“; ioBroker schreibt dafür eventuell die Warnung „less than min“ ins Log, die kannst du ignorieren.

**Richtung testen** vor dem ersten Start (alle Gerätearten außer Zendure): Regelung ausschalten (`control.enabled` = false) und **Test: 100 W laden** / **Test: 100 W entladen** drücken. Der Akku läuft 30 s mit 100 W (oder mit seiner kleinsten Leistung, wenn die höher ist) und geht dann wieder auf 0 W; der Adapter sagt dir, ob er richtig herum reagiert hat oder ob du „Umkehren“ anhaken musst. Speichern ist dafür nicht nötig.

#### Akku, der sich selbst regelt

Für einen Hausakku mit eigener Regelung (z. B. ein BYD an einem Fronius GEN24 oder ein Akku, den evcc direkt steuert) neben einem Akku, den der Adapter regelt (z. B. ein Zendure). Der Adapter **schreibt nie** auf diesen Akku – er liest ihn nur und entscheidet, wann die anderen Akkus arbeiten dürfen:

- Die anderen Akkus **laden** erst, wenn dieser Akku (fast) voll ist – **Andere Akkus laden ab** (Standard 95 %).
- Sie **entladen** erst, wenn dieser Akku (fast) leer ist – **Andere Akkus entladen bei** (Standard 10 %). Den im Wechselrichter eingestellten Mindestladestand eintragen oder etwas darüber.
- **Hysterese** (Standard 3 %) verhindert ständiges Ein und Aus um diese Werte.
- Dazwischen macht der Hausakku alles allein, die anderen Akkus stehen auf 0 W.
- Es wird nie Energie von einem Akku in den anderen geschoben: Solange dieser Akku entlädt, laden die anderen nicht, und umgekehrt. Dafür seine **gemessene Leistung** eintragen (ein Wert +/− oder je ein Wert für Laden und Entladen).
- Fehlen seine Werte oder verliert sein Adapter die Verbindung, gehen die anderen Akkus auf 0 W. Auf Wunsch auch, wenn seine Werte eine Weile nicht aktualisiert wurden (**Werte veraltet nach**, 0 = aus) – nur für Adapter, die regelmäßig melden, z. B. modbus.
- Ein fester evcc-Modus (Netzladen, Halten …) gilt für die anderen Akkus in jedem Fall.

| Feld | Was eintragen |
|---|---|
| Ladestand | sein Ladestand in %. Beim modbus-Adapter und einem Fronius GEN24 (`ChaState`) wird der Skalierungsfaktor `ChaState_SF` automatisch berücksichtigt, wenn er abgefragt wird |
| Gemessene Leistung | dringend empfohlen: + Laden / − Entladen („Umkehren“ anhaken, wenn es andersherum ist), oder – mit **Leistung kommt als** „zwei Datenpunkte“ – je ein Wert für Laden und Entladen |

Braucht mindestens einen Akku, den der Adapter regelt. Einmessen ist nicht möglich, solange ein solcher Akku eingetragen ist, und die Test-Knöpfe gibt es für ihn nicht.

### 3. evcc (optional)

**evcc verwenden** anhaken und evcc sowie den Akku aus den Listen wählen. Was evcc dafür braucht, steht unter [evcc](#evcc).

### 4. Speichern

Im Log steht, welche Akkus gefunden wurden und was die Regelung tut. Danach jeden Akku einmal einmessen: Knopf **Jetzt einmessen** in seinem Eintrag (siehe [Einmessen](#einmessen)).

## Im Alltag

Alle Werte stehen im Objektbaum unter `evcc-battery-control.0`:

| Datenpunkt | Bedeutung |
|---|---|
| `control.enabled` | Regelung ein/aus. Aus = alle Akkus auf 0 W |
| `control.followOptimizer` | den Vorschlägen des evcc-Optimizers folgen (aus = nur Nulleinspeisung) |
| `control.externalStop` | wird von einem [externen Watchdog](#externer-watchdog-optional) auf `true` gesetzt: alle Akkus gehen auf 0 W und bleiben dort, bis du ihn wieder auf `false` setzt (auch nach einem Neustart) |
| `control.switchThreshold` | Mindestleistung je Akku für einen Wechsel zwischen Laden und Entladen (schont das Relais), Standard 100 W |
| `status.info` | was die Regelung gerade tut, im Klartext |
| `status.power` | Leistung aller Akkus zusammen (+ Laden / − Entladen) |
| `status.grid` | Netzleistung, mit der geregelt wird (+ Bezug / − Einspeisung) |
| `status.gridSensor` | `OK` oder warum dem Netzzähler gerade nicht getraut wird |
| `devices.<Name>.*` | Leistung, Ladestand, Zustand und Grenzen je Akku |
| `devices.<Name>.test.start` / `.stop` | Einmessen dieses Akkus starten / abbrechen (auch per Knopf in den Einstellungen, siehe [Einmessen](#einmessen)) |
| `status.tuning` | woher die Reglereinstellung kommt (Einmessen oder Einstellungen) |
| `info.heartbeat` / `info.failsafe` | Zeit des letzten Regeltakts (etwa alle 10 s, solange der Adapter regelt) und die MQTT-Nachrichten, die alle Akkus auf 0 W setzen – für einen [externen Watchdog](#externer-watchdog-optional) |
| `devices.<Name>.capacity` | Kapazität aus den Einstellungen (kWh) |

`<Name>` ist der Name des Akkus aus den Einstellungen. Im Objektbaum enthält er nur Buchstaben, Ziffern, `_` und `-`; Umlaute und andere Sonderzeichen werden ersetzt (`Küche oben` → `Kueche_oben`). Akkus, die mit Version 0.5.3 oder älter angelegt wurden, behalten ihre ID.

### Sicherheit

- Liefert der Netzzähler keine (oder unplausible) Werte, gehen die Akkus auf 0 W, bis er wieder stimmt.
- Sendet evcc 5 Minuten lang nichts, werden seine Vorgaben ignoriert (kein endloses Laden aus dem Netz).
- Beim Beenden des Adapters gehen alle Akkus auf 0 W.
- Ein Zendure-Gerät wechselt nur ohne Last zwischen Laden und Entladen (schont das Relais); das gilt auch für andere Akkus mit „Richtungswechsel nur über 0 W“. Kleine Richtungswechsel (unter `control.switchThreshold`) werden bei allen Akkus zurückgehalten.
- Bei getrennten Datenpunkten für Laden und Entladen wird die ungenutzte Richtung auf 0 W gesetzt und bestätigt, bevor die andere geschrieben wird.
- Das Log warnt, wenn die Regelung schwingt oder ein Akku deutlich langsamer reagiert als beim Einmessen (die Regelung wird nicht automatisch verstellt – dann neu einmessen).
- Diese Schutzfunktionen senken Risiken, schließen sie aber nicht aus – Nutzung auf eigene Gefahr (siehe Hinweis oben).

### Externer Watchdog (optional)

Stürzt ioBroker hart ab oder fällt das Netzwerk aus, kann der Adapter die Akkus nicht mehr auf 0 W setzen, und z. B. ein Zendure behält seinen letzten Befehl. Läuft dein MQTT-Broker **außerhalb von ioBroker** (z. B. Mosquitto oder EMQX auf einem anderen Server), kann dort ein kleiner Watchdog übernehmen. Der Adapter stellt dafür zwei Datenpunkte bereit – lass deinen MQTT-Adapter beide veröffentlichen (retained):

- `info.heartbeat`: Zeit des letzten Regeltakts (ms seit 1970), etwa alle 10 s aktualisiert, solange der Adapter die Akkus regelt.
- `info.failsafe`: die MQTT-Nachrichten, die **alle** Akkus auf 0 W setzen (`mqtt`), und die Akkus, die per MQTT nicht erreichbar sind (`other`, mit `revertsByItself` = das Gerät fällt nach einer Zeit selbst auf seine eigene Regelung zurück, z. B. Fronius GEN24). Er wird aus allen eingetragenen Akkus gebildet, neue Akkus sind also automatisch dabei.

Der Watchdog kann außerdem `true` an `control/externalStop` senden (lass deinen MQTT-Adapter es abonnieren): Dann hält der Adapter alle Akkus auf 0 W, auch wenn ioBroker wieder läuft, bis du den Datenpunkt wieder auf `false` setzt.

Erreichbar sind nur Akkus, deren Sollwerte zu einer MQTT-Adapter-Instanz gehören (z. B. Zendure); Akkus anderer Adapter (Modbus, victron-gx …) brauchen einen eigenen Schutz. Beispiel (bash mit mosquitto-clients und jq; das Topic-Präfix hängt von deinem MQTT-Adapter ab, die Uhren beider Server müssen synchron laufen):

```bash
#!/bin/bash
BROKER=192.168.1.10                       # Broker, mit dem die Akkus verbunden sind
PREFIX=evcc-battery-control/0             # wie vom MQTT-Adapter veröffentlicht
while true; do
  hb=$(mosquitto_sub -h "$BROKER" -t "$PREFIX/info/heartbeat" -C 1 -W 20 2>/dev/null)
  fs=$(mosquitto_sub -h "$BROKER" -t "$PREFIX/info/failsafe" -C 1 -W 5 2>/dev/null) && [ -n "$fs" ] && plan=$fs
  if [ $(( $(date +%s%3N) - ${hb:-0} )) -gt 60000 ] && [ -n "$plan" ]; then
    echo "$plan" | jq -r '.mqtt[] | "\(.topic)\t\(.payload)"' |
      while IFS=$'\t' read -r topic payload; do mosquitto_pub -h "$BROKER" -t "$topic" -m "$payload"; done
  fi
  sleep 10
done
```

## Einmessen

Jeder Akku reagiert unterschiedlich schnell – ein lokal angebundenes Gerät in Sekunden, ein über die Cloud gesteuerter Akku viel langsamer. Das Einmessen misst das, und der Adapter stellt die Regelung danach passend zum **langsamsten** Akku ein, damit sie nicht schwingt.

1. Einen ruhigen Moment wählen: nicht kochen, waschen oder das Auto laden. Hält evcc den Akku in einem festen Modus (z. B. hold), `control.followOptimizer` für den Test aus- und danach wieder einschalten.
2. Im Eintrag des Akkus (Reiter „Akkus“) **Jetzt einmessen** drücken – oder `devices.<Name>.test.start` setzen. Die Regelung muss an sein. Mehrere Akkus kannst du gleich hintereinander starten: Sie werden der Reihe nach eingemessen (`test.state` der wartenden zeigt „waiting“).
3. Der Akku lädt und entlädt ein paarmal mit kleiner Leistung (bis 400 W, höchstens die Hälfte dessen, was er kann); die anderen Akkus behalten ihre Leistung. Zendure-Geräte bekommen danach noch sehr kleine Leistungen (10, 20, 30 W …), um zu ermitteln, ab welcher Leistung sie wirklich laden und entladen. Das dauert etwa 5–15 Minuten. `devices.<Name>.test.state` zeigt den Fortschritt.
4. Die Ergebnisse stehen unter `devices.<Name>.test.*`. Sind **alle** Akkus eingemessen, nutzt die Regelung sie automatisch (`status.tuning`, siehe unten). Den Ordner nicht löschen: ohne die Ergebnisse nimmt die Regelung wieder die Werte aus den Einstellungen.

| Ergebnis | Bedeutung |
|---|---|
| `deadTime` | Sekunden, bis der Zähler die erste Reaktion zeigt |
| `responseTime` | Sekunden, bis der Zähler etwa zwei Drittel zeigt – damit wird die Regelung eingestellt |
| `settleTime` | Sekunden bis 90 % |
| `gain` | wie viel der befohlenen Leistung am Zähler ankommt (etwa 100 % ist richtig; deutlich weniger: Grenzen, Einheit oder Vorzeichen prüfen) |
| `meterNoise` | wie weit der Netzzähler bei ruhigem Haus nach beiden Seiten schwankt (W) |
| `meterInterval` | Sekunden zwischen zwei Werten des Netzzählers |
| `minCharge`, `minDischarge` | nur Zendure: kleinste Leistung, mit der das Gerät wirklich lädt / entlädt. Die Regelung hält zur Sicherheit eine Stufe Abstand (z. B. 40 W bei gemessenen 30 W) – manche Geräte steigen beim Herunterregeln genau beim gemessenen Wert aus. Kleinere Leistungen werden als 0 oder als dieser Mindestwert gesendet. Ohne Messung gelten 50 W (der Wert, den die Firmware angibt). |

Mit „Automatisch abstimmen“ (standardmäßig an) stellt der Adapter die Regelung aus diesen Ergebnissen ein:

- **Integralfaktor (KI)** passend zum langsamsten Akku, damit die Regelung nicht schwingt.
- **Totband**: der größte Wert aus 15 W, `meterNoise` und der halben kleinsten Leistung der Akkus (Zendure: die von der Regelung verwendete Mindestleistung, ohne Messung 50 W), höchstens 50 W. Kleinere Abweichungen werden ignoriert – sonst würde die Regelung der Unruhe des Zählers hinterherlaufen oder einen Akku ständig zwischen 0 W und seiner Mindestleistung hin- und herschalten.
- **Regeltakt**: `meterInterval`, mindestens 1 s und höchstens 5 s. Ein schnellerer Takt sähe nur denselben Zählerwert noch einmal.

`status.tuning` zeigt die verwendeten Werte und woher jeder kommt. Ergebnisse eines Einmessens mit Version 0.8.0 oder älter enthalten noch keine Zählerwerte: Dann bleiben Totband und Takt bis zum nächsten Einmessen bei den Einstellungen.

Der Test bricht von selbst ab, wenn mehrmals ein Verbraucher dazwischenfunkt, der Netzzähler nicht plausibel ist, evcc einen festen Modus verlangt oder die Regelung ausgeschaltet wird. `devices.<Name>.test.stop` bricht ihn von Hand ab. Nach einem Firmware-Update oder einem neuen Netzzähler wiederholen.

## evcc

Mit evcc folgen die Akkus den Akkumodi von evcc:

| evcc-Modus | Was die Akkus tun |
|---|---|
| normal | Nulleinspeisung; mit Optimizer auch dessen Plan („X W laden, Rest einspeisen“) |
| holddischarge | nicht entladen, Überschuss wird weiter geladen |
| charge | aus dem Netz laden (mit der vom Optimizer geplanten Leistung, sonst voll) |
| holdcharge | nicht laden, der Hausverbrauch wird weiter gedeckt |
| discharge | ins Netz entladen (das Gerät muss Rückspeisung erlauben) |

Gegenüber evcc erscheinen alle Akkus als **ein** Akku (`evcc-battery-control.0.evcc.*`): Leistungen und Kapazitäten werden addiert, der Ladestand ist der nach Kapazität gewichtete Mittelwert (solange eine Kapazität fehlt, zählen alle gleich). Lass deinen MQTT-Adapter die Datenpunkte von `evcc-battery-control.0.*` veröffentlichen und lege in evcc einen Akkuzähler an – das Beispiel steht in der [englischen Anleitung](https://github.com/Schimi1983/ioBroker.evcc-battery-control/blob/main/README.md#evcc). Die Topics hängen von den Einstellungen deines MQTT-Adapters ab.

- `batterymodes` sagt evcc, welche Modi der Akku kann (nötig für einen Akkumodus per MQTT). `discharge` weglassen, wenn dein Gerät nicht ins Netz einspeisen darf.
- `batterymodes` muss genauso eingerückt sein wie `batterymode` (nicht darunter) – sonst meldet evcc „invalid keys: batterymodes“. Ältere evcc-Versionen kennen `batterymodes` gar nicht: dann evcc aktualisieren.
- Ein [Akku, der sich selbst regelt](#akku-der-sich-selbst-regelt), gehört nicht dazu: evcc liest ihn selbst (z. B. Fronius GEN24 mit BYD als eigener Zähler), so wird nichts doppelt gezählt.

## Experten-Einstellungen

Normalerweise nichts ändern: Nach dem Einmessen stellt sich die Regelung selbst ein („Automatisch abstimmen“, standardmäßig an: KI, Totband und Takt, siehe [Einmessen](#einmessen); KP bleibt bei der Einstellung). Die Werte erscheinen auf der Konfigurationsseite erst, wenn du „Automatisch abstimmen“ ausschaltest. Die Standardwerte (KP 0,3, KI 0,1, Totband 15 W, Takt 2 s) sind mit Zendure-Geräten und einem Shelly 3EM erprobt; dort vergehen 5–6 s vom Befehl, bis der Zähler ihn zeigt.

### Zendure am eigenen MQTT-Broker (experimentell)

Statt über das offizielle lokale MQTT von Zendure (in der App eingeschaltet) kann ein Zendure-Gerät auch an einen eigenen MQTT-Broker (z. B. Mosquitto) melden, der die Zendure-Cloud ersetzt. Diesen Weg hat **maxclaudi** erarbeitet – danke, dass er ihn teilt! Hintergrund, sein zURLtool und die ESP-Bridge: [Thread von maxclaudi im ioBroker-Forum](https://forum.iobroker.net/topic/82263).

> ⚠️ Das Umstellen eines Geräts auf einen eigenen Broker wird von Zendure nicht unterstützt: Die Garantie kann verloren gehen, App und Firmware-Updates funktionieren nicht mehr über die Cloud. Nur machen, wenn du weißt, wie du zurückstellst.

> ⚠️ **Firmware 2.1.0** (von maxclaudi an einem SolarFlow 2400 AC Pro untersucht): Dort reicht es nicht mehr, das Gerät nur auf einen Mosquitto umzustellen. Seine ESP-Bridge (Stand 21.12.2026 oder neuer) unterstützt diese Firmware nach seinen Angaben. Lies [seinen Thread](https://forum.iobroker.net/topic/82263), bevor du ein Gerät aktualisierst oder umstellst.

1. Einen MQTT-Broker betreiben, z. B. Mosquitto.
2. Das Gerät auf diesen Broker umstellen (zURLtool oder ESP-Bridge, siehe Thread).
3. Eine Instanz des MQTT-Adapters als **Client** zu diesem Broker anlegen und `/<productKey>/<deviceId>/#` abonnieren lassen.
4. Sobald das Gerät meldet, erscheint es in der Geräteliste der Geräteart „Zendure (lokales MQTT oder eigener Broker)“ als „own broker“ – wie jedes andere Zendure-Gerät auswählen.
5. Im Reiter **Experte** „Zendure-Geräte am eigenen MQTT-Broker“ einschalten und dein **Land** wählen: Das Gerät braucht die Netznorm deines Landes.

Dort lassen sich auch die kleinste Ladeleistung (gesendet wird 0 oder mindestens dieser Wert, Vorgabe 50 W) und die Lade- und Entladeschritte einstellen (Vorgabe 50 und 10 W; der ace 1500 braucht 100-W-Ladeschritte). Unter 100 W nimmt das Gerät beim Entladen nur 30, 60, 90 und 100 W an – das berücksichtigt der Adapter selbst. Der Adapter startet die regelmäßigen Meldungen des Geräts, fragt alle 15 Minuten alle Werte ab, gibt dem Gerät die Uhrzeit (es hat keine eigene Uhr) und schaltet smartMode ein. Diese Anbindung ist neu und erst an wenigen Geräten getestet – Probleme bitte in den GitHub-Issues melden.

**Werte und Einstellungen des Geräts:** Alle Werte, die das Gerät meldet, stehen unter `devices.<Name>.properties` – mit den Namen, die das Gerät sendet. Unter `devices.<Name>.control` lassen sich Einstellungen wie Entlade-/Ladegrenze (`minSoc`, `socSet`), Maximalleistung, Lampe oder Lüfter ändern. `acMode`, `inputLimit`, `outputLimit` und `setAutoInputOutputLimit` (− laden / + entladen) wirken nur bei ausgeschalteter Regelung (`control.enabled` = false) – sonst würden zwei Steuerungen auf einem Akku arbeiten. smartMode und Land werden nur unter `properties` angezeigt, nicht hier geändert.

## Unterstützung

Der Adapter ist kostenlos und bleibt es. Wenn er dir nützt und du Danke sagen möchtest, kannst du die Entwicklung unterstützen:

[![GitHub Sponsors](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)](https://github.com/sponsors/Schimi1983)
[![PayPal](https://img.shields.io/badge/PayPal-Spenden-00457C?logo=paypal&logoColor=white)](https://paypal.me/Schimi1983)

Fehlermeldungen und Ideen in den [Issues](https://github.com/Schimi1983/ioBroker.evcc-battery-control/issues) helfen genauso.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (Schimi1983) Self test: the buttons to start and stop it are no longer shown in red in the object list as long as they were never pressed.

### 0.14.0 (2026-12-24)

- (Schimi1983) The adapter can no longer be installed directly from GitHub, only from the ioBroker repository or npm; updates in the admin work as before.
- (Schimi1983) Direction test: the log now says if the test did not start because the control is running.
- (Schimi1983) A stop by the external watchdog or a change of another `control` state is no longer missed while the adapter starts; values written while it was stopped are confirmed.
- (Schimi1983) When the adapter stops, the 0 W commands get enough time on slow systems too.
- (Schimi1983) Own data points: if a setpoint does not exist, the log names it, and the battery is controlled as soon as it is there - without a restart.
- (Schimi1983) Direction test: writes the values the same way as the control (e.g. MQTT topics that are not in the object tree).
- (Schimi1983) Zendure on an own MQTT broker: every changed device setting gets an answer; if the device does not take or confirm it, the last reported value is shown again (empty if the device never reported one).
- (Schimi1983) Zendure on an own MQTT broker: the names of the device settings are translated (for newly added batteries).

### 0.13.2 (2026-12-22)

- (Schimi1983) Settings page: cycle, dead band, KP and KI are hidden while "Tune automatically" is on.
- (Schimi1983) Marstek Venus: the instructions now use the ready-made template of the modbus adapter instead of entering the registers by hand.

### 0.13.1 (2026-12-22)

- (Schimi1983) Marstek Venus A and Venus D: the instructions now name their registers (untested).
- (Schimi1983) Direction test: takes over the control of the battery before anything else is written (Marstek), repeats the command once if the battery does not react, and writes the measured power to the log.

### 0.13.0 (2026-12-22)

- (Schimi1983) Own data points, one each for charging and discharging: the adapter keeps to the smallest and largest power and the step they state (e.g. EcoFlow: 200-2900 W in steps of 100 W).

### 0.12.3 (2026-12-22)

- (Schimi1983) A battery whose "Include this battery" is unticked keeps its data points (incl. the self-test results); only batteries removed from the settings are deleted.
- (Schimi1983) When no battery is reachable, evcc keeps the last state of charge instead of 0 %.
- (Schimi1983) Fewer write commands: full batteries during grid charging, Zendure with own MQTT broker, own data points in percent or with a scale factor.
- (Schimi1983) Own data points: a battery that stops reporting stays marked offline until it reports again; without a power data point a slowly changing state of charge no longer counts as a failure.
- (Schimi1983) Direction test: correct test power for Fronius, works before the settings are complete, test power is stopped on a restart.
- (Schimi1983) Device templates: each template is defined in one place; a test checks settings page, translations and README for every template.

Older changes: CHANGELOG_OLD.md

## License

MIT License

Copyright (c) 2026 Schimi <github@world-mg.de>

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