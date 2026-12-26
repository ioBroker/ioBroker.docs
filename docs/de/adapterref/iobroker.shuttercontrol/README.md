---
BADGE-Number of Installations: https://iobroker.live/badges/shuttercontrol-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.shuttercontrol.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.shuttercontrol.svg
BADGE-Known Vulnerabilities: https://snyk.io/test/github/simatec/ioBroker.shuttercontrol/badge.svg
BADGE-Test and Release: https://github.com/simatec/ioBroker.shuttercontrol/workflows/Test%20and%20Release/badge.svg
BADGE-License: https://img.shields.io/github/license/simatec/ioBroker.shuttercontrol?style=flat
BADGE-Donate: https://img.shields.io/badge/paypal-donate%20|%20spenden-blue.svg
BADGE-: https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86
---
![Logo](img/shuttercontrol.png)


# Dokumentation und Anleitung für Shuttercontrol

![Number of Installations](http://iobroker.live/badges/shuttercontrol-installed.svg) 
![Number of Installations](http://iobroker.live/badges/shuttercontrol-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.shuttercontrol.svg)](https://www.npmjs.com/package/iobroker.shuttercontrol)
[![Downloads](https://img.shields.io/npm/dm/iobroker.shuttercontrol.svg)](https://www.npmjs.com/package/iobroker.shuttercontrol)
[![Known Vulnerabilities](https://snyk.io/test/github/simatec/ioBroker.shuttercontrol/badge.svg)](https://snyk.io/test/github/simatec/ioBroker.shuttercontrol)

![Test and Release](https://github.com/simatec/ioBroker.shuttercontrol/workflows/Test%20and%20Release/badge.svg)
[![License](https://img.shields.io/github/license/simatec/ioBroker.shuttercontrol?style=flat)](https://github.com/simatec/ioBroker.shuttercontrol/blob/master/LICENSE)
[![Donate](https://img.shields.io/badge/donate-paypal-blue?style=flat)](https://paypal.me/mk1676)
[![](https://img.shields.io/static/v1?label=Sponsor&message=%E2%9D%A4&logo=GitHub&color=%23fe8e86)](https://github.com/sponsors/simatec)

---

## Unterstütze die Adapterentwicklung
**Wenn Ihnen der Adapter gefällt, denken Sie bitte über eine Spende nach:**
  
[![paypal](https://www.paypalobjects.com/en_US/DK/i/btn/btn_donateCC_LG.gif)](https://paypal.me/mk1676)


---


## Grundlegendes

>:grey_exclamation: Die Anleitung ist gültig ab Version 3.0.1 :grey_exclamation:

Shuttercontrol ist ein Adapter für eine sehr umfangreiche Steuerung von Rollläden,
Jalousien oder Markisen und umfasst sowohl die automatische Beschattung als auch
die nächtliche Verdunklung.

>:point_right: Der Einfachheit halber wird hier nur von Rollläden gesprochen.

Für die Steuerung stehen sehr viele einstellbare Parameter zur Verfügung, z.Bsp.:
* drei unterschiedlich globale Timer für z.B. Wohn-, Schlaf- und Kinderbereich,
* diverse Sonnenstandsabhängige Parameter die individuell je Rollladen eingestellt
werden können,
* Trigger für Tür-/Fenstersensoren die einem Aussperrschutz dienen oder ein automatisches
Öffnen zu einem individuellen Level bei Öffnen der Tür oder des Fensters dienen,
* verschiedene einstellbare Parameter für Beschattung in Abhängigkeit von z.B.
Innentemperatur, Außentemperatur, Helligkeit, Hitzesensor o.ä.,
* Einbeziehung des Sonnenstands um nur Räume zu verdunkeln, die tatsächlich beschienen
werden.

Alle Konfigurationsdatenpunkte sind bereits mit Beispielen voreingestellt, so dass
der Adapter nach Installation und Eingabe von den IDs der Rollladen Aktoren schnell
betriebsbereit ist.

Die weitere Konfiguration dient dann der Anpassung an persönliche Wünsche.

> Shuttercontrol kann Aktoren nur über die Position wie z.B. LEVEL mit Werten
von 0 bis 100 respektive 0-255 steuern. Das jeweilige Rollladen- oder Jalousietiming muss vom
Aktor übernommen werden. Jalousie Aktoren, welche je ein Objekt für "Höhe" und "Lamellenwinkel"
anbieten, können unter Verwendung von zwei Rollladenobjekten mit gleicher Parametrierung verwendet 
werden.


---


## Schnellstart

In vier Schritten zum ersten automatischen Rollladen:

1. **Installieren:** shuttercontrol im Admin unter "Adapter" installieren und eine Instanz anlegen (siehe [Installation](#installation)).
2. **Zeiten:** im Reiter [ZEIT-EINSTELLUNGEN](#zeit-einstellungen) festlegen, wann die Rollläden hoch und runter fahren, z.B. zu festen Zeiten oder nach Sonnenauf- und Sonnenuntergang. Wohn-, Schlaf- und Kinderbereich sind nur Gruppen mit eigenen Zeiten und können für beliebige Räume genutzt werden.
3. **Rollläden hinzufügen:** in den HAUPTEINSTELLUNGEN den *shutter example* löschen, auf **Rollladen hinzufügen** klicken und den Positions-Datenpunkt (z.B. LEVEL) des Rollladens auswählen (siehe [Rollladeneinstellungen](#rollladeneinstellungen)).
4. **Rollladen einstellen:** über den Bleistift beim Rollladen den Bereich für hoch und runter wählen. Fensterkontakt und Sonnenschutz sind optional. Speichern.

Fertig, die Rollläden fahren jetzt automatisch. Im Admin-Tab Rollläden sieht man den Status aller Rollläden und kann die Automatik je Rollladen ein- und ausschalten.

Alles Weitere (Sonnenschutz, Helligkeitssensor, Feiertage, Alarme, Weihnachtsmodus, ...) ist in den folgenden Kapiteln beschrieben.




---


## Installation
Der Adapter befindet sich im "stable" Verwahrungsort von ioBroker. Im Reiter "Adapter" wird dann 
"shuttercontrol" ausgewählt und über (+) eine Instanz des Shuttercontrol-Adapters erzeugt.

## Konfiguration
Nach der Erstellung der Instanz öffnet sich automatisch das Konfigurationsfenster mit den 
Reitern HAUPTEINSTELLUNGEN, ZEIT-EINSTELLUNGEN und EXTRA-EINSTELLUNGEN.

>:point_right: Die Reiter [Zeit-Einstellungen](#zeit-einstellungen) und [Extra-Einstellungen](#extra-einstellungen) sollten zuerst bearbeitet werden, 
also bevor Rollläden über den Bleistift in den HAUPTEINSTELLUNGEN hinzugefügt werden.


---


### HAUPTEINSTELLUNGEN


![main](img/main.png)
---
>:point_right: Über das Fragezeichen oben rechts (7), kann die Dokumentation auf github erreicht werden.

#### Adapterkonfiguration sichern oder hochladen

Oben rechts kann mit klicken auf den Pfeil nach unten(9) die Adapterkonfiguration als .json Datei gesichert werden.  
Mit klicken auf den Pfeil nach oben (8) kann eine vorhandene Adapterkonfiguration im .json Format hochgeladen werden.




---


### ZEIT-EINSTELLUNGEN
Hier werden grundlegende Zeit- bzw. Astro Einstellungen vorgenommen, die später in
den [Rollladeneinstellungen](#rollladeneinstellungen) für jeden Rollladen verwendet werden.

>:heavy_exclamation_mark: Shuttercontrol schließt Rollläden **Freitags** immer zur eingestellten Zeit vom **Wochenende**  
und **Sonntags** immer zur eingestellten Zeit der **Arbeitswoche** :heavy_exclamation_mark:


![timeSettings](img/timeSettings.png)

#### Einstellungen für den Wohnbereich, Schlafbereich und Kinderbereich
Über Dropdown werden die einzelnen Einstellungen geöffnet. Die Beschreibung ist exemplarisch für den Wohnbereich beschrieben und gilt analog
für alle Bereiche.

>:point_right: Natürlich muss diese Kategorisierung nicht zwingend für einen Wohn-, Schlaf- oder
Kinderbereich genutzt werden, sondern ermöglicht drei Bereiche im Gebäude mit unterschiedlichen Fahrzeiten der Rollläden zu definieren.

**Art der Automatiksteuerung für den Wohnbereich**

über Pulldown wird gewählt zwischen:

* **Nur die Zeit Wohnbereich:**  
*Die Rollläden werden ausschließlich zeitgesteuert gefahren.*  

* **Zeit Wohnbereich mit Sonnenauf- & Sonnenuntergang:**  
*Die Rollläden werden nach Sonnenauf- und Sonnenuntergang gesteuert, jedoch fahren nicht  
vor der frühesten Zeit hoch und nicht nach der spätesten Zeit herunter.*  

* **Zeit Wohnbereich mit Golden Hour:**  
*Analog zu dem Sonnenauf- und Sonnenuntergang, jedoch mit dem Beginn und Ende der "Golden Hour" als Referenz*  

**Schließen der Rollläden in der Arbeitswoche:** *Übliche Zeit für die Verdunklung während der Woche*

**früheste Zeit für das hochfahren in der Woche:** *zu dieser Zeit fahren die Rollläden in der Woche frühestens hoch*

**späteste Zeit für das hochfahren in der Woche:** *zu dieser Zeit fahren die Rollläden in der Woche spätestens hoch*

**Zeitverzögerung für das versetzte Fahren der Rollläden (Sekunden):** *Abstand zwischen den einzelnen Rollladenfahrten  
dieses Bereichs um z.Bsp. Funkstörungen zu vermeiden, oder den Anschein zu erwecken, sie würden manuell gefahren.*

**Schließen der Rollläden am Wochenende:** *Übliche Zeit für die Verdunklung am Wochenende **und** an Feiertagen*

**früheste Zeit für das hochfahren am Wochenende:** *zu dieser Zeit fahren die Rollläden am Wochenende **und** an Feiertagen frühestens hoch*

**späteste Zeit für das hochfahren am Wochenende:** *zu dieser Zeit fahren die Rollläden am Wochenende **und** an Feiertagen spätestens hoch*  
  
>:point_right: Sollen Rollläden niemals hochfahren, wenn die Sonne einen bestimmten 
Stand noch nicht überschritten hat, muss diese Zeit auf den spätesten
Zeitpunkt dieses Sonnenstandes (am 21.12.) eingestellt werden.




---

### EXTRA-EINSTELLUNGEN

![KonfigExtra](img/KonfigExtra.png)

#### Astro-Einstellungen

![extraSettingsAstro](img/ExtraSettingsAstro.png)

**Breiten- und Längengrad:** *Breiten- und Längengrad übernimmt Shuttercontrol aus den ioBroker Systemeinstellungen.  
Shuttercontrol berechnet anhand dieser Werte den Sonnenstand.*

**Beenden der Sonnenschutzfunktion mit Sonnenhöhe (Elevation):** *Sobald die Sonne die hier eingestellte Höhe  
unterschreitet, endet die Beschattung durch Shuttercontrol.*

>:point_right: Evtl. vorhandene vorzeitige Beschattung durch Bebauung oder hohe Bäume,
kann hiermit berücksichtigt werden und die Beschattungsautomatik früher beenden.

**Zeitverzögerung beim Hochfahren bzw. für das Herunterfahren (Minuten):** *Hier kann ein +/- Offset eingegeben werden,  
um den sich die Rollladenfahrten von der in der [Zeit-Einstellungen](#zeit-einstellungen) ausgewählten Art der Automatiksteuerung verschieben soll.*

**Zeitverzögerung für das versetzte Fahren der Rollläden (Sekunden):** *Damit nicht alle Rollläden gleichzeitig fahren,  
kann hier eine globale Zeitverzögerung in Sekunden eingestellt werden.*




---

#### Sommer-Einstellungen

![extraSettingsSummer](img/ExtraSettingsSummer.png)

**Beginn des Sommers** und **Ende des Sommers:** *Hier kann der Beginn bzw. Ende des Sommers nach eigenen Wünschen festgelegt werden.*

Unter Rollladen-Einstellungen des jeweiligen Rolladens wird dann durch setzen der Checkbox bei ```Rollladen im Sommer nicht schließen``` verhindert, das dieser Rollladen im Sommer schließt.




---

#### Weihnachtseinstellungen

![extraSettingsChristmas](img/ExtraSettingsChristmas.png)

**Beginn der Weihnachtszeit** und **Ende der Weihnachtszeit:** *Hier kann der Beginn bzw. Ende der Weihnachtszeit nach eigenen Wünschen festgelegt werden.*

Unter Extra-Einstellungen Rollladen Weihnachsteinstellungen wird
die zu dieser Zeit gewünschte Funktion eingeschaltet und
die gewünschte Rollladenposition festgelegt.

> :point_right: Ob der Zeitraum gerade aktiv ist, zeigt der Datenpunkt ```shuttercontrol.x.info.Xmas```.
Der Weihnachtsbetrieb selbst wird über den Schalter ```shuttercontrol.x.control.Xmas``` gesteuert.
Er folgt dem eingestellten Zeitraum, kann aber auch manuell oder per Skript geschaltet werden
(siehe shuttercontrol0control).




---

#### Urlaubs- und Feiertagseinstellungen

![extraSettingsHolidays](img/ExtraSettingsHolidays.png)

**Verwenden der gesetzlichen Feiertage:**  *Durch aktivieren dieser Checkbox und mit der Auswahl der entsprechenden Instanz des Feiertage-Adapters fahren die Rollläden an Feiertagen zu den eingestellten Zeiten vom Wochenende.*

>:point_right: Ggf. können zwei Instanzen des Feiertage-Adapters angelegt werden:  
>  eine zum Anzeigen aller möglichen Feiertage und eine mit arbeitszeitrelevanten Feiertagen, auf die dann shuttercontrol zugreift.

**Objekt-ID für das setzen des Urlaubs:**  *Diese Objekt-ID setzt den internen Zustand "Holiday".*  
Hier kann z.Bsp. ein Datenpunkt aus dem iCal-Adapter verwenden werden, der im Urlaubsfall den Wert ```true``` liefert und damit die Rollläden zu den Wochenendzeiten fahren lässt.

>:point_right: Es muss die vollständige Objekt-ID des Datenpunkts angegeben werden (z.B. ```0_userdata.0.Urlaub```). Eine unvollständige ID wird nicht erkannt.




---

#### Einstellungen Helligkeitssensor

![extraSettingsBrightnesssensor](img/ExtraSettingsBrightnesssensor.png)

Sollen die Rolläden anhand eines Helligkeitssensors autom. gefahren werden, wird dieser hier konfiguriert.

Die Aktivierung erfolgt anschließend für jeden Rollladen individuell unter [Haupteinstellungen Rollladen](#haupteinstellungen-rollladen) 
beim Punkt **Art der Steuerung für schließen (bzw. öffnen) des Rollladens**, indem dort der Eintrag "Helligkeitssensor" ausgewählt wird.

**Helligkeitswert für das schließen mit Helligkeitssensor** *Helligkeitswert, ab dem die Rolläden geschlossen werden sollen. Standardwert für neue Rollläden und für Rollläden ohne eigenen Wert.*

**Helligkeitswert für das öffnen mit Helligkeitssensor** *Helligkeitswert, ab dem die Rolläden geöffnet werden sollen. Standardwert für neue Rollläden und für Rollläden ohne eigenen Wert.*

**Globale Werte auf alle Rollläden übertragen** *Setzt die Helligkeitswerte für das Schließen und Öffnen aller Rollläden auf die beiden Werte oben. Eigene Werte der Rollläden werden dabei überschrieben. Die Änderung wird erst mit dem Speichern der Konfiguration übernommen.*

**Objekt-ID des Helligkeitssensors** *Der Verweis auf den Helligkeitssensor, z.B. von einer Wetterstation oder von einem Bewegungsmelder im Außenbereich oder separaten Helligkeitssensor*

> :point_right: Der Helligkeitssensor öffnet nur Rollläden, die für die Nacht geschlossen sind (von der Automatik geschlossen oder morgens noch zu).
> Tagsüber fährt er den Rollladen nicht erneut. Sonnenschutz, Hitzeschutz und von Hand eingestellte Positionen bleiben erhalten.




---

#### Schulferien Einstellungen

![extraSettingsSchoolholidays](img/ExtraSettingsSchoolholidays.png)

Hier kann entweder über einen eigenen Datenpunkt mit **Objekt-ID zum Aktivieren/Deaktivieren der Schulferien** oder über setzen des Hakens die Instanz des installierten Schoolfree Adapter die Ferienzeit aktiviert werden.  
Die Rollläden öffnen dann in der Ferienzeit zu den eingestellten Zeiten für das Fahren am Wochenende.  
Der Ferienbetrieb kann für jeden Bereich einzeln aktiviert werden.




---

#### Sonderzeiten

![extraSettingsSonder](img/ExtraSettingsSonder.png)


**bestimmte Rollläden später schließen** *Mit dieser Option können alle Rollläden spät abends nochmals runter gefahren werden.*  
Das deckt das Szenario ab, wenn zur normalen Zeit für das Herunterfahren das Fenster
oder die Tür noch offen war, oder wenn nach dem Herunterfahren z.Bsp. die Terrassentür
nochmal geöffnet wird.  
Mit setzen des Hakens erscheint die Einstellung **Zeitpunkt, zu dem die dafür konfigurierten Rollläden spät schließen sollen**

> Diese Funktion muss für jeden Rollladen bei den  Rollladen-Einstellungen mit dem Haken
bei **Rollladen spät schließen** separat aktiviert bzw. falls nicht gewünscht deaktiviert werden.

>:point_right: Auch beim späten Schließen wird der Fenster-/Türkontakt berücksichtigt: Ist das Fenster oder die Tür noch offen, fährt der Rollladen nur, wenn der [Aussperrschutz](#haupteinstellungen-rollladen) das Herunterfahren erlaubt. Mit **Fahren, nachdem Fenster geschlossen wurde** wird die Fahrt nachgeholt, sobald das Fenster geschlossen ist.

**Alle Rollläden in der Zwischenpostition vollständig schließen** *Zeit, wann alle Rollläden abends vollständig geschlossen werden (z.Bsp. 22:00Uhr)*

**Öffne Rollladen nur wenn letzte Bewegung x Minuten her:** *Rollladen wird nur dann vom Adapter geöffnet, wenn die hier eingestellte Zeit
abgelaufen ist.*




---

#### Extra-Einstellungen

![extraSettingsExtra](img/ExtraSettingsExtra.png)

**Überprüfen des aktuellen Rollladenstatus:**  
Bei einigen Usern (unter anderen shelly User) tritt das Problem auf, dass sich das
Level noch einmal etwas verändert. Aus diesem Grund gibt es hier eine Checkbox.
Bei aktivierter Checkbox, prüft shuttercontrol nach Ablauf der Wartezeit für die 
Überprüfung des Rollladenstatus das aktuelle Level und speichert es temporär.

**Blockieren des Manu-Modus für bekannte Rollladenhöhen** *Auf- bzw. Abrunden der aktuellen Rollladenhöhen*  
Hier kann die Postition der Rolllläden in 5er oder 10er Schritten gerundet werden.


**Objekt ID des Auslösers für den Schlafbereich (Auto):** *Mit diesem Auslöser wird der Automodus des Schlafbereichs aktiviert.*

**Objekt ID des Triggers für den Wohnbereich (Auto):** *Mit diesem Auslöser wird der Automodus des Wohnbereichs aktiviert.*

**Objekt ID des Triggers für den Kinderbereich (Auto):** *Mit diesem Auslöser wird der Automodus des Kinderbereichs aktiviert.*

---
#### Alarm-Einstellungen

![extraSettingsAlarm](img/ExtraSettingsAlarm.png)

>:point_right: Zu jedem Alarm wird zur Ansteuerung ein logischer Datenpunkt (true/false) benötigt, 
> der den **Alarm aktiviert** = Status **true** bzw. den **Alarm deaktiviert** = Status **false**.  
>:point_right: Weiter muss zu jedem Alarm festgelegt werden, auf welche Höhe (0-100%) der Rollladen im Alarm-Fall fährt.  
>:point_right: Bei der Alarm Einstellung des jeweiligen Rollladen wird dann definiert, auf welche Alarme der 
Rollladen reagieren soll.  


Prioritäten der einzelnen Alarme:  

Prio 1 (höchste Priorität) --> Feuer:  

Wird dieser Alarm ausgelöst, fahren die dafür konfigurierten Rollläden in **jedem Fall** auf die eingestellte Höhe. 
>:exclamation: Die Rollos sind danach blockiert und schliessen **NICHT** mehr automatisch, auch nicht wenn der Feueralarm zurück gesetzt wird (false).

>:point_right:Die Rollos müssen nach der Rücknahme des Feueralarms zwingend mittels Buttons "openAll" / "closeAll" neu initialisiert werden!!  
Damit wird verhindert, dass im Brandfall aus irgendwelchen Gründen die Rollläden automatisch wieder geschlossen werden.  
Weiter wird sichergestellt dass Fluchtwege offen bleiben und der Zugriff für die Feuerwehr gewährleistet bleibt.
			
Prio 2 - 5 (gleiche Priorität) --> Regen, Wind2, Wind1, Frost:  

Bei Aktivierung dieser Alarme fährt Shuttercontrol den dafür konfigurierten Rollladen auf die als letztes aktiv gesetzte Alarm Höhe.  

Beim deaktivieren der einzelnen Alarme wird aber auf folgende Priorität geachtet:  
			Prio 1 = Feuer  
			Prio 2 = Regen  
			Prio 3 = Wind 2  
			Prio 4 = Wind 1  
			Prio 5 = Frost  

Der Frost Alarm wirkt sich nur dann direkt aus, wenn die aktivierten Rollos bereits geschlossen sind (Gefahr von Festfrieren des Rollos). Wenn der Frostalarm bei noch offenem Rollladen ausgelöst wird, fährt der Rollladen beim Schliessen automatisch nur auf die für Frostalarm eingestelle Höhe. 

>:point_right: **Rückkehr nach dem Alarm:**  
> Beim Auslösen eines Alarms merkt sich Shuttercontrol die Position, auf der der Rollladen ohne Alarm stehen würde. Endet der Alarm und ist kein anderer Alarm aktiv, fährt der Rollladen auf diese Position zurück.  
> * Ein Alarm wird nur ausgewertet, wenn sich der Wert des Alarm-Datenpunkts **tatsächlich ändert**. Wird der Datenpunkt nur mit dem gleichen Wert aktualisiert (z.B. erneut ```false``` geschrieben), passiert nichts.  
> * Wurde vor dem Alarm keine Position gemerkt (z.B. weil der Rollladen während eines aktiven Alarms hinzugefügt wurde), bleibt der Rollladen am Alarmende stehen.  
> * Die Position der abendlichen Fahrt wird nur gemerkt, wenn der Rollladen wirklich herunterfährt oder nur wegen eines aktiven Alarms nicht fährt. Wird die Fahrt ausgelassen (z.B. durch ```Rollladen im Sommer nicht schließen``` oder ausgeschaltetes automatisches Schließen), wird keine neue Position gemerkt. Der Rollladen schließt dann nach dem Alarm nicht.




---

### Rollladeneinstellungen


![main1](img/main1.png)

>:point_right: Der Beispiel Aktor *shutter example* wird automatisch angelegt, diesen bitte über den Abfalleimer (6) löschen.

Über den Button **Rollladen hinzufügen** (1) nun die eigenen Rollladen Aktoren hinzufügen. Es öffnet sich die ID Auswahl und 
hier den Datenpunkt LEVEL, der die Position des gewünschten Rollladens wiedergibt, auswählen. 

![ID_Selector_DP_Levelg](img/ID_Selector_DP_Level.png)


Aufbau der Tabelle:

* **Nr.:**  *fortlaufende Nummer der gelisteten Rollläden*

* **aktiv:** *Checkbox zur Aktivierung/Deaktivierung der Steuerung des entsprechenden Rollladens*

* **Name:** *Name des Aktors wird bei der Auswahl der ID automatisch aus den Objekten eingelesen
und kann danach nach eigenen Wünschen abgeändert werden.*

* **Objekt-ID Rollladen:** *Eindeutige ID des zu steuernden Datenpunkts in den Objekten. Über das Listen-Symbol (2) wird die ID Auswahl geöffnet, um einen anderen Datenpunkt zu wählen.*

* **Art der Steuerung für öffnen / schließen des Rollladens:** *Zeigt die in den [Haupteinstellungen Rollladen](#haupteinstellungen-rollladen) gewählte Steuerung an.*

* **Bleistift (3):** *individuelle Konfiguration des jeweiligen Rollladens öffnen*

* **Doppelblatt (4):** *Rollladen kopieren* 

* **Pfeile (5):** *Festlegung der Reihenfolge in der die Rollläden mit gleichen Einstellungen fahren.*

* **Mülleimer (6):** *Löschen des Rollladen Aktors mit allen konfigurierten Daten (nach einer Sicherheitsabfrage)*  



Nach dem Anlegen der Rollläden wird durch das betätigen des Bleistifts (3) beim entsprechenden Rollladen mit den Reitern
[HAUPTEINSTELLUNGEN Rollladen](#haupteinstellungen-rollladen), SONNENSCHUTZ-EINSTELLUNGEN und EXTRA-EINSTELLUNGEN  
jeder Rollladen einzeln weiter konfiguriert.

---

#### Haupteinstellungen Rollladen

![mainShutter.png](img/mainShutter.png)

Im oberen Bereich werden die Zeitpunkte für das Öffnen bzw. Schließen des Rollladens
separat per Pulldown-Menü ausgewählt.
> :point_right: Diese Zeiten wurden  bereits in  [Zeit-Einstellungen](#zeit-einstellungen) konfiguriert.

Auswahlmöglichkeiten:
* **Aus:** *keine Zeitvorgaben verwenden*

* **Wohnbereich:** *Der Rollladen fährt zu den Zeiten wie in *Einstellungen für den Wohnbereich* konfiguriert.*

* **Wohnbereich (Automatik):** *Der Rollladen fährt zu den Zeiten wie in *Einstellungen für den Wohnbereich* konfiguriert
**und** zusätzlich wird auf den unter Extra-Einstellungen festgelegten Trigger
```Objekt-ID zum aktivieren/deaktivieren des Auto-Wohnbereichs``` geachtet. Steht
dieser auf false wird der Rollladen **nicht** automatisch gefahren.*

* **Schlafbereich:**  *Der Rollladen fährt zu den Zeiten wie in *Einstellungen für den Schlafbereich* konfiguriert.*

* **Schlafbereich (Automatik):** *Der Rollladen fährt zu den Zeiten wie in *Einstellungen für den Schlafbereich* konfiguriert
**und** zusätzlich wird auf den unter Extra-Einstellungen festgelegten Trigger
```Objekt-ID zum aktivieren/deaktivieren des Auto-Schlafbereichs``` geachtet.
Steht dieser auf false wird der Rollladen **nicht** automatisch gefahren.*

* **Kinderbereich:** *Der Rollladen fährt zu den Zeiten wie in *Einstellungen für den Kinderbereich* konfiguriert.*

* **Kinderbereich (Automatik):** *Der Rollladen fährt zu den Zeiten wie in *Einstellungen für den Kinderbereich* konfiguriert
**und** zusätzlich wird auf den unter Extra-Einstellungen festgelegten Trigger
```Objekt-ID zum aktivieren/deaktivieren des Auto-Kinderbereichs``` geachtet.
Steht dieser auf false wird der Rollladen **nicht** automatisch gefahren.*

* **Sonnenuntergang/Sonnenaufgang:** *Der Rollladen fährt bei Sonnenuntergang bzw. bei Sonnenaufgang.*

* **Sonnenhöhe (Elevation):** *Unterschreitet die Elevation den hier eingestellten Wert wird der Rollladen geschlossen.*

* **Golden Hour:** *Der Rollläden fährt zur Golden Hour, die je nach Breitengrad und Jahreszeit ca. 1 Stunde
vor Sonnenuntergang bzw. nach Sonnenaufgang ist.*

* **Helligkeitssensor:** *Der Rollladen fährt ausschließlich nach dem Helligkeitssensor, der unter [Einstellungen Helligkeitssensor](#einstellungen-helligkeitssensor) eingestellt wird.
Der Helligkeitswert für das Schließen bzw. Öffnen kann für jeden Rollladen einzeln eingestellt werden; die Felder erscheinen direkt unter der Art der Steuerung, sobald dort "Helligkeitssensor" ausgewählt ist.
So kann z.B. ein Rollladen zur Straße früher schließen als einer zum Garten. Ein leeres Feld verwendet den Wert aus den Einstellungen Helligkeitssensor.
Beim Update auf diese Version werden die bisherigen globalen Werte in alle vorhandenen Rollläden übernommen, die Rollläden fahren also wie bisher.*

* **nur manueller Betrieb:** *Der Rollladen kann nur manuell in die ausgewählte Richtung bewegt werden.
:point_right: Über die Buttons unter ```shuttercontrol.0.control``` ist keine Bewegung möglich.  
:point_right: Dies kann z.B. bei Markisen hilfreich sein, welche nicht mit anderen Rollläden
zusammen geöffnet werden sollen.*

**Wert des Fenster/Tür Sensors im geschlossenen Zustand:** *Hier wird der Wert festgelegt den der Auslöser unter **Objekt-ID des Fenster/Tür Kontaktes**
(z.B. Fenster- oder Drehgriffkontakt) hat, bei der die Rollladenautomatik unbegrenzt fahren darf.
:point_right: Es können Werte wie true, false, 0, 1 oder 2 ausgewählt werden.*

> :point_right: Ist der Rollladen nicht in der obersten Position und ändert sich der hier angegebene
Sensorstatus, fährt der Rollladen auf die **Rollladenhöhe bei öffnen des Fensters oder Tür**.

**Wert des Fenster/Tür Sensors im gekippten Zustand:** *Hier wird der Wert festgelegt den der Auslöser unter **Objekt-ID des Fenster/Tür Kontaktes**
(z.B. Fenster- oder Drehgriffkontakt) hat, bei der die Rollladenautomatik unbegrenzt fahren darf.  
:point_right: Es können Werte wie true, false, 0, 1 oder 2 ausgewählt werden.*

> :point_right: Ist der Rollladen nicht in der obersten Position und ändert sich der hier angegebene
Sensorstatus, fährt der Rollladen auf die **Rollladenhöhe bei öffnen des Fensters oder Tür**.

> :exclamation: Wenn kein Fensterkontakt mit Kippfunktion vorhanden ist, sollte dieser Werte auf "nicht vorhanden" stehen.

**Rollladen fahren bei Änderung des Fenster/Tür Zustandes:** *Pulldown zur Auswahl der Funktion, die bei Bewegung des Fenster/Tür Sensors
durchgeführt werden soll:*

* **Aus**:  keine Bewegung
* **Öffnen**:  Beim Öffnen des Fensters/Tür fährt der Rollladen auf und verbleibt dort, beim Schließen fährt der Rollladen nicht
* **Schließen**:  Nach Schließen des Fensters/Tür fährt der Rollladen auf die Verdunklungsposition, beim Öffnen fährt der Rollladen nicht.
* **Öffnen und Schließen:**  Der Rollladen fährt beim Öffnen des Fensters/Tür auf und fährt beim Schließen wieder runter


**Rollladenhöhe bei öffnen des Fensters oder Tür:** *gewünschte Rollladenposition von 0-100, z.B. bei Fenstern 25% zum Lüften, oder 100% 
bei Türen um durchgehen zu können.*

**Rollladenhöhe bei gekippten Fenster oder Tür:** *Gewünschte Rollladenposition von 0-100, z.B. bei Fenstern 25% zum Lüften*

**Rollladenautomatik auch bei geöffneten Fenster/Tür benutzen (Aussperrschutz)** *Entspricht zum Zeitpunkt des automatischen Schließens der Fenster/Tür Sensor __nicht__ dem dort eingegebenen Wert (Fenster/Tür geschlossen) wird entsprechend der gewählten Einstellung folgendes ausgeführt:*

* **Aus**: Aussperrschutz ist in beide Richtungen aktiv, die Rollläden bewegen sich bei offenem Fenster nicht.
* **Öffnen**: Nur Hochfahren erlaubt. Bei Verdunklungs- / Beschattungsende fährt der Rollladen trotz offenem Fenster hoch. Der Rollladen wird bei offenem Fenster nicht automatisch geschlossen.
* **Schließen**: Nur Schliessen erlaubt. Bei Verdunklungs- / Beschattungsbeginn fährt der Rollladen trotz offenem Fenster herunter. Der Rollladen wird bei offenem Fenster nicht geöffnet.
* **Öffnen und Schließen**: Der Rollladen darf sich bei offenem Fenster in beide Richtungen bewegen

**Diese Höhen auch verwenden, wenn eine Automatik bei offenem oder gekipptem Fenster schließt:** *Ist diese Option aktiv und das
Fenster beim automatischen Runterfahren offen oder gekippt, fährt der Rollladen anschließend auf
**Rollladenhöhe bei öffnen des Fensters oder Tür** bzw. **Rollladenhöhe bei gekippten Fenster oder Tür**. Diese Höhen werden bisher
nur angefahren, wenn sich der Fenster/Tür Sensor ändert — mit dieser Option gelten sie auch, wenn eine Automatik zufährt.
Ist unter **Wert des Fenster/Tür Sensors im gekippten Zustand** "nicht vorhanden" eingestellt, wird immer die Höhe für das
offene Fenster verwendet.*

> :point_right: Der Rollladen fährt dabei **zuerst vollständig auf die Verdunklungsposition** und erst danach auf die Lüftungshöhe.
Das ist Absicht: Rollladenmotoren laufen abwärts meist schneller als aufwärts, dadurch entspricht der gleiche Prozentwert von oben
angefahren einer anderen Position als von unten angefahren. Aus der geschlossenen Endlage heraus stimmt der eingestellte Wert immer
mit der Position überein, die auch beim Öffnen des Fensters angefahren wird.

> :point_right: Zwischen beiden Fahrten wartet der Adapter die unter **Extra-Einstellungen** eingestellte **Wartezeit für die
Überprüfung des Rollladenstatus** ab (Standard 60 Sekunden). Diese Zeit muss mindestens so lang sein wie die Laufzeit des
Rollladens. Die Rückmeldung des Aktors reicht als Kriterium nicht aus: Manche Aktoren — zum Beispiel über zigbee2mqtt angebundene —
melden die Zielposition schon wenige Millisekunden nach dem Befehl zurück und nicht erst am Ende der Fahrt. Ein zweiter Befehl
während der laufenden Fahrt geht bei diesen Geräten verloren — der Rollladen meldet dann zwar die Lüftungshöhe, bleibt aber unten
stehen.

> :point_right: Die Option ändert ausschließlich die **Zielhöhe**, nicht die Fahrerlaubnis. Ob der Rollladen bei offenem Fenster
überhaupt fahren darf, entscheidet weiterhin der Aussperrschutz. Steht dieser auf "Aus" oder "Öffnen", bewegt sich der Rollladen
bei offenem Fenster nach wie vor nicht.

> :point_right: Ein aktiver Frostalarm hat Vorrang — dann wird weiterhin die Frostschutz-Position angefahren.

> :point_right: Wird das Fenster geschlossen, während der Rollladen noch auf die Verdunklungsposition fährt, bleibt er dort und die
Lüftungshöhe wird nicht mehr angefahren.

> :point_right: Die volle Verdunklungsposition wird gespeichert und nachgefahren, sobald das Fenster geschlossen wird. Dafür muss
**Rollladen fahren bei Änderung des Fenster/Tür Zustandes** auf "Schließen" bzw. "Öffnen und Schließen" stehen, oder
**Fahren, nachdem Fenster geschlossen wurde** aktiv sein.

> :point_right: Die Option wirkt bei allen Runterfahr-Automatiken (Zeitautomatik, Sonnenauf-/-untergang, Golden Hour, Sonnenhöhe,
Helligkeitssensor und spätes Runterfahren). Die Beschattung und der manuelle "Alle zu"-Button bleiben davon unberührt.

**Rollladenhöhe beim Runterfahren:** *Positionswert bei geschlossenen Rollladen*

**Rollladenhöhe beim Hochfahren:** *Positionswert bei geöffnetem Rollladen*

> :point_right: Entsprechend der verwendeten Aktoren (0-100 oder 0-255) muss die Rollladenhöhe eingegeben werden:
> 0 = geschlossen und 100 = offen bzw. 0 = offen und 100 = geschlossen

**Objekt-ID des Fenster/Tür Kontaktes:**
über das (+) den Sensor (State) auswählen der eine Rollladenfahrt verhindern soll (z.B. Türkontakt).  



_[Zurück zum Anfang](#dokumentation-und-anleitung-für-shuttercontrol)_


---

#### Sonnenschutz-Einstellungen
![sunProtect](img/mainSunprotect.png)

**Art der Sonnenschutzsteuerung:**  
Der Sonnenschutz kann über verschiedene Auslöser für die Beschattung und deren Ende gesteuert werden,  
dabei sind folgende Kombinationen über Pulldown auswählbar:

* Aus
* Innen- & Außentemperatur/Lichtsensor
* Himmelsrichtung (Sonnenposition)
* Innen/Außentemperatur/Lichtsensor & Himmelsrichtung
* Außentemperatur/Lichtsensor & Himmelsrichtung
* Außentemperatur/Lichtsensor
* Innentemperatur
 
> :point_right: Der Sonnenschutz löst erst aus wenn ALLE gewählten Auslöser der gewählten Kombination  
aktiv sind (logische UND Verknüpfung) und endet wenn EINER der Auslöser inaktiv wird.

> :point_right: Bei ALLEN gewählten Auslösern muss auch eine Objekt-ID hinterlegt sein.

> :point_right: Der Lichtsensor ist immer optional und darf leer bleiben. Ist der Lichtsensor konfiguriert, 
wird er mit den anderen Parametern UND verknüpft.

**Rollladenhöhe beim Runterfahren:** *Der Wert wie weit der Rollladen bei Beschattung geschlossen werden soll.*

**Himmelsrichtung (Sonnenposition):** *Ausrichtung des Fensters auf der Windrose (0° = Nord; 180° = Süd)*

**+/- Bereich der Sonnenposition für den aktiven Sonnenschutz:** *Bereich in dem die Sonne (um den Mittelpunkt) störend in das Fenster einstrahlen würde. Außerhalb dieses Bereichs findet keine Beschattung statt.*

**Sollwert Außentemperatur:** *Bei diesem Wert (oder höher) startet die Beschattung.* 

**Hysterese Außentemperatur (Prozent):** *Hier kann eine Hysterese in Prozent eingestellt werden, damit der Rollladen bei
Schwankungen nicht ständig hoch und runter fährt.*  
Die Hysterese ist der Unterschied zwischen dem oberen Temperaturwert, bei dem die Beschattung beginnen soll, und dem unteren Temperaturwert, bei dem die Beschattung wieder endet.

**Objekt-ID für die Außentemperatur:**  
Der hier über das (+) ausgewählte Sensor muss nicht zwingend die Außentemperatur messen. Er kann
irgendeinen Wert, der zur Beschattungsauslösung hinzugezogen werden kann, liefern.
Dies kann auch ein Hitzesensor (Temperaturdifferenzsensor) sein.  
Wird kein Außensensor als Auslöser gewählt, dieses Feld leer lassen.

**Sollwert des Sonnenschutzlichtsensors:** *Schwellwert zum Starten der Beschattung.*  
Dieser Wert ist abhängig von dem im Feld **Objekt-ID für die Sonnenschutzlichtsensors** ausgewählten Sensor.

**Hysterese Lichtsensor (Prozent):**  
Hier kann eine Hysterese nach unten in Prozent eingestellt werden, damit der
Rollladen bei Schwankungen durch wechselnde Bewölkung nicht ständig hoch und runter fährt.
Die Hysterese ist der Unterschied zwischen dem eingestellten Sollwert, bei dem die
Beschattung beginnen soll, und dem unteren Helligkeitswert, bei dem die Beschattung
wieder endet.

> :point_right: Beispiel:  
Sollwert des Sonnenschutzlichtsensors ist auf 30.000, Hysterese auf 40% eingestellt:  
Der Sonnenschutz ist aktiv ab 30.000 und bleibt aktiv bis der Wert unter 18.000 fällt.

**Objekt-Id des Sonnenschutzlichtsensors:** *Analog zum Außentemperatursensor*  
Wenn nicht als Auslöser gewählt leer lassen

**Sollwert Innentemperatur:**  
Hier kann eine Temperatur eines zu dem Rollladen zugeordneten Innentemperatursensors
eingegeben werden unter der keine Beschattung stattfinden soll, um z.B. die Wärme-
einstrahlung im Winter zur Heizungsunterstützung zu nutzen.

**Hysterese Innentemperatur (Prozent):** *Hier kann eine Hysterese in Prozent eingestellt werden, damit der Rollladen bei
Innentemperaturschwankungen nicht ständig hoch und runter fährt.*  
Die Hysterese ist der Unterschied zwischen dem oberen Temperaturwert, bei dem die Beschattung beginnen soll, und dem unteren Temperaturwert, bei dem die Beschattung wieder endet.

**Objekt-ID des Innentemperatursensors:**  
über das (+) den Temperatursensor auswählen.  
Ist kein Innensensor als Auslöser gewählt, dieses Feld leer lassen.


_[Zurück zum Anfang](#dokumentation-und-anleitung-für-shuttercontrol)_


---

#### Extra-Einstellungen Rollladen

![mainExtra](img/mainExtra.png)

#### Rollladen-Einstellungen

![mainExtraShutterSettings](img/mainExtraShutterSettings.png)

**Rollladen spät schliessen**  
Mit dieser Option wird der Rollladen zu einer definierten Zeit (einstellbar in den 
[Sonderzeiten](#sonderzeiten)) zusätzlich heruntergefahren.
> :point_right: Der Fenster-/Türkontakt und der Aussperrschutz werden dabei wie bei den anderen Fahrten berücksichtigt: Bei offenem Fenster fährt der Rollladen nur, wenn der Aussperrschutz das Herunterfahren erlaubt, und mit **Fahren, nachdem Fenster geschlossen wurde** wird die Fahrt nach dem Schließen nachgeholt.

**Rollladen im Sommer nicht schliessen**  
Manche Rollläden sollen im Sommer nicht geschlossen werden. Der Zeitraum Sommer wird 
in den [Sommer-Einstellungen](#sommer-einstellungen) festgelegt.

**Fahren, nachdem Fenster geschlossen wurde**  
Der Rollladen wird nach dem Schliessen des Fensters/Türe auf die zuletzt angeforderte 
Position gefahren. 

> :point_right: Dies funktioniert nur, wenn der Aussperrschutz nicht auf "Aus" steht! 


#### Weihnachtseinstellungen

![mainExtraChristmas](img/mainExtraChristmas.png)

Wenn zur Weihnachtszeit der Rollladen nur teilweise geschlossen werden soll, weil 
ein Schwibbögen o.ä. sichtbar bleiben soll, kann diese Option verwendet werden. Der 
Rollladen wird dann zur normalen Schliesszeit nicht vollständig, sondern nur 
auf einen einzustellenden Pegel gefahren. 
> :point_right: **Der Rollladenpegel zur Weihnachtszeit** ist nur dann sichtbar und einstellbar, 
wenn der Haken für **Der Rollladenpegel zur Weihnachtszeit wird verwendet** gesetzt ist. 

Der Zeitraum wann diese Funktion aktiviert sein soll, wird unter [Weihnachtseinstellungen](#weihnachtseinstellungen) 
eingestellt. 
> :point_right: Sollen später am Abend der Rollladen komplett geschlossen werden, kann die Option 
> **Rollladen spät schliessen** oder **In Zwischenposition fahren und später komplett schliessen** 
> verwendet werden.  
> :point_right: Diese beiden Optionen sind auch unabhängig von den Weihnachtseinstellungen verwendbar.

#### Sonnenschutz-Einstellungen

![mainExtraSun](img/mainExtraSun.png)

**Halte Rollladen in Sonnenschutz**  
Wird dies Option eingeschaltet, verbleibt der Rollladen im Sonnenschutz, auch wenn 
keine Sonnenschutz- Anforderung mehr besteht und verbleibt so lange im Sonnenschutz,
bis das "Schliessen" Signal am Abend kommt. 
Damit wird verhindert, dass der Rollladen mehrfach pro Tag hoch und runter fährt. 
Sehr praktisch im Jalousie-Betrieb, wenn die Höhe unten gehalten wird (Option angehakt),
und lediglich die Lamellen auf und zu fahren.

**Verzögerung für die Unterschreitung der Helligkeit bis die Beschattung beendet wird (Minuten)**  
Hier wird die Zeit eingestellt, wo bei einer Verdunkelung und Unterschreitung der eingestellten Helligkeit, eine Verzögerung stattfinden soll.
Der Standardwert ist 0 und kann bei Bedarf angepasst werden. Diese Option funktioniert nur in Verbindung mit einem Helligkeitssensor.

Die Verzögerung startet, sobald der Wert des Lichtsensors unter den unteren Schwellwert (Sollwert abzüglich Hysterese) fällt. 
Wird es wieder heller (Wert über dem Sollwert), bevor der Sonnenschutz beendet wurde, wird die Verzögerung abgebrochen - auch wenn sie bereits abgelaufen war. 
Beim nächsten Unterschreiten startet die Verzögerung dann neu.

>:point_right: Nach Ablauf der Verzögerung fährt der Rollladen beim nächsten Prüflauf des Sonnenschutzes hoch. Dieser wird durch einen geänderten Wert eines der Sensoren des Rollladens oder durch die Berechnung des Sonnenstands (alle 5 Minuten) ausgelöst. Das Hochfahren kann sich deshalb um bis zu ca. 5 Minuten gegenüber der eingestellten Verzögerung verschieben.

**Wärmeschutz**  
Diese Option ermöglicht das vollständige Schließen des Rollladen bei Hitze.
Nach Aktivierung dieser Option erscheint das Feld zur Temperatureingabe in °C.

> :point_right: Wird ein Rollladen manuell verstellt und entspricht die Position nicht der
automatisch angefahrenen, setzt die Automatik aus!  

> :point_right: Wird der Rollladen manuell in die konfigurierte Höhe für öffnen, schließen oder Sonnenschutz gefahren, bleibt die Automatik allerdings bestehen.

#### Extra-Einstellungen
![mainExtraExtra](img/mainExtraExtra.png)

**Rollladen Verzögerung bei Fenster öffnen (s)** *Parameter um das Öffnen des Rollladens zu verzögern, nachdem das Fenster/Türe geöffnet wurde (in Sekunden)*

**Rollladen Verzögerung bei Fenster schliessen (s)** *Parameter um das Schliessen des Rollladens zu verzögern, nachdem das Fenster/Türe geschlossen wurde (in Sekunden)*

**In Zwischenposition fahren und später komplett schliessen** *Bei Aktivierung wird **Rollladenhöhe in der Zwischenposition** sichtbar. Der Rollladen fährt dann beim Schließen in die eingestellte Zwischenposition und schließt später komplett*

#### Alarm Einstellung
![mainExtraAlarm](img/mainExtraAlarm.png)

Hier werden die über [Alarm-Einstellungen](#alarm-einstellungen) vordefinierten Alarme für den aktuellen Rollladen aktiviert oder deaktiviert. 



_[Zurück zum Anfang](#dokumentation-und-anleitung-für-shuttercontrol)_


---

## Admin-Tab Rollläden

Zusätzlich zur Konfiguration stellt der Adapter in der Admin-Oberfläche den Tab **Rollläden** bereit. 
Dort kann Shuttercontrol im laufenden Betrieb bedient und überwacht werden. Der Tab hat zwei Reiter:

**Steuerung und Informationen**
* **Informations- und Rollladenzeiten:** Kacheln mit Azimut und Elevation, Sonnenauf- und -untergang, Beginn und Ende der Golden Hour sowie den Öffnungs- und Schließzeiten von Wohn-, Schlaf- und Kinderbereich.
* **Rollläden steuern:** Buttons zum Öffnen, Schließen und für den Sonnenschutz aller Rollläden oder eines Bereichs sowie zum Einschalten des Automatikmodus für alle Rollläden. Läuft die Instanz nicht, wird dies hier angezeigt.
* **Einstellungen der Rollladensteuerung:** Schalter für die Automatik von Wohn-, Schlaf- und Kinderbereich sowie für Urlaub und Schulferien.

![tabControl](img/tabControl.png)

**Rollladensteuerung**  
Liste aller Rollläden mit dem aktuellen Status (übersetzt und farbig hervorgehoben, z.B. Geöffnet, Geschlossen, Sonnenschutz, Regenalarm), 
den Schaltern für automatisches Öffnen, automatisches Schließen und automatischen Sonnenschutz sowie einem Schieberegler für die Rollladenhöhe. 
Auf schmalen Bildschirmen (z.B. Smartphone) wird für jeden Rollladen eine eigene Karte statt einer Tabelle angezeigt.

![tabShutters](img/tabShutters.png)

<img src="img/tabMobile.png" alt="tabMobile" width="390">

Über das Fragezeichen und das Menü oben rechts können diese Dokumentation und die Adapter-Konfiguration geöffnet werden.

>:point_right: Die Buttons und Schalter setzen die Datenpunkte unter [shuttercontrol.0.control](#shuttercontrol0control) und [shuttercontrol.0.shutters](#shuttercontrol0shutters).

_[Zurück zum Anfang](#dokumentation-und-anleitung-für-shuttercontrol)_

---

## Datenpunkte
Shuttercontrol legt verschiedene Datenpunkte unter folgenden Ordnern an:
* shuttercontrol.x.control
* shuttercontrol.x.info
* shuttercontrol.x.shutters

> :point_right: x steht für die jeweilig installierte Instanz

---

### Status der Rollläden

Folgenden Status kann ein Rollladen haben
* up: Rollladen geöffnet
* down: Rollladen geschlossen
* sunProtect: Rollladen im Sonnenschutz
* none: kein Status vorhanden
* OpenInSunProtect: Fenster oder Tür geöffnet im Sonnenschutz
* Manu_Mode: manueller Modus (Rollladen wurde manuell bewegt)
* manu_sunProtect: manuell in den Sonnenschutz gefahren
* wind1: Alarm Windstufe 1
* wind2: Alarm Windstufe 2
* triggered: Fenster geöffnet und Rollladen in die Fenster offen Position gefahren
* frost: Alarm Frost
* rain: Alarm Regen
* fire: Alarm Feuer

---


### shuttercontrol0control

![datapointscontrol](img/datapointscontrol.png)

Datenpunkte zur Steuerung verschiedener Funktionen wie:
* Holiday  
*Bei ```true```fahren die Rollläden zu den eingestellten Zeiten Wochenende und bei
```false``` zu den Zeiten unter der Woche.*
> :point_right: Kann von eigenen Skripten, die den Urlaub, freie Tage o.ä. berechnen oder darstellen, 
auf true gesetzt werden um die Wochenend-Einstellungen zu aktivieren.

* autoAll  
*Button um **alle** Rollläden in den Auto Mode zu setzen*

* autoChildren  
*Bei Steuerung der Rollläden mit **Kinderbereich (Automatik)** wird hier die Automatik 
mit ```true``` ein- und mit ```false```ausgeschaltet.*

* autoLiving  
*Bei Steuerung der Rollläden mit **Wohnbereich (Automatik)** wird hier die Automatik 
mit ```true``` ein- und mit ```false```ausgeschaltet.*

* autoSleep  
*Bei Steuerung der Rollläden mit **Schlafbereich (Automatik)** wird hier die Automatik 
mit ```true``` ein- und mit ```false```ausgeschaltet.*

* closeAll  
*Button um **alle** Rollläden in **allen Bereichen** zu schließen*

* closeChildren  
*Button um **alle** Rollläden im Kinderbereich zu schließen*

* closeLiving  
*Button um **alle** Rollläden im Wohnbereich zu schließen*

* closeSleep  
*Button um **alle** Rollläden im Schlafbereich zu schließen*

* openAll  
*Button um **alle** Rollläden in **allen Bereichen** zu öffnen*

* openChildren  
*Button um **alle** Rollläden im Kinderbereich zu öffnen*

* openLiving  
*Button um **alle** Rollläden im Wohnbereich zu öffnen*

* openSleep  
*Button um **alle** Rollläden  im Schlafbereich zu öffnen*

* schoolfree  
*Button um die Ferienzeit manuell zu aktivieren und die Rollläden zur eingestellten Zeit am Wochenende öffnen zu lassen*

* Xmas  
*Schalter für den Weihnachtsbetrieb. Bei ```true``` fahren die Rollläden, bei denen der Rollladenpegel 
zur Weihnachtszeit verwendet wird, beim Schließen auf diesen Pegel.*
> :point_right: Der Schalter wird zu Beginn des eingestellten Weihnachtszeitraums automatisch auf ```true``` 
und am Ende auf ```false``` gesetzt. Eine manuelle Änderung (z.B. per Skript oder VIS) bleibt bis zum nächsten 
Beginn bzw. Ende des Zeitraums erhalten - auch über einen Neustart des Adapters hinweg.

* sunProtect  
*Button um die Rollläden in die Sonnenschutzpostion zu fahren*

* sunProtectChildren  
*Button um die Rollläden im Kinderbereich in die Sonnenschutzposition zu fahren*

* sunProtectLiving  
*Button um die Rollläden im Wohnbereich in die Sonnenschutzposition zu fahren*

* sunProtectSleep  
*Button um die Rollläden im Schlafbereich in die Sonnenschutzposition zu fahren*

> :point_right: Die Bereichs-Buttons wählen die Rollläden anhand der [Haupteinstellungen Rollladen](#haupteinstellungen-rollladen) aus: 
```close...``` und ```sunProtect...``` verwenden den Bereich für das **Schließen**, ```open...``` den Bereich für das **Öffnen**. 
Rollläden mit dem Bereich "(Automatik)", z.B. **Wohnbereich (Automatik)**, werden dabei ebenfalls berücksichtigt.


_[Zurück zum Anfang](#dokumentation-und-anleitung-für-shuttercontrol)_


---


### shuttercontrol0info
Datenpunkte zur Anzeige berechneter Werte und zur Überprüfung von konfigurierten
Zeiten:

![datapointsinfo](img/datapointsinfo.png)

* Xmas  
*Ist ```true```, solange der unter [Weihnachtseinstellungen](#weihnachtseinstellungen) eingestellte 
Zeitraum aktiv ist (nur lesbar). Kann z.B. für die Steuerung der Weihnachtsbeleuchtung verwendet werden.*


_[Zurück zum Anfang](#dokumentation-und-anleitung-für-shuttercontrol)_


---


### shuttercontrol0shutters
![datapointsshutters](img/datapointsshutters.png)

* autoDown  
*Für jeden Rollladen kann hier das automatische Schließen mit ```false```deaktiviert 
bzw. mit ```true```aktiviert werden.*

* autoLevel  
*Zeigt für jeden Rollladen die aktuelle Position an (Rollladen ist hierrüber nicht steuerbar).*

* autoState  
*Zeigt für jeden Rollladen den aktuellen Status (up, down, Manu_Mode, sunProtect) (Rollladen ist hierrüber nicht steuerbar).*

* autoSun  
*Für jeden Rollladen kann hier die Sonnenschutzfunktion mit ```false```deaktiviert 
bzw. mit ```true```aktiviert werden.*

* autoUp  
*Für jeden Rollladen kann hier das automatische Öffnen mit ```false```deaktiviert 
bzw. mit ```true```aktiviert werden.*


_[Zurück zum Anfang](#dokumentation-und-anleitung-für-shuttercontrol)_

## Changelog
<!-- ### __WORK IN PROGRESS__ -->
### 3.0.3 (2026-12-25)
* (simatec) Commands written with ack=false to the switches (`shutters.autoUp`, `autoDown`, `autoSun` and `control.*`) and to the buttons below `control` are now acknowledged with ack=true, also those written while the adapter was stopped (such a button press does not start a drive)
* (simatec) The brightness values for closing and opening with the brightness sensor can be set per shutter in the shutter settings; on the update the global values are taken over into all existing shutters, so they drive as before. A button in the brightness sensor settings applies the global values to all shutters
* (simatec) Update dependabot

### 3.0.2 (2026-12-03)
* (Schimi1983) The sun position is calculated right at the start, so temperature and light changes are handled immediately instead of only after the first 5-minute calculation (#970)
* (Schimi1983) Object names in all adapter languages, `shutters` is a folder now and gets the missing `autoState` / `autoLevel` channels (existing objects are updated on the next start, IDs stay the same) (#972)
* (simatec) Removed the unused message handler of the old admin tab (`sendTo` command `tab`); the React tab reads the shutters directly from the instance object
* (Schimi1983) Sun protection reads a temperature or light sensor that several shutters use only once per run (and again after each drive) instead of once per shutter
* (Schimi1983) Fix the delays between the areas: the sleep and children areas (and the complete down drive) get the delays calculated for the times of the current day (before they got the values of the previous calculation, after a start always 0); the living area recognises a shutter that is already up when the window is open; removed a position check that only ran until the first drive after the start
* (Schimi1983) Documentation: quick start for beginners (4 steps to the first automatic shutter)
* (Schimi1983) State roles according to the ioBroker role list: switches for auto up/down/sun use `switch.enable`, the auto level uses `value.blind`, the auto state uses `text` (some old installations still had `indicator`), the time states in `info` use `text`, elevation and azimuth show the unit °, `shutters.currentStates` is read-only (only the adapter writes it). IDs stay the same, existing objects are updated on start
* (Schimi1983) The runtime states of the shutters are also saved when the adapter stops (a restart right after a drive no longer loses the last automatic action), written once on start instead of every 2 s per shutter and at most once per second while shutters are moving
* (simatec) Fix late down: an open window / door contact is now respected like in the other down drives - the shutter is not closed (or only after the window was closed), unless the lockout protection allows the drive (#796)
* (Schimi1983) The brightness sensor only opens shutters that are closed for the night; during the day it no longer overwrites sun protection, heat protection or manual positions (#794)
* (Schimi1983) Sun protection is faster and lighter: a changed temperature or light sensor only checks the shutters that use it, and the drive delay is only waited after a shutter was really driven. After the end delay, the shutter can move up to about 5 minutes later (next sensor change or sun position check) (#959)
* (Schimi1983) The position to return to after an alarm is only stored when the shutter is really driven down (or held by an alarm), no longer when "in summer not down" or autoDown off skip the drive, and no longer every 5 minutes for shutters of type elevation (#851)
* (simatec) Fix heat protection: when the heat limit was exceeded while the shutter was not driven (e.g. cloudy), the sun protection was lost and the shutter stayed at the sun protection height until the evening (#794)
* (Schimi1983) Errors in background tasks (alarms, sun protection, buttons, astro drives) are logged instead of terminating the adapter (#955)
* (Schimi1983) The object ID for the holiday state (HolidayDP) must match the state ID exactly, a partial ID is no longer recognised (#955)
* (Schimi1983) Fix the close and sun protect buttons of an area: shutters with the "-auto" area are selected by their down area (#954)
* (Schimi1983) Fix the sun protection end delay: an expired delay is reset when it gets bright again, so the next darker phase starts a new delay instead of ending the sun protection at once (#953)
* (simatec) New state info.Xmas: true while the configured christmas period is active (#827)
* (simatec) New switch control.Xmas: christmas mode follows the configured period and can be switched manually (#827)
* (simatec) Fix christmas/summer period check: an end day 31 was shifted in shorter months (e.g. 24.12.-31.12. was active in February)

### 3.0.1 (2026-11-24)
* (Schimi1983) Alarms are only handled when the value of the alarm state really changes; a refresh with the same value no longer drives the shutters back (#939)
* (Schimi1983) If no position was saved before an alarm, the shutter stays where it is when the alarm ends; invalid target levels are never sent to a shutter (#939)
* (simatec) Responsive design of the configuration according to the ioBroker responsive design initiative (cards instead of the table on narrow screens)
* (simatec) New admin tab in React (replaces jsonTab)
* (simatec) Fix reading of latitude/longitude from the system settings (js-controller 7)
* (simatec) Fix crash when no coordinates are configured
* (simatec) Skip the astro calculation when latitude/longitude are missing or invalid
* (simatec) Admin configuration migrated from materialize to jsonConfig (custom React components for the shutter table and the shutter dialog)
* (simatec) Accept latitude/longitude with a decimal comma
* (simatec) Fix the delay of the complete down drive after the intermediate position
* (simatec) Fix the check of the public holiday instance
* (simatec) Backend migrated to TypeScript (src/ → build/)
* (simatec) Use adapter.delay() and adapter.setTimeout() instead of custom sleep functions and plain timers
* (simatec) Fix overlapping runs (e.g. sun protection, alarms, buttons) cancelling each other's wait, which skipped shutters
* (simatec) Fix start-up checks of the control states and the initial brightness state
* (simatec) Cancel the brightness down job on unload
* (simatec) Unused translation helper (axios) removed
* (simatec) i18n files migrated to the short format ({lang}.json)
* (simatec) tsconfig.json added

### 3.0.0 (2026-11-24)
* (simatec) Responsive design of the configuration according to the ioBroker responsive design initiative (cards instead of the table on narrow screens)
* (simatec) New admin tab in React (replaces jsonTab)
* (simatec) Fix reading of latitude/longitude from the system settings (js-controller 7)
* (simatec) Fix crash when no coordinates are configured
* (simatec) Skip the astro calculation when latitude/longitude are missing or invalid
* (simatec) Admin configuration migrated from materialize to jsonConfig (custom React components for the shutter table and the shutter dialog)
* (simatec) Accept latitude/longitude with a decimal comma
* (simatec) Fix the delay of the complete down drive after the intermediate position
* (simatec) Fix the check of the public holiday instance
* (simatec) Backend migrated to TypeScript (src/ → build/)
* (simatec) Use adapter.delay() and adapter.setTimeout() instead of custom sleep functions and plain timers
* (simatec) Fix overlapping runs (e.g. sun protection, alarms, buttons) cancelling each other's wait, which skipped shutters
* (simatec) Fix start-up checks of the control states and the initial brightness state
* (simatec) Cancel the brightness down job on unload
* (simatec) Unused translation helper (axios) removed
* (simatec) i18n files migrated to the short format ({lang}.json)
* (simatec) tsconfig.json added

### 2.1.2 (2026-08-29)
* (simatec) Update dependabot
* (simatec) Fix jsonTab

[Older changelogs can be found there](CHANGELOG_OLD.md)

## License
MIT License

Copyright (c) 2019 - 2026 simatec <shuttercontrol@simateccloud.de>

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