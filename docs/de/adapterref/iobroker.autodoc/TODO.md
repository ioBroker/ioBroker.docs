---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.autodoc/TODO.md
title: AutoDoc - TODO
hash: JDHwwW2uLFrTDkdNiTHD3S6rddcRPcW1GHUjyu/jf8U=
---
# AutoDoc - TODO

Arbeitsliste: **offen oben**, Erledigtes nur als Kurzüberblick. **Warum** und Architektur: [PLAN.md](/#/docs/adapterref/iobroker.autodoc/PLAN.md). **Nutzer-Changelog:** [README.md](/#/adapters/autodoc). **Release/Checker-Details:** [CONTRIBUTING.md](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md).

Stand **2026-12-23**, npm ** `0.10.0` ** (`main` ** `518d4f5` **, Provenance über CI). Die nächsten Checker-Punkte (**E1144**, **W0069**) mit dem nächsten **npm-Release** mitziehen, kein zusätzliches Release nur dafür.

| Datei                                                                      | Rolle                                           |
| -------------------------------------------------------------------------- | ----------------------------------------------- |
| **TODO.md**                                                                | Checkboxen, aktuelle Issues/PRs, nächste Pakete |
| **[PLAN.md](/#/docs/adapterref/iobroker.autodoc/PLAN.md)**                 | Vision, Festlegungen, Architektur, Ideen        |
| **[README.md](/#/adapters/autodoc)**                                       | Nutzer + Changelog                              |
| **[CONTRIBUTING.md](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md)** | Release-Reihenfolge, Checker-Codes, Dependabot  |

---

## Inhaltsverzeichnis

1. [Offen - Überblick](#offen-ueberblick)
2. [Prozess: Listen, Bot, PRs](#prozess)
3. [Plattform und Rest](#naechste-features)
4. [Zurückgestellt](#zurueckgestellt)
5. [Optional](#optional)
6. [Bewusst weggelassen](#bewusst-weggelassen)
7. [Erledigt (Kurz)](#erledigt)

---

<a id="offen-ueberblick"></a>

## 1. Offen - Überblick

| Thema                                              | Status                                                                                             | Wo                                                                                                        |
| -------------------------------------------------- | -------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------- |
| **npm** `iobroker.autodoc` **0.10.0** + Provenance | ✅                                                                                                  | CONTRIBUTING Release-Checkliste                                                                           |
| **latest**-Liste (`sources-dist.json`)             | ✅ Eintrag ** `autodoc` ** vorhanden                                                                  | kein W4001-Nachbau                                                                                        |
| **stable**-Liste                                   | ⬜ zurückgestellt (zu wenige Tester)                                                                | [#74](https://github.com/crunchip77/ioBroker.autodoc/issues/74) - **nicht** manuell schließen             |
| **Checker-Bot**                                    | 🟡 Recheck **2026-12-04**; bewusst **W5042** + **S4047**; **E1144**/**W0069** mit nächstem Release | [#65](https://github.com/crunchip77/ioBroker.autodoc/issues/65) - **nicht** schließen                     |
| ** `pull_request_target` **                          | ✅ Workflow `pull_request`                                                                          | [#66](https://github.com/crunchip77/ioBroker.autodoc/issues/66)                                           |
| **Bot-PR Auto-Merge Dependabot**                   | ✅ gemerged                                                                                         | [PR #75](https://github.com/crunchip77/ioBroker.autodoc/pull/75)                                          |
| **Dependabot** mermaid-cli 11.17.1                 | ✅ gemerged                                                                                         | [PR #83](https://github.com/crunchip77/ioBroker.autodoc/pull/83)                                          |
| **Dependabot** 2026-12-23 (`main`/`dev`)           | ✅ #85–#93 + Types-Alias **8.x**                                                                    | [§ 2](#prozess)                                                                                           |
| ** `main`-Merge**                                   | ✅ ** `518d4f5` ** (nach 0.10.0, ohne npm)                                                            | weiter auf ** `dev` **                                                                                      |
| **Plattform** 1-8                                  | ✅ geprüfter Stand                                                                                  | [§ 3.1](#plattform-2026-11), [PLAN](/#/docs/adapterref/iobroker.autodoc/PLAN.md#plattform-ki-mcp-2026-11) |
| **React-Instanz**                                  | 🟡 Tabs live; Cutover wartet auf Admin-`react`                                                     | [§ 3.2](#admin-react)                                                                                     |
| **Instanz-UI nach Jobs**                           | ✅ 1–9                                                                                              | [§ 3.5](#instanz-ui-jobs), [PLAN](/#/docs/adapterref/iobroker.autodoc/PLAN.md#doku-modell-ui-2026-11-30)  |
| **js-controller 8 / Min. 7.2.5**                   | 🟡 Min. gesetzt; `help` da; Rest 8.x                                                               | [§ 3.3](#js-controller-8)                                                                                 |
| **CI `@iobroker/testing` **                         | ✅ **6.3.6** auf `dev` und `main`                                                                   | [§ 3.4](#iobroker-testing-ci)                                                                             |
| **Backup / KI-Skript B**                           | ⬜ bewusst später                                                                                   | [§ 4](#zurueckgestellt)                                                                                   |
| **Kapitel-DnD**                                    | ✅ in `ChapterLayout`                                                                               | [PLAN Custom Templates](/#/docs/adapterref/iobroker.autodoc/PLAN.md#custom-templates-detail)              |

---

<a id="prozess"></a>

## 2. Prozess: Listen, Bot, PRs

> **Regel:** Bot-Issues sind **kein** Feature-Backlog. Jede Meldung einzeln bewerten. Codes und Ausnahmen: **CONTRIBUTING**. Produktideen bleiben in PLAN/TODO, nicht als GitHub-Issue duplizieren (außer echte Bugs/Nutzer-Tickets).

### Listen (`ioBroker.repositories`)

- [x] **latest:** `autodoc` steht in [`sources-dist.json`](https://github.com/ioBroker/ioBroker.repositories/blob/master/sources-dist.json) (Stand 2026-11-28). Historie: PR **#5978** gemerged, zwischenzeitlich wieder raus (Checker als „neu“), **wieder drin**.
- [ ] **stable:** erst bei genug Testern. Aktuelles Bot-Ticket: **[#74](https://github.com/crunchip77/ioBroker.autodoc/issues/74)** (0.9.48). **[#54](https://github.com/crunchip77/ioBroker.autodoc/issues/54)** ist **erledigt/alt** (0.9.46). Bot-Text: **Issue nicht schließen** - sonst kommt ein neues; Begründung als **Kommentar**.
- [ ] Neuer **latest**-PR nur, wenn der Eintrag **wirklich fehlt**. Checker **W4001** dann erwarten, nicht „trotz altem Merge“.

### ioBroker-Bot (Checker / Service)

Offen:

- [ ] **[#65](https://github.com/crunchip77/ioBroker.autodoc/issues/65)** Recheck **2026-12-04** (`npm` **0.10.0**). Bot: **W2002** / **W2004** / **W8005** erledigt. **Nicht** schließen. Offen bleibt:
  - **W5042** `puppeteer`: **bewusst** `optionalDependencies` ([CONTRIBUTING](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#optional-puppeteer-mermaid-cli)).
  - **S4047** = **stable** - wie [#74](#prozess).
  - **E1144** / **W0069** — mit dem nächsten **npm-Release** ([`package.json`](https://github.com/crunchip77/ioBroker.autodoc/blob/main/package.json), [`io-package.json`](https://github.com/crunchip77/ioBroker.autodoc/blob/main/io-package.json)).
  - **W5606** / jsonConfig-**W5507**/**W5612** — bewusst / Kosmetik; kein Pflicht-Fix.
- [x] **[#66](https://github.com/crunchip77/ioBroker.autodoc/issues/66)** `pull_request_target` - erledigt mit PR **#75**.

Nach den Fixes: im Issue ** `@iobroker-bot recheck` ** oder ** `recreate` ** vermerken. Issues **nicht** „leer schließen“, nur um die Liste sauber zu machen.

### Dependabot / Bot-PRs

- [x] [PR #75](https://github.com/crunchip77/ioBroker.autodoc/pull/75) - Auto-Merge / `pull_request` (Nachfolger von **#67**).
- [x] [PR #83](https://github.com/crunchip77/ioBroker.autodoc/pull/83) - `mermaid-cli` **11.16.0 → 11.17.1**.
- [x] Dependabot **2026-12-23** auf `main`, danach `dev`/`main` ** `518d4f5` **: [#86](https://github.com/crunchip77/ioBroker.autodoc/pull/86) `devtools-protocol`, [#87](https://github.com/crunchip77/ioBroker.autodoc/pull/87) `markdown-it`, [#88](https://github.com/crunchip77/ioBroker.autodoc/pull/88) `cytoscape`, [#89](https://github.com/crunchip77/ioBroker.autodoc/pull/89) `@types/node`, [#91](https://github.com/crunchip77/ioBroker.autodoc/pull/91) `@tsconfig/node22`, [#92](https://github.com/crunchip77/ioBroker.autodoc/pull/92) `@iobroker/testing` **6.3.6**, [#93](https://github.com/crunchip77/ioBroker.autodoc/pull/93) `dev-server` **0.9.2**, [#90](https://github.com/crunchip77/ioBroker.autodoc/pull/90) `adapter-dev` **2.0.0**, [#85](https://github.com/crunchip77/ioBroker.autodoc/pull/85) `@iobroker/types` **8.0.0**. Alias `@types/iobroker` und `src-admin` auf **8.x**.
- [ ] **[#84](https://github.com/crunchip77/ioBroker.autodoc/issues/84)** testing-Update — Paket ist **6.3.6**; Issue bleibt offen, bis der Bot schließt.
- Majors **mermaid-cli 12** / **puppeteer 25:** schließen bzw. ignorieren, bis [CONTRIBUTING - Peer-Lock](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#optional-puppeteer-mermaid-cli) bewusst aufgehoben wird (bereits geschehen: PRs **#73**, **#80**).

Feature-PRs: kurz, nur der Diff — [.cursor/rules/concise-pr-and-comments.mdc](https://github.com/crunchip77/ioBroker.autodoc/blob/main/.cursor/rules/concise-pr-and-comments.mdc). Arbeit auf ** `dev` **.

### Release (jedes npm)

Vollständige Reihenfolge: [CONTRIBUTING — Maintainer-Checkliste](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#maintainer-checklist-release-order). Kurz: Tests → `main` → Tag/`deploy` (Provenance) → GitHub Release → `dev`-Sync. ** `npm publish` allein ist unvollständig.**

- [x] Trusted Publishing / **E2008** ab **0.9.48**
- [x] npm/GitHub-Parität **0.10.0** (Recheck 2026-12-04); **W5042** bleibt dokumentiert

---

<a id="naechste-features"></a>

## 3. Plattform und Rest

**3.1** (Pakete 1-8) ist der **geprüfte Stand** für `main`. Offen nur Cutover / Controller-8-Felder. Begründung: [PLAN - Plattform](/#/docs/adapterref/iobroker.autodoc/PLAN.md#plattform-ki-mcp-2026-11). **Nicht bauen:** eigener MCP-Server, zweites Chat-UI.

<a id="plattform-2026-11"></a>

### 3.1 Plattform-Anschluss

- [x] **1 - Context-Pack** - `autodoc-context.json` unter `/files/` (Inventar-Kurz, Delta, Raum-/Gäste-Kurz, Forum-Karte, Lücken). `autodoc-latest.json` bleibt Vollmodell.
- [x] **2 - `sendTo`-API** - `getContextPack`, `getExportMeta`, `getRoomBrief` (neben `generateNow` / `cancelScriptSourceAi` / `getStatus` / `getForumCard`).
- [x] **3 - `sendTo`-Absender** - `generateNow` nur mit Gruppenrecht **object.write** (`obj.user`). Minimum js-controller **≥ 7.2.5**.
- [x] **4 - React-Instanz (erste Scheibe)** - `InstanceConfig`-Tabs; jsonConfig-Hülle. Rest [§ 3.2](#admin-react).
- [x] **5 — KI über `system.ai` / `@iobroker/ai-core` ** — nur Aus | System-KI. AutoDoc bleibt Batch-Doku. (`@iobroker/ai-gui` / Cutover extra)
- [x] **6 - Skript-KI** - Kommentar/`common.desc` zuerst; `common.source` nur Lücken. Blockly/Rules nur Name. Variante B weiter an Backup.
- [x] **7 - Geräte** - Device Manager (`common.role` am Kanal) / `@iobroker/type-detector` **Best Effort**; Enums bleiben die Mitgliedschaft.
- [x] **8 — `common.custom.autodoc` ** — Admin-Objekt-Reiter (jsonCustom `autodoc.N`); `roomNotes`/`adapterNotes` bleiben Fallback. Notfall-Kurzzeilen als Liste mit **+**. Userdata/Aliase: Notiz in der Beschreibungsspalte.

<a id="admin-react"></a>

### 3.2 Admin-UI - React _(Zielbild)_

jsonConfig bleibt bis Cutover die laufende UI. [PLAN](/#/docs/adapterref/iobroker.autodoc/PLAN.md#admin-ui-react-zielbild).

- [x] Instanz-Ansicht in React (Tabs analog heute) - `InstanceConfig`, jsonConfig nur noch Hülle + hidden natives
- [x] Kapitel-Listen in jsonConfig (`type: custom`, Admin 8 `guiApi: 2`) - Reihenfolge/Sichtbarkeit ohne JSON-Textfelder; `native` bleibt JSON-String
- [x] Custom-Markdown-Abschnitte als Formular (gleiche `native`-JSON-String)
- [ ] Cutover: `adminUI.config` bleibt `json` (Admin kennt kein `react`); natives weiter dieselben Keys, Kapitel weiter JSON-Strings
- [x] `@iobroker/ai-gui` **nicht** einbinden - Paket ist der **Editor-Chat** (Admin/javascript/vis-2), kein Credential-Formular. AutoDoc bleibt Batch-Doku (PLAN: kein zweites Chat). Zugang: `system.ai`.
- [x] Generate-Status in jsonConfig (`type: custom`) - Instanz per `sendTo`, nicht fest `autodoc.0`
- [x] Adapter-/Raum-Notizen und Ausblend-Listen in jsonConfig (`type: custom`) - gleiche native-Arrays
- [x] HTML-Schrift/CSS als React-Widget (Vorschau + Presets; `htmlFontStack` / `htmlExtraCss`)
- [x] Tab „Meine Dokumentation": Projekt/Gäste/Mermaid/Kurzzeilen als `ManualDocs` (gleiche native-Felder)
- [x] Tab „Erweitert": Filter/URL/Score/PDF als `AdvancedSettings`
- [x] Restliche Instanz-Tabs als Custom-Widgets (Basic, Forum-Karte, HTML-Aussehen, Notify, KI)
- [x] i18n: Widget-Keys nach `admin/i18n` mergen (`copy-admin-custom.js`)
- [x] Instanz-KI nur **Aus | System-KI**. Modell/Key nur in Admin → System → KI. Optionales Instanz-Timeout. Kein stilles `system.ai`. Alte Instanz-`aiProvider`/`aiModel` werden ignoriert.
- [ ] Nicht bauen: MCP-Server, Asset-Upload (PLAN: bewusst weggelassen)

<a id="instanz-ui-jobs"></a>

### 3.5 Instanz-UI nach Jobs

[PLAN - Doku-Modell](/#/docs/adapterref/iobroker.autodoc/PLAN.md#doku-modell-ui-2026-11-30). Native-Felder bleiben. Keine Kürzung von Hauswissen.

- [x] **1 - Tabs:** Erzeugen / Hauswissen / Gäste / Darstellung / Extra (Notify+KI). Hide-Listen und Gäste-Skriptnamen aus Hauswissen raus, Onboarding-Kapitel nach Gäste.
- [x] **2 - Gäste opt-in:** Flag (Default **an**). Tab und Hide-UI nur wenn an. Generate schreibt Onboarding-HTML nur dann.
- [x] **3 - Profil-Dropdown:** Markdown-Fokus (nicht „welche HTML"). Gäste-Option nur wenn Gäste-HTML an.
- [x] **4 - Texte:** Tab-Labels und Intros an die Jobs; README/Wiki kurz. Screenshots folgen später.
- [x] **5 - Funktions-Notizen:** Tabelle analog Raum/Adapter in Hauswissen; kein Ausblenden nach Funktion.
- [x] **6 - Type-ahead:** Raum/Funktion/Adapter-Namen über `sendTo getPickNames` (Chips unter dem Feld); Gäste-Hide-Chips gleich. Kein Funktions-Hide.
- [x] **7 - Ehrliche Lücken:** leere Räume/Notizen ohne Treffer; `alive`/`connected`; Familie nennt Regel-Engines; Gäste-Satz ab 5 Inventar-Deltas.
- [x] **8 - Setup-Punktzahl:** nur manuelle Setup-Checks; Scan ohne Prozent; Tiefe Hinweis ohne KI.
- [x] **9 - Leichter Erstlauf:** Erzeugen-Tab mit Links; Forum/Filter eingeklappt; Familie-Sätze aus Scan; `sendTo suggestHouseNotes` (System-KI, Übernehmen).

<a id="js-controller-8"></a>

### 3.3 js-controller 8 und Minimum

Quelle: CHANGELOG master. Adapter-Minimum ** `>= 7.2.5` ** (stable; 6.x ist raus). Controller **8.0.0** ist released; Adapter-Min. bleibt **7.2.5**.

- [x] **Minimum ≥ 7.2.5** — `sendTo`-User und system.ai-Credentials. Nicht wegen Controller 8.
- [x] ** `common.supportedMessages.help` ** — Flag + `sendTo help` (`lib/sendToHelp.js`). Assistenten lesen das ab **js-controller 8**; 7.2.5 ignoriert das Flag, der Befehl geht trotzdem.
- [ ] ** `exportPath`:** jsonConfig `diskSelector`, wenn Admin 8 + Controller 8 das Feld anbieten.
- [ ] Host-Fixes ohne Adapter-Code: `writeFile`/`readDir`-Meta, Datei-ACL für Nicht-Admins (`/files/`).
- [ ] Backup-Verschlüsselung merken, wenn KI-B/Backitup kommt.

<a id="iobroker-testing-ci"></a>

### 3.4 CI: `@iobroker/testing` (merken)

Telegram-Hinweis 2026-11-29 (Community): bei **neuen Releases** bricht die CI ab, wenn die Testhilfen zu alt sind. Klarstellung: Ziel ist ** `@iobroker/testing@6.3.4` oder neuer** und (wo genutzt) ** `@iobroker/legacy-testing@4.0.7` ** — nicht auf 6.3.3 „stehen bleiben“. Ältere Adapter-Linien (5.x) sollen mitziehen, nicht auf 5.x-testing verharren.

AutoDoc auf `dev`/`main`: ** `@iobroker/testing@^6.3.6` **. Kein `legacy-testing`. Ab 6.3.4 wird `setup first` nachgezogen, weil js-controller 8 in den Integrationstests kein `iobroker.json` mehr per Install-Skript anlegt.

---

<a id="zurueckgestellt"></a>

## 4. Zurückgestellt

### Backup / ioBroker.backitup + KI-Skript Variante B

Kein kurzfristiger Bau. Nutzen erst nach Resonanz aus **latest**/Forum. [PLAN](/#/docs/adapterref/iobroker.autodoc/PLAN.md#ki-skript-festlegung).

- Archive typisch ** `*.tar.gz` ** ([ioBroker.backitup](https://github.com/simatec/ioBroker.backitup)), nicht nur ZIP.
- Zugriff: lesbarer Pfad (Mount) oder lose `sendTo` an Backitup (`list` / `getSystemInfo` - gegen aktuelle Version prüfen). Keine Cloud-Zugänge in AutoDoc duplizieren.
- KI-B: gleiche Pipeline wie A, Quelle = Archiv.

### Custom Templates — DnD

Erledigt in `ChapterLayout` (ziehen/Pfeile). Kapitel ausblenden/Reihenfolge/Presets/PDF sind **fertig**.

---

<a id="optional"></a>

## 5. Optional (kein Muss)

- Weitere Diagnose-Signale in `lib/diagnosisSnapshot.js` - nur bei tragfähigen Daten (wie Node heute).
- Quick-Start: weitere Caps/i18n (`lib/quickStartGuide.js`).
- Wiki `docs/user-guide/`: weitere Sprachen (EN/DE + Screenshots sind da).
- Forum-Karte: optionales Template „nur System“-HTML - Button in der Instanz reicht.
- [x] Onboarding: ein Satz bei **großen** Inventar-Deltas (≥ 5 Änderungen).
- js-controller 8: [§ 3.3](#js-controller-8) (`diskSelector`, Datei-ACL). Min. ist **7.2.5**.

---

<a id="bewusst-weggelassen"></a>

## 6. Bewusst weggelassen

- Ungefilterte Gesamtgraphen (Skript/State ohne Limit)
- Automatischer Host-Instanz-Mermaid-Graph (Host-Karten reichen)
- Vollständiges AST/Code-Parsing aller Skripte live
- REST-API / Webhooks, Mobile App, Alexa/Google, Analytics, Kollaboration
- Eigener **MCP-Server** (Admin-`/mcp` und `iobroker.mcp` lesen Dateien + `sendTo`)
- Asset-Upload-Galerie / eigener HTTP-Asset-Server (Medien: URLs + kleine SVG)

---

<a id="erledigt"></a>

## 7. Erledigt (Kurz)

Einzelne Checkbox-Historie liegt im **Git** und im **README-Changelog**. Hier nur Meilensteine:

| Bereich                                                                                                   | Stand                        |
| --------------------------------------------------------------------------------------------------------- | ---------------------------- |
| Phasen 1-4, Profile, i18n EN/DE/FR, Multihost, QR, Forum-Karte                                            | ✅                            |
| KI Variante A; Instanz nur Aus \| System-KI (`system.ai`)                                                 | ✅                            |
| Custom Templates: Hide/Order JSON, Presets, Custom-Sections, User/Onboarding-Order                        | ✅                            |
| 5.x.1 Hybrid-Notfall, 5.x.2 Quick Start, Mermaid SVG/mmdc (manuell, **opt-in**; Auto-Host-Graph entfernt) | ✅                            |
| PDF 0.9.33, States nur Platzhalter ab 0.9.39, exportHashes                                                | ✅                            |
| Dokumentations-Score Setup-only (Scan/Hinweise ohne Mittelwert), Admin-MD Diagnose                        | ✅                            |
| Phase B Doku-UX, Delta-UX, Automatisierung im Überblick                                                   | ✅ **0.9.48**                 |
| npm + GitHub Releases + Provenance                                                                        | ✅ **0.10.0**                 |
| Dependabot 2026-12-23 + Types **8.x**                                                                     | ✅ `main`/`dev` ** `518d4f5` ** |
| Checker-Runde **#60** (E4052, E6034, CI Node 26)                                                          | ✅ geschlossen                |
| Plattform 2026-11 (Context-Pack, `sendTo`, React-Tabs, `system.ai`, Geräte, Objekt-Notiz)                 | ✅                            |
| Instanz-UI nach Jobs, Setup-Score, Scan-Sätze, `suggestHouseNotes`                                        | ✅ in **0.10.0**              |