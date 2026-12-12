---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sourceanalytix/README.md
title: SourceAnalytix
hash: 3A8rXw6sqzIUbwCFjOqX9EVfYdr9glt6TUe4c7W8IRE=
---
![NPM-Version](https://img.shields.io/npm/v/iobroker.sourceanalytix.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.sourceanalytix.svg)
![Anzahl der Installationen (aktuellste)](https://iobroker.live/badges/sourceanalytix-installed.svg)
![Anzahl der Installationen (stable)](https://iobroker.live/badges/sourceanalytix-stable.svg)
![Übersetzungsstatus](https://weblate.iobroker.net/widgets/adapters/-/sourceanalytix/svg-badge.svg)
![Testen und Release](https://github.com/DrozmotiX/ioBroker.sourceanalytix/actions/workflows/test-and-release.yml/badge.svg)

<img src="admin/sourceanalytix.png" alt="SourceAnalytix logo" width="120" align="right">

# SourceAnalytix

**SourceAnalytix zeigt Ihnen, was Ihr Zuhause verbraucht, erzeugt und kostet** - pro Tag, Woche, Monat, Quartal und Jahr, für Strom, Gas, Wasser, Wärme oder alles andere, was Sie in ioBroker messen können. Ganz ohne Skripte.

📖 **Dokumentation:** [English](https://drozmotix.github.io/adapter/sourceanalytix/) · [Deutsch](https://drozmotix.github.io/de/adapter/sourceanalytix/)

![Übersicht aller Quellen](../../../en/adapterref/iobroker.sourceanalytix/admin/readmeDocu/overview.png)

> Dieser Adapter nutzt Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden. Details und wie Sie das abschalten können, finden Sie unter [Was ist Sentry.io](#what-is-sentryio-and-what-is-reported-to-the-servers-of-that-company).

## Warum SourceAnalytix?

Die meisten Geräte melden nur einen Zählerstand (`48213 kWh`) oder die aktuelle Leistung (`850 W`). SourceAnalytix macht daraus Antworten: _Wie viel habe ich heute verbraucht? Was hat der letzte Monat gekostet? Ist dieses Jahr besser als letztes Jahr? Was hat meine PV-Anlage eingebracht?_

| Du hast                               | Sie erhalten                                                                                |
| ------------------------------------- | ------------------------------------------------------------------------------------------- |
| einen Zählerstand (kWh, m³, l, kg, …) | Verbrauch und Kosten pro Tag, Woche, Monat, Quartal und Jahr, dazu die vorherigen Zeiträume |
| einen Leistungswert (W, kW)           | Die daraus berechnete Energie, so als ob man ein Messgerät hätte.                           |
| einen Impulszähler (S0, ESPHome)      | Verbrauch in der Einheit Ihres Preises                                                      |
| ein PV- oder Einspeisezähler          | Einspeisung und Erträge                                                                     |

## Highlights

- 🖥️ **Einstellungsseite mit Assistent** - fügen Sie in wenigen Schritten eine Quelle hinzu und sehen Sie alle Quellen und deren Status auf einen Blick
- 💶 **Preise, die zu Ihrer Rechnung passen** - fest, gültig ab einem Datum, dynamisch (Tibber, Awattar) oder Tarif mit Tag/Nacht, Grundgebühr, Abrechnungsjahr, Abschlag und Jahresprognose
- 🔧 **Korrekturen ohne Skripte** - Zählerstand angleichen, Zähler getauscht, Datenpunkt umschalten, neu berechnen, als CSV exportieren
- 🛡️ **Zuverlässige Zählung** - zählt korrekt weiter nach Neustarts von Geräten, Zählertausch und Ausfällen, holt verpasste Periodenwechsel nach
- 🩺 **Reiter Probleme und Benachrichtigungen** - findet fehlende Einheiten, stille Quellen oder ausfallende Zähler, die meisten lassen sich mit einem Klick beheben
- 🧮 **Summengruppen und Einheiten** - addieren Sie mehrere Quellen, Gas und Heizöl in kWh, Einheiten derselben Art werden umgerechnet
- 🌍 **11 Sprachen**, Ergebnisse bereit für VIS, Grafana, InfluxDB oder Skripte

![Quelldetails mit Werten, Einstellungen und Aktionen](../../../en/adapterref/iobroker.sourceanalytix/admin/readmeDocu/detail.png)

## Installation

Voraussetzungen: Admin 8.0.0+, js-controller 6.0.11+ und Node.js 22+. Installieren Sie SourceAnalytix im Reiter Adapter, legen Sie Ihre Preise an und fügen Sie Ihre erste Quelle mit "Quelle hinzufügen" hinzu.

Schritt für Schritt: [Getting started](https://drozmotix.github.io/adapter/sourceanalytix/erste-schritte/installation) · [Erste Schritte](https://drozmotix.github.io/de/adapter/sourceanalytix/erste-schritte/installation)

Haben Sie einen Fehler gefunden oder eine fehlende Funktion entdeckt? Erstellen Sie ein [GitHub-Issue](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues) mit einem Debug-Log des betroffenen Quellcodes.

## Was ist Sentry.io und was wird an die Server dieses Unternehmens gemeldet?

Dieser Adapter verwendet die Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden. Weitere Details und Informationen zum Deaktivieren der Fehlerberichterstattung finden Sie in Abschnitt [Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Die Sentry-Berichterstattung wird ab js-controller 3.0 verwendet.

Wenn der Adapter abstürzt oder ein anderer Codefehler auftritt, wird die Fehlermeldung, die auch im ioBroker-Protokoll erscheint, an Sentry übermittelt. Wenn Sie der ioBroker GmbH die Erlaubnis erteilt haben, Diagnosedaten zu erfassen, wird Ihre Installations-ID mit übermittelt. Diese anonyme Kennung enthält keine persönlichen Informationen wie Ihren Namen oder Ihre E-Mail-Adresse. Sie ermöglicht die Gruppierung von Fehlern und zeigt an, wie viele Installationen betroffen sind.

## Credits

Die Ursprünge des Adapters reichen zurück bis zu einer Arbeit von pix im Jahr 2016: [ioBroker-Forum-Thread](https://forum.iobroker.net/viewtopic.php?f=21\&t=2262)

Es wurde später verbessert durch `@hadering` und als [homematic\_verbrauchszaehler](https://github.com/hdering/homematic_verbrauchszaehler) veröffentlicht.

Dank an `@softwarecrash` für viele Beiträge (Preise gültig ab einem Datum, Tarifumschaltung, gemittelte Leistung, Statistik-JSON, Ausgabe-IDs) und an `@cavernerg` für ein gründliches Code-Review vor 1.0.

## Unterstützt mich

Wenn Ihnen meine Arbeit gefällt, erwägen Sie bitte eine persönliche Spende.

Dies ist ein persönlicher Spendenlink für DutchmanNL und steht in keiner Verbindung zum ioBroker-Projekt.

[![Spenden](https://raw.githubusercontent.com/DrozmotiX/ioBroker.sourceanalytix/main/admin/button.png)](https://paypal.me/DutchmanNL)

<!--
    Placeholder for the next version (at the beginning of the line):
    ### __WORK IN PROGRESS__
-->

### 1.0.0-beta.1 (2026-12-09)

- Sieben Widgets für VIS-2: Quelle, Werte-Kachel, Abschlag und Prognose, Monatsvergleich, Übersicht nach Versorger, Gesamtrechnung und einzelne Verbraucher. Sie zeigen nur Werte an, die Einstellungen bleiben in den Instanzeinstellungen.

### 1.0.0-beta.0 (2026-12-07)

- Beta von SourceAnalytix 1.0: letzte Testrunde vor der Stable-Version. Bitte melden Sie Probleme auf GitHub.
- Monatlicher Abschlag pro Quelle: zeigt, was im laufenden (Abrechnungs-)Jahr bezahlt wurde und ob eine Rückerstattung oder eine Nachzahlung ansteht ([#3](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/3)).
- Summengruppen: Quellen mit demselben Namen unter "Summengruppe" werden unter `groups.<name>` addiert ([#60](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/60)).
- Zeitraum-Datenpunkte haben lesbare, übersetzte Namen (zum Beispiel "Verbrauch · heute"); Energie-Datenpunkte erhalten die Rollen `value.energy.consumed` und `value.energy.produced` ([#1318](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1318)).
- Probleme aller Quellen in `info.problems` und `info.problemCount`; neue Fehler werden einmalig als ioBroker-Benachrichtigung gemeldet ([#1317](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1317)).
- Neue Einheiten für Datenmengen: `B`, `kB` … `PB`, `KiB` … `TiB` und `bit` … `Gbit` ([#240](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/240)).
- Prognose für das ganze Jahr in `09_forecastYear`, basierend auf den Monaten des letzten Jahres, wo verfügbar ([#151](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/151)).
- "Daten exportieren" lädt alle Werte und Jahre einer Quelle als CSV-Datei herunter ([#873](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/873)).
- "Datenpunkt umschalten" verschiebt eine Quelle mit allen Einstellungen und Werten auf einen anderen Datenpunkt, die Summe läuft weiter ([#1271](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1271)).
- Einstellungsseite in alle 11 Sprachen übersetzt ([#1314](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1314)).
- Ein Sentry-Timeout markiert das Release nicht mehr als fehlgeschlagen ([#1321](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1321)).

### 0.8.0 (2026-12-07)

- Kosten des Anteils vor Mitternacht werden auch zu Woche, Monat, Quartal und Jahr addiert, wenn eine Lücke um Mitternacht geteilt wird ([#1299](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1299)).
- Wenn nur der Einheitspreis oder nur die Grundgebühr mit einem neuen "Gültig ab" geändert wird, verschiebt sich der Verlaufseintrag des anderen Preises nicht mehr ([#1298](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1298)).
- Leere Startwerte (neue Leistungs- und Zählerquellen, geleerte Felder) werden einmalig mit der aktuellen Summe gefüllt; 0 bleibt ein gültiger Startwert ([#1302](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1302)).
- Ein am vorherigen Tageswechsel fortgesetztes Leistungsintervall wird auch um die nächste Mitternacht geschlossen ([#1301](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1301)).
- Das Zurücksetzen der Kosten verwendet die berechneten Periodenwechsel statt Wochentags- und Monatsnamen ([#1309](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1309)).
- Die Problemprüfung berücksichtigt "Impulse pro Einheit" wie der Adapter ([#1303](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1303)); ein Reihenfolgefehler zwischen zwei Startwerten wird an beiden Feldern angezeigt ([#1304](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1304)).
- Leistungsquellen werden mit der Zeit des Werts (`ts`) bepreist, wie bei der Integration ([#1300](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1300)).
- Werte, die während eines Periodenwechsels eintreffen, werden zwischengespeichert und danach in ihrer Reihenfolge verarbeitet ([#1270](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1270)).
- "Daten löschen" löscht nur Ordner von Quellen und niemals `info`, `priceHistory`, `basicPriceHistory` oder `priceDefinitions`; beim Speichern einer Quelle werden nur bekannte Einstellungen akzeptiert; Befehle, die Daten ändern, werden nur von Admin, Skripten und Node-RED angenommen; jede Nachricht erhält eine Antwort ([#1305](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1305)).
- Die Preishistorie eines Preis-Datenpunkts behält Preise ab dem Jahresbeginn des Vorjahres bei, und Preisabfragen laufen schneller ([#1308](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1308)).
- "Deaktivieren" pausiert eine Quelle, anstatt sie abzuschalten. Admin entfernt ihre Einstellungen daher nicht mehr, wenn der Datenpunkt im Tab Objekte gespeichert wird ([#1306](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1306)).
- Nach dem Wechsel zu einer Preisdefinition in einer anderen Einheit derselben Art (kWh und MWh, m³ und l) werden die gespeicherten Mengen, Startwerte und der Offset einmalig umgerechnet. Einheiten einer anderen Art stoppen die Quelle mit einem Problem. Kategorien von Preisdefinitionen dürfen weder leer sein noch doppelt vorkommen ([#1310](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1310)).
- Einstellungsseite: Bestätigung vor Änderungen, die Daten löschen, Fehler werden statt Erfolgsmeldungen angezeigt, lokale Datumsangaben, kein Tausendertrennzeichen beim Zählertausch, geprüfte Zahlenfelder ([#1311](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1311)) ([#1312](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1312)).
- Assistent: Feld für Impulse pro Einheit, ein Wartefenster, das verlassen werden kann, Erkennung des Zurücksetzens nur für Shelly und Tasmota voreingestellt ([#1313](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1313)).
- Einstellungsseite: Preise in der Systemwährung, Anleitungen auf Englisch, sofern die Admin-Sprache nicht Deutsch ist, korrigierte Texte ([#1314](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1314)).
- Mehrere Instanzen im Kompaktmodus teilen sich keinen Berechnungszustand mehr ([#1307](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1307)).
- Nicht genutzte Optionen, Code und Dateien wurden entfernt ([#1316](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1316)). Das Admin-Bundle wird in der CI geprüft und beim Release gebaut ([#1315](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1315)).
- Gas und Heizöl können in kWh berechnet werden: Geben Sie für die Quelle "kWh pro m³" (Brennwert × Korrekturfaktor) bzw. "kWh pro l" ein ([#6](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/6), [#935](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/935)).
- Neue Einheiten `h`, `min` und `s` für Laufzeiten wie Betriebsstunden ([#918](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/918)).
- Abrechnungsjahr, das nicht im Januar beginnt: Mit "Abrechnungsjahr beginnt im" in den Haupteinstellungen werden `06_currentBillingYear` und `06_previousBillingYear` für Verbrauch und Kosten ergänzt ([#2](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/2), [#496](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/496), [#595](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/595)).
- Die Dokumentation auf Deutsch und Englisch wurde überarbeitet.

### 0.7.1 (2026-11-14)

- Die Einstellungsseite startete in aktuellen Admin-Versionen nicht ("Custom component ... was not started"). Ihre Komponenten deklarieren nun GUI-API-Generation 2 und liefern ihr Module-Federation-Manifest mit.

### 0.7.0 (2026-11-14)

- Preisdefinitionen: Wird ein Preis ohne neues Datum "Gültig ab" geändert, markiert die Oberfläche die Felder mit einem Hinweis. Der Adapter schreibt eine Warnung mit den Reparaturschritten ins Log, da der neue Preis den alten rückwirkend ersetzt ([#1293](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1293)).
- "Perioden wiederherstellen" auf der Einstellungsseite und im Tab "Probleme" verarbeitet nur die ausgewählte Quelle. `sendTo('recoverPeriods', {source})` tut dasselbe für Skripte, ohne `source` (und die Schaltfläche `info.recoverPeriods`) werden wie bisher alle Quellen verarbeitet ([#1292](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1292)).
- Die benutzerdefinierten SourceAnalytix-Einstellungen am Datenpunkt schalten eine Quelle nur ein oder aus und verweisen auf die Instanzeinstellungen, wo sie konfiguriert wird. Das Aktivieren dort verwendet dieselben Standardwerte wie die Einstellungsseite. Bestehende Einstellungen bleiben unverändert ([#1286](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1286)).
- Die Quelldetailseite der Einstellungsseite enthält nun alle Quelleinstellungen: Startwerte (geprüft wie im Assistenten), maximale Lücke und Mittelung für Leistungsquellen, Impulse pro Einheit, "Jede Aktualisierung addiert ihren Wert" und die technische ID ([#1285](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1285)).
- Leistungswerte, die als Text mit Komma gesendet werden, etwa `"1,5"`, werden wie Zählerstände gelesen. Ein Wert, der keine Zahl ist, wird mit einer Warnung ignoriert, statt für jeden Wert ein ungültiges Intervall zu protokollieren ([#1288](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1288)).
- Einstellungsseite: Hinweise nennen den Tab "Preisdefinitionen" wie der Tab selbst, "Quarters" wird mit "Quartale" übersetzt, ein einzelnes Komma oder ein einzelner Punkt ist immer das Dezimaltrennzeichen (`1.283` ergibt 1,283 wie im Adapter). Die technische ID im Assistenten akzeptiert dieselben Zeichen wie der Adapter ([#1287](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1287)).
- Neue Einstellungsseite der Instanz (erfordert Admin 8): Tabs "Übersicht" und "Probleme" mit allen Quellen, ein Assistent zum Hinzufügen einer Quelle, eine Detailseite je Quelle und Aktionen, die sofort ohne Neustart wirken ([#1269](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1269)).
- Aktion "Zählerstand abgleichen": Setzen Sie die Summe auf den Wert, den der Zähler anzeigt. Der heutige Verbrauch und abgeschlossene Perioden bleiben unverändert ([#640](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/640)).
- Aktion "Zähler getauscht": Geben Sie den Endstand des alten und den Anfangsstand des neuen Zählers ein. Die Summe läuft ohne Sprung weiter ([#1269](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1269)).
- Aktion "Kosten ab Datum neu berechnen" mit der Preishistorie, für eine Quelle oder alle Quellen einer Preisdefinition ([#947](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/947)).
- Aktion "Daten löschen" entfernt den Ausgabeordner einer Quelle einschließlich aller Jahre ([#1265](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1265)).
- Falsche Umrechnung zwischen `km³`, `dm³`, `cm³`, `mm³` sowie zwischen `µm` und `nm` wurde behoben. Die Einheitendefinitionen sind jetzt Teil des Adapters, und die nicht mehr gepflegte Abhängigkeit `iobroker-adapter-helpers` wurde entfernt ([#1278](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1278)).
- Die Einheitenprüfung in den Zustandseinstellungen akzeptiert nun dieselben Schreibweisen wie der Adapter (`m3`, `kwh`, `L`, …), sodass solche Quellen mit "Automatisch erkennen" gespeichert werden können ([#1278](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1278)).
- Quellen, deren Einheit sich nicht in die Einheit der gewählten Preisdefinition umrechnen lässt (zum Beispiel `W` mit `m³` oder `kg` mit `kWh`), werden beim Start mit einer klaren Fehlermeldung abgelehnt. Bisher wurden falsche Werte berechnet oder für jeden Messwert ein Fehler protokolliert ([#1278](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1278)).
- Zählerstände von genau 0 werden wieder in die Zählerstände geschrieben ([#1253](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1253)).
- Stromquellen (`W`, `kW`, …): Die Energie zwischen dem letzten Wert und Mitternacht wird dem endenden Tag zugerechnet, statt beim Tageswechsel verloren zu gehen ([#1254](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1254)).
- Zählerstände, die als Text gesendet werden, etwa `"12,5"`, sowie Startwerte mit einem Komma werden akzeptiert; ein Wert, der keine Zahl ist, wird mit einer Warnung ignoriert ([#1255](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1255)).
- Wochenwerte vom 29. bis 31. Dezember und Anfang Januar werden im richtigen Kalenderwochenjahr gespeichert und überschreiben nicht mehr die Woche 1 ([#1256](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1256)).
- Nachdem die Summe von Hand korrigiert oder der Zähler getauscht wurde, läuft die Quelle weiter und setzt vom bekannten Gesamtstand fort, statt anzuhalten ([#1257](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1257)).
- Ein Gerät, das kurzzeitig einen niedrigen Wert meldet und danach wieder seinen vorherigen Stand anzeigt, verdoppelt die Summe nicht mehr: Der erkannte Reset wird zurückgenommen ([#1258](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1258)).
- Ein Preis mit einem zukünftigen Gültigkeitsdatum ("Valid from") wird an diesem Datum ohne Neustart zum aktuellen Preis ([#1259](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1259)).
- Trifft um Mitternacht kein Wert ein, wird der Verbrauch der Lücke auf beide Tage aufgeteilt, statt dem neuen Tag zugerechnet zu werden ([#1260](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1260)).
- Fehler werden immer in das ioBroker-Log geschrieben; zusätzlich erhält Sentry sie ([#1261](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1261)).
- Sinkende Werte bei Quellen ohne Reset-Erkennung (zum Beispiel ein Öltank) werden nur auf Debug-Ebene protokolliert ([#1262](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1262)).
- Der ungenutzte Wert `valueAtDeviceInit` wird nicht mehr geschrieben; vorhandene Werte werden ignoriert ([#1263](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1263)).
- Einheiten wie `m3` oder `kwh`, die viele Geräte senden, werden erkannt, statt als "No unit defined" angezeigt zu werden ([#1264](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1264)).
- Wiederholte Schreibvorgänge auf das Quellenobjekt werden ignoriert, wenn die SourceAnalytix-Einstellungen, der Quellenname und die Einheit unverändert sind. Dadurch werden unnötige Neuinitialisierungen der Ausgabeobjekte und eine hohe CPU-Last vermieden ([#1233](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1233)).
- Ausgabeobjekte (Gerät-, Perioden- und Speicher-Datenpunkte) werden nur geschrieben, wenn sich ihre Definition tatsächlich ändert. Beim Neuinitialisieren einer Quelle werden daher nur die Datenpunktwerte aktualisiert, nicht der gesamte Objektbaum ([#1233](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1233)).
- Die Startwerte in den Datenpunkt-Einstellungen werden vor dem Speichern geprüft: Komma und Punkt werden akzeptiert, ein Startwert darf nicht größer sein als die im Dialog angezeigte aktuelle Summe, und ein früher begonnener Zeitraum kann keinen größeren Startwert haben als ein späterer (die Woche wird anhand ihres Startdatums eingeordnet). Leere Felder zählen ab sofort ab jetzt. Ein Hinweis erscheint, wenn ein Startwert nach Division durch 1000 passen würde (eingegeben in Wh statt kWh). Inkonsistente Startwerte werden außerdem beim Start protokolliert ([#1267](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1267)).
- Alle Leistungseinheiten (`W`, `kW`, `MW`, …) werden gleich behandelt: keine Initialisierung des Startwerts aus dem ersten Messwert, und laufende `kW`-Intervalle werden um Mitternacht wie `W`-Intervalle abgeschlossen ([#1267](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1267)).
- Neue Quellen-Einstellung "Maximale Lücke zwischen Leistungswerten" für Leistungsquellen: Ein Intervall ohne neuen Wert, das länger als die Einstellung ist, wird nicht mit dem letzten Leistungswert hochgerechnet, sondern als 0 gezählt und protokolliert. So erzeugt ein Geräte- oder Netzwerkausfall keinen riesigen Verbrauch und keine entsprechenden Kosten mehr. Leer (Standard) behält das bisherige Verhalten für Geräte bei, die nur bei Änderung senden ([#1266](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1266)).
- Die Datenpunkt-Einstellungen zeigen einen Hinweis an, wenn eine andere Quelle mit derselben Preisdefinition bereits die Grundgebühr enthält, da jede solche Quelle die volle Grundgebühr verbucht. Der Adapter protokolliert denselben Hinweis beim Start. Die Berechnung bleibt unverändert ([#1268](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/1268)).
- Neue Einheit `piece` mit Faktor 1 für Zähler ohne physikalische Einheit, etwa Brennerstarts. Die Schreibweisen `pcs`, `pc`, `pieces`, `Stk` und `Stück` werden erkannt, und Preisdefinitionen können `piece` verwenden ([#304](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/304)).
- Impulszähler: Eine Quelle mit der Einheit `piece` (Impulsanzahl) oder `piece/min` (Impulsrate, über die Zeit integriert wie Leistung, z. B. ESPHome `pulses/min`) wird mit der neuen Quellen-Einstellung "Impulse pro Einheit der Preisdefinition" in die Einheit der Preisdefinition umgerechnet, zum Beispiel 1000 bei 1000 imp/kWh ([#74](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/74)).
- Neue Quellen-Einstellung "Jede Aktualisierung addiert ihren Wert" für Datenpunkte, die pro Impuls oder pro Verbrauchszuwachs eine Aktualisierung senden statt eines Zählerstands. Jede Aktualisierung wird addiert, auch ein unveränderter Wert wie `0.001` kWh pro S0-Impuls. `true` zählt als ein Impuls ([#479](https://github.com/DrozmotiX/ioBroker.sourceanalytix/issues/479)).

## License
MIT License

Copyright (c) 2022-2026 DrozmotiX Services B.V.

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