---
chapters: {"pages":{"en/adapterref/iobroker.proxon-hesp/README.md":{"title":{"en":"ioBroker.proxon-hesp"},"content":"en/adapterref/iobroker.proxon-hesp/README.md"},"en/adapterref/iobroker.proxon-hesp/README.de.md":{"title":{"en":"ioBroker.proxon-hesp"},"content":"en/adapterref/iobroker.proxon-hesp/README.de.md"},"en/adapterref/iobroker.proxon-hesp/NOTICE.md":{"title":{"en":"Sources and acknowledgements"},"content":"en/adapterref/iobroker.proxon-hesp/NOTICE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.proxon-hesp/NOTICE.md
title: Quellen und Danksagungen
hash: CZ7IWygTqruDGZmkvFeapwt/+hRWtAgvyt+XyS+pfJw=
---
# Quellen und Danksagung

_Deutsche Fassung weiter unten._

Dieser Adapter ist ein unabhängiges Community-Projekt und nicht mit Zimmermann
Lüftungs- und Wärmesysteme verbunden. „PROXON“ ist eine Marke ihres Inhabers.

Das Wissen über das Protokoll und die Datenpunkte stammt aus folgenden Quellen:

- **Markus Mauch - „Proxon P-Serie · HESP-Bus“**, <https://markusmauch.github.io/proxon-hesp/>
  Inhalte lizenziert unter Creative Commons Attribution 4.0 International (CC BY 4.0),
  <https://creativecommons.org/licenses/by/4.0/>
  Übernommen, für diesen Adapter angepasst und ergänzt: Telegrammaufbau, Typ-Nibble, Meta-Datenpunkte,
  Temperaturfühler-Namen, Bypass, Filter-Restlaufzeit.
- **David Nierhaus - proxon-hesp-homeassistant**, <https://github.com/DNier/proxon-hesp-homeassistant>
  (MIT-Lizenz): Zuordnungen u. a. für den Temperaturblock 0x03B7, Lüfteransteuerung und Lüfterkennlinien, Lüfterstufen-Statuswörter 0x0208, Betriebsstunden, Kalender/Uhrzeit 0x032E/0x0330, Ventilanzeigen 0x006C, WP-Schwellen 0x0115/0x011C, Längenfeld-Überlauf bei 128-Byte-Antworten.
  Dessen byteweise Prüfsummen-Rekursion ist mathematisch identisch mit der hier verwendeten CRC-16-Formulierung (Polynom 0x8048 reflektiert, 16 Schiebeschritte je Byte).
  Übernommen wurden nur die Zuordnungen (Bedeutung der Datenpunkte), kein Programmcode.
  Copyright-Hinweis des Projekts:

  > MIT-Lizenz
  >
  > Copyright (c) 2026 David Nierhaus
  >
  > Hiermit wird jeder Person, die eine Kopie dieser Software und der zugehörigen Dokumentationsdateien (die „Software“) erhält, unentgeltlich die Erlaubnis erteilt, die Software ohne Einschränkung zu nutzen, einschließlich, aber nicht beschränkt auf die Rechte zur Nutzung, Vervielfältigung, Änderung, Zusammenführung, Veröffentlichung, Verbreitung, Unterlizenzierung und/oder zum Verkauf von Kopien der Software, und Personen, denen die Software zur Verfügung gestellt wird, dies unter den folgenden Bedingungen zu gestatten:
  >
  > Der obige Urheberrechtshinweis und dieser Genehmigungshinweis müssen in allen Kopien oder wesentlichen Teilen der Software enthalten sein.
  >
  > DIE SOFTWARE WIRD OHNE MÄNGELGEWÄHR UND OHNE JEGLICHE AUSDRÜCKLICHE ODER STILLSCHWEIGENDE GEWÄHRLEISTUNG, EINSCHLIESSLICH, ABER NICHT BESCHRÄNKT AUF DIE GEWÄHRLEISTUNG DER MARKTGÄNGIGKEIT, DER EIGNUNG FÜR EINEN BESTIMMTEN ZWECK UND DER NICHTVERLETZUNG VON RECHTEN DRITTER, BEREITGESTELLT. IN KEINEM FALL HAFTEN DIE AUTOREN ODER COPYRIGHT-INHABER FÜR ANSPRÜCHE, SCHÄDEN ODER SONSTIGE HAFTUNG, UNABHÄNGIG DAVON, OB DIESE AUF VERTRAG, UNERLAUBTER HANDLUNG ODER ANDERWEITIG BERUHEN UND IM ZUSAMMENHANG MIT DER SOFTWARE ODER DEREN NUTZUNG ODER ANDEREN UMSTÄNDEN ENTSTEHEN.
- **Zimmermann – „Modbus Liste FWT2.0 ver2“**, öffentlich geteilt in ioBroker/AdapterRequests#223,
  <https://github.com/ioBroker/AdapterRequests/issues/223>. Beschreibt das Modbus-Modul, nicht HESP; nur zur Benennung von Parametern genutzt, deren Wert, Einheit und Bereich passen (als vermutlich gekennzeichnet). Aus der Liste wird nichts weitergegeben.
- Eigene Busmitschnitte und Lese-Anfragen an einer Anlage (FWT 2-R, BDE Comfort) mit Raummodulen (Adressen 10-15) und einem Luftqualitätssensor (Adresse 40, meldet sich als „LQS-CO2RH…“).

Alle Zuordnungen beruhen auf Beobachtungen, nicht auf Herstellerunterlagen.

Die Herstellerangaben (Marke PROXON, Zimmermann Lüftungs- und Wärmesysteme) dienen nur der Beschreibung, mit welchen Geräten der Adapter zusammenarbeitet. Herstellerunterlagen sind nicht Teil dieses Projekts.

---

## Quellen und Danksagung (Deutsch)

Dieser Adapter ist ein unabhängiges Community-Projekt und nicht mit Zimmermann
Lüftungs- und Wärmesysteme verbunden. „PROXON“ ist eine Marke ihres Inhabers.

Protokoll- und Datenpunktwissen stammt aus folgenden Quellen:

- **Markus Mauch – „Proxon P-Serie · HESP-Bus“**, <https://markusmauch.github.io/proxon-hesp/>
  Inhalte lizenziert unter Creative Commons Namensnennung 4.0 International (CC BY 4.0),
  <https://creativecommons.org/licenses/by/4.0/deed.de>
  Übernommen und für diesen Adapter angepasst und ergänzt: Telegrammaufbau, Typ-Nibble, Meta-Datenpunkte,
  Temperaturfühler-Namen, Bypass, Filter-Restlaufzeit.
- **David Nierhaus – proxon-hesp-homeassistant**, <https://github.com/DNier/proxon-hesp-homeassistant>
  (MIT-Lizenz): Zuordnungen u. a. für Temperaturblock 0x03B7, Lüfteransteuerung und
  -kennlinien, Lüfterstufen-Statuswörter 0x0208, Betriebsstunden, Kalender/Uhrzeit
  0x032E/0x0330, Ventilanzeigen 0x006C, WP-Schwellen 0x0115/0x011C, Längenfeld-Überlauf bei 128-Byte-Antworten.
  Dessen byteweise Prüfsummen-Rekursion ist mathematisch identisch mit der hier
  verwendeten CRC-16-Formulierung (Polynom 0x8048 reflektiert, 16 Schiebeschritte je Byte).
  Übernommen wurden die Zuordnungen (Bedeutung der Datenpunkte), kein Programmcode.
  Copyright-Hinweis des Projekts:

  > MIT-Lizenz
  >
  > Copyright (c) 2026 David Nierhaus
  >
  > Hiermit wird jeder Person, die eine Kopie dieser Software und der zugehörigen Dokumentationsdateien (die „Software“) erhält, unentgeltlich die Erlaubnis erteilt, die Software ohne Einschränkung zu nutzen, einschließlich, aber nicht beschränkt auf die Rechte zur Nutzung, Vervielfältigung, Änderung, Zusammenführung, Veröffentlichung, Verbreitung, Unterlizenzierung und/oder zum Verkauf von Kopien der Software, und Personen, denen die Software zur Verfügung gestellt wird, dies unter den folgenden Bedingungen zu gestatten:
  >
  > Der obige Urheberrechtshinweis und dieser Genehmigungshinweis müssen in allen Kopien oder wesentlichen Teilen der Software enthalten sein.
  >
  > DIE SOFTWARE WIRD OHNE MÄNGELGEWÄHR UND OHNE JEGLICHE AUSDRÜCKLICHE ODER STILLSCHWEIGENDE GEWÄHRLEISTUNG, EINSCHLIESSLICH, ABER NICHT BESCHRÄNKT AUF DIE GEWÄHRLEISTUNG DER MARKTGÄNGIGKEIT, DER EIGNUNG FÜR EINEN BESTIMMTEN ZWECK UND DER NICHTVERLETZUNG VON RECHTEN DRITTER, BEREITGESTELLT. IN KEINEM FALL HAFTEN DIE AUTOREN ODER COPYRIGHT-INHABER FÜR ANSPRÜCHE, SCHÄDEN ODER SONSTIGE HAFTUNG, UNABHÄNGIG DAVON, OB DIESE AUF VERTRAG, UNERLAUBTER HANDLUNG ODER ANDERWEITIG BERUHEN UND IM ZUSAMMENHANG MIT DER SOFTWARE ODER DEREN NUTZUNG ODER ANDEREN UMSTÄNDEN ENTSTEHEN.
- **Zimmermann – „Modbus Liste FWT2.0 ver2“**, öffentlich geteilt in ioBroker/AdapterRequests#223,
  <https://github.com/ioBroker/AdapterRequests/issues/223>. Beschreibt das Modbus-Modul, nicht HESP; nur zur Benennung von Parametern genutzt, deren Wert, Einheit und Bereich passen (als vermutlich gekennzeichnet). Aus der Liste wird nichts weitergegeben.
- Eigene Busmitschnitte und Lese-Anfragen an einer Anlage (FWT 2-R, BDE Comfort) mit Raummodulen (Adressen 10–15) und einem Luftqualitätssensor (Adresse 40, meldet sich als „LQS-CO2RH…“).

Alle Zuordnungen beruhen auf Beobachtungen, nicht auf Herstellerunterlagen.

Die Herstellerangaben (Marke PROXON, Zimmermann Lüftungs- und Wärmesysteme) dienen nur der Beschreibung, mit welchen Geräten der Adapter zusammenarbeitet. Herstellerunterlagen sind nicht Teil dieses Projekts.