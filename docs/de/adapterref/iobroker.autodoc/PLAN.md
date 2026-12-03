---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.autodoc/PLAN.md
title: AutoDoc - Projektplan
hash: bAxPuv/gQfSq2ZUrYRhJAmts5fzuV09EBAcWfQXWw1I=
---
# AutoDoc - Projektplan

## Vision

AutoDoc macht aus einer Installation automatisch eine **lesbare, aktuelle Dokumentation** - ohne Dauerpflege. **Eine** Wissensbasis, **drei Sichten** (nicht drei Adapter):

- **Admin** - Archiv: Zusammenhänge, Ausfall, Neueinrichtung, Inventar
- **Familie** - dieselben Fakten alltagstauglich, falls der Admin weg ist
- **Gäste** - nur Bedienung; hier wird **weggelassen** (Hide-Listen)

Die Doku geht **über ioBroker hinaus**: Strom, Netz, physische Bedienung, Absicht. Der Scan liefert den digitalen Teil; Instanz-Notizen, Object-Reiter, Custom-Abschnitte, Mermaid ergänzen den Rest.

AutoDoc ist **periodisches Systemgedächtnis** (HTML + kompaktes JSON). Admin-Assistent und MCP sind **Gespräch und Aktion**. Kein zweites Chat, kein eigener MCP-Adapter.

Checkboxen: **[TODO.md](/#/docs/adapterref/iobroker.autodoc/TODO.md)**. Nutzer-Changelog: **[README.md](/#/adapters/autodoc)**. Release: **[CONTRIBUTING.md](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md)**.

---

## Dokumente & Arbeitsteilung

| Datei               | Zweck                                                                   |
| ------------------- | ----------------------------------------------------------------------- |
| **TODO.md**         | Was **jetzt** offen ist (Features **und** aktuelle Bot-/Listen-Tickets) |
| **PLAN.md** (hier)  | Warum, Festlegungen, Architektur, Ideen                                 |
| **README.md**       | Nutzer + Changelog                                                      |
| **CONTRIBUTING.md** | Release-Schritte, Checker-Codes, Dependabot-Ausnahmen                   |

Erledigte Phasen **nicht** hier nacherzählen - README-Changelog und Git.

---

<a id="wie-wir-arbeiten"></a>

## Wie wir arbeiten

### Git

Drei Stufen, nicht in einem Rutsch:

1. ** `dev` ** - Fehler, Ausbau; commit/push; Test per `…/tarball/dev`.
2. ** `main` ** - nach einem **geprüften Versionsstand** (Fast-forward), nicht nach jedem Commit.
3. **npm / Listen** - eigener Schritt von ** `main` **: [CONTRIBUTING - Release](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#maintainer-checklist-release-order).

### Issues, PRs, Bots

Quelle der Wahrheit für **Codes** (E/W/S) und Puppeteer: **CONTRIBUTING**. Hier nur das **Verhalten**:

| Quelle                                                                                                   | Was tun                                                                                                                                                                                               |
| -------------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **ioBroker-Bot Checker-Issue** (aktuell [#65](https://github.com/crunchip77/ioBroker.autodoc/issues/65)) | Jede Zeile prüfen. Bekannte False Positives (z. B. **W5042**) **nicht** „wegfixen“. Nach echten Fixes `@iobroker-bot recheck` - Issue **nicht** leer schließen.                                       |
| **Bot „add to stable“** (aktuell [#74](https://github.com/crunchip77/ioBroker.autodoc/issues/74))        | **Nicht manuell schließen** (Bot öffnet sonst neu). Blocker als Kommentar (zu wenige Tester). Alte Nummern (**#54**) nicht weiter zitieren.                                                           |
| **Bot-PRs** (Template/Auto-Merge)                                                                        | Review wie normale PRs. [PR #75](https://github.com/crunchip77/ioBroker.autodoc/pull/75) gemerged.                                                                                                    |
| **Dependabot**                                                                                           | Patch/Minor bei grüner CI mergen. **Majors** `puppeteer` / `@mermaid-js/mermaid-cli` schließen, bis der Peer-Lock in CONTRIBUTING bewusst fällt.                                                      |
| ** `pull_request_target` ** ([#66](https://github.com/crunchip77/ioBroker.autodoc/issues/66))              | ✅ erledigt (`pull_request` mit PR #75).                                                                                                                                                               |
| **Listen-PR** `ioBroker.repositories`                                                                    | Nur wenn der Eintrag **fehlt**; Checker vorher ohne vermeidbare **Errors**. Objekt-Dump als **Datei-Anhang**. **latest** ist Stand 2026-11-28 **drin** - kein zweiter PR „weil W4001 früher mal war“. |
| **Feature-PRs** in diesem Repo                                                                           | Kurz, nur der Diff. Arbeit auf ** `dev` **.                                                                                                                                                             |

Produkt-Roadmap lebt in **TODO/PLAN**, nicht als GitHub-Issue-Kopie.

### Technische Eckdaten

- JavaScript, `@iobroker/adapter-core`, Admin **jsonConfig**-Hülle + React-`InstanceConfig` (`adminUI.config: json`; Admin kennt kein `react`)
- Node **≥ 22**, js-controller **≥ 7.2.5** (stable; `sendTo`-User und Credential-Store). Nicht wegen Controller-8-Beta.
- Admin **≥ 8.0.0** (React-Custom `guiApi: 2`)
- Repo: [crunchip77/ioBroker.autodoc](https://github.com/crunchip77/ioBroker.autodoc)

---

## Produktstand (kurz)

| Bereich                                                                                             | Stand                                                                                                 |
| --------------------------------------------------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Profile, Discovery, Renderer, i18n EN/DE/FR, Multihost, QR, Forum-Karte                             | ✅                                                                                                     |
| KI Variante A, Custom Templates (inkl. DnD), PDF, Mermaid+SVG (opt-in), Quick Start, Hybrid-Notfall | ✅                                                                                                     |
| Große Doku nur `/files/`, States Platzhalter (ab 0.9.39), Delta-UX, Automatisierung-Überblick       | ✅ **0.9.48**                                                                                          |
| npm **0.9.48** + Provenance; **latest**-Liste                                                       | ✅                                                                                                     |
| **stable**-Liste                                                                                    | ⬜ zurückgestellt - [TODO § 2](/#/docs/adapterref/iobroker.autodoc/TODO.md#prozess)                    |
| Context-Pack (`autodoc-context.json`)                                                               | ✅ Datei pro Lauf                                                                                      |
| `sendTo` Lesen (`getContextPack` / Meta / Raum)                                                     | ✅                                                                                                     |
| `sendTo` `generateNow` Absender                                                                     | ✅ User nur wenn Controller ihn setzt (`object.write`)                                                 |
| React-Instanz (Cutover)                                                                             | 🟡 `InstanceConfig`-Tabs; jsonConfig-Hülle; `adminUI.config` weiter `json` (Admin kennt kein `react`) |
| Instanz-UI nach Jobs, Setup-Score, Scan-Sätze, optionale KI-Notizen                                 | ✅ geprüfter Stand ** `e52cae1` ** - bereit für `main` (kein npm)                                        |
| `system.ai`                                                                                         | ✅ nur **Aus \| System-KI**; Keys/Anbieter/**Modell** in Admin → System → KI. Kein stilles Erben.      |
| Device Manager / type-detector                                                                      | ✅ Best Effort: Kanal-`role` + `@iobroker/type-detector`; `common.custom.autodoc` extra                |
| `common.custom.autodoc`                                                                             | ✅ Objekt-Reiter jsonCustom; native-Notizen Fallback                                                   |
| Backup / KI-B                                                                                       | ⬜ zurückgestellt                                                                                      |

---

<a id="doku-modell-ui-2026-11-30"></a>

## Festlegung - Doku-Modell und Instanz-UI (2026-11-30)

Kein Rückschritt: Hauswissen (Notizen, Notfall, Routinen, Adapter/Raum, Mermaid) bleibt vollständig. Nicht auf 1–2 Felder kürzen. **Standardweg:** einmal Generate - HTML ist ohne ausgefülltes Hauswissen lesbar. Extra-Texte und System-KI-Vorschläge (`suggestHouseNotes`) sind opt-in.

**Sichten:** Admin = Vollständigkeit; Familie = Lesbarkeit derselben Fakten (Scan-Sätze ohne Pflichtnotizen); Gäste = Zurückhalten. Hide-Listen und Gäste-Kapitel nur, wenn Gäste-HTML **an** ist (Default an = bestehendes Verhalten).

**Instanz-Tabs nach Job** (nicht nach internem Modul):

| Tab             | Inhalt                                                                                            |
| --------------- | ------------------------------------------------------------------------------------------------- |
| **Erzeugen**    | Generate, HTML-Links, Sprache, Wann; Forum-Karte / Filter / PDF unter Weitere Einstellungen       |
| **Hauswissen**  | Playbook, Notizen (Adapter / Raum / Funktion), optionale KI-Vorschläge, Mermaid - ohne Ausblenden |
| **Gäste**       | Hide-Räume/Adapter, Skriptnamen, Onboarding-Kapitel - nur sichtbar wenn Gäste an                  |
| **Darstellung** | Theme, Kapitel Admin/Familie, CSS, Custom-Abschnitte                                              |
| **Extra**       | Benachrichtigung + KI                                                                             |

Profil-Dropdown steuert **nicht** mehr „welche HTML existiert“. HTML-Dateien: Admin und Familie immer; Gäste optional.

Reihenfolge: [TODO § 3.5](/#/docs/adapterref/iobroker.autodoc/TODO.md#instanz-ui-jobs).

---

<a id="admin-ui-react-zielbild"></a>

## Festlegung - Instanz-UI React (2026-11-28)

**jsonConfig** bleibt die laufende Hülle, bis Admin `adminUI.config: react` kennt. Kapitel-Listen sind React-Widgets; `native` bleibt JSON-String. KI-Zugang: **Aus | System-KI** (`system.ai`), **nicht** `@iobroker/ai-gui` (das Paket ist Editor-Chat).

**Beschluss:** ein `native`-Schema, Feature-Parität hinter der json-Hülle. Cutover erst, wenn Admin `react` als Config-Typ hat. Keine Asset-Galerie.

Checkboxen: [TODO § 3.2](/#/docs/adapterref/iobroker.autodoc/TODO.md#admin-react).

---

<a id="plattform-ki-mcp-2026-11"></a>

## Festlegung - Plattform KI / MCP / Admin 8 (2026-11-28)

| Thema                | Beschluss                                                                                                                       |
| -------------------- | ------------------------------------------------------------------------------------------------------------------------------- |
| **Context-Pack**     | Kleines Artefakt unter `/files/` als Default für Modelle/`sendTo`. `doc.json` bleibt voll.                                      |
| ** `sendTo` **         | Lesekommandos für Pack/Meta/Raumkurz; `generateNow` mit User-Recht wo der Controller den User setzt.                            |
| **KI-Provider**      | Nur **Aus \| System-KI** (`system.ai` via `@iobroker/ai-core`). Kein Instanz-Ollama/Key/**Modell**. Opt-in, kein stilles Erben. |
| **Skript-KI**        | Kommentar/`common.desc` zuerst; `common.source` nur Lücken. Blockly/Rules nur Name. Variante B = Backup.                        |
| **Geräte / Absicht** | DM-Kanal-`role` + `@iobroker/type-detector` Best Effort; optionale Objekt-Notiz über den AutoDoc-Reiter.                        |
| **Nicht**            | Eigener MCP-Server; Cursor-Abo als `aiApiKey`. Controller-Minimum nicht nur für das `sendTo`-User-Feld.                         |

Reihenfolge: [TODO § 3.1](/#/docs/adapterref/iobroker.autodoc/TODO.md#plattform-2026-11).

### Reconnaissance (Live, 2026-11-29)

| Komponente                         | Stand                                                    | Für AutoDoc                                                                                                                |
| ---------------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------- |
| **js-Controller**                  | Live **7.2.5** (Adapter-Minimum). **8.0.0-beta.0** extra | `sendTo`-User Pflicht. `supportedMessages.help` gesetzt; Assistenten nutzen es ab Controller 8. `diskSelector` weiter 8.x. |
| **Administrator**                  | 8.x, KI-Assistent, MCP, ** `system.ai` **                  | Assistent = Bedienung. AutoDoc: Context-Pack + `sendTo`.                                                                   |
| ** `@iobroker/ai-core` / `ai-gui` ** | geteilt Admin / javascript 10.4+                         | `ai-core` für Generate. ** `ai-gui` = Chat** - nicht in AutoDoc (kein zweites Chat-UI).                                     |
| **javascript**                     | 10.4+: Editor-KI, `execute` mit User                     | AutoDoc erklärt denselben Quelltext nicht an einen zweiten Key.                                                            |
| **iobroker.mcp** / Admin-`/mcp`    | Streamable HTTP, ACL                                     | Clients lesen `/files/` und `sendTo`.                                                                                      |
| **ioBroker.repositories**          | ** `autodoc` in latest**                                  | **stable** weiter [#74](https://github.com/crunchip77/ioBroker.autodoc/issues/74).                                         |

Bei Controller-/Admin-Sprüngen diese Tabelle **ersetzen**, nicht stapeln.

---

<a id="ki-skript-festlegung"></a>

## Festlegung - KI + Skriptquellcode

| Frage           | Beschluss                                                                                             |
| --------------- | ----------------------------------------------------------------------------------------------------- |
| **A / B**       | **A** live (`aiAnalyzeScriptSources`) ✅. **B** an Backup gekoppelt.                                   |
| **Tiefe**       | Pro Skript Kurztext wenn Feature an; optional eine globale Zusammenfassung; Admin ohne KI-Marketing.  |
| **Datenschutz** | Opt-in, Heuristik gegen Secrets (wie `filterNative`), kein Vollversprechen.                           |
| **Provider**    | **Aus \| System-KI**. Alte Instanz-`aiProvider`-Werte werden ignoriert.                               |
| **Quelle**      | Kommentar/`common.desc` zuerst; voller `common.source` nur bei dünnem Intent. Blockly/Rules nur Name. |

---

<a id="system-visitenkarte-festlegung"></a>

## Festlegung - System-Visitenkarte

Umgesetzt: jsonConfig `textSendTo` ** `getForumCard` **, State `info.forumCardPlain`, `lib/forumCard.js`, Diagnose-HTML.

| Frage         | Beschluss                                                                            |
| ------------- | ------------------------------------------------------------------------------------ |
| **Wo**        | Instanz-UI (React-Tab hinter jsonConfig-Hülle). HTML-Snippet in Admin-Doku behalten. |
| **Linkziel**  | Plaintext, forumtauglich, kein HTML in der Zwischenablage.                           |
| **Templates** | Kapitel „nur System“ ersetzt den Copy-Button **nicht**.                              |

---

<a id="custom-templates-detail"></a>

## Custom Templates

Sinnvoll: Kapitel ein/aus + Reihenfolge, Theme/Presets, freie Markdown-Sektionen. **Nicht:** eigene Datenabfragen oder Handlebars-Volltemplates.

**Da:** Hide-JSON (Admin/User/Onboarding), Order-JSON, `htmlThemePreset` + Theme-Felder, `customDocSectionsJson`, PDF.

**Da:** Kapitel-Liste mit Ziehen/Pfeilen in React (`ChapterLayout`). jsonConfig-Hülle.

---

<a id="zukunftsvision"></a>

## Ideen (kein zweites TODO)

Forum ([Test Adapter autodoc](https://forum.iobroker.net/topic/84267/test-adapter-autodoc/)): Auto-Inventar **plus** Zusammenhänge, die ioBroker nicht kennt (Umgebung, Absicht). Standardnutzung muss **ohne** Extra-Pflege lohnen; Manuelles ist opt-in und dünn.

**Noch offen / nur stückweise:**

- Automatisierungs-Semantik über Skripte hinaus (Szenen, Node-RED, …) - **Best Effort** + Transparenz. Admin-Kapitel **Automatisierung im Überblick** ✅ 0.9.48; Familie nennt die Regel-Engine-Adapter, nicht die Flows.
- Kuratierte „Warum“-Ebene: Objekt-Reiter AutoDoc (Paket 8) ✅; native-Notizen bleiben.
- Leere Räume / Notizen ohne Treffer und Instanz-`alive`/`connected` (nur wenn der State da ist) ✅.
- Gäste: ein Satz bei **≥ 5** Inventar-Deltas ✅.
- Setup-Punktzahl nur manuelle Felder; Scan/Tiefe ohne Mittelwert; KI nicht in der Note ✅.
- Erstlauf: Erzeugen + Links; Forum/PDF eingeklappt. Familie-Sätze aus dem Scan. KI-Notizen nur Vorschlag zum Übernehmen ✅.
- Weitere Diagnose-Signale nur bei harten Daten.

**Plattform-Brücken** (DM, `system.ai`, Context-Pack, `sendTo`) sind der **geprüfte Stand** - `main`/npm extra. Rest in [TODO § 3.2-3.3](/#/docs/adapterref/iobroker.autodoc/TODO.md#admin-react) (Cutover, `diskSelector`).

---

<a id="architektur-grenzen"></a>

## Architektur

Drei Schichten in **dieser** Datei (kein zweites Architektur-Doc): **Ist** (Code), **Leitplanken** (neue Features), **offen** (bewusst unentschieden).

### Dateien vs. Datenpunkte

Kanonisch: ** `/files/autodoc.<instanz>/` **, pro Lauf überschrieben, kein Archiv im Adapter. Ab **0.9.39** sind große `documentation.*`-Datenpunkte **Platzhalter**. Hashes: `documentation.exportHashes`. Optional ** `exportPath` ** (NAS/`file://`) zusätzlich - nie Pflicht.

**jsonl:** Dateien auf der Festplatte, DB bleibt schlank. **Redis:** Blobs im RAM - **keine** Fotos in `/files/`.

Admin (8081) ist der universelle Viewer; der Web-Adapter ist optional.

<a id="architektur-medien-mvp"></a>

### Medien (MVP)

| Bedarf                      | Lösung                                                                                                                                                                |
| --------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Fotos / große PNG           | **https\://-URLs**, kein Upload in die ioBroker-Dateischicht                                                                                                          |
| SVG / QR / kleine Diagramme | generiert (QR) oder **opt-in** Mermaid (`enableManualMermaid`)                                                                                                        |
| Portable Kopie              | `exportPath` + relative Pfade / eingebettetes SVG                                                                                                                     |
| Mermaid                     | Bei Generierung **SVG** (`@mermaid-js/mermaid-cli`), sonst `<pre>` + jsDelivr-Fallback. Markdown: Codeblock mit dem Quelltext. Chromium **Best Effort** (Docker/LXC). |

Kein Asset-Upload-Tab. Soft-Empfehlung: Dateien unter `/files/autodoc.*` deutlich unter \~500 KB; bei Redis strenger.

### Leitplanken (Schicht 2)

| Thema         | Regel                                                             |
| ------------- | ----------------------------------------------------------------- |
| Artefakte     | `/files/`, nur neueste Version                                    |
| Redis         | keine großen Binärdateien über AutoDoc                            |
| `exportPath`  | opt-in, vom Master in Multihost                                   |
| Portable HTML | kein CDN für den Kern; QR/Mermaid als SVG, wenn möglich           |
| Graphen       | nur **opt-in** kuratiertes Mermaid; kein automatischer Host-Graph |

### Backup der Installation vs. „Backup-Anbindung“

Das Standard-ioBroker-Backup enthält Objekte, Datenpunkte (Platzhalter) und `/files/autodoc.*`. ** `exportPath` ** nur, wenn der Ordner **extra** gesichert wird. Externe URLs: nur der Link.

**Phase-5-Idee** „Doku aus Backitup-`tar.gz`“ ist **etwas anderes** (Offline/Migration) - [TODO § 4](/#/docs/adapterref/iobroker.autodoc/TODO.md#zurueckgestellt).

<a id="multihost-plan"></a>

### Multihost

AutoDoc auf dem **Master** (Warnung, keine harte Sperre). Host-Karten im Admin bei >1 Host. Export-Pfad = Dateisystem des Masters (NAS-Mount sinnvoll). Host-Übersicht = Karten/Tabelle, **kein** automatischer Mermaid-Graph.

---

## Bewusst weggelassen

| Besonderheit                                             | Grund                                                   |
| -------------------------------------------------------- | ------------------------------------------------------- |
| Ungefilterte Groß-Graphen                                | Mermaid nur kuratiert / klein                           |
| Auto-Host-Mermaid                                        | Host-Karten/Tabelle reichen; Nutzer-Diagramm nur opt-in |
| Voll-AST aller Live-Skripte                              | Aufwand, Last                                           |
| REST / Webhooks / Mobile / Kollaboration / Smart-Speaker | außerhalb des Scope                                     |
| Eigener MCP-Server                                       | Admin-MCP / `iobroker.mcp`                              |
| HTTP-Asset-Server                                        | erst bei echtem Bedarf                                  |