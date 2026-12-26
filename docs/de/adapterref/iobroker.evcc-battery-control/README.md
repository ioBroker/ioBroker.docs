---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.evcc-battery-control/README.md
title: ioBroker.evcc-battery-control
hash: goKNUlL1ZCHSLFWOe07UvQtmmfQPkW1nRp3OJONjQKs=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.evcc-battery-control.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.evcc-battery-control.svg)
![Anzahl der Installationen](https://iobroker.live/badges/evcc-battery-control-installed.svg)
![Aktuelle Version im Stable-Repository](https://iobroker.live/badges/evcc-battery-control-stable.svg)
![Testen und Veröffentlichen](https://github.com/Schimi1983/ioBroker.evcc-battery-control/workflows/Test%20and%20Release/badge.svg)
![GitHub-Sponsoren](https://img.shields.io/badge/GitHub%20Sponsors-Schimi1983-ea4aaa?logo=githubsponsors&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?logo=paypal&logoColor=white)

<img src="admin/evcc-battery-control.png" alt="Logo" width="100">

# ioBroker.evcc-battery-control

**🇩🇪 Deutsches Handbuch: [doc/de/README.md](https://github.com/Schimi1983/ioBroker.evcc-battery-control/blob/main/doc/de/README.md)**

Verbindet Ihre Hausbatterien mit [evcc](https://evcc.io) und hält die Leistung an Ihrem Netzzähler bei **0 W**: Wenn das Haus Strom aus dem Netz bezieht, entladen sich die Batterien; wenn Ihre Solaranlage ins Netz einspeist, werden sie geladen. Funktioniert mit einer oder mehreren Batterien, auch verschiedener Hersteller. evcc entscheidet, was die Batterien tun sollen (z. B. nachts günstig aus dem Netz laden, nicht entladen, während das Auto schnell lädt). Ohne evcc betreibt der Adapter eine reine Nulleinspeisung.

> ℹ️ Dies ist ein Community-Projekt, nicht Teil von evcc und nicht der [evcc-Adapter](https://github.com/Newan/ioBroker.evcc) (der die Ladepunkte und Fahrzeuge von evcc in ioBroker anzeigt).

> ⚠️ **Frühe Version (0.x).** Testen Sie sie, während Sie Ihre Anlage beobachten. Lassen Sie niemals zwei Steuerungen gleichzeitig auf dieselbe Batterie schreiben (z. B. diesen Adapter und die Automatisierung eines anderen Adapters oder eines Skripts).

> ⚠️ **Nutzung auf eigene Gefahr.** Der Adapter steuert das Laden und Entladen Ihrer Batterien. Es wird keine Gewährleistung übernommen und keine Haftung für Schäden an Batterien, Wechselrichtern oder anderen Geräten, für den Verlust einer Herstellergarantie, für Kosten (z. B. Strom aus dem Netz, entgangene Einspeisevergütung) oder für sonstige Folgen seiner Nutzung. Zendure, evcc und alle anderen Produktnamen gehören ihren jeweiligen Eigentümern; dieses Projekt ist mit ihnen nicht verbunden.

## Was Sie benötigen

- Ein **Netzzähler** in ioBroker, der die Leistung am Hausanschluss in Watt anzeigt: **positiv = Bezug aus dem Netz, negativ = Einspeisung** – z. B. ein Shelly 3EM, ein Tibber Pulse (lokal) oder ein Auslesekopf am Stromzähler (Adapter smartmeter).
- Eine oder mehrere **Batterien, deren Leistung sich in ioBroker einstellen lässt**, zum Beispiel:
  - **Zendure** (SolarFlow 2400 AC / AC+, 800 Pro, Hyper 2000 …) mit der offiziellen lokalen MQTT-Verbindung von Zendure: Aktivieren Sie diese in der Zendure-App und lassen Sie sie auf einen MQTT-Broker in ioBroker zeigen (z. B. den MQTT-Adapter als Server). Keine Cloud, kein Zendure-Konto. Zendure kann diese Schnittstelle mit einem Firmware-Update ändern. Meldet das Log fehlende Command-Topics (z. B. `Zendure/select/<serial>/acMode/set`), tragen Sie diese in der MQTT-Instanz unter "Create topics at start" ein.
  - ein Akku, den ein **anderer Adapter** bereits einbindet: zendure-solarflow, victron-gx, Fronius GEN24 oder Marstek Venus über den modbus-Adapter,
  - **jede andere Batterie**, deren Ladezustand Sie auslesen und deren Leistung Sie in ioBroker setzen können.
- Optional: **evcc**, verbunden mit ioBroker über MQTT.

## Aufstellen

Installieren Sie den Adapter, **starten Sie die Instanz** und öffnen Sie deren Einstellungen. Gerätelisten und Suchschaltflächen funktionieren nur, während die Instanz läuft. Felder mit **ⓘ** zeigen eine Erklärung, wenn Sie den Mauszeiger darüber bewegen.

### 1. Allgemein: Netzzähler

Drücken Sie **Netzzähler suchen**. Der Zähler wird eingetragen, wenn er eindeutig ist: ein Tibber Pulse (lokale Daten im Tibberlink-Adapter aktiviert), ein Auslesekopf für intelligente Zähler oder ein einzelner Shelly 3EM. Bitte prüfen Sie, ob er den gesamten Hausanschluss misst. Andernfalls wählen Sie seinen Datenpunkt mit dem Objektbrowser aus. Wenn Ihr Zähler die Einspeisung als positiv anzeigt, aktivieren Sie **Vorzeichen umkehren**.

### 2. Batterien

Ein Eintrag pro Batterie – legen Sie ihn mit **+** an:

1. **Name**, z. B. `Garage`. Die Werte der Batterie erscheinen unter diesem Namen (`devices.Garage`).
2. **Gerätetyp** – wie die Batterie angeschlossen ist:

   | Gerätetyp                                              | Was Sie wählen / benötigen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                         |
   | ------------------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Zendure (lokales MQTT oder eigener Broker)             | das Gerät aus der Liste (Modell und Seriennummer); ein Gerät an einem eigenen Broker wird als „eigener Broker“ angezeigt, siehe [eigener MQTT-Broker](#zendure-on-an-own-mqtt-broker-experimental)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
   | Zendure über den Adapter **zendure-solarflow**         | das Gerät aus der Liste; schalten Sie die eigene Automatisierung dieses Adapters für das Gerät aus                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                 |
   | Victron GX über den Adapter **victron-gx**             | das Gerät aus der Liste; ESS-Modus 3 (externe Steuerung), „Modbus-Steuerung“ in victron-gx aktiviert; einphasige Anlagen                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |
   | Fronius GEN24 über den Adapter **modbus**              | das Gerät aus der Liste; Speichersteuerung aktiviert, Fronius-GEN24-Vorlage des Adapters modbus, `StorCtl_Mod` = 3; evcc darf diese Batterie nicht steuern. Die SunSpec-Skalierungsfaktoren (`…_SF`-Register) werden automatisch angewendet, wenn sie abgefragt werden; im Adapter modbus muss also kein Faktor eingetragen werden                                                                                                                                                                                                                                                                                                                                                 |
   | Marstek Venus über den **modbus**-Adapter (ungetestet) | das Gerät aus der Liste. Nur ein Programm sollte gleichzeitig per Modbus auf den Marstek zugreifen (z. B. nicht zusätzlich evcc oder ein Skript). Im modbus-Adapter: Register 42000, 42010, 42020, 42021 (schreibbar) sowie den Ladezustand – 34002 für Generation 3 (Venus E 3.0), 32104 für Venus E / E Gen 2.0 / Venus C und für Venus A / Venus D; optional die Leistung (30006 für Venus E 3.0, A und D, sonst 32202). Sie werden anhand ihrer Adresse gefunden. Während die Regelung läuft, übernimmt der Adapter den Akku (RS485-Steuerung, Zwangsmodus); schalten Sie die Regelung aus, kehrt der Akku in seinen eigenen Modus zurück. evcc darf diesen Akku nicht steuern |
   | Andere – Datenpunkte selbst auswählen                  | die Datenpunkte, siehe [Eigene Datenpunkte](#own-data-points)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      |
   | Regelt sich selbst - nur beobachten                    | eine Batterie, die ihr eigener Wechselrichter bereits steuert, z. B. Fronius GEN24 mit BYD, gesteuert von evcc; siehe [Batterie, die sich selbst regelt](#battery-that-regulates-itself)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                           |

   Bei einem gerätespezifischen Eintrag aus einer Liste werden Datenpunkte, Vorzeichen und Einheiten für Sie ausgefüllt. Die Adaptervorlagen sind als _ungetestet_ gekennzeichnet, bis ein Nutzer mit dem jeweiligen Gerät sie bestätigt hat.
3. **Leistung und Kapazität:** maximale Lade-/Entladeleistung (Zendure: 0 = das, was das Gerät kann), **Kapazität** (nutzbar, z. B. `8.04` kWh – Komma oder Punkt), und für alle außer Zendure **min./max. Laden** in %.
4. **Priorität** (nur bei mehreren Batterien): Batterien mit _erste_ nehmen die Leistung zuerst, die nächsten bekommen nur, was übrig bleibt – z. B. wenn die erste voll oder leer ist. Alle gleich = nach Ladezustand ausgeglichen.
5. **Diesen Akku einbeziehen:** Haken entfernen, um einen Akku herauszulassen (z. B. für Wartungsarbeiten) – der Eintrag bleibt erhalten.

> Kommen Sie von 0.4.x? Ihre Einträge aus den alten Reitern „Zendure“ und „Andere Batterien“ werden beim ersten Start automatisch nach „Batterien“ verschoben – Namen und Werte bleiben gleich.

#### Zendure

- **IP-Adresse** (empfohlen): Der Adapter berücksichtigt dann eine in der Zendure-App reduzierte Ladeleistung (das Gerät meldet sie nicht per MQTT) und prüft direkt am Gerät, dass smartMode eingeschaltet bleibt. Bei neuerer Firmware (das Gerät zeigt dann unter dieser Adresse seine eigene Webseite) liest der Adapter zusätzlich die Energiezähler aus und meldet Fehler sowie Neustarts des Geräts im Log. Meldet das Log HTTP 404, besitzt das Gerät keine lokale Schnittstelle – lassen Sie das Feld dann leer.
- Falls Ihr Gerät in der Liste fehlt, tragen Sie es von Hand ein als `<MQTT folder>.<serial number>`, z. B. `mqtt.0.Zendure.ABC123`.
- **smartMode** wird vom Adapter selbst eingeschaltet: Das Gerät hält die häufigen Änderungen in seinem Arbeitsspeicher und schont so seinen Flash-Speicher.
- **Geräte ohne smartMode** (ältere Modelle, z. B. Hyper 2000 oder ACE 1500) schreiben jeden Befehl in ihren Flash-Speicher. Der Adapter erkennt dies und sendet Befehle dann höchstens alle 20 s und nur bei Änderungen von 30 W oder mehr – die Regelung ist dadurch langsamer, ein Hinweis im Log informiert Sie darüber.
- **Was Sie zusätzlich sehen** unter `devices.<name>`: Modell und Firmware, Akkustatus und verbleibende Zeit wie vom Gerät gemeldet, kältester/wärmster Akkupack sowie die Differenz der Zellspannungen. Bei neuerer Firmware und einer IP-Adresse außerdem `energyFromGrid` (kWh aus dem Netz geladen) und `energyToHome` (kWh an das Haus abgegeben) – vom Gerät selbst gezählt, z. B. für Statistiken oder die Effizienz. Unter `devices.<name>.packs.<serial>` finden Sie die Werte jedes einzelnen Akkupacks. Diese Werte dienen nur der Information; die Regelung verwendet sie nicht.

#### Eigene Datenpunkte

| Feld                                       | Was einzutragen ist                                                                                                                                                                                                                                        |
| ------------------------------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Anklagepunkt                               | Zustand mit dem Ladestand in %                                                                                                                                                                                                                             |
| Steuerung über                             | **ein Sollwert (+/-)**: ein Wert in Watt, + Laden / − Entladen (Haken bei "Invertieren" setzen, wenn Ihr Gerät + für Entladen erwartet) – oder **Laden + Entladen**: je ein Wert                                                                           |
| Gemessene Leistung                         | optional, aber empfohlen: sanftere Regelung bei vollen/leeren Akkus, und die Testschaltflächen können die Richtung prüfen. Ein Wert + für Laden / − für Entladen oder – mit **Leistung kommt als** "zwei Datenpunkte" – je ein Wert für Laden und Entladen |
| Erweitert → Einheit des Sollwerts          | Watt oder **Prozent** einer Referenzleistung ("100 % entsprechen") – für Geräte, die Prozentwerte erwarten                                                                                                                                                 |
| Erweitert → erneut schreiben alle          | 0 = nur bei Änderungen; für Geräte, die nach einem Timeout auf ihre eigene Regelung zurückfallen, kürzer als dieses Timeout einstellen                                                                                                                     |
| Erweitert → Richtung nur über 0 W wechseln | für Geräte mit einem Relais zwischen Laden und Entladen: Die Batterie geht zuerst auf 0 W, die neue Richtung wird übernommen, sobald die gemessene Leistung nahe 0 W liegt (wird für die Vorlage zendure-solarflow automatisch gesetzt)                    |

**Kleinste Leistung und Schritte:** Manche Geräte akzeptieren nur bestimmte Werte, z. B. lädt ein EcoFlow mit 200 W oder mehr in Schritten von 100 W. Verwenden Sie je einen Datenpunkt für Laden und Entladen und geben diese solche Grenzen an (Minimum, Maximum, Schritt), hält sich der Adapter selbstständig daran – hier müssen Sie nichts einstellen. Solarüberschuss unterhalb der kleinsten Leistung wird nicht geladen. Ein Wert von 0 W bedeutet weiterhin "Stopp"; ioBroker kann dafür eine Warnung "less than min" protokollieren, die Sie ignorieren können.

**Die Richtung testen** vor dem ersten Start (alle Typen außer Zendure): Schalten Sie die Regelung aus (`control.enabled` = false) und drücken Sie **Test: Laden 100 W** / **Test: Entladen 100 W**. Der Akku läuft 30 s lang mit 100 W (oder seiner kleinsten Leistung, falls diese größer ist) und kehrt danach auf 0 W zurück. Der Adapter meldet, ob er in die richtige Richtung lief oder ob Sie "Invertieren" ankreuzen müssen. Speichern ist dafür nicht nötig.

#### Batterie, die sich selbst regelt

Für eine Hausbatterie, die bereits eine eigene Regelung besitzt (z. B. eine BYD an einem Fronius GEN24, oder eine Batterie, die evcc direkt steuert), neben einer Batterie, die der Adapter steuert (z. B. eine Zendure). Der Adapter schreibt **niemals** an diese Batterie – er liest sie nur aus und entscheidet, wann die anderen Batterien arbeiten dürfen:

- Die anderen Batterien **laden** nur, wenn diese Batterie (nahezu) voll ist – **Andere Batterien laden ab** (Standard 95 %).
- Sie **entladen** nur, wenn diese Batterie (nahezu) leer ist – **Andere Batterien entladen bei** (Standard 10 %). Tragen Sie die im Wechselrichter eingestellte Mindestladung ein oder einen Wert knapp darüber.
- **Hysterese** (Standard 3 %) verhindert, dass sie ständig um diese Werte herum ein- und ausschalten.
- Zwischen diesen Werten arbeitet die Hausbatterie vollständig selbstständig und die anderen Batterien bleiben auf 0 W.
- Energie wird nie von einer Batterie in die andere verschoben: Während diese Batterie entlädt, laden die anderen nicht, und umgekehrt. Tragen Sie dafür ihre **gemessene Leistung** ein (ein Wert +/− oder je ein Wert für Laden und Entladen).
- Fehlen seine Werte oder verliert sein Adapter die Verbindung, gehen die übrigen Akkus auf 0 W. Optional auch, wenn seine Werte eine Zeit lang nicht aktualisiert wurden (**Werte veraltet nach**, 0 = aus) – nur für Adapter, die regelmäßig melden, z. B. modbus.
- Ein fester evcc-Modus (Laden aus dem Netz, Halten …) gilt in jedem Fall auch für die anderen Batterien.

| Feld               | Was einzutragen ist                                                                                                                                                                          |
| ------------------ | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Anklagepunkt       | ihr Ladestand in %. Beim Modbus-Adapter und einem Fronius GEN24 (`ChaState`) wird der Skalierungsfaktor `ChaState_SF` automatisch angewendet, sofern er abgefragt wird                       |
| Gemessene Leistung | dringend empfohlen: + Laden / − Entladen (Haken bei "Invertieren" setzen, wenn es umgekehrt ist), oder – wenn **Leistung kommt als** "zwei Datenpunkte" – je ein Wert für Laden und Entladen |

Benötigt mindestens eine Batterie, die der Adapter steuert. Der Selbsttest ist nicht möglich, solange eine solche Batterie eingerichtet ist, und die Testschaltflächen existieren für sie nicht.

### 3. evcc (optional)

Setzen Sie den Haken bei **evcc verwenden** und wählen Sie evcc und dessen Batterie aus den Listen. Was evcc benötigt, ist unter [evcc](#evcc) beschrieben.

### 4. Speichern

Das Log zeigt, welche Akkus gefunden wurden und was die Regelung tut. Messen Sie anschließend jeden Akku einmal: Schaltfläche **Selbsttest starten** in seinem Eintrag (siehe [Selbsttest](#self-test)).

## Alltägliche Nutzung

Alle Werte finden Sie im Objektbaum unter `evcc-battery-control.0`:

| Zustand                               | Bedeutung                                                                                                                                                                                               |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `control.enabled`                     | Regelung ein-/ausschalten. Aus = alle Batterien gehen auf 0 W                                                                                                                                           |
| `control.followOptimizer`             | den Vorschlägen des evcc-Optimierers folgen (aus = nur Nulleinspeisung)                                                                                                                                 |
| `control.externalStop`                | durch einen [externen Watchdog](#external-watchdog-optional) auf `true` gesetzt: Alle Akkus gehen auf 0 W und bleiben dort, bis Sie diesen Wert wieder auf `false` setzen (auch nach einem Neustart)    |
| `control.switchThreshold`             | Mindestleistung pro Batterie für einen Wechsel zwischen Laden und Entladen (schützt das Relais), Standard 100 W                                                                                         |
| `status.info`                         | was die Regelung gerade tut, in Klartext                                                                                                                                                                |
| `status.power`                        | Leistung aller Batterien zusammen (+ Laden / − Entladen)                                                                                                                                                |
| `status.grid`                         | Netzleistung, mit der die Regelung arbeitet (+ Bezug / − Einspeisung)                                                                                                                                   |
| `status.gridSensor`                   | `OK` oder warum dem Netzzähler im Moment nicht vertraut wird                                                                                                                                            |
| `devices.<name>.*`                    | Leistung, Ladestand, Status und Grenzwerte je Batterie                                                                                                                                                  |
| `devices.<name>.test.start` / `.stop` | Selbsttest dieses Akkus starten / stoppen (auch über die Schaltfläche in den Einstellungen, siehe [Selbsttest](#self-test))                                                                             |
| `status.tuning`                       | woher die Regelungseinstellungen stammen (Selbsttest oder Einstellungen)                                                                                                                                |
| `info.heartbeat` / `info.failsafe`    | Zeitpunkt des letzten Regelzyklus (etwa alle 10 s, solange der Adapter regelt) und die MQTT-Nachrichten, die alle Batterien auf 0 W setzen – für einen [externen Watchdog](#external-watchdog-optional) |
| `devices.<name>.capacity`             | Kapazität aus den Einstellungen (kWh)                                                                                                                                                                   |

`<name>` ist der Name der Batterie aus den Einstellungen. Im Objektbaum enthält er nur Buchstaben, Ziffern, `_` und `-`; Umlaute und andere Sonderzeichen werden ersetzt (`Küche oben` → `Kueche_oben`). Batterien, die mit Version 0.5.3 oder älter angelegt wurden, behalten ihre ID.

### Sicherheit

- Liefert der Netzzähler keine Werte mehr (oder unplausible), werden die Batterien auf 0 W gesetzt, bis er wieder funktioniert.
- Sendet evcc 5 Minuten lang keine Daten, werden seine Befehle ignoriert (kein endloses Laden aus dem Netz).
- Wenn der Adapter gestoppt wird, werden alle Batterien auf 0 W gesetzt.
- Ein Zendure-Gerät wechselt nur dann zwischen Laden und Entladen, wenn es ohne Last läuft (das schützt das Relais); dasselbe gilt für andere Batterien mit "Richtungswechsel nur über 0 W". Kleine Richtungswechsel (unterhalb von `control.switchThreshold`) werden bei allen Batterien zurückgehalten.
- Bei getrennten Sollwerten für Laden und Entladen wird die nicht benutzte Richtung auf 0 W gesetzt und bestätigt, bevor die andere geschrieben wird.
- Das Log warnt, wenn die Regelung oszilliert oder eine Batterie deutlich langsamer reagiert als beim Selbsttest. Die Abstimmung wird dabei nicht automatisch geändert - wiederholen Sie in diesem Fall den Selbsttest.
- Diese Schutzmechanismen verringern die Risiken, können sie aber nicht ausschließen - die Nutzung erfolgt auf eigene Gefahr (siehe den Hinweis oben).

### Externer Watchdog (optional)

Wenn ioBroker hart abstürzt oder das Netzwerk ausfällt, kann der Adapter die Batterien nicht mehr auf 0 W setzen, und z. B. ein Zendure behält den letzten Befehl bei. Wenn Ihr MQTT-Broker **außerhalb von ioBroker** läuft (z. B. Mosquitto oder EMQX auf einem anderen Server), kann ein kleiner Watchdog dort übernehmen. Der Adapter stellt dafür zwei Datenpunkte bereit - lassen Sie Ihren MQTT-Adapter beide (retained) veröffentlichen:

- `info.heartbeat`: Zeitpunkt des letzten Regelzyklus (ms seit 1970), wird etwa alle 10 s aktualisiert, solange der Adapter die Batterien regelt.
- `info.failsafe`: Die MQTT-Nachrichten, die **alle** Batterien auf 0 W setzen (`mqtt`), sowie die Batterien, die nicht über MQTT erreichbar sind (`other`, mit `revertsByItself` = das Gerät fällt nach einem Timeout auf seine eigene Regelung zurück, z. B. Fronius GEN24). Er wird aus allen konfigurierten Batterien aufgebaut, neue Batterien werden also automatisch berücksichtigt.

Der Watchdog kann außerdem `true` auf `control/externalStop` veröffentlichen (lassen Sie Ihren MQTT-Adapter diesen abonnieren): Der Adapter hält dann alle Batterien auf 0 W, auch nachdem ioBroker wieder läuft, bis Sie den Datenpunkt wieder auf `false` setzen.

Nur Batterien, deren Sollwerte zu einer MQTT-Adapter-Instanz gehören (z. B. Zendure), können erreicht werden; Batterien anderer Adapter (Modbus, victron-gx ...) benötigen einen eigenen Schutz. Beispiel (Bash mit mosquitto-clients und jq; das Topic-Präfix hängt von Ihrem MQTT-Adapter ab, die Uhren beider Server müssen synchron sein):

```bash
#!/bin/bash
BROKER=192.168.1.10                       # broker the batteries are connected to
PREFIX=evcc-battery-control/0             # as published by your MQTT adapter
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

## Selbsttest

Jede Batterie reagiert mit einer anderen Verzögerung - ein lokales Gerät innerhalb weniger Sekunden, eine über eine Cloud gesteuerte Batterie deutlich langsamer. Der Selbsttest misst dies, anschließend richtet der Adapter die Regelung auf die **langsamste** Batterie ein, damit sie nicht oszilliert.

1. Wählen Sie einen ruhigen Moment: kein Kochen, Waschen oder Laden des Autos. Wenn evcc die Batterie in einem festen Modus hält (z. B. hold), schalten Sie `control.followOptimizer` für den Test aus und danach wieder ein.
2. Drücken Sie **Selbsttest starten** im Eintrag des Akkus (Reiter "Batteries") – oder setzen Sie `devices.<name>.test.start`. Die Regelung muss eingeschaltet sein. Sie können mehrere Akkus sofort starten: Sie werden nacheinander gemessen (`test.state` der wartenden zeigt "waiting").
3. Der Akku lädt und entlädt sich einige Male mit einer kleinen Leistung (bis 400 W, höchstens die Hälfte dessen, was er leisten kann); die übrigen Akkus behalten ihre Leistung. Zendure-Geräte erhalten dabei zusätzlich sehr kleine Leistungen (10, 20, 30 W …), um herauszufinden, ab welcher Leistung sie tatsächlich laden und entladen. Dies dauert etwa 5–15 Minuten. `devices.<name>.test.state` zeigt den Fortschritt.
4. Die Ergebnisse stehen in `devices.<name>.test.*`. Sobald **alle** Akkus gemessen sind, nutzt die Regelung sie automatisch (`status.tuning`, siehe unten). Löschen Sie diesen Ordner nicht: Ohne die Ergebnisse greift die Regelung auf die Werte aus den Einstellungen zurück.

| Ergebnis                    | Bedeutung                                                                                                                                                                                                                                                                                                                                                                                |
| --------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `deadTime`                  | Sekunden, bis das Messgerät die erste Reaktion zeigt                                                                                                                                                                                                                                                                                                                                     |
| `responseTime`              | Sekunden, bis das Messgerät etwa zwei Drittel zeigt - die Regelung wird mit diesem Wert abgestimmt                                                                                                                                                                                                                                                                                       |
| `settleTime`                | Sekunden, bis 90 % erreicht sind                                                                                                                                                                                                                                                                                                                                                         |
| `gain`                      | Welcher Anteil der angeforderten Leistung am Messgerät ankommt (etwa 100 % ist richtig; deutlich weniger: Grenzwerte, Einheiten oder Vorzeichen prüfen)                                                                                                                                                                                                                                  |
| `meterNoise`                | wie weit der Netzzähler in beide Richtungen schwankt, während das Haus ruhig ist (W)                                                                                                                                                                                                                                                                                                     |
| `meterInterval`             | Sekunden zwischen zwei Werten des Netzzählers                                                                                                                                                                                                                                                                                                                                            |
| `minCharge`, `minDischarge` | Nur Zendure: kleinste Leistung, mit der das Gerät tatsächlich lädt / entlädt. Die Regelung hält zur Sicherheit eine Stufe darüber ein (z. B. 40 W bei gemessenen 30 W) – manche Geräte stoppen beim gemessenen Wert, wenn die Leistung gesenkt wird. Kleinere Leistungen werden als 0 oder als dieses Minimum gesendet. Ohne Messung gelten 50 W (der von der Firmware angegebene Wert). |

Mit "Automatisch abstimmen" (standardmäßig aktiviert) richtet der Adapter die Regelung anhand dieser Ergebnisse ein:

- **Integralfaktor (KI)** passend zur langsamsten Batterie einstellen, damit die Regelung nicht schwingt.
- **Totband**: der größte Wert aus 15 W, `meterNoise` und der halben kleinsten Leistung der Batterien (Zendure: die minimale Leistung, die die Regelung verwendet, ohne Messung 50 W), höchstens 50 W. Kleinere Abweichungen werden ignoriert - andernfalls würde die Regelung dem Rauschen des Zählers hinterherlaufen oder eine Batterie ständig zwischen 0 W und ihrer Mindestleistung hin- und herschalten.
- **Regelzyklus**: `meterInterval`, mindestens 1 s und höchstens 5 s. Ein schnellerer Zyklus würde nur wieder denselben Zählerwert sehen.

`status.tuning` zeigt die verwendeten Werte und deren Herkunft. Ergebnisse eines Selbsttests aus Version 0.8.0 oder älter enthalten noch keine Zählerwerte: Dann bleiben Totband und Zyklus auf den Einstellungen, bis der nächste Selbsttest durchgeführt wird.

Der Test stoppt von selbst, wenn ein Verbraucher mehrfach einschaltet, das Netzmessgerät nicht plausibel ist, evcc einen festen Modus anfordert oder die Regelung ausgeschaltet wird. `devices.<name>.test.stop` stoppt ihn manuell. Wiederholen Sie den Test nach einem Firmware-Update oder wenn Sie das Netzmessgerät wechseln.

## evcc

Bei evcc folgen die Batterien den Batteriemodi von evcc:

| evcc-Modus    | Was die Batterien tun                                                                           |
| ------------- | ----------------------------------------------------------------------------------------------- |
| Normal        | Nulleinspeisung; mit dem Optimierer auch dessen Plan ("X W laden, Rest einspeisen")             |
| holddischarge | kein Entladen, Überschuss wird weiterhin geladen                                                |
| charge        | Laden aus dem Netz (mit der vom Optimierer geplanten Leistung, andernfalls mit voller Leistung) |
| holdcharge    | kein Laden, der Hausverbrauch wird weiterhin gedeckt                                            |
| discharge     | Entladen ins Netz (das Gerät muss die Rückspeisung erlauben)                                    |

Der Adapter zeigt evcc alle Batterien als **eine** Batterie (`evcc-battery-control.0.evcc.*`): Leistungen und Kapazitäten werden addiert, der Ladestand ist der nach Kapazität gewichtete Mittelwert (solange eine Kapazität fehlt, zählen alle gleich). Lassen Sie Ihren MQTT-Adapter die Datenpunkte von `evcc-battery-control.0.*` veröffentlichen und fügen Sie in evcc ein Batteriemessgerät hinzu, zum Beispiel:

```yaml
meters:
  - name: home_battery
    type: custom
    usage: battery
    power:
      source: mqtt
      topic: evcc-battery-control/0/evcc/power
    soc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/soc
    capacity: 5.76 # kWh, see evcc-battery-control.0.evcc.capacity
    minsoc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/minSoc
    maxsoc:
      source: mqtt
      topic: evcc-battery-control/0/evcc/maxSoc
    batterymode:
      source: mqtt
      topic: evcc-battery-control/0/control/evccMode
    batterymodes: [normal, holddischarge, charge, holdcharge, discharge]
```

Eine [Batterie, die sich selbst regelt](#battery-that-regulates-itself), gehört nicht zu dieser Batterie: evcc liest sie selbst aus (z. B. ein Fronius GEN24 mit BYD als eigenem Messgerät), sodass nichts doppelt gezählt wird und evcc sie wie bisher regelt.

Die Topics hängen von den Einstellungen Ihres MQTT-Adapters ab. `batterymodes` teilt evcc mit, welche Modi die Batterie anbietet (benötigt für einen MQTT-Batteriemodus, siehe die [evcc-Dokumentation](https://docs.evcc.io/en/user-defined-devices)). Entfernen Sie `discharge`, wenn Ihr Gerät nicht in das Netz einspeisen darf. `batterymodes` muss dieselbe Einrückung haben wie `batterymode` (nicht darunter liegen) - andernfalls meldet evcc "invalid keys: batterymodes". Ältere evcc-Versionen kennen `batterymodes` gar nicht: Aktualisieren Sie dann evcc.

Weitere Werte für evcc: `evcc.maxChargePower`, `evcc.maxDischargePower`, `evcc.minSoc`, `evcc.maxSoc`, `evcc.pvPower`.

## Experteneinstellungen

Normalerweise müssen Sie nichts ändern: Nach dem Selbsttest stellt sich die Regelung selbst ein ("Automatisch abstimmen", standardmäßig aktiviert: KI, Totband und Zyklus, siehe [Selbsttest](#self-test); KP bleibt auf der Einstellung). Die Werte erscheinen erst auf der Einstellungsseite, wenn Sie "Automatisch abstimmen" deaktivieren. Die Standardwerte (KP 0,3, KI 0,1, Totband 15 W, Zyklus 2 s) wurden mit Zendure-Geräten und einem Shelly 3EM getestet, wobei es vom Befehl bis zur Anzeige im Zähler 5-6 s dauert.

### Zendure an einem eigenen MQTT-Broker (experimentell)

Anstatt des offiziellen lokalen MQTT von Zendure (in der App aktiviert) kann ein Zendure-Gerät auch an einen eigenen MQTT-Broker (z. B. Mosquitto) melden, der die Zendure-Cloud ersetzt. Diese Methode wurde von **maxclaudi** entwickelt - vielen Dank, dass Sie sie geteilt haben! Hintergründe, sein zURLtool und die ESP-Bridge finden Sie im [Thread von maxclaudi im ioBroker-Forum](https://forum.iobroker.net/topic/82263).

> ⚠️ Die Umstellung eines Geräts auf einen eigenen Broker wird von Zendure nicht unterstützt: Die Garantie kann verloren gehen, und die App sowie Firmware-Updates über die Cloud funktionieren nicht mehr. Führen Sie dies nur durch, wenn Sie wissen, wie Sie wieder zurückwechseln können.

1. Betreiben Sie einen MQTT-Broker, z. B. Mosquitto.
2. Stellen Sie das Gerät auf diesen Broker um (mit zURLtool oder der ESP-Bridge, siehe Thread).
3. Fügen Sie eine Instanz des MQTT-Adapters als **Client** zu diesem Broker hinzu und lassen Sie sie `/<productKey>/<deviceId>/#` abonnieren.
4. Sobald das Gerät meldet, erscheint es in der Geräteliste des Typs "Zendure (lokales MQTT oder eigener Broker)" als "eigener Broker". Wählen Sie es wie jedes andere Zendure-Gerät aus.
5. Aktivieren Sie im Tab **Experte** die Option **Zendure-Geräte an einem eigenen MQTT-Broker** und wählen Sie Ihr **Land** aus: Das Gerät benötigt den Netzstandard Ihres Landes.

Dort können Sie außerdem die kleinste Ladeleistung festlegen (0 oder mindestens dieser Wert wird gesendet, Standard 50 W) sowie die Schrittweiten für Laden und Entladen (Standard 50 und 10 W; das ace 1500 benötigt Ladeschritte von 100 W). Unterhalb von 100 W akzeptiert das Gerät bei der Entladung nur die Werte 30, 60, 90 und 100 W - der Adapter verwendet diese automatisch. Der Adapter startet die regelmäßigen Meldungen des Geräts, fragt alle 15 Minuten sämtliche Werte ab, übermittelt dem Gerät die Uhrzeit (es besitzt keine eigene Uhr) und schaltet den smartMode ein. Diese Verbindung ist neu und bisher nur an wenigen Geräten getestet. Bitte melden Sie Probleme in den GitHub-Issues.

**Werte und Einstellungen des Geräts:** Alle Werte, die das Gerät meldet, erscheinen unter `devices.<name>.properties` und werden so benannt, wie das Gerät sie sendet. Unter `devices.<name>.control` können Sie Einstellungen ändern, etwa das Lade- bzw. Entladelimit (`minSoc`, `socSet`), die maximale Leistung, die Lampe oder den Lüfter. `acMode`, `inputLimit`, `outputLimit` und `setAutoInputOutputLimit` (− Laden / + Entladen) funktionieren nur, wenn die Steuerung ausgeschaltet ist (`control.enabled` = false). Andernfalls würden zwei Steuerungen auf einen Akku wirken. smartMode und Land werden nur unter `properties` angezeigt und lassen sich hier nicht ändern.

## Unterstützung

Der Adapter ist und bleibt kostenlos. Wenn er Ihnen nützlich ist und Sie sich bedanken möchten, können Sie die Entwicklung unterstützen:

Fehlerberichte und Ideen in den [Issues](https://github.com/Schimi1983/ioBroker.evcc-battery-control/issues) sind genauso hilfreich.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (Schimi1983) Settings page: cycle, dead band, KP and KI are hidden while "Tune automatically" is on.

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

### 0.12.2 (2026-12-21)

- (Schimi1983) evcc optimizer automatic: when the plan ends grid charging/discharging a few seconds before evcc changes its battery mode, the planned power is kept instead of jumping to full power for a moment (avoids a short grid peak).
- (Schimi1983) evcc plan with feed-in: when all batteries are full, they keep their small top-up allowance while evcc allows charging (none while charging is blocked); the surplus estimate uses the measured battery power.

### 0.12.1 (2026-12-18)

- (Schimi1983) Marstek Venus: the device list now also finds the Marstek if the modbus adapter does not put the address into the object IDs (registers are found by the address of their objects); a wrong entry in "Device" gets a clear log message.
- (Schimi1983) Marstek Venus: removed the hint that Modbus only works by LAN cable (not confirmed for all models).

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