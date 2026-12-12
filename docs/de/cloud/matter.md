---
title:       "Matter"
lastChanged: "04.12.2026"
---

# Matter

Matter ist ein herstellerübergreifender Smart-Home-Standard der Connectivity
Standards Alliance, getragen unter anderem von Apple, Google, Amazon und
Samsung. Geräte sprechen damit lokal und ohne Cloud miteinander, und ein Gerät
kann gleichzeitig in mehreren Systemen stecken, etwa in Apple Home und in
ioBroker.

Der Adapter [matter](/adapters/matter) bindet Matter in beide Richtungen ein.
Er beruht auf einer eigenen Umsetzung des Standards in JavaScript (matter.js) und
braucht deshalb kein kompiliertes C++-SDK. Das macht die Installation einfach,
auch auf einem Raspberry Pi. Der Adapter unterstützt die Matter-Spezifikation
1.4.2.

## Was der Adapter kann

**Controller: Matter-Geräte in ioBroker.** Matterfähige Geräte werden direkt mit
ioBroker gekoppelt und lassen sich dort lesen und steuern, lokal und ohne Cloud.
Unterstützt werden Geräte über WLAN, Ethernet und Thread; gekoppelt wird über den
Admin oder die [Visu App](/docs/cloud/app.md), die dafür auch Bluetooth nutzen
kann. Ein Gerät, das schon in Apple Home oder Google Home steckt, lässt sich
zusätzlich mit ioBroker koppeln.

**Bridge: ioBroker-Geräte in anderen Systemen.** Geräte aus ioBroker, etwa
Zigbee-Lampen, Shelly-Schalter oder auch virtuelle Datenpunkte, stellt der Adapter
als Matter-Geräte bereit. Apple Home, Google Home oder Alexa sehen sie dann wie
jedes andere Matter-Gerät, ebenfalls lokal und ohne Cloud. Eine Bridge kann
viele Geräte enthalten und ist der einfachste Weg in ein anderes System.

**Firmware-Updates.** Für Geräte am Controller prüft der Adapter einmal täglich,
ob es eine zertifizierte neue Firmware gibt, und spielt sie auf Wunsch ein. Bei
einem verfügbaren Update erscheint neben dem Gerät ein Symbol.

**Netzübersicht.** Der Adapter zeichnet das Thread- und WLAN-Netz der Geräte auf,
mit Border-Routern, Rollen der Geräte und Verbindungsqualität. So lässt sich
sehen, warum ein Gerät schlecht erreichbar ist.

## Voraussetzungen

* **IPv6** muss im lokalen Netz eingeschaltet sein. Matter läuft über IPv6, ohne
  geht es nicht. Bei Thread-Geräten müssen je nach System zusätzlich
  Einstellungen des Linux-Kernels angepasst werden.
* **Docker:** Der Container braucht das Host-Netzwerk oder ein MacVLAN, damit
  die Geräte ihn im Netz finden.
* **Thread-Geräte** brauchen einen Thread-Border-Router im Netz, etwa einen
  Apple TV 4K, einen HomePod mini oder einen Google Nest Hub.
* Der Adapter wird aus dem ioBroker-Repository installiert, nicht von GitHub.

## Kosten

Der Adapter selbst ist kostenlos. Matter-Geräte lassen sich in beliebiger Zahl
einbinden und steuern, ohne Registrierung oder Anmeldung.

Begrenzt ist nur die Bridge, also der Weg von ioBroker-Geräten nach Apple Home,
Google Home oder Alexa: Kostenlos sind **5 Geräte**. Wer mehr freigeben möchte,
erweitert das mit der [Assistenten-Lizenz](/docs/licenses/cloud.md).

## Mehr dazu

Die ausführliche Anleitung zu Einrichtung, Koppeln und Fehlersuche steht im
[Wiki des Adapters](https://github.com/ioBroker/ioBroker.matter/wiki). Vor der
ersten Nutzung lohnen die
[wichtigen Hinweise](https://github.com/ioBroker/ioBroker.matter/wiki/Einleitung-und-wichtige-Hinweise#wichtige-hinweise-bitte-dringend-beachten).
Fragen beantwortet das
[Forum](https://forum.iobroker.net/topic/79498/matter-beta-allgemeine-fragen-und-diskussionen).
