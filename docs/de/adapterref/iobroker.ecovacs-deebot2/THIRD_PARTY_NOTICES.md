---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md
title: Urheberrecht, Lizenzierung und Danksagungen an vorgelagerte Projekte
hash: lk9k52/MxsnwM5HYn23bZg1zgQ0lj4Yx8UuYvGx/L6Q=
---
# Urheberrecht, Lizenzierung und Hinweise zu vorgelagerten Komponenten

## Dieses Projekt

ioBroker.ecovacs-deebot2: Copyright (c) 2026 Thomas H. (GitHub: helfi9999).
Das Projekt wird unter der GNU General Public License Version 3 ausschließlich (SPDX: GPL-3.0-only) verbreitet. Der vollständige Text befindet sich in LICENSE. Dies gilt für die Implementierung dieses Projekts und das eigens erstellte geometrische Roboter-Icon; es ersetzt nicht die ursprünglichen Hinweise oder Lizenzen von Drittkomponenten.

Vor der öffentlichen Veröffentlichung waren die lokalen Entwicklungsversionen unter der MIT-Lizenz gekennzeichnet. Der ursprüngliche Hinweis für diesen Entwicklungscode wird in licenses/PROJECT-MIT-before-publication.txt aufbewahrt. Diese Vorbereitung der Veröffentlichung widerruft keine Nutzungsrechte, die für frühere Kopien bereits gewährt wurden.

## ioBroker.ecovacs-map

Quelle: <https://github.com/helfi9999/ioBroker.ecovacs-map>
Geprüfte lokale Version: 0.8.0.
Copyright (c) 2026 Helfi9999 <helfi9999@gmail.com>.
Ursprüngliche Lizenz: MIT; der vollständige Hinweis wird in licenses/ioBroker.ecovacs-map-MIT.txt aufbewahrt.

Der neue Adapter übernimmt die Kartenfunktionen aus diesem früheren Projekt. Der Vergleich ergab gemeinsam genutzte Codeabschnitte in src/map/SvgRenderer.ts und src/ioBroker/StateProjector.ts. Bei der Weitergabe ist der ursprüngliche MIT-Hinweis für diese Teile zusammen mit den GPL-Bedingungen dieses Projekts beizubehalten.

## IoBroker.ecovacs-deebot

Quelle: <https://github.com/mrbungle64/ioBroker.ecovacs-deebot>
Geprüfte lokale Version: 1.4.16-alpha.7.
Copyright (c) 2024 Sascha Hölzel <mrb1232@posteo.de>.
Ursprüngliche Lizenz: MIT; der vollständige Hinweis wird in licenses/ioBroker.ecovacs-deebot-MIT.txt aufbewahrt.

Dieser Adapter wurde als Referenz für die Geräteunterstützung und Funktionalität herangezogen. Der automatisierte Vergleich ergab kein direktes Kopieren von Quellcode. Sein MIT-Hinweis wird vorsorglich für alle übernommenen Teile beibehalten; damit wird weder eine Urheberschaft am Code beansprucht noch behauptet, dass seine vollständige Implementierung enthalten ist. Sein Icon ist in diesem Projekt weder enthalten noch referenziert.

## ecovacs-deebot.js-Bibliothek

Quelle: <https://github.com/mrbungle64/ecovacs-deebot.js>
Enthaltene Quellbasis: ecovacs-deebot 0.9.6-beta.12 (lokal verändert).
Copyright (c) 2025 Sascha Hölzel <mrb1232@posteo.de>, wie in der README dieser Version angegeben. Die Paketmetadaten nennen GPL-3.0; LICENSE.txt enthält GPLv3.

Der Adapter enthält die benötigten Bibliotheksquellen unter vendor/ecovacs-deebot, einschließlich der älteren Protokolle und des Gerätekatalogs. Der ursprüngliche GPL-Text und die Hinweise bleiben erhalten; dieses Projekt lizenziert sie nicht als MIT neu. Die geänderten Imports, Abhängigkeitsmetadaten und der deaktivierte, nicht genutzte Raster-Renderer sind in vendor/README.md und vendor/PROVENANCE.json dokumentiert.
Die Protokollforschung wird upstream wpietri zugeschrieben:
<https://github.com/wpietri/sucks/blob/master/protocol.md>.

Andere npm-Abhängigkeiten behalten ihre eigenen Lizenzen und Hinweise in ihren Paketen. Diese Datei ist ein gezielter Herkunftsnachweis und keine Bestätigung für alle transitiven Abhängigkeiten oder Rechte an cloudbasierten Inhalten.

## Enthaltener XMPP-Quellcode und HTTP-Ersatz

simple-xmpp 2.3.1 ist unter vendor/simple-xmpp enthalten, mit seinem MIT-Hinweis: Copyright (c) 2011 Arunoda Susiripala. Die deklarierte Quelle ist: <https://github.com/arunoda/node-simple-xmpp>.

node-xmpp-client 3.2.0 ist unter vendor/node-xmpp-client enthalten. Das Upstream-Paket deklariert MIT; das Archiv enthält keinen eigenständigen Copyright-Hinweis. Die ursprünglichen Metadaten und Quellhinweise bleiben erhalten, und die deklarierten MIT-Bedingungen sind in vendor/node-xmpp-client/LICENSE wiedergegeben. Das deklarierte Upstream-Repository ist: <https://github.com/node-xmpp/node-xmpp>.

Der Client verwendet @cypress/request 4.0.1 (Apache-2.0), den gepflegten request-Fork, der per npm mit seinen eigenen ursprünglichen Hinweisen installiert wird. Quelle: <https://github.com/cypress-io/request>. Er ersetzt das nicht mehr unterstützte request-Paket in der BOSH-Implementierung dieses Adapters. Diese Änderungen sind lokale Anpassungen durch dieses Projekt und keine von den ursprünglichen Maintainern autorisierten Veröffentlichungen.

## Verfügbarkeit des Quellcodes und Assets

Das npm-Paket enthält die TypeScript-Quellen unter src, die kompilierte Laufzeitumgebung unter build/src, die vendorisierten Bibliotheken, Lizenzhinweise und die Dokumentation. Entwicklungstests und kompilierte Testdateien sind nicht im npm-Paket enthalten. Das Repository und das Quellcode-Archiv enthalten außerdem package-lock.json; der Build erfolgt aus dem vollständigen Repository mit npm ci gefolgt von npm run build. Der vorbereitete öffentliche Quellcode-Speicherort ist <https://github.com/helfi9999/ioBroker.ecovacs-deebot2>. Veröffentlichen Sie keine reinen Binärbuilds ohne den entsprechenden Quellcode und die nach GPLv3 erforderlichen Build-Anweisungen.

admin/ecovacs-deebot2.png wurde für dieses Projekt mit einfachen geometrischen Formen gezeichnet. Es verwendet weder ein Ecovacs-Logo noch das ursprüngliche Adapter-Icon. Von der Ecovacs-Cloud bereitgestellte Roboterbilder bleiben externe Inhalte des Herstellers und sind keine von diesem Projekt lizenzierten Assets. Dies ist ein unabhängiges Community-Projekt und impliziert keine Billigung durch Ecovacs oder die Upstream-Maintainer.