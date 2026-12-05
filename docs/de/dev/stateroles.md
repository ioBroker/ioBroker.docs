---
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/dev/stateroles.md
title: Zustandsrollen
lastChanged: "05.12.2026"
---
# Zustandsrollen
Objekte des Typs `state` benötigen eine Eigenschaft `common.role`, die auf eine der unten definierten Rollen gesetzt ist.
Die Rolleninformationen sind sehr wichtig und ermöglichen es Visualisierungs- und Smart-Assistant-Adaptern, die Funktion des Objekts zu erkennen und festzustellen, ob und wie es mit anderen Objekten im selben Kanal, Gerät oder Ordner zusammenhängt.

## Arten von Zustandsrollen
Es gibt die folgenden Arten:

### Betriebszustände
Betriebszustände dienen der Steuerung der normalen Funktionalität eines Geräts. Eine RGB-Lampe kann die folgenden drei (oder mehr) Objekte mit unterschiedlichen, zusammengehörigen Funktionen aufweisen:

* `switch` (Ein/Aus)
* `level.color.rgb` mit dem Farbcode #RRGGBB der Lampe
* `level.brightness` mit dem Helligkeitswert

Auch der Reinigungsmodus oder der zu reinigende Raum eines Saugroboters ist ein solcher Betriebszustand. Diese Zustände verwenden die unten stehende Definition ohne jegliche Anpassungen.

Bitte verwenden Sie den detailliertesten Rollennamen, der die meisten Informationen enthält (z. B. sollte `level.color.temperature` für die Farbtemperatur anstelle von `level` verwendet werden, oder `switch.power` ist besser als `switch` für die Leistungssteuerung eines Geräts).
Bei der Verwendung detaillierter Rollennamen (mehrerer Ebenen) ist es außerdem wichtig, dieselbe Rolle nicht zweimal innerhalb eines Kanals eines Geräts zu verwenden.

Verschiedene Gerätevorlagen, die für die Erkennung mit den erforderlichen und optionalen Objekten und ihren Rollen verwendet werden, finden Sie in [Repository für Typdetektoren](https://github.com/ioBroker/ioBroker.type-detector/blob/master/DEVICES.md).

### Konfigurations-/Einstellungszustände
Zustände, die weitere „nicht-operative“ Einstellungen der Geräte konfigurieren, können auch die folgenden grundlegenden Rollendefinitionen verwenden, um den Kontext des Typs und der Verwendung des angegebenen Werts genauer zu erläutern. **Fügen Sie jedoch ".setting." als zweite Ebene des Rollennamens hinzu.** Zum Beispiel:

* Mit `level.setting.color.temperature` und einem Wert zwischen 0 und 100 % kann die „Startfarbtemperatur“ einer Glühbirne eingestellt werden.
* Mit `switch.setting` (Ein/Aus) lassen sich Einstellungen definieren, die ein- oder ausgeschaltet werden können (z. B. die Kindersicherungsfunktion).

Benutzeroberflächen können diese speziellen Rollen nutzen, um Geräteeinstellungen zu ermitteln und diese in einem „Einstellungen“-Dialog für das Gerät anzuzeigen oder zu ignorieren.

Bitte beachten Sie: Diese Rollen wurden im Juni 2025 definiert, daher verwenden viele (ältere) Adapter sie möglicherweise nicht. Zukünftig kann/sollte dieser Statustyp gegebenenfalls verwendet werden.

### Allgemeine Zustände
Falls keine passende Rolle gefunden werden kann oder der Anwendungsfall nicht spezifisch ist, können Sie auf die unten definierten **allgemeinen** Rollen zurückgreifen.

## Kategorien von Zustandsrollen
### Allgemein
* `state`: ein sehr häufiger Anwendungsfall. Wenn Sie nicht wissen, welche Rolle der Zustand hat, verwenden Sie diesen.
* `text` `common.type = string`
* `text.url` `common.type = string` state val enthält eine URL zur Verwendung in einem Anker, iFrame oder Bild.
* `html` `common.type = string`
* `json` `common.type = string`
* `list` `common.type = array`
* `date` `common.type = string` - parsbar durch `new Date(ddd)` string
* `date` `common.type = number` - `epoch seconds * 1000`

### sensor (boolean, nur lesend)
`common.type=boolean, common.write=false`

* `sensor` - generischer Sensorstatus zur Darstellung eines Status: aktiv - `true` oder inaktiv `false`
* `sensor.contact` - allgemeiner Kontakt: offen - `true` oder geschlossen - `false`
* `sensor.window` - Fenster geöffnet - `true` oder geschlossen - `false`
* `sensor.door` - Tür geöffnet - `true` oder geschlossen - `false`
* `sensor.alarm` - einige gängige Alarme
* `sensor.alarm.flood` - Wasserleckage
* `sensor.alarm.fire` - Feuermelder
* `sensor.alarm.co` - Kohlenmonoxid erkannt
* `sensor.alarm.secure` - Tür geöffnet, Fenster geöffnet oder Bewegung erkannt, während der Alarm aktiv ist.
* `sensor.alarm.power` - Keine Stromversorgung (`voltage = 0`)
* `sensor.light` - Rückmeldung der Lampe, dass sie eingeschaltet ist
* `sensor.lock` - Aktueller Status des Schlosses: entriegelt - `true` oder verriegelt - `false`
* `sensor.motion` - Bewegungssensor
* `sensor.rain` - Regen erkannt
* `sensor.noise` - Geräusch erkannt
* `sensor.switch` - Schalterstatus: ein - `true` oder aus - `false`

### button (boolean, nur schreibend)
`common.type=boolean, common.write=true, common.read=false`

Schaltflächen haben normalerweise keinen Wert und dienen lediglich dazu, beim Drücken ein Ereignis (TRUE) auszulösen. Daher muss das Attribut „read-flag“ auf „FALSE“ gesetzt sein.
Benutzeroberflächen sollten den Wert dieses Zustands weder auslesen noch erwarten, dass er nach der Ausführung einer Aktion auf „FALSE“ zurückgesetzt wird. Schaltflächenereignisse, die durch onChange eines Adapters ausgelöst werden, sollten mit ACK = TRUE bestätigt werden, um anzuzeigen, dass das Ereignis erkannt und verarbeitet wurde.

* `button`
* `button.long`
* `button.stop` - z.B. rollo stop,
* `button.stop.blind` - Stoppt die Bewegung einer Jalousie (Gerätetypen `blind`, `blindButtons`)
* `button.stop.tilt`
* `button.start`
* `button.resume`
* `button.open.door`
* `button.open.window`
* `button.open.blind`
* `button.open.tilt`
* `button.close.blind`
* `button.close.tilt`
* `button.open`: Öffnet eine Jalousie. Der Typdetektor akzeptiert es als Äquivalent von `button.open.blind`, die detailliertere Rolle wird jedoch bevorzugt.
* `button.close`: Jalousie schließen. Der Typdetektor akzeptiert es als Äquivalent von `button.close.blind`, die detailliertere Rolle wird jedoch bevorzugt.
* `button.mode.`*
* `button.mode.auto`
* `button.mode.manual`
* `button.mode.silent`

### button als Sensor
`common.type=boolean, common.write=false, common.read=true`

* `button`: der Unterschied liegt darin, dass `common.write=false` verwendet wird. Bitte vermeiden Sie diese Funktion und verwenden Sie stattdessen `button.press` oder `button.long`.
* `button.long`
* `button.press`

### value (Zahlen, nur lesend)
`common.type=number, common.write=false` (`common.type=string, common.write=false`, sofern explizit angegeben)

* `value`
* `value.window` (`common.states={"0": "CLOSED", "1": "TILTED", "2": "OPEN"}`) Es ist wichtig, dass (`CLOSED/TILTED/OPEN`) vorhanden ist. Die Werte können unterschiedlich sein.
* `value.temperature` (`common.unit='°C' or '°F' or 'K'`)
* `value.temperature.dewpoint` (`common.unit='°C' or '°F')
* `value.humidity` relative Luftfeuchtigkeit, entspricht `value.humidity.relative` (Einheit: %)
* `value.humidity.relative` - (Einheit: %)
* `value.humidity.absolute` - (Einheit: g/m³, mg/m³)
* `value.co` - Kohlenmonoxid (Einheit: ppm)
* `value.co2` - Kohlendioxid (Einheit: ppm)
* `value.no` - Stickstoffmonoxid (Einheit: µg/m³ oder ppm)
* `value.no2` - Stickstoffdioxid (Einheit: µg/m³ oder ppm)
* `value.o3` - Ozon (Einheit: µg/m³ oder ppm)
* `value.ch2o` - Formaldehyd (Einheit: µg/m³)
* `value.pm1` - Feinstaub PM1 (Einheit: µg/m³)
* `value.pm25` - Feinstaub PM2,5 (Einheit: µg/m³)
* `value.pm10` - Feinstaub PM10 (Einheit: µg/m³)
* `value.rn` - Radon (Einheit: Bq/m³)
* `value.tvoc` - Gesamtgehalt an flüchtigen organischen Verbindungen (Einheit: µg/m³ oder ppb)
* `value.airquality` - Luftqualitätsindex (AQI)
* `value.so2` - Schwefeldioxid (Einheit: µg/m³ oder ppm)
* `value.co.level`, `value.co2.level`, `value.no2.level`, `value.o3.level`, `value.ch2o.level`, `value.pm1.level`, `value.pm25.level`, `value.pm10.level`, `value.rn.level`, `value.tvoc.level`, `value.so2.level` - qualitative Konzentrationsstufe des gleichnamigen Stoffes (`common.states={"0": "UNKNOWN", "1": "LOW", "2": "MEDIUM", "3": "HIGH", "4": "CRITICAL"}`)
* `value.brightness` - Leuchtdichtewert (Einheit: Lux)
* `value.dimmer` - tatsächlicher Dimmgrad in % (Gerätetyp `dimmer`)
* `value.volume` - tatsächliche Lautstärke in % (Gerätetypen `media`, `volume`)
* `value.volume.group` - tatsächliche Lautstärke einer Gruppe von Geräten in % (Gerätetyp `volumeGroup`)
* `value.min`
* `value.max`
* `value.default`
* `value.battery` - Akkuladestand
* `value.valve` - Ventilpegel
* `value.filter` - verbleibender Zustand eines Filters (Einheit: %)
* `value.filter.carbon` - Restzustand eines Aktivkohlefilters (Einheit: %)
* `value.flow` - Durchflussrate einer Flüssigkeit oder eines Gases (Einheit: m³/h)
* `value.rssi` - Empfangssignalstärke eines Funkgeräts (Einheit: dBm)
* `value.time` - getTime() des Date()-Objekts
* `value.timer` - Dauer in `s` (oder einer anderen üblichen Zeiteinheit) (nur lesendes Gegenstück zu `level.timer`)
* `value.interval` (common.unit=`s`, `m`, `h`, `ms` oder `d`) - Intervall in Sekunden (oder einer anderen üblichen Zeiteinheit) (kann 0,1 oder weniger sein)
* ~~value.date (common.type=string) - Datum im Format 2015.01.01 (ohne Uhrzeit)~~
* ~~value.datetime (common.type=string) - Datum und Uhrzeit im Systemformat~~
* `value.gps.longitude` - GPS-Längenkoordinaten
* `value.gps.latitude` - GPS-Breitengrad
* `value.gps.elevation` - GPS-Höhen
* `value.gps` - Längen- und Breitengrad zusammen, z. B. '5.56;43.45' (`common.type=string`)
* `value.gps.accuracy` - Genauigkeit der aktuellen GPS-Messung
* `value.gps.radius` - Radius der aktuellen GPS-Messung
* ~~`value.power.consumption` - Energieverbrauch (Einheit=Wh oder kWh)~~
* ~~`value.power.production` - Energieproduktion (Einheit=Wh oder kWh)~~
* `value.energy` - Energie (Einheit=Wh, kWh oder m³ für Gas)
* `value.energy.active` - Wirkenergie (Einheit=Ws, Wh, kWh)
* `value.energy.reactive` - reaktive Energie (Einheit=vars, kVarh)
* `value.energy.consumed` - verbrauchte Energie (Einheit=Ws, Wh, kWh)
* `value.energy.produced` - erzeugte Energie (Einheit=Ws, Wh oder kWh)
* `value.power` - Energieleistung (Einheit=W oder kW)
* `value.power.active` - Wirkleistung (Einheit=W, kW)
* `value.power.reactive` - Blindleistung (Einheit=var, kVar)
* `value.power.consumed` - verbrauchte Leistung (Einheit=W oder kW)
* `value.power.produced` - erzeugte Leistung (Einheit=W oder kW)
* `value.direction` - (common.type=number, zeigt oben/unten, links/rechts, 4-Wege-Schalter, Windrichtung, ... 0 - nichts, 1 - oben/öffnen, 2 - unten/schließen, 3 - undefiniert)
* `value.curtain` - tatsächliche Position des Vorhangs
* `value.blind` - tatsächliche Position der Jalousie (`max = vollständig geöffnet, min = vollständig geschlossen`)
* `value.tilt` - tatsächliche Neigungsposition (`max = vollständig geöffnet, min = vollständig geschlossen`)
* `value.open.tilt`: akzeptierte Variante von `value.tilt`. Für neue Adapter ist `value.tilt` vorzuziehen.
* `value.lock` - tatsächliche Position der Sperre
* `value.speed` - Windgeschwindigkeit
* `value.pressure` - (Einheit: mbar, `hPa` ist der gleiche Wert und wird ebenfalls akzeptiert)
* `value.distance`
* `value.distance.visibility`
* `value.severity`: eine Angabe zum Schweregrad (Zustände können angegeben werden), je höher, desto wichtiger
* `value.warning` - eine Warnung (Zustände können angegeben werden), je höher der Wert, desto wichtiger
* `value.sun.elevation` - Sonnenstand in °
* `value.sun.azimuth` - Sonnenazimut in °
* `value.voltage` - Spannung in Volt, `unit=V`
* `value.current` - Stromstärke in Ampere, `unit=A`
* `value.frequency` - Frequenz in Hz, `unit=Hz`
* `value.fill` - Füllstand, `unit=l,ml,m3,%`
* `value.blood.sugar` - Blutzuckerwert, `unit=mmol,mgdl`

### indicator (boolean, nur lesend)
`common.type=boolean, common.write=false`

Der Unterschied zwischen `indicator` und `sensor` besteht darin, dass ein Indikator als kleines Symbol dargestellt wird, ein Sensor dagegen als tatsächlicher Wert.

Daher kann ein Indikator nicht allein im Kanal vorkommen. Er muss Teil eines anderen Hauptzustands innerhalb des Kanals sein.

* `indicator`
* `indicator.working` - zeigt an, dass das Zielsystem gerade eine Aktion ausführt, z. B. das Öffnen von Jalousien oder Schlössern.
* `indicator.working.test`: Ein Selbsttest des Geräts wird durchgeführt
* ~~`indicator.reachable`~~ - **veraltet**, `true`, wenn ein Gerät online ist. Verwenden Sie stattdessen `indicator.maintenance.unreach` (mit umgekehrtem Wert), siehe *Veraltete Rollenaliase* unten
* `indicator.connected`: wird nur für Instanzen verwendet. Verwenden Sie `indicator.maintenance.unreach` für Geräte.
* `indicator.direction` - `true` - aufwärts/öffnen, `false` - abwärts/schließen. Verwenden Sie besser `value.direction`.
* `indicator.error` - true, wenn ein Fehlerzustand vorliegt
* `indicator.maintenance` - zeigt Systemwarnungen/-fehler, Alarme, Servicemeldungen, leeren Akku oder ähnliches an
* `indicator.maintenance.lowbat`
* `indicator.maintenance.unreach` - `true`, wenn das Gerät nicht erreichbar (offline) ist. Das ist die Rolle für den Verbindungszustand eines Geräts
* `indicator.maintenance.filter` - Der Filter des Geräts muss geändert werden
* `indicator.maintenance.alarm`
* `indicator.lowbat` - wahr, wenn der Akku schwach ist
* `indicator.alarm` - entspricht indicator.maintenance.alarm
* `indicator.alarm.fire` - Feuer erkannt
* `indicator.alarm.flood` - Überschwemmung erkannt
* `indicator.alarm.secure` - Tür oder Fenster ist geöffnet
* `indicator.alarm.health` - Gesundheitsproblem
* `indicator.alarm.muted` - Der Alarm des Geräts ist derzeit stummgeschaltet.

### level (Zahlen, lesen und schreiben)
`common.type=number, common.write=true`(`common.type=string, common.write=true` sofern explizit angegeben)

Mit **Levels** können Sie einen Zahlenwert steuern oder festlegen.

* `level`
* `level.humidity`: Luftfeuchtigkeit als Sollwert, z. B. für Luftbefeuchter/Klimageräte.
* `level.battery` - Zielspannung/-kapazität der Batterie, z. B. zum Laden
* `level.battery.min` - Mindestspannung/Mindestkapazität der Batterie
* `level.battery.max` - Maximale Batteriespannung / -kapazität
* `level.valve` - Öffnungswert für Ventile
* `level.pressure` -
* `level.pressure.min` - minimal zulässiger Luft- oder Öldruckwert
* `level.pressure.max` - maximal zulässiger Luft- oder Öldruckwert
* `level.voltage` - Zielspannung für Generatoren
* `level.voltage.min` - Mindestspannung für Generatoren
* `level.voltage.max` - maximale Spannung für Generatoren
* `level.current` - Zielstrom, z. B. für geladene Akkus
* `level.current.min` - Mindeststrom, z. B. für batteriebetriebene Geräte
* `level.current.max` - Maximalstrom, z. B. für batteriebetriebene Geräte
* `level.frequency` - Zielfrequenz für Generatoren
* `level.frequency.min` - Mindestfrequenz für Generatoren oder für Alarme im Stromnetz
* `level.frequency.max` - Maximalfrequenz für Generatoren oder für Alarme im Stromnetz
* `level.fill` - Sollwert für beliebige Füllstandszustände eines Containers
* `level.brightness` - Leuchtdichtewert (Einheit: Lux)
* `level.min` - Mindeststufe zulässig
* `level.max` - maximal zulässige Stufe
* `level.default` - Standardstufe
* `level.dimmer` - Dimmwert, also ebenfalls die Helligkeit
* `level.blind` - Jalousieposition festlegen (max = vollständig geöffnet, min = vollständig geschlossen)
* `level.temperature` - gewünschte Temperatur einstellen
* `level.temperature.heating` - gewünschte Heiztemperatur für Geräte, die gleichzeitig einen Heiz- und einen Kühlsollwert halten.
* `level.temperature.cooling` - gewünschte Kühltemperatur für Geräte, die gleichzeitig einen Heiz- und einen Kühlsollwert halten.
* `level.valve` - Sollwert für die Ventilposition
* `level.color.red`
* `level.color.green`
* `level.color.blue`
* `level.color.white` - rgbW
* `level.color.hue` - Farbe in ° `0-360; 0=Rot, 120=Grün, 240=Blau, 360=Rot(zyklisch)`
* `level.color.saturation`
* `level.color.rgb` - Hexadezimalfarbe wie `#rrggbb` (`common.type=string`)
* `level.color.rgbw` - Hexadezimalfarbe wie `#rrggbbww` (`common.type=string`)
* `level.color.cie` - CIE-Farbe im Format `[x, y]` (`common.type=string`)
* `level.color.luminance`
* `level.color.temperature` - Farbtemperatur in K° `2200 warmweiß, 6500° kaltweiß`
* `level.effect` - Effekt, üblicherweise für Lichter. Sollte eine Liste möglicher Effekte in `common.states` enthalten. (`common.type=string`).
* `level.timer`
* `level.timer.sleep`: Schlaftimer. `0` bedeutet aus, sonst Minuten.
* `level.timer.off`: Zeit in Sekunden (oder einer anderen üblichen Zeiteinheit), nach der sich das Gerät wieder ausschaltet, z. B. die Einschaltdauer einer Lampe oder einer Steckdose.
* ...
* `level.volume` - (`min=0, max=100`) - Lautstärke, wobei min und max unterschiedlich sein können. min < max
* `level.volume.group` - (`min=0, max=100`) - Lautstärke für die Gerätegruppe
* `level.curtain` - legt die Vorhangposition fest
* `level.tilt` - Legt die Neigungsposition der Jalousien fest (max = vollständig geöffnet, min = vollständig geschlossen)
* `level.open.tilt`: akzeptierte Variante von `level.tilt`. Für neue Adapter ist `level.tilt` vorzuziehen.
* `level.speed` - Geschwindigkeit, z. B. von Ventilatoren, Lüftern usw. Wird auch als kontinuierliche Lüfterdrehzahl in % eines Klimageräts, Ventilators oder Luftreinigers verwendet, wobei das stufenweise Gegenstück `level.mode.fan` ist.
* `level.pump` - Sollwert für Drehzahl oder Fördermenge einer Pumpe (Einheit: %)

### switch (boolean, lesen und schreiben)
Der Schalter steuert ein boolesches Gerät (`true = ON, false = OFF`)

`common.type=boolean, common.write=true`

* `switch`
* `switch.lock` - Sperre (`true - Sperre öffnen, false - Sperre schließen`)
* `switch.lock.door` - Türschloss
* `switch.lock.window` - Fenstersperre
* `switch.mode.boost` - Start/Stopp des Boost-Modus des Thermostats
* `switch.boost`: Boost-Modus starten/stoppen. Ältere Variante von `switch.mode.boost`, weiterhin akzeptiert (Gerätetyp `airCondition`).
* `switch.mode.party` - Startet/Stoppt den Partymodus des Thermostats
* `switch.power` - Ein-/Ausschalten von Strom, Thermostat oder Klimaanlage
* `switch.light`
* `switch.comfort` - Komfortmodus
* `switch.enable`
* `switch.mode.`*
* `switch.mode.auto` - Automatikmodus ein-/ausschalten
* `switch.mode.manual` - Manueller Modus ein/aus
* `switch.mode.silent` - Stummmodus ein-/ausschalten
* `switch.mode.moonlight` - Mondlichtmodus ein-/ausschalten
* `switch.mode.color` - Farbmodus ein/aus
* `switch.mode.art` - Art-Modus ein/aus, z. B. eines Samsung The Frame (Gerätetyp `tv`)
* `switch.gate` - schließt (false) oder öffnet (true) das Tor
* `switch.pump`: Ein-/Ausschalten einer Pumpe. Eine spezielle Funktion, da eine Pumpe keinen anderen obligatorischen Zustand hat und andernfalls nicht von einer Steckdose unterschieden werden könnte.

### Klimaanlage oder Thermostat
* `level.mode.fan` - `AUTO, HIGH, LOW, MEDIUM, QUIET, TURBO`
* `level.mode.swing` - `AUTO, HORIZONTAL, STATIONARY, VERTICAL`
* `level.mode.airconditioner` - Klimaanlage: `AUTO, COOL, DRY, ECO, FAN_ONLY, HEAT, OFF`, Heizungsthermostat: `AUTO, MANUAL, VACATION`,
* `level.mode.thermostat` - Thermostat: `AUTO, MANUAL, VACATION`,
* `level.mode.airflow` - Luftstromrichtung: `FORWARD, REVERSE`
* `switch.mode.swing`: boolesche Variante von `level.mode.swing` für Geräte, die die Schwingfunktion nur ein- und ausschalten können.
* `value.mode.thermostat`: der aktuelle Zustand des Geräts (nur lesend): `OFF, HEAT, COOL`. Das nur lesbare Gegenstück zu `level.mode.thermostat`.
* `value.mode.airconditioner` - aktueller Gerätestatus: `IDLE`, `HEAT`, `COOL` (0,1,2 in Apple Home)

Zusätzlich zu diesen Zuständen braucht eine Klimaanlage in aller Regel noch
`level.temperature` und `switch.power`, damit sie als Gerät erkannt wird.

?> Für Ionisation und Oszillation gibt es bisher keine festgelegten Rollen. Wer
sie braucht, bringt das als Vorschlag im
[Typ-Detektor](https://github.com/ioBroker/ioBroker.type-detector) ein.

### Staubsauger
* `level.mode.cleanup` - Aufzählung von `AUTO, ECO, EXPRESS, NORMAL, QUIET`. Nur `AUTO` und `NORMAL` sind erforderlich.
* `level.mode.work` - Aufzählung von `AUTO, FAST, MEDIUM, SLOW, TURBO`. Optionaler Status.
* `value.water` - 0-100% Wasserstand.
* `value.waste` - Füllstand des Abfallbehälters (0-100%). (0% - leer, 100% - voll)
* `indicator.maintenance.waste` - Der Abfallbehälter ist voll.
* `value.state` - `HOME, CLEANING, PAUSE` und so weiter.
* `vacuum.map.base64` - Karte des gereinigten Bereichs als Base64-kodiertes Bild (`common.type=string`)
* `value.usage.filter` - verbleibende Lebensdauer des Filters in %
* `value.usage.brush` - verbleibende Lebensdauer des Hauptpinsels in %
* `value.usage.brush.side` - verbleibende Lebensdauer der Seitenbürste in %
* `value.usage.sensors` - verbleibende Zeit in Prozent, bis die Sensoren bereinigt werden müssen.
* `indicator.maintenance.water` - Der Wassertank muss gefüllt werden
* `level.mode.vacuum`: Betriebsmodus eines Saugroboters: `IDLE, CLEANING, MAPPING` und herstellerspezifische Modi. Die Reinigungsintensität entspricht `level.mode.cleanup`.
* `button.home`: Gerät zurück in die Dockingstation senden.
* `value.progress` - Fortschritt des laufenden Jobs (Einheit: %)
* `value.vacuum.phase` - die vom Gerät gemeldete aktuelle Phase (`common.type=string`)

Zusätzlich zu diesen Zuständen ist normalerweise `switch.power` erforderlich, um den Staubsauger zu lokalisieren. `switch.power` funktioniert in diesem Fall wie folgt: `true` bedeutet reinigen, `false` zurück zum Startpunkt.
Optional `value.battery`.

### Tor
* `switch.gate` - schließt (false) oder öffnet (true) das Tor (erforderlich)
* `value.position` - Position des Tores in Prozent (100 % geöffnet, 0 % geschlossen)
* `value.gate` - entspricht `value.position`
* `button.stop` - Stoppt die Bewegung des Tores
* `indicator.opened` - Endkontakt: Das Tor ist vollständig geöffnet
* `indicator.closed`: Endkontakt: Das Tor ist vollständig geschlossen. Beide Kontakte existieren separat, da ein Tor auch zwischen vollständig geöffnet und vollständig geschlossen stehen kann.

### media
Besondere Rollen für Mediaplayer

* `button.stop`
* `button.play`
* `button.next`
* `button.prev`
* `button.pause`
* `switch.pause`
* `button.forward`
* `button.reverse`
* `button.fastforward`
* `button.fastreverse`
* `button.volume.up`
* `button.volume.down`
* `media.seek` - (`common.type=number`) %
* `media.mode.shuffle` - (`common.type=boolean`)
* `media.mode.repeat` - (`common.type=number`) 0 - keine, 1 - alle, 2 - eins
* `media.state` - `['play','stop','pause']` oder `[0 - pause, 1 - play, 2 - stop]` oder `[true - playing/false - pause]`
* `media.artist`
* `media.album`
* `media.title`
* `media.title.next`
* `media.cover` - Cover-URL
* `media.cover.big` - URL für großes Cover
* `media.cover.small` - URL für winziges Cover
* `media.duration.text` - z.B. "2:35"
* `media.duration` - (`common.type=number`) Sekunden (oder eine andere übliche Zeiteinheit)
* `media.elapsed.text` - z.B. "1:30"
* `media.elapsed` - (`common.type=number`) Sekunden (oder eine andere übliche Zeiteinheit)
* `media.broadcastDate` - (`common.type=string`) Sendedatum
* `media.mute` - (`common.type=boolean`) true bedeutet stummgeschaltet
* `media.player.name` - Name des Players (`common.type=string`)
* `media.player.type` - Typ des Players, z. B. das Modell (`common.type=string`)
* `media.season` - (`common.type=string`) Staffelnummer (wichtig: Der Typ ist tatsächlich "string", um das Fehlen einer Staffel mit "" anzeigen zu können).
* `media.episode` - (`common.type=string`) Episodennummer (wichtig: Der Typ ist tatsächlich "string", um das Fehlen einer Episode mit "") anzeigen zu können.
* `media.mute.group` - (`common.type=boolean`) Stummschaltung einer Gruppe von Geräten
* `media.tts` - Text-zu-Sprache
* `media.bitrate` - kbps
* `media.genre` - Genre-Song
* `media.date` - Jahr des Liedes
* `media.track` - (`common.type=string`) ID des aktuell wiedergegebenen Titels `[0 - ~]` (wichtig: Der Typ muss tatsächlich `string` sein, um das Fehlen eines Titels mit "") anzeigen zu können.
* `media.playid` - Titel-ID des Mediaplayers
* `media.add` - Aktuelle Playlist hinzufügen
* `media.clear` - Aktuelle Wiedergabeliste löschen (nur schreibend)
* `media.playlist` - JSON-Array wie
* `media.url` - URL zum Abspielen oder aktuelle URL
* `media.url.announcement` - URL zum Abspielen einer Ankündigung
* `media.jump` - Anzahl der Elemente, zu denen in der Wiedergabeliste gesprungen werden soll (kann negativ sein)
* `media.content` - Art des wiedergegebenen Mediums, z. B. Audio/MP3
* `media.link` - Zustand mit der aktuellen Datei
* `media.input` - Zahl oder Zeichenkette des Eingangs (AUX, AV, TV, SAT, ...)
* `media.key` - (`common.type=string`, nur schreibbar) zu sendende Taste einer Fernbedienung, z. B. `UP`, `SELECT`, `BACK`, `HOME`. `common.states` listet die Tasten, die das Gerät versteht; die Namen folgen den CEC-Tastencodes des Matter-Clusters KeypadInput (Gerätetyp `tv`)
* `media.app` - (`common.type=string`) zu startende App; `common.states` ordnet der App-ID ihren Namen zu (Gerätetyp `tv`)
* `level.bass` - Basspegel
* `level.treble` - Höhenpegel
* `switch.power.zone` - Stromzone

```json
[
    {
        "artist": "",
        "album": "",
        "bitrate":0,
        "title": "",
        "file": "",
        "genre": "",
        "year": 0,
        "len": "00:00",
        "rating": "",
        "cover": ""
    }
]
```

* `media.browser` - JSON-Array wie "files"

```json5
[
    {
        "fanart": "",
        "file": "", // smb://192.168.1.10/music/AtlantidaProject/
        "filetype": "", // directory
        "label": "",
        "mimetype": "",
        "size": 0,
        "thumbnail": "",
        "title": "",
        "type": "",
        "lastmodified": "2016-02-27 16:05:46",
        "time": "88",
        "track": "01",
        "date": "2005",
        "artist": "yonderboy (H)",
        "album": "splendid isolation",
        "genre": "Trip-Hop"
    }
]
```

### Wetter
* `date` - tatsächliches Datum oder Datum der zuletzt gelesenen Informationen
* `date.forecast.1` - Datum von morgen
* `date.forecast.0` - heutiges Datum
* `dayofweek.forecast.0` - Wochentag des heutigen Tages als Text
* `date.sunrise` - Sonnenaufgang für heute
* `date.sunset` - Sonnenuntergang für heute
* `date.sunrise.forecast.0` - Sonnenaufgangsvorhersage für heute. `date.sunrise.forecast.1` für morgen usw.
* `date.sunset.forecast.0` - Sonnenuntergangsvorhersage für heute. `date.sunset.forecast.1` für morgen usw.
* `time.sunrise`, `time.sunset`: akzeptierte Varianten von `date.sunrise` / `date.sunset`, einschließlich der `.forecast.<n>`-Formen. Für neue Adapter sollten die `date.*`-Rollen bevorzugt werden.
* `dayofweek` - Wochentag als Text
* `location` - Textbeschreibung des Standorts (z. B. Adresse)
* `value.clouds` - Wolken am Himmel. 0% - keine Wolken, 100% - viele Wolken.
* `value.direction.max.wind` - tatsächliche Windrichtung in Grad
* `value.direction.min.wind` - tatsächliche Windrichtung in Grad
* `value.direction.wind` - tatsächliche oder durchschnittliche Windrichtung in Grad
* `value.direction.wind.forecast.0` - Windrichtungsvorhersage für heute in Grad
* `value.direction.wind.forecast.1` - Windrichtungsvorhersage für morgen in Grad
* `value.humidity` - tatsächliche oder durchschnittliche Luftfeuchtigkeit
* `value.humidity.max` - tatsächliche Luftfeuchtigkeit
* `value.humidity.forecast.0`: Luftfeuchtigkeitsvorhersage für heute. `value.humidity.forecast.1` für morgen usw.
* `value.humidity.max.forecast.0`: maximale Luftfeuchtigkeitsprognose für heute. `value.humidity.max.forecast.1` für morgen usw.
* `value.temperature.forecast.0` - Temperaturvorhersage für heute
* `value.temperature.feelslike.forecast.0` - gefühlte Temperaturvorhersage für heute
* `value.temperature.windchill.forecast.0` - Windchill-Vorhersage für heute
* `value.pressure.tendency` - Tendenz des Luftdrucks als Text, z. B. `up`, `down`, `stable` (`common.type=string`)
* `value.humidity.min` - tatsächliche Luftfeuchtigkeit
* `value.precipitation` - (`Typ: Zahl, Einheit: mm`) Niederschlag für die letzten 24 Stunden Regen/Schnee (Niederschlag heute für Schnee oder Regen / осадки сегодня снега или дождя)
* `value.precipitation.chance` - Tatsächliche Niederschlagswahrscheinlichkeit für heute
* `value.precipitation.day.forecast.0` - Niederschlagsvorhersage für den Tag
* `value.precipitation.forecast.0` - (`type: number, unit: %`) Vorhersage der Niederschlagswahrscheinlichkeit für heute
* `value.precipitation.forecast.0` - (`type: number, unit: mm`) Vorhersage der Niederschlagsmenge für heute
* `value.precipitation.forecast.1` - (`type: number, unit: %`) Vorhersage der Niederschlagswahrscheinlichkeit für morgen
* `value.precipitation.forecast.1` - (`type: number, unit: mm`) Vorhersage der Niederschlagsmenge für morgen
* `value.precipitation.hour` - Tatsächliche Niederschlagsmenge der letzten Stunde
* `value.precipitation.night.forecast.0` - Niederschlagsvorhersage für die Nacht
* `value.precipitation.today` - Tatsächliche Niederschlagsmenge für heute (bis 0:00 Uhr)
* `value.precipitation.type`: Tatsächliche Niederschlagsart für heute. (`type: number`) Werte: `0` kein Niederschlag, `1` Regen, `2` Schnee, `3` Hagel
* `value.pressure.forecast.0` - Vorhersage des Luftdrucks für heute
* `value.pressure.forecast.1`
* `value.radiation` - Tatsächliche Sonneneinstrahlung
* `value.rain` - Tatsächliche Niederschlagsmenge der letzten 24 Stunden
* `value.rain.hour` - Tatsächliche Regenmenge der letzten Stunde
* `value.rain.today` - Tatsächliche Niederschlagsmenge für heute (bis 0:00 Uhr)
* `value.snow` - Tatsächliche Schneehöhe der letzten 24 Stunden
* `value.snow.hour` - Tatsächliche Schneehöhe der letzten Stunde
* `value.snow.today` - Aktuelle Schneehöhe für heute (bis 0:00 Uhr)
* `value.snowline` - Tatsächliche Schneegrenze in Metern
* `value.speed.max.wind` - maximale Windgeschwindigkeit der letzten 24 Stunden
* `value.speed.min.wind` - minimale Windgeschwindigkeit der letzten 24 Stunden
* `value.speed.wind` - tatsächliche oder durchschnittliche Windgeschwindigkeit
* `value.speed.wind.forecast.0` - Windgeschwindigkeitsvorhersage für heute
* `value.speed.wind.forecast.1` - Windgeschwindigkeitsvorhersage für morgen
* `value.speed.wind.gust` - tatsächliche Windböengeschwindigkeit
* `value.temperature` - Tatsächliche Temperatur
* `value.temperature.dewpoint` - Tatsächlicher Taupunkt
* `value.temperature.feelslike` - Gefühlte Temperatur
* `value.temperature.max` - Maximale Temperatur der letzten 24 Stunden
* `value.temperature.max.forecast.0` - Maximale Temperaturvorhersage für heute
* `value.temperature.max.forecast.1` - Vorhergesagte Höchsttemperatur für morgen
* `value.temperature.min` - Minimale Temperatur der letzten 24 Stunden
* `value.temperature.min.forecast.0` - Minimale Temperaturvorhersage für heute
* `value.temperature.min.forecast.1` - Minimale Temperaturvorhersage für morgen
* `value.temperature.windchill` - Tatsächliche Windchill-Temperatur
* `value.uv` - Tatsächlicher UV-Pegel
* `weather.chart.url` - URL zur Grafik für die Wetterhistorie
* `weather.chart.url.forecast` - URL zur Grafik für die Wettervorhersage
* `weather.direction.wind` - tatsächliche oder durchschnittliche Windrichtung als Text, z. B. NNW
* `weather.direction.wind.forecast.0` - Windrichtungsvorhersage für heute als Text
* `weather.html` - HTML-Objekt mit Wetterbeschreibung
* `weather.icon` - Aktuelle URL des Status-Symbols
* `weather.icon.forecast.0` - Status-Symbol URL der heutigen Vorhersage
* `weather.icon.wind.forecast.0` - Windsymbol URL der heutigen Vorhersage
* `weather.icon.forecast.1` - Symbol für morgen
* `weather.icon.name` - Aktueller Name des Status-Symbols
* `weather.icon.wind` - Aktuelle URL des Windsymbols
* `weather.json` - JSON-Objekt mit spezifischen Daten
* `weather.state` - Aktuelle Wetterbeschreibung
* `weather.state.forecast.0` - Wetterbeschreibung für heute
* `weather.state.forecast.1` - Wetterzustand von morgen
* `weather.title` - Sehr kurze Beschreibung
* `weather.title.forecast.0` - Sehr kurze Beschreibung für heute
* `weather.title.short` - Sehr, sehr kurze Beschreibung (Ein Wort)
* `weather.type` - Art der Wetterinformationen

### Info
* `info.ip` - IP-Adresse eines Geräts
* `info.mac` - MAC-Adresse eines Geräts
* `info.name` - Name eines Geräts
* `info.address` - eine andere Adresse (z. B. KNX)
* `info.serial` - Seriennummer
* `info.firmware` - Firmware-Version
* `info.hardware` - Hardwareversion
* `info.port` - TCP-Port
* `info.standby` - true, wenn sich das Gerät im Standby-Modus befindet
* `info.status` - Status eines Geräts
* `info.display` - Informationen, die auf dem Gerätedisplay angezeigt werden
* `info.model` - Gerätemodell
* `date.start` - Zeichenkette oder Zahl
* `date.end` - Zeichenkette oder Zahl

### Gesundheit
`common.type=number, common.read=true, common.write=false`

* `value.health.fat` - Körperfettanteil in %
* `value.health.weight` - Körpergewicht in kg, lbs
* `value.health.bmi` - BMI-Index
* `value.health.calories` - verbrannte Kalorien
* `value.health.steps` - durchgeführte Schritte
* `value.health.bpm` - Herzschläge pro Minute

### Andere
Rollen einer Kamera (Gerätetyp `camera`):

* `link.camera` - URL des Kamerabildes (`common.type=string`)
* `level.camera.position` - Schwenk-, Neige- und Zoomposition der Kamera
* `switch.camera.autofocus` - Autofokus ein/aus
* `switch.camera.autowhitebalance` - Automatischen Weißabgleich ein-/ausschalten
* `switch.camera.brightness` - Helligkeitskorrektur ein/aus
* `switch.camera.nightmode` - Nachtmodus ein-/ausschalten

Weitere Rollen einer Kamera, z. B. einer Matter-Kamera (alle optional):

* `switch.camera.privacy` - Privatsphäre-Modus ein/aus: solange er an ist, gibt es keinen Livestream
* `switch.camera.privacy.recording` - Privatsphäre-Modus für Aufnahmen und Schnappschüsse ein/aus
* `indicator.camera.privacy` - der Hardware-Schalter oder die Abdeckung für die Privatsphäre der Kamera ist an (`common.write=false`)
* `level.camera.nightvision` - Nachtsicht (`common.states`: `0` - aus, `1` - an, `2` - automatisch)
* `level.camera.nightvision.illumination` - Infrarot-Beleuchtung für die Nachtsicht (`common.states`: `0` - aus, `1` - an, `2` - automatisch)
* `switch.camera.hdr` - HDR ein/aus
* `level.camera.rotation` - Drehung des Bildes in °
* `switch.camera.flip.horizontal` - Bild horizontal spiegeln
* `switch.camera.flip.vertical` - Bild vertikal spiegeln
* `value.camera.framerate` - aktuelle Bildrate in fps (`common.write=false`)
* `switch.camera.speaker.mute` - Lautsprecher stumm
* `level.camera.speaker.volume` - Lautstärke des Lautsprechers
* `switch.camera.microphone.mute` - Mikrofon stumm
* `level.camera.microphone.volume` - Lautstärke des Mikrofons
* `switch.camera.microphone.agc` - automatische Verstärkungsregelung des Mikrofons ein/aus
* `switch.camera.led` - Status-LED der Kamera ein/aus
* `level.camera.led.brightness` - Helligkeit der Status-LED (`common.states`: `0` - automatisch, `1` - niedrig, `2` - mittel, `3` - hoch)
* `switch.camera.recording.video` - Videoaufnahme auf den Speicher der Kamera ein/aus
* `switch.camera.recording.snapshot` - Aufnahme von Schnappschüssen auf den Speicher der Kamera ein/aus
* `level.camera.pan` - Schwenkposition in °
* `level.camera.tilt` - Neigeposition in °
* `level.camera.zoom` - Zoom
* `level.camera.preset` - fährt die Kamera an eine gespeicherte Position (`common.states` listet die Positionen)
* `sensor.motion.zone` - Bewegung in einer Zone der Kamera; eine Kamera kann mehrere davon haben (`common.write=false`)
* `button.press.doorbell` - der Klingelknopf wurde gedrückt (`common.write=false`)
* `button.camera.snapshot` - nimmt einen Schnappschuss auf; `link.camera` zeigt danach auf das neue Bild

Die Bewegung der ganzen Kamera ist `sensor.motion` und damit zugleich ein eigener Bewegungsmelder. `indicator.working` zeigt, dass sich die Kamera bewegt.

Rolle eines Bildes (Gerätetyp `image`):

* `icon` - URL eines Bildes oder eines Symbols (`common.type=string`)
* `url`
* `url.icon` - Symbol (zusätzlich kann jedes Objekt ein `common.icon` haben)
* `url.cam` - URL der Webcam
* `url.blank` - URL in einem neuen Fenster öffnen
* `url.same` - URL in diesem Fenster öffnen
* `url.audio` - URL für eine Audiodatei
* `text.phone` - Telefonnummer
* `time.span`: Zeitdifferenz in Millisekunden (oder einer anderen üblichen Zeiteinheit) (common.type=number), d. h. Zeit seit der letzten Aktualisierung, Dauer der Operation, Zeit bis zum nächsten Versuch, ...
* `time.interval` - Intervallwert in ms (oder einer anderen üblichen Zeiteinheit) (common.type=number), d. h. ein Abfrageintervall
* `time.timeout` - Timeout-Wert in Millisekunden (common.type=number), d. h. Timeouts für Kommunikationsanfragen
* `chart` - JSON-Array mit Diagrammdaten, z. B. `[{ts: 1678575600000, val: 1}, {ts: 1678579200000, val: 2}]`

* `adapter.messagebox` (`common.type=object, common.write=true`) wird verwendet, um Nachrichten an E-Mail-, Pushover- und andere Adapter zu senden.
* `adapter.wakeup` (`common.type=boolean, common.write=true`) Adapter aus dem Ruhezustand aufwecken

## Veraltete Rollenaliase
Der [Typ-Detektor](https://github.com/ioBroker/ioBroker.type-detector) akzeptiert weiterhin die unten aufgeführten Rollen, damit bestehende Adapter weiterhin funktionieren. Diese Rollen sind jedoch **veraltet**. Verwenden Sie sie nicht in neuen Adaptern und migrieren Sie sie, wenn Sie einen alten Adapter ändern. Für jeden Alias gibt es eine dokumentierte Alternative in den folgenden Tabellen.

### button: der Namensraum `action.*`
Der gesamte Namensraum `action.*` ist eine alte Schreibweise von `button.*`. Der Detektor erkennt `button` und `action` gleichermaßen.

| Veraltet | Verwenden Sie stattdessen |
|----------------------------------------------------------------------------|----------------------------------------------------------------------------|
| `action.play`, `action.pause`, `action.stop`, `action.next`, `action.prev` | `button.play`, `button.pause`, `button.stop`, `button.next`, `button.prev` |
| `action.home` | `button.home` |
| `action.open`, `action.open.blind` | `button.open.blind` |
| `action.close`, `action.close.blind` | `button.close.blind` |
| `action.open.tilt`, `action.close.tilt`, `action.stop.tilt` | `button.open.tilt`, `button.close.tilt`, `button.stop.tilt` |
| `action.stop.blind` | `button.stop.blind` |

### Sensoren und Alarme mit dem Präfix `state.` oder ohne `.alarm`
| Veraltet | Verwenden Sie stattdessen |
|-----------------------------------------------------------------------|-----------------------------------------------------------|
| `state.window` | `sensor.window` |
| `state.door` | `sensor.door` |
| `state.fire`, `state.alarm.fire`, `sensor.fire`, `indicator.fire` | `sensor.alarm.fire` |
| `state.flood`, `state.alarm.flood`, `sensor.flood`, `indicator.flood` | `sensor.alarm.flood` |
| `state.co`, `state.alarm.co`, `sensor.co` | `sensor.alarm.co` |
| `motion`, `state.motion` | `sensor.motion` |
| `state.light` | `sensor.light` (nur lesbar) oder `switch.light` (lesen/schreiben) |
| `state.active` | `sensor.switch` |

### indicator
| Veraltet | Verwenden Sie stattdessen |
|------------------------------------------------------|---------------------------------|
| `indicator.battery`, `indicator.maintenance.battery` | `indicator.maintenance.lowbat` |
| `indicator.unreach` | `indicator.maintenance.unreach` |
| `indicator.reachable` | `indicator.maintenance.unreach` |

`indicator.reachable` hat die umgekehrte Bedeutung: `true` heißt, das Gerät ist online. Bei der Migration muss daher auch
der Wert umgekehrt werden: Aus einem State `online` mit `true` = erreichbar wird ein State `unreach` mit `true` = nicht erreichbar.

### switch
| Veraltet | Verwenden Sie stattdessen |
|---------------------------|----------------------------------|
| `switch.active` | `switch` |
| `switch.party` | `switch.mode.party` |
| `switch.boost` | `switch.mode.boost` |
| `switch.autofocus` | `switch.camera.autofocus` |
| `switch.autowhitebalance` | `switch.camera.autowhitebalance` |
| `switch.brightness` | `switch.camera.brightness` |
| `switch.nightmode` | `switch.camera.nightmode` |

### level und value
| Veraltet | Verwenden Sie stattdessen |
|--------------------------------------------------------|----------------------------------------------------------------------|
| `level.thermostat` | `level.mode.thermostat` |
| `value.latitude`, `value.longitude`, `value.elevation` | `value.gps.latitude`, `value.gps.longitude`, `value.gps.elevation` |
| `value.radius`, `value.accuracy` | `value.gps.radius`, `value.gps.accuracy` |
| `value.brush`, `value.brush.side`, `value.sensors` | `value.usage.brush`, `value.usage.brush.side`, `value.usage.sensors` |

### media
| Veraltet | Verwenden Sie stattdessen |
|------------|--------------|
| `media` | `media.mute` |