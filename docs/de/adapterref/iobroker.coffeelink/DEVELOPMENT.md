---
chapters: {"pages":{"en/adapterref/iobroker.coffeelink/README.md":{"title":{"en":"ioBroker.coffeelink"},"content":"en/adapterref/iobroker.coffeelink/README.md"},"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.coffeelink/DEVELOPMENT.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.coffeelink/DEVELOPMENT.md
title: Entwicklung
hash: lSBUtV9/CmWwvHBxgcgBbqCIqgOFbr9hfuh3w4/8A3I=
---
# Entwicklung

Node.js 22.19 oder neuer ist erforderlich.

```sh
npm ci
npm run lint
npm run check
npm run test:package
npm run test:integration
```

Dieser Adapter führt einfaches JavaScript und JSON-Konfiguration direkt aus; es ist weder eine Kompilierung noch ein Frontend-Build erforderlich.

Fügen Sie für zukünftige Releases einen `### **WORK IN PROGRESS**`-Changelog-Abschnitt mit den tatsächlichen Änderungen hinzu, committen Sie diese und verwenden Sie `npm run release patch`. Das Release-Tooling aktualisiert Paketversionen und Release-Notes gemeinsam. Versions-Tags starten die Testmatrix und nach deren erfolgreichem Durchlauf die offizielle ioBroker-Deploy-Action. Für npm Trusted Publishing muss ein Publisher für den GitHub-Benutzer `chrvidal`, das Repository `ioBroker.coffeelink` und den Workflow `test-and-release.yml` (ohne Environment) konfiguriert sein. Die erste npm-Version muss interaktiv veröffentlicht werden, bevor Sie diesen Publisher konfigurieren.

Die LAN-Implementierung verwendet die [PrimaDonna-Soul-Protokollhinweise](https://github.com/Styx85/cremaevolution-ha/blob/main/docs/ecam-lan-protocol.md) und die [Statistikreferenzen von aioecam](https://github.com/Styx85/aioecam/blob/60c980f4584ec4085c185977d74f986ea7f08c41/src/aioecam/ecam/statistics.py).