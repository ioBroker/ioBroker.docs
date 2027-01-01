---
chapters: {"pages":{"en/adapterref/iobroker.shoppingroute/README.md":{"title":{"en":"ShoppingRoute for ioBroker"},"content":"en/adapterref/iobroker.shoppingroute/README.md"},"en/adapterref/iobroker.shoppingroute/USER_GUIDE_EN.md":{"title":{"en":"ShoppingRoute – User Guide"},"content":"en/adapterref/iobroker.shoppingroute/USER_GUIDE_EN.md"},"en/adapterref/iobroker.shoppingroute/BEDIENUNGSANLEITUNG_DE.md":{"title":{"en":"ShoppingRoute – Bedienungsanleitung"},"content":"en/adapterref/iobroker.shoppingroute/BEDIENUNGSANLEITUNG_DE.md"},"en/adapterref/iobroker.shoppingroute/README_DE.md":{"title":{"en":"ShoppingRoute für ioBroker"},"content":"en/adapterref/iobroker.shoppingroute/README_DE.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.shoppingroute/README_DE.md
title: ShoppingRoute für ioBroker
hash: lC3Y7c0lRXEKn4wpMgUL+slV+jFwaVC7m2XSJX2FSrs=
---
# ShoppingRoute für ioBroker

![ShoppingRoute](../../../en/adapterref/iobroker.shoppingroute/admin/shoppingroute.png)

**Aktuelle Version: 0.6.5 (27.12.2026).**

**Neu in 0.6.5:** Sichere Endprüfung, wenn Amazon nach einem Schreibvorgang die Artikel-ID ersetzt. Nur ein eindeutig zuordenbarer Artikel mit exakt erwartetem Text wird akzeptiert. Mehrdeutige Zuordnungen, falsche Werte und fehlende Artikel lösen weiterhin den Sicherheitsstopp aus. Kompatible Abhängigkeiten und macOS-CI wurden aktualisiert.

**Seit 0.6.3 verfügbar (auch in 0.6.4):** Die Einkaufslistenansicht verwendet frisch bestätigte Alexa-Daten statt veralteter Browser-Entwürfe. Bereits erledigte oder gelöschte Artikel werden nicht wieder eingeblendet; noch gültige manuelle Verschiebungen bleiben erhalten. Zusätzlich bietet ShoppingRoute für Skripte und KI-Agenten den lesenden `help`-Befehl.

**Neu in 0.6.1 – schnellerer und robusterer Bring!-/Alexa-Abgleich:** Sobald der Bring!-Adapter einen bestätigten Listenstand oder Alexa eine Listenänderung meldet, wird ShoppingRoute ereignisgesteuert aktiv. Es entfällt die zusätzliche Wartezeit von bis zu 90 Sekunden im ShoppingRoute-Intervall. Eine 30-Sekunden-Rückfallprüfung, kurze Wiederholungsversuche bei laufenden Sortierungen und zeitnahe Bestätigungen bleiben aktiv. Bereits ausgeführte Schreibvorgänge werden unabhängig von zwischenzeitlich erledigten anderen Artikeln erkannt. Dadurch werden solche Erledigungen den nächsten Abgleich nicht mehr blockiert. Nach drei Minuten ohne Bestätigung erscheint einmalig eine Warnung im ioBroker-Log, bei Timeout ein Fehler und nach Wiederherstellung eine Entwarnung – keine Logflut.

**Wichtige Geschwindigkeitsgrenze außerhalb von ShoppingRoute:** Der eigenständige ioBroker-Adapter **Bring! 1.9.1** fragt die Bring!-Cloud standardmäßig etwa **alle 90 Sekunden** ab. **ShoppingRoute kann dieses Intervall weder einstellen noch verkürzen oder einen früheren Cloud-Abruf erzwingen.** Wird ein Artikel in der Bring!-App hinzugefügt oder abgehakt, erreicht diese Änderung ShoppingRoute erst, nachdem der Bring!-Adapter seine ioBroker-Liste aktualisiert hat. Die Verzögerung kann durch Netzwerk- oder Dienstprobleme auch länger sein. **Ab diesem Zeitpunkt** verarbeitet ShoppingRoute 0.6.1 die Änderung ereignisgesteuert, ohne weitere 90 Sekunden abzuwarten. Die Wartezeit des Bring!-Adapters ist ebenfalls **keine von ShoppingRoute beeinflussbare Geschwindigkeitseinstellung** . Die Amazon-API-Schreibsperren bleiben bestehen.

Bei Problemen `shoppingroute.0.info.bringSyncStatus` und `shoppingroute.0.data.bringSyncJournal` prüfen. Ein ausstehendes Journal niemals löschen, ohne vorher beide aktiven Listen und die erledigten Artikel zu sichern und zu vergleichen. Siehe [Ausgabe Nr. 82](https://github.com/RaviniZib/ioBroker.shoppingroute/issues/82) .

ShoppingRoute macht aus einer normalen Alexa-Einkaufsliste eine praktische Einkaufshilfe: **Alle Märkte können gemeinsam in einer einzigen Liste geführt oder bewusst auf mehrere Listen verteilt werden.** Das besondere Merkmal ist das frei einstellbare **Marktrouting** : Für jeden Markt legen Sie Ihren persönlichen Laufweg durch die Abteilungen fest. Dadurch steht die Einkaufsliste in der Reihenfolge, in der du tatsächlich durch den Laden gehst – für weniger Zurücklaufen, weniger Suchen und **schnelleres, effizienteres Einkaufen** .

ShoppingRoute sortiert Alexa-Einkaufslisteneinträge nach Markt, Produktgruppe und dem individuellen Laufweg durch den jeweiligen Markt. Dazu vergibt es sichtbare zweistellige Schlüssel wie `20> Bananen` und `40> ═════ ALDI ═════`; Managed Listen müssen deshalb in der Alexa-App auf **A–Z** stehen. ShoppingRoute übernimmt lokal die Alexa2-Authentifizierung für direkte Updates, Löschungen und Batch-Erstellung; Alexa2-Listenstates bleiben die Triggerquelle für externe Änderungen.

## Bedienungsanleitung / User guide

🇩🇪 [**Deutsche Bedienungsanleitung**](/#/docs/adapterref/iobroker.shoppingroute/BEDIENUNGSANLEITUNG_DE.md)\
&#x20;🇬🇧 [**Englische Bedienungsanleitung**](/#/docs/adapterref/iobroker.shoppingroute/USER_GUIDE_EN.md)

## Neu in 0.6.0: Bring!-Listen und ShoppingRoute-Sortierung

ShoppingRoute unterstützt zusätzlich den ioBroker-Adapter **bring.0** (Bring! 1.9.1) und kann eine ausgewählte Bring!-Liste mit einer Alexa-Einkaufsliste verknüpfen. Die Funktion ist **standardmäßig ausgeschaltet** und verändert bei einem normalen Update keine bestehende Listen.

Die vier Betriebsarten stehen unter **Instanz-Einstellungen → Bring!-Integration** :

- **Aus:** ShoppingRoute arbeitet wie bisher ausschließlich mit Alexa.
- **Bringen! → ShoppingRoute/Alexa:** Bring! ist die Quelle. Neue Bring!-Artikel werden nach Alexa übernommen; zuvor gespiegelt und anschließend in Bring! Erledigte Artikel werden auch in Alexa entfernt. Alexa-eigene Artikel bleiben erhalten.
- **Nur Bring!:** ShoppingRoute zeigt den Bring!-Artikel auf seiner Verwaltungsseite nach Märkten, Produktgruppen und persönlichen Laufwegen sortiert an, ohne Alexa zu benötigen. Diese Ansicht ist ausdrücklich schreibgeschützt.
- **Bringen! ↔ Alexa:** Neue Artikel und abgeschlossene Artikel werden in beide Richtungen abgeglichen. Beim **allerersten Abgleich** werden ausschließlich fehlende Einträge ergänzt; Kein vorhandener Artikel wird gelöscht.

### Alexa-Sprachkurzbefehl für Bring!-Nutzer

**Mit aktiviertem Modus „Bring! ↔ Alexa“ genügt „Alexa, Milch auf die Einkaufsliste“.** Alexa legt den Artikel wie gewohnt auf ihre eigene Einkaufsliste. ShoppingRoute berücksichtigt die Markt- und Laufwegregeln und gleicht den Artikel anschließend mit Bring! ab. Der bisher nötige Umweg über „Alexa, sage Bring! …“ entfällt bei dieser Nutzung. Wird der Artikel später in Bring! Als erledigt behandelt, entfernte ShoppingRoute ihn nach bestätigtem Abgleich aus der aktiven Alexa-Liste. Das ist eine Entfernung des Eintrags und kein Setzen eines Alexa-Erledigt-Häkchens. Voraussetzung sind aktivierte bidirektionale Synchronisation, erreichbare Dienste und konfliktfreies Zuhören.

### Wichtige Einschränkung von Bring!

**Bringen! Es ist keine freie Reihenfolge für jeden Artikel erlaubt.** Seine App verwendet eigene Produktkategorien, deren Reihenfolge Nutzer dort einstellen können. ShoppingRoute zeigt daher die optimierte Reihenfolge in seiner eigenen Verwaltungsoberfläche, **nicht** als frei sortierte Reihenfolge innerhalb der Bring!-App. Eine identische Darstellung beider Apps wird nicht versprochen.

### Schutzmechanismen der Synchronisierung

- Vor jedem Abgleich werden bestätigte Bring!- und aktuelle Amazon-Listenstände geprüft. Bei nicht verfügbaren oder veralteten Daten wird **nicht geschrieben** .
- Bei doppelten Artikelnamen, widersprüchlichen Mengen/Spezifikationen oder uneindeutigen Änderungen stoppt der Abgleich. Unklarheiten werden nicht erraten.
- Ein dauerhaftes lokales Journal verhindert, dass ein unterbrochener Schreibvorgang nach dem Neustart unkontrolliert wiederholt wird. Vor einem neuen Schreiblauf müssen beide Seiten das Ergebnis des Originals bestätigen.
- Ein Schreiblauf verarbeitet höchste 30 Aktionen; Die bisherige Alexa-Grenze von 99 Einträgen und die eingestellten Amazon-Zugriffslimits gelten weiterhin.
- **Dry-Run** zeigt geplante Aktionen an, ohne etwas in Alexa oder Bring! zu verändern.
- Status: `shoppingroute.0.info.bringSyncStatus` Bring!-Laufwegvorschau: `shoppingroute.0.info.bringSyncPreview` Wiederherstellungsjournal: `shoppingroute.0.data.bringSyncJournal` Die

Für die Einrichtung: Bring!-Instanz auswählen und speichern, Bring!-Liste auswählen, bei Verbindung zu Alexa eine aktivierte Zielliste angeben, zuerst Dry-Run prüfen und erst danach bewusst aktivieren. Die Bring!-Daten kommen aus der vorhandenen lokalen ioBroker-Instanz; ShoppingRoute benötigt kein eigenes Bring!-Passwort.

**Teststand (26.10.2026):** Die automatisierten Tests der Synchronisierung, Sortierung und Schutzmechanismen sind erfolgreich. Der Praxistest bestätigt die Übernahme von Bring!-Listen sowie neu in Bring! Hinzugefügter Artikel, die beim nächsten Sortierlauf in ShoppingRoute eingeordnet werden. Eine Artikelsortierung innerhalb der Bring!-App ist technisch nicht frei. Abschließen, Löschen und sämtliche Konfliktfälle des beidseitigen Live-Abgleichs wurden mit diesem Praxistest nicht bestätigt. Für den bidirektionalen Modus zunächst gesicherte Testlisten verwenden.

## Hilfe für Skripte und KI-Agenten

Mit `sendTo('shoppingroute.0', 'help', {}, callback)` Erhalten Sie Skripte und KI-Agenten eine Beschreibung der unterstützten Nachrichten und die Liste `commands` Dort zeigt `write: true` an, welche Befehle Daten verändern können; `write: false` steht für reine Abfragen. Die vorhandenen Schutzmechanismen, Berechtigungen, Dry-Run-Einstellungen und Amazon-Zugriffslimits bleiben unverändert. Der Hilfeaufruf selbst schreibt weder nach Alexa noch nach Bring!. Weitere Einzelheiten enthält die [deutsche Bedienungsanleitung](/#/docs/adapterref/iobroker.shoppingroute/BEDIENUNGSANLEITUNG_DE.md) .

## Manuelle Einkaufslistenänderungen

Manuelle Verschiebungen in der Einkaufsliste bleiben zunächst als Entwurf im Browser. Verschieben Sie alle gewünschten Artikel und drücken Sie dann **Änderungen an Alexa** . Erst dieser Button startet einen gemeinsamen, geprüften Alexa-Sortierlauf. Bei einem Fehler bleibt der Entwurf erhalten; **Änderungen verwerfen** lädt die aktuelle Liste neu. Solange Änderungen offen sind, sind Listenwechsel, Hinzufügen, Löschen und Zurücksetzen gesperrt, damit der Entwurf erhalten bleibt. Beim Neuladen derselben Browser-Tabs werden gültige, noch nicht übertragene Verschiebungen auf die frisch von Alexa abgefragte Liste. Erledigte oder entfernte Artikel tauchen durch alte Entwürfe nicht wieder auf. Der sichtbare Tab wird sparsam und bei Rückgabe erneut geprüft. Schlägt das Laden fehl, erscheint eine Fehlermeldung mit erneuter Lademöglichkeit statt einer als aktuell dargestellten veralteten Liste. Das Löschen des Browser-Caches ist nicht erforderlich.

## Neu in 0.5.3: Direktsteuerung in der Alexa-App

**Marktwechsel direkt in der normalen Alexa-Einkaufsliste auf dem Handy – ohne zusätzliche App und ohne Zugriff auf die ioBroker-Verwaltung.**

**Vier Handy-Funktionen (deutsch/englisch: W/C, F/E, H/U, R/D):** `13WNETTO` ersetzt Artikel 13 **vorübergehend** zu NETTO, `13FNETTO` ordnet ihn **dauerhaft** NETTO zu. `25H3` verschiebt Artikel 25 **drei echte Artikelpositionen nach oben** , `25R3` **drei nach unten** – jeweils nur innerhalb desselben Marktes, ohne Marktüberschriften mitzuzählen. H/R verändert keine gespeicherten Laufwege oder Produktgruppen.

Füge einen Steuerbefehl wie `13WNETTO` als normaler Listeneintrag hinzu: `13` ist die **aktuell sichtbare zweistellige Nummer vor dem Artikel** , `W` bedeutet Wechsel und `NETTO` ist ein bereits angelegter Zielmarkt. Du kannst mehrere Befehle hintereinander eingeben. Groß-/Kleinschreibung ist egal; Es werden eindeutige kleine Tippfehler im Marktnamen korrigiert.

**Bitte Geduld:** Ein neuer Sortiervorgang erfolgt **niemals sofort** . Abhängig von Internetverbindung, Geschwindigkeit und Alexa kann es **bis zu fünf Minuten** dauern. Solange der Befehl noch in der Einkaufsliste steht, ist das zunächst normal. **Erst nach fünf Minuten** Internet-/Alexa-Verbindung sowie Artikelnummer und Marktnamen prüfen. Bei einem Eingabefehler den Befehl in Alexa abhaken und korrigiert neu eingeben.

Ein Wechsel mit **W** gilt nur für diesen Einkauf; **F** ändert die geltende Marktzuordnung. Die gespeicherte Produktzuordnung und die Lernfunktion bleiben erhalten. Erfolgreiche Steuerbefehle verschwinden aus der Liste. Bleibt ein Befehl stehen, Nummer und Markt prüfen, den falschen Befehl in Alexa abhaken und richtig neu eingeben. **Nummern vor Marktüberschriften können nicht zum Verschieben von Artikeln verwendet werden.** Bei mehrdeutigen Befehlen wird nichts schiefgehen.

Die Funktion ist seit der veröffentlichten Version 0.5.2 verfügbar.

## Frühere Verbesserungen (0.5.1)

Diese Version behebt die gemeldeten Speicher- und Verschiebefehler der neuen Verwaltungsseite. Im Mittelpunkt steht die Bedienung am Handy während des Einkaufs:

- **Neue Listen tatsächlich in Alexa anlegen:** ShoppingRoute erstellt und bestätigt die Liste in Alexa, bevor sie verwendet wird. Eine ungültige neue Listenverknüpfung wird vor dem Speichern zurückgewiesen und beeinträchtigt keine funktionierenden Listen.
- **Artikel direkt hinzufügen:** Auf der Seite **Einkaufsliste** kannst du neue Artikel eintragen, auch wenn die Alexa-Liste noch leer ist.
- **Bis zum Ende und wieder zurückschieben:** Eigene Ablageflächen am Listenende, Touch-Griffe, korrigierte Einfügepositionen und leere Rückkehr-Märkte erleichtern das Verschieben. Mit **zusätzlichen Märkten als Ablageziel anzeigen** werden Zielmärkte eingeblendet.
- **Längere Vorgänge verstehen:** Ein gut lesbarer Hinweis erklärt sofort, dass Alexa gerade aktualisiert wird. Das endgültige Ergebnis wird gesondert abgefragt; Ein längerer Vorgang wird nicht mehr durch den bisherigen Oberflächen-Timeout als fehlgeschlagen angezeigt.
- **Änderungen bleiben erhalten:** Löschen, Umordnen und Auswahlen auf der Verwaltungsseite werden sofort gespeichert. Texteingaben bleiben bis zum Druck auf **Speichern** eines Entwurfs; **Hinzufügen** übernimmt einen neuen Eintrag. Gespeicherte Änderungen bleiben beim erneuten Öffnen erhalten.
- **Unterbrochene Speicheraktionen vermeiden:** Lokale Katalogänderungen benötigen keine unnötige Amazon-Abfrage mehr. Lerndaten werden ohne Adapter-Neustart gespeichert. Schnelle Änderungen werden nacheinander verarbeitet; Bei einem echten Speicherfehler bleiben die Eingaben für einen erneuten Versuch erhalten.
- **Artikel nach einer Alexa-Neunummerierung zurückschieben:** Geänderte Amazon-Artikel-IDs werden bei eindeutigem Artikelnamen sicher zugeordnet. Bei gleichnamigen Artikeln kommt es zu keiner Zuordnung.

Öffnet **ShoppingRoute** in der ioBroker-Seitenleiste auf dem Handy. Zum Ziehen verwenden Sie den Griff `⋮⋮`; Pfeiltasten und Marktauswahl stehen weiterhin zur Verfügung. Nach dem Update bitte die Verwaltungsseite einmal vollständig neu laden. Der Alexa-Schreibzugriff verwendet weiterhin die eingestellten Limits, Dry-Run und Ergebnisprüfungen.

Rückmeldungen zu 0.5.1 bitte im bestehenden [Tester-Thread](https://forum.iobroker.net/topic/85510/test-adapter-shoppingroute-v0.4.4) oder als [GitHub-Issue](https://github.com/RaviniZib/ioBroker.shoppingroute/issues) melden.

## Funktionen

- eigene **ShoppingRoute-Verwaltungsseite** in der ioBroker-Seitenleiste für Einkaufsliste, Artikel, Märkte, Produktgruppen, Laufwege, Listen und Prüfung

- Katalogänderungen werden zur Laufzeit gespeichert und erfordern keinen Adapter-Neustart

- Bestätigte Alexa-Listen und neue Einkaufsartikel direkt am Handy anlegen

- sofortiges Speichern von Strukturänderungen; Texteingaben über den Button **Speichern** übernehmen

- Marktnamen werden unabhängig von der Eingabe automatisch in **GROSSBUCHSTABEN** gespeichert; Alle Marktvergleiche werden konsistent mit normalisiert

- Schutz vor versehentlichem Zurücksetzen großer Katalogdaten durch Admin-/Update-Vorgänge

- Mehrere Alexa-Einkaufslisten mit eigenem Prioritätsmarkt

- globale, hörensbezogene und temporäre Marktpriorität

- Markt-Aliase und automatische Erkennung unbekannter Marktvarianten

- optionale, automatisch verwaltete Marktüberschriften wie `═════ ALDI ═════`

- optionale marktübergreifende Zusammenlegung anhand einer Mindestanzahl von Artikeln pro zusätzlichem Markt; Die expliziten Marktangaben bleiben unverändert

- frei pflegbare Produktgruppen und marktbezogene Laufwege

- Laufweg nach Tabellenreihenfolge; Reihenfolgen werden automatisch neu nummeriert

- Artikelstamm mit Aliasen, Produktgruppe, bevorzugtem Markt und verfügbaren Märkten

- verbesserter Mengenparser für Zahlen, Zahlwörter, Packungen, Kisten, halbes Kilo, `6x` usw.

- Duplikaterkennung beim Lernen unbekannter Produkte

- Prüfliste für unbekannte Artikel mit Übernehmen/Ändern/Ignorieren

- automatische oder manuelle Lernstrategie

- Intelligente Kategorie-Vorschläge aus Regeln und bereits bekannten Artikeln

- Alias-Vorschläge für erkannte Schreibvarianten

- Sortiervorschau für Alexa-Schreibzugriffe

- inkrementelle Präfixsortierung `00>` –`99>` mit Lückenerhalt und Suffix-Fallback

- direkte Amazon-Antworten plus ein abschließender Hörabruf als Bestätigung

- API-Schonmodus mit konfigurierbarem Schreibzugriffs-Limit

- lokale Einkaufsstatistik ohne Cloud-Telemetrie

- Konfigurations-Export/Import

- exportierbare/importierbare Marktprofile zum Teilen von Laufwegen

- Datenschutzfreundlicher Diagnose-/Feedbackbericht

- Alexa2/alexa-remote2-Diagnose der direkten Sitzung

- Trockenlauf für sichere Tests

## Dienstlogik

Bei der Marktzuordnung gilt:

1. ausdrücklich genannter Markt an beliebiger Stelle im Artikelnamen (`Milch REWE`, `REWE Milch`, `Milch vom REWE`); ohne fest vorgeschriebene Bindewörter
2. Artikel-Standardmarkt
3. r Prioritätsmarkt
4. Prioritätsmarkt der jeweiligen Alexa-Liste
5. globaler Tabellenmarkt
6. erster erlaubter Markt aus „Verfügbare Märkte“
7. Ausweichmarkt

### Intelligente Marktoptimierung – weniger Geschäfte, kürzere Einkaufswege

ShoppingRoute sortiert Artikel nicht nur nach Märkten und Laufwegen, sondern kann auch **unnötige zusätzliche Marktbesuche vermeiden** . Wird die konfigurierte Mindestanzahl an Artikeln für einen Markt unterschritten, prüft die optionale marktübergreifende Zusammenlegung, ob die betroffenen Artikel in ohnehin besuchten Märkten erhältlich sind. Dafür berücksichtigt ShoppingRoute ausschließlich die im Artikelstamm hinterlegten **alternativen verfügbaren Märkte** .

**Beispiel:**

| Markt | Artikel vor der Optimierung     |
| ----- | ------------------------------- |
| ALDI  | Milch, Butter, Brot, Eier, Käse |
| REWE  | Zucker                          |

Ist **ALDI für Zucker als verfügbarer Alternativmarkt** registriert und greift die konfigurierte Mindestartikel-Regel, kann ShoppingRoute Zucker dem ALDI-Einkauf zuordnen. Das Ergebnis: **6 Artikel bei ALDI, kein zusätzlicher REWE-Besuch nötig.**

Die Optimierung ist optional und abhängig von der eingestellten Mindestartikelzahl und den erlaubten Alternativmärkten. **Explizite Marktangaben** wie `Milch von LIDL` Oder `Eier bei ALDI` Bleiben Sie verbindlich und werden niemals automatisch in einen anderen Markt verschoben.

## Wichtige Datenpunkte

- `info.previewText` – lesbare Sortiervorschau
- `info.reviewQueue` – unbekannte Artikel
- `info.statistics` – lokale Einkaufsstatistik
- `info.traffic` – API-/Schreibzähler
- `info.sortTransaction` – lokales Wiederherstellungsjournal einer laufenden Sortierung; im Normalzustand `{}`
- `info.configExport` – Komplette Konfigurationssicherung
- `info.marketProfiles` – teilbare Marktprofile
- `info.versionInstalled` – installierte Adapterversion
- `info.feedbackReport` – bereinigter Diagnose-/Feedbackbericht ohne Einkaufsinhalte
- `control.temporaryPriorityMarket` – temporärer Markt für den aktuellen Einkauf
- `control.importConfigJson` – Konfiguration importieren
- `control.marketProfileImport` – Marktprofil implementiert

## Lizenz

ShoppingRoute wird unter der **[MIT-Lizenz](https://github.com/RaviniZib/ioBroker.shoppingroute/blob/main/LICENSE)** veröffentlicht. Frühere bereits veröffentlichte Versionen bleiben unter der jeweils gültigen Lizenz.

## Changelog

### 0.6.5 (27.12.2026)
- Amazon-Endprüfung bei eindeutig ersetzter Artikel-ID korrigiert. Sicherheitsstopps bei doppelten Namen, falschen Artikelwerten, fehlenden Einträgen und nicht bestätigten Löschungen bleiben erhalten. Drei Regressionstests ergänzt.
- Kompatible Abhängigkeiten aktualisiert: `@iobroker/testing` 6.3.6, `@iobroker/adapter-core` 3.5.0, `@iobroker/adapter-dev` 2.0.0, Vite 8.4.4 und `@module-federation/vite` 1.26.3.
- macOS-CI auf den offiziellen `macos-15-intel`-Runner umgestellt, weil GitHub-ARM-Runner teilweise vor Testbeginn abgebrochen wurden. Linux-, Windows- und Node.js-Tests bleiben vollständig erhalten.
- Kompatibles TypeScript 5.9.x beibehalten; TypeScript 7.1.2 widerspricht derzeit der Peer-Abhängigkeitsgrenze von `@typescript-eslint`.
- Einkaufslisten, Synchronisationsjournale und bestehende Sicherheitsstopps werden durch das Update weder gelöscht noch eigenmächtig reaktiviert.
- Transitive Abhängigkeiten aktualisiert: `npm audit --omit=dev` meldet keine Laufzeit-Schwachstellen mehr. Moderate Warnungen in den reinen Entwicklungswerkzeugen `mocha`/`glob`/`minimatch` bleiben bis zu einem kompatiblen Upstream-Fix; `@iobroker/testing` wird nicht zwangsweise zurückgestuft.

### 0.6.4 (06.12.2026)
- Wartungsversion: Vite auf 8.4.0 und `@module-federation/vite` auf 1.25.1 aktualisiert.
- `@iobroker/testing` auf 6.3.4 aktualisiert und den Test für die Repo-Checker-Metadaten angepasst (#99, #100). Node-22-Typdefinitionen auf 22.20.7 und die TypeScript-Basiskonfiguration auf 22.0.7 aktualisiert.
- Das Verhalten der Alexa- und Bring!-Einkaufslisten bleibt unverändert.

### 0.6.3 (20.11.2026)
- Einkaufslistenansicht gegen veraltete Browser-Entwürfe abgesichert: aktuelle Alexa-Artikel und erledigte Einträge werden korrekt angezeigt; gültige manuelle Verschiebungen bleiben erhalten (#90).
- Lesenden `help`-Befehl für Skripte und KI-Agenten mit Übersicht der unterstützten Nachrichten und Schreibkennzeichnung ergänzt (#93).
- Deutsche und englische Dokumentation aktualisiert; bestehende Schutzmechanismen und Zugriffslimits unverändert.

### 0.6.2 (13.11.2026)
- @iobroker/testing auf 6.3.2 aktualisiert (Repo-Checker-Warnung W0037, Issue #85).
- Bisher unveröffentlichte Repo-Checker-Korrekturen aus #86 übernommen: README-Changelog, veraltete Changelog-Dateien und zu viele Versionsmeldungen bereinigt.
- Zweisprachigen Hinweis zur eigenständigen, ungefähr 90-sekündigen Bring!-Cloud-Abfrage übernommen (#84).
- Bereits zusammengeführte Aktualisierungen auf Vite 8.3.5 und @module-federation/vite 1.23.7 enthalten (#87, #88).
- Versionsangaben im Laufzeitcode und in den Paketdateien abgeglichen; bewährte Alexa-/Bring!-Schutzmechanismen und Funktionen beibehalten.

### 0.6.1 (27.10.2026)

- **Bring! ↔ Alexa:** Bestätigte Schreibvorgänge einer offenen Transaktion werden auch dann anerkannt, wenn zwischenzeitlich andere Artikel erledigt oder hinzugefügt wurden. Anschließende Änderungen werden in einer neuen Transaktion sicher abgeglichen, ohne erledigte Artikel in Bring! wiederherzustellen.
- **Sicherheitslogik:** Nicht bestätigte Schreibvorgänge bleiben weiterhin gesperrt. Das Transaktionsjournal wird nicht blind zurückgesetzt.
- **Protokollierung:** Bei mehr als drei Minuten ausstehender Bestätigung wird einmalig eine Warnung, beim Timeout eine Fehlermeldung und nach erfolgreicher Wiederherstellung eine Entwarnung im normalen ioBroker-Log ausgegeben. Wiederholte Polls erzeugen keine Logflut.
- **Tests und Dokumentation:** Automatische Regressionstests für konkurrierende Erledigungen, vollständige Bestätigung und ausstehende Schreibvorgänge; deutsche und englische Anleitungen aktualisiert.
- **Geschwindigkeit:** Ereignisgesteuerte Aktualisierung nach Bring!- und Alexa-Statusänderungen, 30-Sekunden-Rückfallprüfung und verkürzte Bestätigungsprüfung. **Externe Grenze:** Der eigenständige Bring!-Adapter 1.9.1 fragt seine Cloud ungefähr alle **90 Sekunden** ab. **ShoppingRoute kann dieses Intervall nicht einstellen, verkürzen oder vorzeitig auslösen**; der schnelle ShoppingRoute-Abgleich beginnt erst nach dem aktualisierten Bring!-Datenpunkt.

### 0.6.0 (26.10.2026)

- Explizite Marktnamen werden als vollständige Begriffe an beliebiger Position im Artikel erkannt und haben stets Vorrang vor dem Standardmarkt; mehrdeutige Mehrfachnennungen werden nicht geraten.

- Manuelle Einkaufslisten-Verschiebungen sammeln und mit **Änderungen an Alexa übertragen** gemeinsam senden. Entwürfe bleiben bei Fehlern erhalten; der ganze Auftrag wird vor dem Schreiben geprüft.

- Optionale Bring!-Integration in vier Betriebsarten einschließlich einseitigem Import und bidirektionaler Synchronisierung.
- Sicherheit: Journal, Konflikt- und Duplikatprüfung, Dry-Run und begrenzte Schreibaktionen.
- Bring!-Laufwege als schreibgeschützte Ansicht für Nutzer ohne Alexa; Bring!-App kann einzelne Artikel nicht frei umsortieren.
- Adapter-Konfiguration in allen elf Admin-Sprachen, neue Regressionstests und aktualisierte deutsche/englische Dokumentation.

### 0.5.3 (2026-10-17)

- Deutsche und englische Befehle: W/C temporär, F/E dauerhaft, H/U hoch, R/D runter.
- D bedeutet nun Runter; F ersetzt das bisherige dauerhafte D.

### 0.5.2 (2026-10-17)

- Temporärer Marktwechsel über `NNWMARKT` direkt in der normalen Alexa-Handy-App.
- Mehrere Befehle pro Sortierlauf, eindeutige Tippfehlerkorrektur und Schutz vor ungültigen Artikelnummern.
- Dauerhafte Artikelzuordnungen, Lernfunktion und bisherige Sortierlogik bleiben erhalten.

### 0.5.1 (2026-10-07)
- Neue Listen werden in Alexa angelegt und vor dem Speichern ihrer Verknüpfung bestätigt; Einkaufsartikel können direkt hinzugefügt werden, auch in leeren Listen.
- Alexa-Verschiebungen zeigen sofort eine gut lesbare Rückmeldung. Die gewählte Position bleibt während des Wartens sichtbar; lange Vorgänge werden ohne den bisherigen Oberflächen-Timeout verfolgt.
- Ablageflächen am Listenende, Einfügepositionen, Touch-Ziehen und leere Rückkehr-Märkte in der Einkaufsliste korrigiert; Drag & Drop für Märkte, Produktgruppen und Laufwege wiederhergestellt.
- Löschen, Umordnen und Auswahlen auf der Verwaltungsseite werden sofort gespeichert. Texteingaben bleiben bis zum Speichern erhalten; schnelle Strukturänderungen werden ohne Wiederholungsschleife verarbeitet.
- Unnötige Amazon-Listenprüfungen bei lokalen Speicheraktionen entfernt. Lerndaten werden als Laufzeitdaten gespeichert und lösen keine Neustarts über das Instanzobjekt mehr aus.
- Eindeutig benannte Artikel werden nach geänderten Amazon-IDs sicher wiedererkannt. Mehrdeutige Zuordnungen bleiben gesperrt; Schutzmechanismen für Alexa-Schreibzugriffe bleiben erhalten.
- Deutsche und englische Einkaufslisten-Rückmeldungen, sprachabhängigen Hilfe-Button, Bedienungsanleitungen und beide READMEs aktualisiert.

### 0.5.0 (2026-10-05)
- Neue eigenständige ShoppingRoute-Verwaltungsseite in der ioBroker-Seitenleiste mit fester Kopfzeile sowie Einkaufsliste, Artikel-, Markt-, Produktgruppen-, Laufweg-, Listen- und Prüfverwaltung.
- Große Katalogdaten werden außerhalb der normalen Instanzkonfiguration als Laufzeitdaten gespeichert; Änderungen benötigen keinen Adapter-Neustart mehr.
- Schutzmechanismus und Regressionstests verhindern den in Issue #59 beobachteten Rückfall auf Paket-Standarddaten; zusätzlich auf einer realen ioBroker-Instanz geprüft.
- Marktnamen werden beim Anlegen, Umbenennen, Laden und Speichern immer in GROSSBUCHSTABEN normalisiert; Marktverweise werden konsistent mitgezogen.
- Überarbeitete Verwaltungsoberfläche mit festem Header, Logo und dezenter Block-/Zebra-Darstellung.

### 0.4.4 (2026-09-25)
- (RaviniZib) `No Market` als Standard-Ausweichmarkt für neue Konfigurationen, Backup-Seite in allen 11 Admin-Sprachen und sechs ungenutzte Übersetzungsschlüssel entfernt. Vorhandene Marktnamen, Laufwege und Produktdaten bleiben unverändert.

### 0.4.3 (2026-09-25)
- Alexa-Callback-Timeouts verwenden jetzt ioBroker-verwaltete Timer; hängende Aufrufe bleiben damit begrenzt, ohne nacktes Node.js-`setTimeout()` im Adapter-Quellcode.
- `common.news` wird auf die vom Repository-Builder unterstützten sieben Einträge begrenzt.

### 0.4.1 (2026-09-12)

- Prüft Einkaufslistenantworten vor Anzeige und Übernahme. Unvollständige Antworten zeigen einen Fehler und „Erneut laden“, statt mit einem `.map()`-Fehler abzustürzen.

- Ergänzt eine Löschtaste pro Einkaufsartikel. Die gewählte Amazon-ID und leere Marktüberschriften werden über die exklusive, protokollierte Verarbeitung mit direkter Schlussprüfung entfernt. Dry Run und Sicherheitsstopp sperren das Löschen.

- Verhindert doppelte Einkaufsartikel durch weitergereichte Drop-Ereignisse und überlappende Schreibläufe. Reserviert Bedienbefehle und Backend-Läufe synchron; Verschiebefehler bleiben nach dem Nachladen sichtbar.

- Korrigiert die Metadaten aus Checker-Issue #16: unveröffentlichte 0.3.8 aus `common.news` entfernt, öffentliche npm-Maintaineradresse bei Autor/Copyright ergänzt, MIT-Lizenz verlinkt und testing ^6.2.1 deklariert. Lokaler Checker ohne Fehler; Repository-Aufnahme über PR #6434 bleibt offen.

- Übernahme und Entfernen der Prüfzeile erfolgen gemeinsam im Admin-Entwurf. Dadurch bleibt keine übernommene Zeile bis zur Server-Aktualisierung sichtbar. Speichern sichert die Änderung, Verwerfen stellt den ursprünglichen Entwurf wieder her. Die gemeldeten Fehler wurden vom Benutzer als behoben bestätigt.
- Ersetzt das native Mehrfachauswahlfeld der Prüfliste durch einzeln anklickbare Markt-Kästchen mit sichtbarer Auswahl. In 0.4.1 enthalten; nicht in der veröffentlichten 0.4.0.

### 0.4.0 (2026-09-12)

**Korrektur der ursprünglichen Freigabeaussage:** Der vollständige Prüflistenablauf war nicht behoben. Übernommene Zeilen konnten im Admin-Entwurf sichtbar bleiben; die Marktauswahl verwendete weiterhin ein natives Mehrfachauswahlfeld. Die ursprüngliche Bezeichnung „End-to-End-Test“ war falsch: Geprüft wurden Editor-/Hilfsfunktionen und Serialisierung, keine vollständige Admin-Bedienung.

- Speichert die serverseitige Startbereinigung bereits übernommener Prüfeinträge auch ohne erneute Artikelübernahme.
- Normalisiert ältere Artikelmarkt-Strings beim Start zu Arrays und erhält Markt-Arrays in den Übernahmefunktionen.
- Die ergänzende lokale Oberflächenkorrektur steht unter „0.4.1“; sie gehört nicht zum veröffentlichten 0.4.0-Paket.

### 0.3.9 (2026-09-11)

- Ersetzt unvollständige 0.3.8-Zwischenstände, die möglicherweise direkt von GitHub installiert wurden, durch eine eindeutig neuere Version.
- Enthält die in PR #37 abschließend geprüfte Vereinheitlichung der Artikelmärkte, Prüflisten-Bereinigung, einspaltige Einkaufslistenansicht, strukturelle Header-Erkennung und Entfernung verwaister Marktüberschriften.
- Keine manuelle Konfigurationsmigration erforderlich; ältere Komma-/Semikolon-Marktwerte werden automatisch vereinheitlicht.

### 0.3.8 (2026-09-11)

- „Verfügbare Märkte“ wird einheitlich als Mehrfachauswahl gespeichert; ältere Komma-/Semikolon-Strings werden weiterhin gelesen und beim Start in Arrays überführt.
- Übernommene Prüflisteneinträge werden nach dem Speichern entfernt, nachdem der Artikelstamm aktualisiert wurde.
- Die aktuelle Einkaufsliste wird als übersichtliche einspaltige Folge von Marktabschnitten dargestellt.
- Formatierte Marktüberschriften werden anhand ihrer Struktur ausgefiltert, auch wenn der Marktname unbekannt oder vertippt ist (zum Beispiel `═════ DROGERIEMART ═════`).
- Marktüberschriften ohne zugehörige aktive Artikel werden beim nächsten Sortierlauf aus der Alexa-Einkaufsliste gelöscht.
- Prüfliste korrigiert: „Übernehmen“ aktualisiert Artikelstamm und sichtbaren Status jetzt sofort im selben Admin-Entwurf.
- Alte Marktüberschriften wie `— LIDL —` werden sicher als Überschriften erkannt und können nicht mehr als Artikel oder Prüflisteneintrag erscheinen.
- Verschachtelte interne Sortierpräfixe werden beim Parsen und in der Admin-Einkaufslistenanzeige rekursiv entfernt.
- Ansicht der aktuellen Einkaufsliste vereinfacht: leere Marktspalten bleiben verborgen; Drag&Drop, Pfeile und Marktauswahl bleiben parallel verfügbar.
- Aktuelle ioBroker-CI-/Checker-Anforderungen übernommen: testing-action-check v2, Node.js 26 in der Matrix, aktuelles @iobroker/testing und auf sieben Einträge begrenzte common.news-Historie.

### 0.3.7 (2026-09-11)

- Interaktive aktuelle Einkaufsliste im Admin ergänzt: Drag&Drop sowie touch-taugliche Pfeil- und Marktauswahl stehen parallel zur Verfügung.
- Manuelle Artikelpositionen und Marktverschiebungen werden lokal gespeichert und haben Vorrang vor der automatischen Sortierung, solange der aktive Listeneintrag existiert.
- Alexa-Schreibzugriffe erfolgen ausschließlich im Adapter; der Browser erhält keine Alexa-/Amazon-Zugangsdaten. Bei Fehlern wird die bestätigte Liste neu geladen.
- Responsive Admin-Darstellung für xs/sm verbessert und die empfohlene Tab-Breite der Responsive Design Initiative ergänzt.
- Prüflisteneinträge behalten nach normalem Speichern nun den idempotenten Status „Übernommen“, statt wieder auf „Offen“ zurückzufallen.

### 0.3.6 (2026-09-04)

- Vermeidbare Repository-Checker-Warnungen bereinigt.
- Den JSON-Config-i18n-Modus explizit gesetzt und alle bestehenden Übersetzungen in die Standard-Sprachdateistruktur verschoben.
- Veralteten Prepublish-Schutz entfernt und ältere Changelog-Einträge archiviert.
- Sortier- und Laufzeitverhalten wurden nicht geändert.

### 0.3.5 (2026-08-17)

- Verbleibende Repository-Re-Review-Bereinigung mit englischem Statistik-Fallback abgeschlossen.
- Release-Deploy auf denselben regulären und getesteten `npm run build`-Pfad vereinheitlicht.
- Veralteten `stable:build`-/Source-Map-Bereinigungspfad entfernt und die zugehörige Regression-Prüfung angepasst.
- Sortierverhalten und Adapterfunktionalität wurden nicht verändert.

### 0.3.4 (2026-08-14)

- Admin-8-Kompatibilität für alle benutzerdefinierten Admin-Komponenten ergänzt und die Admin-Mindestversion auf 8.0.0 gesetzt.
- Logging mit optionaler Sortier-Abschlussmeldung verbessert und Marktüberschriften deutlicher gestaltet (`═════ MARKT ═════`).
- Prüflisten-Funktion „Alle auf Übernehmen stellen“ repariert; fremde Alexa2-States werden nur noch bei bestätigten Werten verarbeitet.
- Veraltete Timing-/API-Konfigurationsoptionen und die interne npm-Versionsprüfung entfernt.
- Code-Obfuscation und überholte Paketvorbereitungswege entfernt.
- Repository-Review- und Kompatibilitätsbereinigung abgeschlossen, einschließlich englischer Runtime-Log-/State-Texte und begrenzter `maxWritesPerMinute`-Verarbeitung.

### 0.3.3 (2026-08-13)

- Neue direkte `00>`–`99>`-Präfixsortierung für Alexa-Listen in A–Z.
- Sehr schnelle inkrementelle Einfügungen in freie Nummernlücken; nur bei ausgeschöpfter Lücke wird das betroffene Suffix neu aufgebaut.
- Direkte Amazon-Antworten bestätigen jede Operation, anschließend verifiziert genau ein direkter Kontrollabruf das vollständige Listenergebnis.
- Verwaltete Alexa-Listen müssen in der Alexa-App auf **A–Z** gestellt sein.

### 0.3.2 (2026-08-11)

- Den bisherigen Puffer-/Marker-/`updatedDateTime`-Sortierer durch genau eine direkte `00>`–`99>`-Präfixarchitektur für Alexa-Listen in A–Z ersetzt.
- Neue Artikel werden mittig in freie Nummernlücken eingesetzt; reicht eine Lücke nicht, wird nur das kleinste notwendige Suffix seriell gelöscht und mit einem Batch neu erzeugt.
- Die Alexa2-Anmeldedaten werden lokal wiederverwendet, ohne Secrets zu loggen oder Alexa2-Itemstates zu beschreiben. Direkte Amazon-Antworten bestätigen jede Operation; genau ein direkter Listenabruf prüft anschließend den Gesamtlauf.
- Einfachen exklusiven Lebenszyklus `IDLE`/`COLLECTING`/`APPLYING` ergänzt: Ein neuer Artikel wartet höchstens fünf Sekunden, der zweite startet den gemeinsamen Lauf sofort.
- Die alte Marker-Transaktion wurde durch ein kompaktes persistentes Direkt-Apply-Journal und Sicherheitsstopp bei unvollständigem oder uneindeutigem Remote-Ergebnis ersetzt.

### 0.3.1 (2026-08-10)

- Neustartschleife im Prüflisten-Lernmodus korrigiert: identische Wiederholungsbeobachtungen schreiben `reviewItems` nicht mehr allein wegen eines neuen `lastSeen`-Zeitpunkts zurück.

### 0.3.0 (2026-08-10)

- Optionale Marktüberschriften ergänzt (jetziges Format: `═════ MARKT ═════`).
- Überschriften bleiben aktiv, solange mindestens ein echter Artikel des Marktes offen ist, und werden danach vollständig gelöscht statt unter erledigten Artikeln stehen zu bleiben.
- Marktübergreifende Zusammenlegung anhand einer konfigurierbaren Mindestanzahl ergänzt.
- Explizite Marktangaben bleiben von der Zusammenlegung ausnahmslos unberührt.
- Die damalige Header-Verwaltung nutzte Alexa2-Datenpunkte (`#New`, `#delete`). Ab 0.3.2 werden Header als normale präfixierte Items über die direkte, lokal authentifizierte Sitzung verwaltet.

Ältere Versionen: CHANGELOG_OLD.md.

Copyright (c) 2026 RaviniZib <zib@ravini.org>