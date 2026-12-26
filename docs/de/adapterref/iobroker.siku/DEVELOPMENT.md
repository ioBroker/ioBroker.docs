---
chapters: {"pages":{"en/adapterref/iobroker.siku/README.md":{"title":{"en":"ioBroker.siku"},"content":"en/adapterref/iobroker.siku/README.md"},"en/adapterref/iobroker.siku/DEVELOPMENT.md":{"title":{"en":"Development and dependency security"},"content":"en/adapterref/iobroker.siku/DEVELOPMENT.md"},"en/adapterref/iobroker.siku/RELEASING.md":{"title":{"en":"Releasing and official ioBroker inclusion"},"content":"en/adapterref/iobroker.siku/RELEASING.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.siku/DEVELOPMENT.md
title: Entwicklungs- und Abhängigkeitssicherheit
hash: qbwHcP9cmnbR35cd6YLg4MWeJ8hp8BRmPKd3Fai9N8k=
---
# Entwicklungs- und Abhängigkeitssicherheit

## Unterstützte Toolchain

Verwenden Sie einen aktuellen Patch von Node.js 22, 24 oder 26, wie in der CI (`@iobroker/testing` benötigt mindestens 22.19.0). Führen Sie `npm ci` aus und dann:

```sh
npm run build
npm run check
npm test
npm run lint
npm run coverage
npm run audit:dependencies
npm run test:integration
```

Der Integrationstest verwendet die offizielle `@iobroker/testing` Das Testsystem installiert einen isolierten Controller, startet den Adapter ohne konfigurierte Geräte und überprüft dessen Lebenszyklus. Es verwendet oder modifiziert keine bestehende ioBroker-Installation. Diese Tests erfordern npm-Netzwerkzugriff und werden unter Linux, macOS und Windows ausgeführt.

Für interaktive Admin- und Hardwaretests verwenden Sie eine separate ioBroker-Testinstallation, beispielsweise das [offizielle Docker-Image](https://github.com/buanet/ioBroker.docker) . Erstellen und packen Sie den Adapter mit `npm run build && npm pack` Installieren Sie dieses Paket in der Testumgebung und laden Sie die zugehörigen Admin-Dateien mit den üblichen ioBroker-Tools hoch. Verwenden Sie eine Produktionsumgebung nicht als uneingeschränkte Entwicklungsumgebung. Die UDP-Broadcast-Erkennung benötigt Zugriff auf das Gerätenetzwerk; das NAT-Netzwerk von Docker Desktop leitet Broadcast-Pakete aus dem lokalen Netzwerk nicht automatisch weiter.

## Warum die alte Abhängigkeit vom Entwicklungsserver entfernt wurde

`@iobroker/dev-server@0.8.0` installiert sich immer noch `bs-html-injector`, `request`, ein altes `jsdom`, Und `xmldom` Der veraltete HTML-Hot-Reload-Stack bietet kein unterstütztes Update, das alle gemeldeten Sicherheitsprobleme behebt. Dieser Adapter verwendet eine JSON-Konfiguration und benötigt weder HTML-Injection für Builds, Tests noch den laufenden Betrieb des Adapters.

Die Abhängigkeit und `npm run dev-server` Einstiegspunkte werden bewusst entfernt, anstatt sie in eine globale Installation zu verschieben, um ein sauberes Audit zu gewährleisten. Dies bedeutet, dass die interaktive Hot-Reload-Funktion des alten Entwicklungsservers in diesem Repository nicht mehr verfügbar ist. Verwenden Sie Integrationstests für automatisierte Prüfungen und eine separate Testinstallation für interaktive Prüfungen. `.dev-server` Daten werden weder gelöscht noch migriert; beenden Sie alle alten Entwicklungsserverprozesse und verwenden Sie diese veraltete Umgebung nicht weiter. Die Repository-Prüfung untersucht keine alten Profile, globalen Tools, den separat installierten Integrationscontroller oder Docker-Images.

`@iobroker/adapter-dev` 2 hat sein standardmäßiges JavaScript-Ausgabeziel geändert. Die explizite Einstellung `node12` in `.buildconfig.json` bewahrt die zuvor generierten `build/`-Dateien Byte für Byte. Sie ändert nicht die unterstützte Laufzeitumgebung (Node.js 22 oder neuer). Ändern Sie dieses Ziel separat, wenn Sie die versionierten Dateien bewusst neu generieren.

## Bereichsbezogene, auf Kompatibilität getestete Überschreibungen

`@iobroker/testing` 6.3.6 unterstützt den aktuellen Controller und hängt nicht mehr von `@alcalzone/esbuild-register` ab. Der alte npm-Alias wurde entfernt. Paket-Tests verhindern seine Wiedereinführung und kompilieren eine TypeScript-Fixture mit dem tatsächlich von `@iobroker/adapter-dev` aufgelösten `esbuild`, und führen das Ergebnis anschließend in einem Child-Prozess aus.

Mocha 12 und NYC 18 fordern weiterhin `glob` 13 an, und Mocha sowie NYC's `test-exclude` 8 fordern `minimatch` 10 an. Nur diese Test- und Coverage-Werkzeuge verwenden Overrides für `glob` 15 und `minimatch` 11. Prüfen Sie nach Updates `npm ls --all`, `npm test` und `npm run coverage`: Testerkennung und Coverage-Ausschlüsse müssen weiterhin funktionieren. Entfernen Sie jeden Override, sobald der jeweilige Verbraucher die neueren Versionen unterstützt.

New Yorks `istanbul-lib-processinfo` wurde auf die Upstream-Korrektur (3.0.1) aktualisiert, die Folgendes verwendet: `node:crypto` anstelle des alten `uuid` Abhängigkeit. Eine UUID-Überschreibung ist nicht erforderlich. Die Pakettests prüfen die tatsächliche Erstellung der Prozess-ID; der Befehl „coverage“ prüft den vollständigen NYC-Pfad.

Halten Sie Overrides auf die betroffenen Verbraucher beschränkt. `npm audit fix --force`, globale Overrides und `--legacy-peer-deps` sind nicht Teil des Update-Workflows.

## ESLint- und TypeScript-Upgrades

Die Sperrdatei enthält die neuesten kompatiblen Versionen von ESLint 9 und typescript-eslint 8. TypeScript 6.0.3 wird weiterhin unterstützt: typescript-eslint unterstützt derzeit[`>=4.8.4 <6.1.0`](https://typescript-eslint.io/users/dependency-versions/) Nicht TypeScript 7. ESLint 10 allein ändert daran nichts, und das von der gemeinsamen Konfiguration von ioBroker verwendete React-Plugin benötigt weiterhin ESLint 9 oder älter. Überprüfen Sie den gesamten Stack erneut, bevor Sie ein größeres Upgrade von TypeScript oder ESLint durchführen.

Der Test- und Freigabe-Workflow läuft `audit:dependencies` als Schutzmechanismus, der Entwicklungsabhängigkeiten und geringfügige Sicherheitslücken berücksichtigt. Ein Audit ohne Sicherheitslücken stellt eine Momentaufnahme bekannter npm-Warnungen dar und ist keine allgemeine Sicherheitsgarantie.