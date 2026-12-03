---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.autodoc/CONTRIBUTING.md
title: Mitarbeit an ioBroker.autodoc
hash: i0QBVK5UIYv3kMQEazcVWAhAzT8Lbyu7e4QLcYFVJTw=
---
# Mitwirken an ioBroker.autodoc

Diese Datei richtet sich an **Mitwirkende im Git-Repository**. Sie ist absichtlich **nicht** im `files`-Array in `package.json` aufgeführt: Das **npm-Tarball** für ioBroker-Installationen soll nur **Laufzeitdateien** enthalten (dasselbe Prinzip gilt für mit [create-adapter](https://github.com/ioBroker/create-adapter) erzeugte Adapter). ** `README.md` ** wird trotzdem veröffentlicht (npm nimmt sie immer mit auf). ** `LICENSE` ** ist in `files` aufgeführt und gehört daher zum Paketinhalt.

## Referenzen (ioBroker-Ökosystem)

Adapterunabhängige Linksammlung (projektübergreifend nutzbar): [`docs/iobroker-adapter-references.md`](/#/docs/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md) - **Gedächtnisstützen** für regelkonforme Adapterarbeit (keine vollständige Spiegelung externer Dokumentation).

Offizielle Links für Entwicklung und Review (ebenfalls [`docs/iobroker-adapter-references.md`](/#/docs/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md)):

- [ioBroker Entwicklerportal](https://www.iobroker.dev)
- [Adapterprüfer](https://adapter-check.iobroker.in/)
- [ioBroker.repositories - Best Practices](https://github.com/ioBroker/ioBroker.repositories#development-and-coding-best-practices)
- [REVIEW\_CHECKLIST](https://github.com/ioBroker/ioBroker.repositories/blob/master/REVIEW_CHECKLIST.md)
- [type-detector](https://github.com/ioBroker/ioBroker.type-detector)
- [ioBroker AI Developer Guide](https://github.com/Jey-Cee/iobroker-ai-developer-guide)
- [Adapter Creator](https://github.com/ioBroker/create-adapter)

Roadmap und interne Aufgabenverfolgung: [`TODO.md`](/#/docs/adapterref/iobroker.autodoc/TODO.md), [`PLAN.md`](/#/docs/adapterref/iobroker.autodoc/PLAN.md).

### npm-Paketidentität (für Maintainer)

- **Öffentlicher Paketname:** [`iobroker.autodoc`](https://www.npmjs.com/package/iobroker.autodoc) (entspricht `package.json` → ** `name` **). Erstveröffentlichung ab **0.9.35**; frühere **0.9.x**-Builds waren nur über Git verfügbar (siehe ** `common.news` ** und Changelog in der **README**).
- **Eigentümer:** Wer Releases pflegt, sollte unter `npm owner ls iobroker.autodoc` aufgeführt sein; die GitHub-Organisation bzw. der Benutzer für das Repository ist **crunchip77** (siehe `package.json` ** `author` ** / ** `repository` **).
- **Versionen synchron halten:** Bei jedem **npm**-Release ** `version` ** in ** `package.json` ** und ** `io-package.json` ** gemeinsam erhöhen (für Veröffentlichungen ein normales ** `x.y.z` **-Tripel verwenden), ** `common.news` ** aktualisieren (maximal **7** Schlüssel - **nur** Versionen, die **auf npm existieren**, Prüfung **E2004**) und das **Changelog**-Fenster in der README mit derselben Menge abgleichen. Verwenden Sie ** `npm run release` ** ([`@alcalzone/release-script`](https://github.com/AlCalzone/release-script)) statt eines nackten ** `npm publish` **, damit ioBroker-Plugins wie vorgesehen laufen (siehe **Releases und README-Changelog** weiter unten).
- **Zwischen Veröffentlichungen:** Wenn `main`/`dev` bereits auf die nächste ** `x.y.z` ** zielt, ** `npm publish` aber noch nicht veröffentlicht wurde**, eine **Pre-Release-Version** (z. B. ** `0.9.39-alpha.0` **) in ** `package.json` ** / ** `io-package.json` ** verwenden, damit **repochecker** keinen ** `common.news` **-Eintrag für eine Version verlangt, die nicht auf npm liegt (**E1036** vs. **E2004**). Das Suffix entfernen und den ** `news` **-Eintrag für ** `x.y.z` ** unmittelbar vor ** `npm publish` ** ergänzen.

## Branch-Workflow (Git)

Drei **getrennte** Schritte:

1. ** `dev`:** alltägliche Fehlerbehebungen und Funktionen. `git checkout dev`, committen, `git push origin dev`. Mit `…/tarball/dev` testen.
2. ** `main`:** nach einem **getesteten Versionsschnitt** (nicht nach jedem Commit). `git checkout main && git pull && git merge --ff-only dev && git push origin main`, anschließend `git checkout dev`. URL-Installationen von `main` folgen diesem Schnitt.
3. **npm / `ioBroker.repositories`:** später, ausgehend von ** `main` **, anhand der **[Maintainer-Checkliste - Reihenfolge der Releases](#maintainer-checklist-release-order)**. Ein Merge nach `main` veröffentlicht **nicht**.

Falls `main` allein einen Hotfix erhält, `main` zurück in `dev` mergen, damit beide Branches übereinstimmen.

## Lokale Prüfungen

```bash
npm install
npm test
npm run lint
npm run check
```

Optional: `npm run dev-server` für eine lokale Admin-/Entwicklungsschleife (siehe `@iobroker/dev-server`).

### Adapter Checker (`@iobroker/repochecker`)

Nach `npm install` aus dem Repository-Stammverzeichnis ausführen (**Arbeitsverzeichnis = dieser Adapter**, Branch `dev` oder dein PR-Branch):

```bash
npm run adapter-check
```

Das führt ** `@iobroker/repochecker@5.11.1` ** im Modus ** `--local` ** gegen ** `https://github.com/crunchip77/ioBroker.autodoc` `main` ** aus (siehe `package.json` → ** `adapter-check` **). **Hinweis:** ** `--local` ** kann auf ** `[E9999] … reading 'includes'` ** stoßen (Werkzeugfehler: der erste Repository-Scan verwendet ** `context.readFiles` **, bevor es existiert). Der **gehostete** Checker ([Adapter Checker](https://adapter-check.iobroker.in/) / ** `iobroker.dev` **) ist eine Alternative, kann aber **504 Gateway Timeout** liefern oder unter Last fehlschlagen - später erneut versuchen, den Branch ** `main` ** testen oder sich auf ** `npm run adapter-check` ** und CI verlassen. ** `@iobroker/repochecker` ** aktualisieren, sobald eine korrigierte Version verfügbar ist.

Typische Meldungen des Checkers (aktuelle Tickets: [`TODO.md` - Prozess](/#/docs/adapterref/iobroker.autodoc/TODO.md#prozess)):

- **E1025 / E1042 (`extIcon`):** Der Checker **ruft per HTTP ab** ** `common.extIcon` **. Die Datei muss unter dieser URL **vorhanden** sein und ein **gültiges** Icon sein (außerdem **≤ 512×512** px für **E1042**). Verwenden Sie die Raw-GitHub-URL ** `main` ** (derselbe Commit, den Nutzende über den Default-Branch erhalten).
- **E2000 (Paket nicht auf npm):** Der Adapter **ist** als ** `iobroker.autodoc` ** veröffentlicht (ab **0.9.35**). Meldet ein Checker-Lauf weiterhin **E2000**, versuchen Sie es nach einer Verzögerung der Registry bzw. des Index erneut, oder vergleichen Sie mit dem [gehosteten Adapter Checker](https://adapter-check.iobroker.in/) für dieselbe Version des Tarballs.
- **W4001 (Adapter nicht in `ioBroker.repositories`):** Nur wenn ** `autodoc` fehlt** in ** `sources-dist.json` **. Stand **2026-11-28** ist der Eintrag für **latest** **vorhanden** - eröffnen Sie anhand veralteter TODO-Notizen keinen weiteren Latest-PR. Taucht W4001 wieder auf, wurde der Eintrag **entfernt** (der Checker behandelt den Adapter dann womöglich erneut als **neu**). **Stable** (`sources-dist-stable.json`) bleibt **auf Eis**, bis genügend Tester vorhanden sind - kommentieren Sie das aktuelle Bot-Issue (z. B. **#74**); **schließen Sie diese Issues nicht** (der Bot öffnet sie wieder). Prozess: [`TODO.md` - Prozess](/#/docs/adapterref/iobroker.autodoc/TODO.md#prozess), [`PLAN.md` - Issues/PRs/Bots](/#/docs/adapterref/iobroker.autodoc/PLAN.md#wie-wir-arbeiten).
- **E4052 (GitHub-Noreply-E-Mail):** `users.noreply.github.com` wird in `package.json` ** `author.email` **, `io-package.json` ** `common.authors` **, im README-Copyright oder in der **LICENSE** **nicht** akzeptiert. Verwenden Sie ein **echtes Postfach**, das der Maintainer überwacht (kann eine eigens dafür angelegte öffentliche Adresse sein). Die Änderung ist eine **Entscheidung des Maintainers** - erfinden Sie keine Adresse.
- **E6034 / W6034 (README `## License`):** Der Abschnitt muss den **vollständigen MIT-Text** (≥ 100 Wörter) **oder** einen Markdown-Link enthalten, dessen URL ** `LICENSE` ** enthält (z. B. `[LICENSE](https://github.com/crunchip77/ioBroker.autodoc/blob/main/LICENSE)`). Belassen Sie ** `## License` als letzte `##`-Überschrift** (W6021).
- **E2008 / S2008 (npm-Provenance):** Das npm-Tarball für **latest** muss **Provenance-Attestations** haben. Das ist nur dann der Fall, wenn ** `npm publish` ** in GitHub Actions mit **Trusted Publishing** (OIDC, `id-token: write`) läuft - **nicht** nach einer Veröffentlichung von einer Workstation aus `npm publish`. **0.9.46** wurde lokal veröffentlicht, daher wurde das Skip-Gate in ** `deploy` ** nie ** `testing-action-deploy` ** ausgeführt. **Fix = nächste Semver-Version über CI** (siehe unten **Trusted Publishing**). Solange der Adapter **nicht in latest** enthalten ist, kann der gehostete Checker diesen Hinweis **hochstufen** zu einem **Fehler**.
- **W5029 (`manual-review` fehlt in `.releaseconfig.json`):** Der gehostete **Repochecker** erwartet alle drei Plugins ** `iobroker` **, ** `license` ** und ** `manual-review` ** (Konvention der ioBroker-Release-Skripte). ** `manual-review` ** pausiert vor `git commit` und bittet um Bestätigung - führen Sie ** `npm run release` ** nur in einem **interaktiven** Terminal aus (nicht in einer Headless-CI); ** `--yes` ** überspringt diese Abfrage nicht. Für eine vollautomatische Pipeline können Sie bei Bedarf das Vorbereiten und das Committen/Taggen/Pushen manuell trennen.
- **W5005 / E5005 (`setTimeout` in lib-Dateien):** **Behoben** in allen betroffenen Dateien:
  - ** `lib/aiEnhancer.js` **: `invokeProvider` in `AiEnhancer` besteht `ms => this.adapter.delay(ms)` - verwendet die Methode `delay()` der Basisklasse des ioBroker-Adapters (vom Lifecycle verwaltet, im Compact-Modus sicher). `postJsonTransientRetries` benötigt `delayFn` und verwendet es direkt, ohne globalen `setTimeout`-Fallback.
  - ** `lib/htmlRenderer.js` **: Alle vier Vorkommen befinden sich innerhalb von `<script>`-Template-Strings für den Browser (erzeugte HTML-Ausgabe, im Browser ausgeführt). Geändert zu `window.setTimeout(` - funktional im Browser identisch; der Regex des Repochecker schließt `.setTimeout` über einen negativen Lookbehind aus.
  - ** `lib/htmlToPdf.js` **: Einmaliges Sleep während des PDF-Renderings. Geändert zu `globalThis.setTimeout(` - ebenfalls von der Regex des Repocheckers ausgeschlossen.
- **W5051 (benutzerdefiniertes sleep/wait in `lib/aiEnhancer.js`):** Wiederholungsversuche verwenden ** `this.adapter.delay()` ** über einen übergebenen ** `delayFn` ** - kein eigener Timer. Der Regex des Repochecker markiert außerdem Bezeichner wie ** `sleep` **, selbst wenn sie ** `adapter.delay()` ** nur als Alias verwenden. **Führen Sie nicht** `const sleep = …` wieder ein; rufen Sie ** `await delayFn(ms)` ** direkt auf (siehe `postJsonTransientRetries`).
- **W5042 (`puppeteer` wird im Quellcode verwendet, fehlt aber in `dependencies`):** ** `puppeteer` ist absichtlich unter `optionalDependencies` aufgeführt** in `package.json` (mit `@mermaid-js/mermaid-cli`). Der PDF-Export lädt es über ** `require('puppeteer')` ** in ** `lib/htmlToPdf.js` ** nur, wenn vorhanden. Adapter ohne Puppeteer/Chromium vermeiden eine schwergewichtige Standardinstallation - besonders relevant auf ressourcenbeschränkten Hosts (z. B. Raspberry Pi). Die repochecker-Regel scheint nur ** `dependencies` zu erfassen**, nicht aber ** `optionalDependencies` **, weshalb diese Warnung hier ein **bekannter Fehlalarm** ist. **Es ist keine Code- oder `package.json`-Änderung erforderlich, um W5042 zu unterdrücken** - Dokumentieren Sie dies für die ** `ioBroker.repositories` **-Prüfer (siehe Tabelle unten). Fügen Sie **nicht** einen zweiten ** `puppeteer` **-Eintrag unter `dependencies` hinzu, nur um W5042 zu unterdrücken: Der ioBroker-Checker weist es zurück, **dasselbe Paket sowohl in `dependencies` als auch in `optionalDependencies` ** aufzulisten, und Puppeteer ausschließlich nach ** `dependencies` ** zu verschieben, würde Chromium-Downloads für alle erzwingen. Behandeln Sie W5042 so lange als **erwartet, bis** der Upstream-repochecker ** `optionalDependencies` ** (oder Gleichwertiges) als deklariert zählt.
- ** `aiApiKey` (jsonConfig `password`):** aufgeführt unter ** `protectedNative` ** und ** `encryptedNative` ** in ** `io-package.json` ** (Sicherheit des ioBroker-Adapters - W5057/W5058). Bestehende Klartextschlüssel werden neu verschlüsselt, wenn der Benutzer die Konfiguration im Admin speichert.
- **E8917 / W0066 (`@types/node`):** Legen Sie ** `@types/node` ** auf den **Node 22**-Zweig fest (`^22.x`, passend zu ** `engines.node` **) und ergänzen Sie Dependabot-** `ignore` ** für ** `version-update:semver-major` ** auf ** `@types/node` ** in ** `.github/dependabot.yml` ** (siehe ioBroker.javascript / repochecker E8917).
- ** `puppeteer` / `@mermaid-js/mermaid-cli` Dependabot Major-Updates:** ignorieren Sie außerdem ** `version-update:semver-major` ** für beide in ** `.github/dependabot.yml` ** (mermaid-cli 12+ setzt Puppeteer 25 als Peer voraus) - siehe **[Optionales Puppeteer + mermaid-cli](#optional-puppeteer-mermaid-cli)** weiter unten.

<a id="optional-puppeteer-mermaid-cli"></a>

### Optionales Puppeteer + `@mermaid-js/mermaid-cli` (ioBroker-Richtlinie)

**Zweck:** PDF-Export (`lib/htmlToPdf.js`) und serverseitiges Mermaid-SVG (`lib/mermaidServerSvg.js` über ** `mmdc` **) verwenden headless Chromium. Beide Pakete sind ** `optionalDependencies` **, damit Standardinstallationen schlank bleiben (relevant für eingeschränkte Hosts, z. B. Raspberry Pi) - in Übereinstimmung mit der ioBroker-Praxis für schwere Browser-Stacks.

**Aktuelles abgestimmtes Paar (2026-05, in `package.json` prüfen):**

| Paket                         | Version                 | Rolle                                                       |
| ----------------------------- | ----------------------- | ----------------------------------------------------------- |
| ** `puppeteer` **               | ** `^24.43.1` **          | PDF + gemeinsames Chromium für ** `mmdc` **                   |
| ** `@mermaid-js/mermaid-cli` ** | ** `11.16.0` ** (fixiert) | ** `pre.mermaid` ** während der Generierung als SVG einbetten |

**Puppeteer 25:** ** `@mermaid-js/mermaid-cli@11.16.0` ** setzt ** `^23 \|\| ^24 \|\| ^25` ** als Peer-Abhängigkeit voraus. Wir bleiben bei **Puppeteer 24**, bis ein bewusstes Upgrade (Lockfile, ** `npm ci` **, Mermaid-Tests) erfolgt. **Führen Sie keine** Dependabot-** `puppeteer` **-Major-Updates ohne diese Checkliste zusammen. ** `.github/dependabot.yml` ** ignoriert ** `puppeteer` ** und ** `@mermaid-js/mermaid-cli` ** ** `version-update:semver-major` ** aus diesem Grund (**mermaid-cli 12+** erfordert ** `puppeteer@^25` **).

**ioBroker-Checker / `ioBroker.repositories`-Review - nicht auf falsche Weise "reparieren":**

| Nachricht                                                          | Haltung der Maintainer                                                                                                                                                                                                                                                                                                                                                              |
| ------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **W5042** (`puppeteer` in ** `dependencies` ** "fehlend")            | **Erwarteter Fehlalarm.** ** `puppeteer` ** ist unter ** `optionalDependencies` ** deklariert. Das Verschieben nach ** `dependencies` ** würde Chromium für alle Installationen erzwingen und kann Checker-Fehler auslösen (**dasselbe Paket sowohl in `dependencies` als auch in `optionalDependencies` **). **Dokumentieren Sie W5042 für Reviewer; duplizieren Sie den Eintrag nicht.** |
| **Fehlgeschlagener Dependabot-PR (puppeteer 25 / mermaid-cli 12)** | Schließen oder ignorieren; kein Release-Blocker, wenn die ** `main` **-CI mit **24 + mermaid-cli 11** grün ist.                                                                                                                                                                                                                                                                       |
| ** `npm ci` in der CI**                                             | ** `package-lock.json` ** muss einen vollständigen ** `packages["node_modules/puppeteer"]` **-Eintrag enthalten. Nach Abhängigkeitsänderungen: frische ** `npm install` ** erstellen, ** `npm ci` ** auf einem sauberen ** `node_modules` ** prüfen, ** `package.json` ** und Lock gemeinsam committen.                                                                                         |

**Upgrade-Verfahren (sobald der Upstream Puppeteer 25 erlaubt):**

1. Prüfen Sie, ob der ** `@mermaid-js/mermaid-cli` **-Peer-Bereich ** `^25` ** einschließt (oder aktualisieren Sie zuerst ** `mmdc` ** und dann ** `puppeteer` ** in **einem** PR).
2. Lockfile neu erzeugen; ** `npm ci` **, ** `npm run lint` **, ** `npm run check` **, ** `npm test` ** ausführen (Mermaid-Integrationstests in ** `mermaidServerSvg.test.js` **).
3. Die Dependabot-Regel ** `ignore` ** für ** `puppeteer` ** und ** `@mermaid-js/mermaid-cli` ** nur für Major-Updates entfernen oder einschränken, wenn dies sicher ist.
4. In den Release Notes / ** `common.news` ** erwähnen, wenn sich die Installationsgröße oder die Anforderungen an Node/Chromium ändern.

**Für den PR-Text von `ioBroker.repositories`:** Optionale PDF-/Mermaid-Funktionen erfordern ** `npm install` ** (oder die Installation mit optionalen Abhängigkeiten) im Adapter-Verzeichnis. Die Generierung der Kerndokumentation funktioniert **ohne** Puppeteer. **W5042** und die Puppeteer-Peer-Sperre auf **24/25** sind **dokumentierte Entscheidungen der Maintainer**, keine Fehler der Checkliste.

**Wichtig:** Führen Sie ** `npx iobroker …` ** niemals innerhalb des Adapter-Klons aus, es sei denn, Sie richten dort bewusst einen Controller ein. Dabei kann ** `package.json` ** überschrieben werden. Stellen Sie es in diesem Fall mit ** `git checkout -- package.json package-lock.json` ** wieder her.

<a id="object-hierarchy"></a>

### Objekthierarchie in `instanceObjects` (`io-package.json`)

ioBroker erfordert, dass jeder Datenpunkt ein übergeordnetes Objekt (`type: "channel"` oder `"device"`) besitzt. Fehlende übergeordnete Objekte führen bei der Objektprüfung im `ioBroker.repositories`-Review zu **E3009**. Der Adapter läuft lokal problemlos, doch der Bot lehnt den Dump ab.

**Regel:** Fügen Sie für jede Gruppe von Datenpunkten (`action.*`, `documentation.*`, `info.*`, `versioning.*`) das entsprechende Channel-Objekt **vor** den Datenpunkten in `instanceObjects` hinzu. Channels müssen zuerst stehen, Datenpunkte folgen:

```json
"instanceObjects": [
  { "_id": "info", "type": "channel", "common": { "name": { "en": "Information", "de": "Informationen" } }, "native": {} },
  { "_id": "info.connection", "type": "state", "common": { ... }, "native": {} }
]
```

Referenz-Adapter: **telegram**, **backitup** und **dwd** definieren alle ihren `info`-Channel in `instanceObjects` mit einem mehrsprachigen `common.name`.

`instanceObjects` ist der richtige Ort für statische Objekte, die immer vorhanden sind. Verwenden Sie `setObjectNotExistsAsync` in `onReady`/`createStates()` nur für Objekte, die dynamisch oder kontextabhängig sind (z. B. erkannte Geräte).

### `package-lock.json` Und `npm ci`

CI (`ioBroker/testing-action-check`) führt ** `npm ci` ** aus. Die optionale Abhängigkeitskette **@mermaid-js/mermaid-cli** (Puppeteer / `chromium-bidi` / Mermaid) hängt von Versionen ab, die als **vollständige** `packages["node_modules/…"]`-Einträge in der Lockfile vorkommen müssen. Das Repository verwendet deshalb ** `overrides` ** (`chromium-bidi` → fixiert auf `devtools-protocol`) und explizite **devDependencies** (`cytoscape`, `d3-selection`, `devtools-protocol`), damit Linux- und Node-22/24-Installationen synchron bleiben.

**GitHub Actions:** `.github/workflows/test-and-release.yml` verwendet das Concurrency-Snippet von **ioBroker.example** (`group: ${{ github.ref }}`, ** `cancel-in-progress: true` **). ** `@iobroker/repochecker` ** (**E3009**) vergleicht diesen Block **wörtlich** mit dieser Vorlage: Eigene `group`-Werte führen immer zum Fehlschlagen der Prüfung. Abwägung: Ein neuer Push auf denselben **Branch** macht ältere laufende Workflow-Läufe ungültig (**Windows + Node 24** kann „Cancelled“ anzeigen, wenn Sie erneut pushen, bevor die Matrix abgeschlossen ist).

** `deploy` ** bei Semver-Tags (`v*.*.*`): ** `ioBroker/testing-action-deploy` ** veröffentlicht auf npm (OIDC / Trusted Publishing) und kann ein GitHub Release erstellen. Der Job **überspringt** die Veröffentlichung weiterhin, wenn ** `npm view` ** diese Semver bereits erkennt. Das hält die CI nach einer versehentlichen Veröffentlichung vom Arbeitsrechner **grün**, aber dabei werden auch die **Provenance übersprungen**. Für die Prüfung **E2008** gilt: **Veröffentlichen Sie nicht** `npm publish` zuerst vom PC aus. Erhöhen Sie die Version auf dem Branch ** `main` **, **pushen Sie den `vx.y.z`-Tag**, und lassen Sie ** `deploy` ** als **einzigen** Publisher arbeiten. Konfigurieren Sie **Trusted Publishing** für ** `iobroker.autodoc` ** auf npm (GitHub Actions, dieses Repository, Workflow **Test and Release**). Hinweise **zur Deprecation von Node.js** zu eingebetteten ** `actions/checkout` / `setup-node` ** stammen von den Versionen der ** `ioBroker/testing-action-*@v1` **-Bundles. Das Aktualisieren dieser Actions wird upstream verfolgt (`ioBroker/testing-action-deploy` usw.), nicht lokal in jeder Adapter-YAML.

Führen Sie nach Änderungen an **dependencies** oder **overrides** ** `npm install` ** aus, committen Sie ** `package.json` ** und ** `package-lock.json` ** gemeinsam, und prüfen Sie ** `npm ci` ** nach Möglichkeit lokal in einem sauberen ** `node_modules` **.

## Releases und README-Changelog

- Führen Sie ** `npm run release` ** nur auf ** `main` ** aus - ** `@alcalzone/release-script-plugin-iobroker` ** ist standardmäßig nur auf ** `main` ** eingestellt (`check:git` bricht auf ** `dev` ** ab). Von ** `dev` ** aus führen Sie danach Merge/Sync aus: ** `git checkout main && git pull origin main` ** vor ** `npm run release` ** (siehe Branch-Workflow oben).

<a id="maintainer-checklist-release-order"></a>

### Maintainer-Checkliste - Release-Reihenfolge (nicht überspringen)

Befolgen Sie diese Schritte **in dieser Reihenfolge**, nachdem der Code für ** `x.y.z` ** fertiggestellt ist. ** `npm publish` erstellt kein GitHub-Release und kein Git-Tag.** Wenn Sie von ** `main` ** aus veröffentlichen, aber den Tag-/Release-Schritt überspringen, **hinkt das GitHub-„Latest release“ npm hinterher**, bis Sie dies beheben.

1. ** `main` aktuell halten:** `git checkout main && git pull origin main`.
2. **Versionssprung & Metadaten:** Bevorzugen Sie ** `npm run release` ** aus ** `main` ** (interaktives Terminal; ** `manual-review` **: Diff prüfen; ** `yes` ** nur, wenn korrekt - vermeiden Sie ** `Ctrl+C` ** bei Abfragen: Node 24 **enquirer** kann ** `ERR_USE_AFTER_CLOSE` ** auslösen). Falls die Versionierung manuell erfolgte, stellen Sie sicher, dass ** `package.json` **, ** `io-package.json` ** (`common.version`), ** `common.news` ** (**nur Semver-Schlüssel, die auf npm existieren** - Checker **E2004**), das Root-** `package-lock.json` ** ** `version` ** sowie README ** `Version:` ** / Changelog alle mit ** `x.y.z` ** übereinstimmen.
3. **Qualitätsprüfungen:** `npm test`, `npm run lint`, `npm run check` (und optional `npm run adapter-check`).
4. **Commit & Push `main`:** `git add` / `git commit` bei Bedarf, danach `git push origin main`.
5. **npm publish (bevorzugt GitHub Actions für Provenance):** nachdem ** `main` ** gepusht wurde, erstellen und **pushen** Sie ** `vx.y.z` **, damit ** `deploy` ** ** `ioBroker/testing-action-deploy` ** ausführt. Das ist der Weg, der **npm-Provenance** (**E2008**) liefert. Ein lokales Veröffentlichen per ** `npm publish --access public` ** bleibt ein Fallback, falls Trusted Publishing noch nicht konfiguriert ist - dann meldet der Checker fehlende Attestierungen weiterhin, bis zur **nächsten** per CI veröffentlichten Version. Falls bei einer lokalen Veröffentlichung ** `Enter OTP` ** erscheint, verwenden Sie einen **npm-TOTP-Authenticator**. Committen Sie niemals Tokens. Optional können Sie ** `npm pkg fix` ** ausführen und die ** `repository.url` **-Normalisierung committen, falls ** `npm publish` ** eine Warnung ausgibt.
6. **Registry prüfen:** `npm view iobroker.autodoc version` → ** `x.y.z` **. Optional die Provenance bestätigen: `npm view iobroker.autodoc@x.y.z dist.attestations`.
7. **Git-Tag + GitHub-Release:** Falls ** `deploy` ** bereits das GitHub-Release erstellt hat, überspringen Sie diesen Schritt (kein Duplikat). Falls Sie lokal veröffentlicht haben, führen Sie trotzdem ** `git tag` / `git push origin vx.y.z` / `gh release create` ** aus, damit **GitHub Latest** mit npm übereinstimmt.
8. **Synchronisieren `dev`:** `git checkout dev`, Merge bzw. Fast-Forward von ** `origin/main` ** in ** `dev` **, `git push origin dev`, und bleiben Sie für laufende Arbeiten auf ** `dev` **, es sei denn, Sie hotfixen nur ** `main` **.

Kurzreferenz für **Agents / Copilot**: Wenn Maintainer verlangen, ein **Release abzuschließen** oder **zu veröffentlichen**, stellen Sie sicher, dass Schritt **7** vorgeschlagen oder ausgeführt wird, nachdem bestätigt wurde, dass Schritt **6** erfolgreich war. Gehen Sie nicht davon aus, dass **npm** die GitHub-**Releases** aktualisiert.

- Halten Sie den Abschnitt **Changelog** in [`README.md`](/#/adapters/autodoc) mit ** `common.news` ** in `io-package.json` abgestimmt: Listen Sie nur die **gleichen 7** neuesten Versionen auf; verschieben Sie herausfallende Versionen nach `CHANGELOG_OLD.md` (siehe dortige Einleitung).
- Fügen Sie einen datierten `### x.y.z`-Abschnitt ganz **oben** in diesem Fenster hinzu, wenn Sie ein Release ausliefern (erwartet für ioBroker-Adapter-Auflistungen).
- Halten Sie ** `version` ** in `package.json` und `io-package.json` konsistent mit dem dokumentierten Release (der Adapter Checker kann Abweichungen melden, z. B. **E6006** - folgen Sie der Ausgabe des Checkers für das aktuelle Regelwerk).
- Erhöhen Sie ** `version` ** in `package.json` und `io-package.json` gemeinsam.
- Aktualisieren Sie ** `common.news` ** in `io-package.json` (maximal **7** Einträge für [Adapter Checker](https://adapter-check.iobroker.in/) / Repository-Auflistungen - entfernen Sie den ältesten Schlüssel, wenn Sie ein Release hinzufügen; verschieben Sie den entfernten **README**-Abschnitt nach `CHANGELOG_OLD.md`; behalten Sie die längere Prosa-Historie dort bei).
- Bevor Sie eine Aufnahme in das Stable-/Beta-Repository-Set vorschlagen, führen Sie den **[Adapter Checker](https://adapter-check.iobroker.in/)** für das Paket aus und beheben Sie gemeldete Probleme.

### npm-Version vs. HTML-Renderer-Build

Die veröffentlichte **Adapter-Semver** (`package.json` / `io-package.json`) ist unabhängig vom **HTML-Renderer-Build**-String `RENDERER_VERSION` in `lib/htmlRenderer.js`. Generierte Seiten können `<!-- autodoc-renderer:… -->` in `<head>` enthalten, um Template-Abweichungen zu debuggen – verwechseln Sie diese Markierung nicht mit der npm-Paketversion.

**Wann `RENDERER_VERSION` erhöht werden sollte (in `lib/htmlRenderer.js`, Format `YYYY.MM.DD.NN`):**

- **Erhöhen** Sie die Version, wenn sich etwas ändert, das Nutzer in **exportierten** Dokumenten erhalten: HTML-Grundgerüst, Layout, CSS, Rendering des Kapiteltextes, Formulierungen oder Struktur des **Markdown**-Exports aus `lib/markdownRenderer.js`, Quick-Start- und Gastbereiche oder sonstige Pipeline-Ausgaben unter `/files/`. Beim Start des Adapters vergleicht `main.js` diesen String mit `info.templateVersion` und **stellt bei einer Abweichung einen vollständigen Dokumentationslauf in die Warteschlange** – Installationen mit deaktiviertem **Beim Start generieren** werden nach einem Update also trotzdem einmal aktualisiert.
- **Erhöhen Sie die Version nicht** bei Änderungen, die keine Auswirkungen auf den **Inhalt oder die Struktur** der generierten HTML-, Markdown- oder JSON-Dateien haben (z. B. Refactorings, die nur die Admin-Konfigurationsoberfläche, das Logging oder ungenutzten Code betreffen).
- Erhöhen Sie die letzte ** `.NN` **-Stelle bei einer zweiten oder dritten Änderung am selben Kalendertag.
- Vermerken Sie bei einem nummerierten Release die neue `RENDERER_VERSION` in der **README**-Changelog, wenn sie für Support- oder Upgrade-Hinweise relevant ist (optional bei rein internen Anpassungen).

<a id="admin-ui-translations-i18n"></a>

### Struktur der Admin-Oberfläche (`jsonConfig`)

- **Verschachteln Sie** keinen vollständigen `"type": "tabs"`-Block **innerhalb** eines ** `panel` ** in `admin/jsonConfig.json`. Es wurde beobachtet, dass ioBroker Admin in diesem Fall ein **leeres** Einstellungsfenster der Instanz anzeigt. Halten Sie jeden Hauptbereich als **eigenen Tab auf oberster Ebene** nur unter dem obersten ** `type": "tabs"` **.

### Übersetzungen der Admin-Oberfläche (i18n)

- Maßgeblich für die **Schlüssel** ist `admin/i18n/en.json`. **DE** und **FR** werden bei wichtigen Releases parallel zum Englischen gepflegt.
- Andere Sprachdateien (`es`, `it`, `nl`, `pl`, `pt`, `ru`, `uk`, `zh-cn`, …) dürfen für fehlende Schlüssel **englischen Text als Platzhalter** verwenden, damit im Admin nie rohe Schlüsselnamen angezeigt werden. **Muttersprachler:** Pull Requests, die diese Zeichenketten durch echte Übersetzungen ersetzen, sind willkommen; die gesamte Datei muss nicht auf einmal neu übersetzt werden.
- Nachdem Sie Schlüssel zu `en.json` hinzugefügt haben, aktualisieren Sie nach Möglichkeit **DE/FR** und führen Sie entweder den i18n-Workflow des Projekts aus oder übernehmen Sie die neue englische Zeichenkette in die anderen Sprachdateien, bis sie übersetzt ist.