---
chapters: {"pages":{"en/adapterref/iobroker.autodoc/README.md":{"title":{"en":"ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/README.md"},"en/adapterref/iobroker.autodoc/CONTRIBUTING.md":{"title":{"en":"Contributing to ioBroker.autodoc"},"content":"en/adapterref/iobroker.autodoc/CONTRIBUTING.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.md":{"title":{"en":"AutoDoc — user guide (first steps)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md":{"title":{"en":"AutoDoc — Konfiguration der Instanz (Wiki)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/README.de.md"},"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md":{"title":{"en":"ioBroker-Adapterentwicklung — Referenzen (adapter-neutral)"},"content":"en/adapterref/iobroker.autodoc/docs/iobroker-adapter-references.md"},"en/adapterref/iobroker.autodoc/TODO.md":{"title":{"en":"AutoDoc — TODO"},"content":"en/adapterref/iobroker.autodoc/TODO.md"},"en/adapterref/iobroker.autodoc/PLAN.md":{"title":{"en":"AutoDoc — Projektplan"},"content":"en/adapterref/iobroker.autodoc/PLAN.md"},"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md":{"title":{"en":"Echte Screenshots für den User-Guide (optional)"},"content":"en/adapterref/iobroker.autodoc/docs/user-guide/assets/SCREENSHOTS.md"}}}
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.autodoc/README.md
title: ioBroker.autodoc
hash: uZNsA2IU3LIz1MGFHFoeDGrglSGZ5/iJdbGjSXYdWws=
---
![Logo](../../../en/adapterref/iobroker.autodoc/admin/autodoc.png)

![Testen und Release](https://github.com/crunchip77/ioBroker.autodoc/workflows/Test%20and%20Release/badge.svg)

# ioBroker.autodoc

Erstellt automatisch strukturierte Dokumentationen (HTML, Markdown, JSON) für Ihre ioBroker-Installation – bei Bedarf, nach einem Zeitplan oder bei Systemänderungen.

## Inhalt

- [Funktion](#what-it-does)
- [Installation](#installation)
- [Konfiguration](#configuration)
- [Beispiele zum Kopieren](#copy-paste-examples) ([Mermaid](#mermaid-cookbook-examples) · [JSON](#json-cookbook-snippets) · [CSS](#html-custom-css-examples))
- [Änderungsprotokoll](#changelog)
- [Lizenz](#license)

## Was es tut

Eine Wissensbasis, drei Ansichten. Ein Lauf durchsucht Adapter, Hosts, Räume, Funktionen, Skripte, Aliase, Userdata - und Sie ergänzen, was ioBroker nicht sehen kann (Strom, Netzwerk, Absicht).

| Profil                 | Publikum  | Fokus                                                                                              |
| ---------------------- | --------- | -------------------------------------------------------------------------------------------------- |
| **Administrator**      | Betreiber | Vollständiges Archiv: Instanzen, Hosts, Skripte, Wartung, Diagnose                                 |
| **Nutzer / Familie**   | Haushalt  | Gleiches Haus, verständliche Sprache                                                               |
| **Onboarding / Gäste** | Besucher  | Willkommensseite, QR / neueste HTML; **Opt-in** (standardmäßig aktiv). Ausblendelisten gelten hier |

Dateien landen unter `/files/autodoc.<instance>/` (neueste HTML plus rotierte `.md` / `.html` / `.json`). Optionale Benachrichtigungen und **KI mit Opt-in** (Admin **System → AI**) können den Text anreichern.

- Eigenständige HTML-Datei pro Profil (Suche, Dunkelmodus, responsives Layout)
- Markdown- und JSON-Export mit konfigurierbarer Rotation
- Wartungshinweise (Einrichtungsbewertung nur anhand der Texte / Basis-URL; Scan separat aufgeführt; deaktivierte Instanzen als Inventar, ohne Abzug)
- Familien-HTML beschreibt Räume aus dem Scan ohne eingetippte Notizen; zusätzlicher Haustext ist optional
- Admin-Oberfläche: **EN / DE / FR** vollständig; andere Sprachen verwenden Englisch, bis sie übersetzt sind ([CONTRIBUTING](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md#admin-ui-translations-i18n)). Generierte Formulierungen folgen **Documentation language**
- Optionale KI über Admin **System → AI** - strikter Opt-in (aus, solange Sie nicht System-KI wählen)

## Installation

1. Öffnen Sie **[ioBroker Admin](https://www.iobroker.net/#en/documentation)** und installieren Sie ** `iobroker.autodoc` ** aus der Adapterliste.
2. Offizieller Index: **[ioBroker.repositories](https://github.com/ioBroker/ioBroker.repositories)** (**latest**).

**Anforderungen**

- **Node.js** ≥ 22 (`package.json` → `engines`)
- **ioBroker.js-controller** ≥ 7.2.5 (`io-package.json` → `common.dependencies`)
- **ioBroker Admin** ≥ 8.0.0 (`common.globalDependencies`) - jsonConfig plus Kapitel-Layout in React (`guiApi` 2)

Weitere Adapter sind nicht erforderlich. Optional: ein **web**-Adapter, um erzeugte Dateien außerhalb des Admin-Dateibrowsers zu öffnen. **PDF** benötigt optional ** `puppeteer` ** im Adapterverzeichnis - siehe [Optionaler PDF-Export](#optional-pdf-export-puppeteer).

**Anleitungen:** [Betreiber-Überblick (EN)](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.md) · [deutsches Konfigurations-Wiki](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md) (Tabs, Screenshots, Demo-Szenario).

## Konfiguration

Konfigurieren Sie die Instanz in **ioBroker Admin** nach Aufgabe:

| Tab                | Aufgabe                                                                                                                                                          |
| ------------------ | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Generate**       | Sprache, Laufzeitpunkt, Markdown-Schwerpunkt, Schalter für Gäste-HTML, HTML-Links nach einem Lauf. Forenkarte, Filter, QR-Basis-URL, PDF unter **More settings** |
| **Home knowledge** | Optionales Playbook und Notizen (über ioBroker hinaus), Mermaid. System-KI kann kurze Zeilen zur Übernahme entwerfen - nicht die Ausblendelisten                 |
| **Guests**         | Nur wenn Gäste-HTML aktiviert ist: Räume/Adapter zurückhalten, Gästekapitel                                                                                      |
| **Appearance**     | Theme, Admin-/Familienkapitel, zusätzliches Markdown                                                                                                             |
| **Extra**          | Optionale Benachrichtigungen und System-KI                                                                                                                       |

Erzeugung: Schaltfläche, Start, Timer oder nach Adapteränderungen (verzögert).

Optionale **why**-Zeile: **Objects** → Objekt → Tab **AutoDoc** (jsonCustom) - ein kurzer Satz. Instanz-**Notizen zu Raum / Adapter / Funktion** unter _Home knowledge_ bleiben der Fallback, wenn das Objekt keine Tab-Notiz hat. Userdata und Aliase zeigen diese Notiz in den HTML-Tabellen.

### Übersicht der Dokumentationsinstanz

**Documentation language** (Tab Generate) legt Überschriften und feste Formulierungen in **allen HTML-Profilen** und im Markdown fest. Die Zusammenfassungszeilen zum Inventarvergleich und zum **Changelog** verwenden bei jeder Neugenerierung diese Sprache - ältere gespeicherte Changelog-Zeilen werden in der **aktuellen** Exportsprache angezeigt.

**Generate → What to include & limits → Hide “changes since last run”** entfernt nur den gelben Deltakasten im HTML/Markdown von **Admin**. Changelog, Familien- und Gäste-HTML bleiben unverändert. Das **Familien**-Profil ergänzt einen kurzen alltagsnahen Satz, wenn mindestens eine Inventaränderung gefunden wurde (beim ersten Lauf übersprungen). **Gäste** erhalten keinen solchen Hinweis.

| Zustand                                                             | Rolle                                                                                                  |
| ------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------ |
| `action.generate`                                                   | Dokumentation ausführen                                                                                |
| `action.exportPdf`                                                  | PDF aus der neuesten HTML unter `/files` (benötigt ** `puppeteer` **; keine vollständige Neugenerierung) |
| `info.lastGeneration` / `info.nextGeneration`                       | Letzter / nächster Lauf                                                                                |
| `info.htmlUrlAdmin` / `info.htmlUrlUser` / `info.htmlUrlOnboarding` | URLs der neuesten HTML-Dateien                                                                         |
| `info.templateVersion`                                              | Ausrichtung von HTML-Vorlage / Renderer                                                                |
| `info.forumCardPlain`                                               | Klartext-„Systemkarte“ für Foren (wird bei der Erzeugung aktualisiert)                                 |
| `documentation.exportHashes`                                        | SHA-256 der neuesten MD / JSON / Admin-HTML; PDF-Hashes werden nach einem PDF-Schritt zusammengeführt  |
| `documentation.markdown` / `.html` / `.json`                        | **Nur kurze Platzhalter** - der vollständige Text steht unter `/files/`                                |

** `sendTo` (Skripte / MCP / Admin-Assistent)** - Instanz `autodoc.0`, der Callback erhält ein Objekt, sofern nicht anders angegeben:

| Befehl                 | Ergebnis                                                                                                                                                                                                            |
| ---------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `getContextPack`       | `{ result: 'ok', pack }` aus `autodoc-context.json` oder `{ result: 'error', error: 'not_generated' \| 'invalid' }`                                                                                                 |
| `getExportMeta`        | Zeitstempel, HTML-URLs, SHA-256 `hashes`, `hasContextPack`                                                                                                                                                          |
| `getRoomBrief`         | optionale Nutzlast `Wohnzimmer` oder `{ room: 'Wohnzimmer' }` → `{ result, query, items }`                                                                                                                          |
| `getForumCard`         | **string** (Klartext für Foren; jsonConfig)                                                                                                                                                                         |
| `generateNow`          | `{ result: 'ok' }` oder `{ result: 'error', error: 'forbidden' }`, wenn `obj.user` gesetzt ist und dem Benutzer die Gruppe **object.write** fehlt. Kein `user` (älterer Controller / Skript / Adapter) → wie bisher |
| `getStatus`            | `{ text, lastGeneration, nextGeneration, lastTrigger, running, htmlUrlAdmin, htmlUrlUser, htmlUrlOnboarding }` (`text` ist die alte einzeilige Zeichenkette)                                                        |
| `getPickNames`         | `{ result, rooms, functions, adapters }` für die Admin-Autovervollständigung                                                                                                                                        |
| `suggestHouseNotes`    | `{ result, suggestions }` erstellt Entwürfe aus System-KI + letztem Kontextpaket; speichert nicht. `{ result: 'error', error: 'ai_off' \| 'no_pack' \| 'empty' \| 'failed' }`                                       |
| `help`                 | `{ help, commands: [{ command, write }] }` für Assistenten (js-controller 8 liest `supportedMessages.help`; 7.2.5 beantwortet den Befehl weiterhin)                                                                 |
| `cancelScriptSourceAi` | wie bisher                                                                                                                                                                                                          |

### Medien, Redis und Zustandsspeicherung (kurz)

- Die kanonischen Exporte liegen unter ** `/files/autodoc.<instance>/` ** und werden bei jedem Lauf **überschrieben**.
- Vollständiges Markdown, JSON und Admin-HTML gibt es **nur** unter `/files/` (`autodoc-latest.*`, Profil-HTML). Skripte, die den vollständigen Text benötigen, sollten `/files/` oder `info.htmlUrl*` lesen.
- Speichern Sie **keine** großen Fotos oder Blobs als Datenpunktwerte in der Objektdatenbank - **besonders bei Redis**. Verwenden Sie externe URLs oder kleines Inline-SVG.

### Öffentliche Basis-URL

Das Onboarding-HTML enthält einen QR-Code und **Link kopieren**. Beide verweisen auf `/files/autodoc.<instance>/autodoc-onboarding.html`, mit vorangestellter **ioBroker-Basis-URL** (**Erweitert** → _ioBroker-Basis-URL (optional)_).

- Verwenden Sie die URL, die Sie im Browser öffnen (Schema, Host, ggf. Port), **ohne abschließenden Schrägstrich**. Beispiele: `https://home.example.com:8081`, `http://192.168.1.10:8081`.
- Leer oder falsch → Gäste erhalten einen defekten oder nur im LAN gültigen Link. Erzeugen Sie ihn nach einer Änderung erneut.

### Optionaler Dateisystemexport (Docker / NAS)

**Dateisystem-Exportpfad** schreibt die drei HTML-Profile in ein echtes Verzeichnis (zusätzlich zu `/files/…`). Ordnen Sie unter **Docker** einen Host-Ordner dem Container zu und setzen Sie den **containerseitigen** Pfad (nicht den Unraid-/Host-Pfad). Siehe die Feldhilfe im Admin.

### Optionaler PDF-Export (Puppeteer)

**Nach bestem Bemühen:** Nach einem erfolgreichen Lauf werden `autodoc-admin.pdf`, `autodoc-user.pdf` und `autodoc-onboarding.pdf` aus dem HTML unter `/files/` erstellt (Headless-Chromium über das optionale ** `puppeteer` ** - gleiche Hauptversionslinie wie ** `@mermaid-js/mermaid-cli` **). Aktivieren Sie unter **Erweitert** die Option **PDF nach jedem Dokumentationslauf erzeugen** oder lösen Sie `action.exportPdf` aus. Die PDFs landen unter `/files/autodoc.<instance>/` und, sofern gesetzt, im Dateisystem-Exportpfad.

Das eingebettete Mermaid-SVG (wenn `mmdc` lief) lässt sich offline drucken; clientseitiges Mermaid von jsDelivr benötigt beim PDF-Export weiterhin Internet. Ohne Chromium wird das PDF mit einer Protokollzeile übersprungen - HTML/Markdown werden trotzdem erstellt.

### KI-Kontexthinweise (Gast vs. Bewohner)

**KI-Kontexthinweise** fließen nur in den LLM-Prompt ein; sie werden **nicht** in der Dokumentation ausgegeben. Beim **Gast-Onboarding** verwenden Sie alltägliche Fakten - IT- oder Projektsprache kann Fachjargon einschleusen; ein Sicherheitsschritt ersetzt dann diesen KI-Block durch neutralen Gasttext. Das Profil **Bewohner / Familie** unterliegt dieser Einschränkung nicht. Konfigurieren Sie dies im Tab **KI**, nachdem Sie **System-KI** gewählt haben (Admin → System → KI).

## Kopierbare Beispiele

Feld-IDs und Syntax: [Mermaid](#mermaid-cookbook-examples) · [JSON-Arrays](#json-cookbook-snippets) · [Eigenes CSS](#html-custom-css-examples).

<h3 id="mermaid-cookbook-examples">Mermaid cookbook examples</h3>

Aktivieren Sie **Mermaid-Diagramm in Dokumentation einbinden** und fügen Sie dann in **Mermaid-Diagramm** (`manualMermaidDiagram`) ein. Verwenden Sie **einfache Zeilenumbrüche** im Feld (kein HTML). Bevorzugen Sie ** `flowchart LR` **, damit breite Diagramme auf die HTML-Seite passen. Sehr große Graphen sind schwer lesbar - teilen Sie Konzepte bei Bedarf auf mehrere Diagramme auf.

**Eingebettetes SVG:** Wenn ** `@mermaid-js/mermaid-cli` ** im Adapter-Verzeichnis installiert ist und die Erzeugung gelingt, werden Diagramme im HTML als Inline-SVG ausgegeben (geeignet für offline / PDF). Schlägt das Einbetten fehl oder fehlt die CLI, behält der Export einen `<pre class="mermaid">`-Block bei, und der Browser lädt Mermaid möglicherweise von jsDelivr - siehe **Optionaler PDF-Export** und ** `docs/user-guide` ** („Optionale Mermaid-CLI“).

Minimaler Überblick von links nach rechts:

```text
flowchart LR
  Internet([Internet]) --> Router[Router]
  Router --> ioB(ioBroker host)
  ioB --> Heating[Heating adapters]
  ioB --> Lights[Lights / rooms]
```

Kleiner **Teilgraph** (zusammengehörige Knoten gruppieren):

```text
flowchart LR
  subgraph LAN["Home LAN"]
    A[js-controller] --> B[javascript.0]
    A --> C[other instances]
  end
```

**Tipps**

- Verwenden Sie ausschließlich **unterstützte Mermaid-** Konstrukte, die sich bereits bewährt haben; ungewöhnliche Direktiven können zu Fehlern führen. `mmdc` Die
- Mermaid ist **optional**: Aktivieren Sie **Mermaid-Diagramm in Dokumentation einbinden** und fügen Sie dann den Quelltext ein. Ausblenden über die Kapitel-ID ** `mermaid` **. Im **Admin** befindet sich das Diagramm unter ** `manual` **; beim **Onboarding** steht es im Begrüßungsbereich.

<h3 id="json-cookbook-snippets">JSON cookbook snippets</h3>

Der Admin speichert diese Felder als **Zeichenketten**; der Inhalt muss **gültiges JSON** sein (`"`-Schlüssel/Zeichenketten, keine nachgestellten Kommas). Eine leere Liste bedeutet Standardwerte. Verwenden Sie ** `[]` **, wo Sie Reihenfolge nicht überschreiben oder nichts ausblenden möchten.

Deutsche **Szenarioseite** („Zuerst ausblenden vs. Neu anordnen“, Copy-Paste-Anleitung mit Bezug auf Schritt 6): **[`README.de.md`— Wiki — Schritt 6](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-json-cookbook)** (`docs/user-guide/`).

**Zulässige Kapitel-IDs** stammen vom Adapter (`lib/docTemplateConfig.js`):

| Profil        | Bestellfelder                | Versteckte Felder              | Anmerkungen                                                                                                                                                                                                                 |
| ------------- | ---------------------------- | ------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Administrator | `adminChapterOrderJson`      | `adminHiddenChaptersJson`      | Standardreihenfolge: `manual`, `system`, …, `appendices`. Owner-Mermaid (optional) ist Teil von ** `manual` **.                                                                                                               |
| Benutzer      | `userChapterOrderJson`       | `userHiddenChaptersJson`       | Zu den Schlüsseln gehören `manual`, `ai`, `guestHelp`, `atAGlance`, `rooms`, `scripts`, `routines`, `ownerPlaybook`, `mermaid`, `adapters`, `custom`, `system`, `troubleshooting` Die                                       |
| Onboarding    | `onboardingChapterOrderJson` | `onboardingHiddenChaptersJson` | Zu den Schlüsseln gehören `welcome`, `quickstart`, `tips`, `guestHelp`, `stats`, `ai`, `capabilities`, `mermaid`, `rooms`, `routines`, `ownerPlaybook`, `automations`, `adapters`, `custom`, `hint`, `system`, `manual` Die |

**Admin neu anordnen** – Systemübersicht direkt nach dem manuellen Kontext einfügen:

```json
["manual", "system", "adapters", "rooms", "automationOverview", "scripts", "schedule", "userdata", "aliases", "maintenance", "diagnosis", "troubleshooting", "custom", "changelog", "appendices"]
```

Admin-Änderungsprotokoll und Anhänge **ausblenden** :

```json
["changelog", "appendices"]
```

**Kapitel „Benutzerskripte ausblenden“:**

```json
["scripts"]
```

**Benutzer umsortieren** - bringen Sie ** `system` ** nach den Räumen nach oben (vollständige Schlüsselliste, sonst dieselben IDs wie bei der Standardreihenfolge):

```json
["manual", "guestHelp", "ai", "atAGlance", "rooms", "system", "scripts", "routines", "ownerPlaybook", "mermaid", "adapters", "custom", "troubleshooting"]
```

**Benutzerdefinierte Markdown-Kapitel** (`customDocSectionsJson`) - Array von Objekten mit ** `title` **, ** `body` ** (oder ** `bodyMarkdown` **), optional ** `profiles` ** (`"admin"` | `"user"` | `"onboarding"`). Lassen Sie ** `profiles` ** weg, damit es in **allen** Profilen angezeigt wird.

```json
[
  {
    "title": "Emergency contacts",
    "body": "## Numbers\n- **Repair:** …\n- **Utility:** …",
    "profiles": ["user", "onboarding"]
  },
  {
    "title": "Operator notes",
    "body": "## Rack layout\nShort **Markdown** only; keep secrets out.",
    "profiles": ["admin"]
  }
]
```

Maximal **12** Abschnitte; sehr lange Körper werden bei der Generierung abgeschnitten.

<h3 id="html-custom-css-examples">HTML custom CSS examples</h3>

Unter **Admin → HTML-Export & zusätzliche Abschnitte** verändern **Schriftart-Stack** (`htmlFontStack`) und **Zusätzliches CSS** (`htmlExtraCss`) nur das **exportierte HTML** (nicht Markdown). Der Renderer umschließt Seiten in `lib/htmlRenderer.js` (`wrapPage`): Links der Seitenleiste befinden sich unter ** `nav ul li a` **, das Layout verwendet ** `#layout` **, ** `nav` ** und ** `main` **. Prüfen Sie das erzeugte HTML, wenn Sie einen Selektor benötigen.

**Schriftartenstapel:** ein CSS `font-family` Liste (riskante Charaktere) `< > { }` werden entfernt). Beispiel für den Einfügevorgang:

```css
"Source Serif 4", Georgia, serif
```

**Zusätzliches CSS:** Fügen Sie kurze Regeln nach dem integrierten Stylesheet hinzu. Verwenden Sie bevorzugt **vorhandene Palette-Tokens** (`var(--link)`, `var(--nav-bg)`, `var(--border)`, `var(--surface)`, … aus den Blöcken `:root` / `body.dark`). ** `htmlThemePreset` ** tauscht diese über `html.autodoc-preset-*`-Klassen aus. Es gibt kein separates `--accent`-Token auf `:root` (einige Komponenten verwenden `var(--accent, #0066cc)` nur als **lokalen** Fallback).

Hier ist ein erster Code-Ausschnitt, den Sie in **Extra CSS** einfügen können:

```css
nav { width: 260px; }
nav ul li a:hover { opacity: 0.92; }
h2 { border-bottom-color: var(--link); }
```

**Mitwirken:** siehe [`CONTRIBUTING.md`](/#/docs/adapterref/iobroker.autodoc/CONTRIBUTING.md).

## Changelog

**Admin `common.news`** in `io-package.json` lists only versions **published on npm** (Adapter Checker **E2004**). The detailed sections below are the **user-facing** changelog (Git-era releases plus npm); older entries are in `CHANGELOG_OLD.md`.

### 0.10.0 (2026-11-30)

Minor after **0.9.48**: job-based Admin tabs, optional guest HTML, System-KI only, and clearer first-run / family docs.

- **Mermaid:** removed auto host topology (`autoMermaidHostGraph`). Manual diagram is **opt-in** (`enableManualMermaid`); existing instances that already have diagram text keep it until they turn the option off. `io-package.json` no longer defaults the flag to `false` (that would wipe diagrams on Git/npm upgrade).
- **Context-Pack:** each generate writes compact `autodoc-context.json` under `/files/` (inventory, delta, rooms, forum card, maintenance gaps). Full model stays `autodoc-latest.json`.
- **`sendTo`:** `help` (English command list for assistants), `getContextPack`, `getExportMeta`, `getRoomBrief`, `generateNow`, `getStatus`, `getForumCard`, `getPickNames`, `suggestHouseNotes`. `generateNow` needs group **object.write** when the controller sets `obj.user`. js-controller minimum **≥ 7.2.5**. `common.supportedMessages.help` is for js-controller 8 agents; 7.2.5 ignores the flag.
- **Admin React:** instance tabs by job (Generate / home knowledge / guests / appearance / extra). Guest HTML is a switch (default on); when off, that file is not written and the Guests tab is hidden. The profile dropdown is **Markdown focus** only (Admin/Family HTML always). jsonConfig shell, Admin 8, same native keys.
- **Home knowledge:** optional **function notes** (`enum.functions`, same table as room/adapter). No hide-by-function. Room/function/adapter names type-ahead via `sendTo getPickNames` (free text still allowed).
- **system.ai:** instance AI is **Off** or **System-KI** (`aiCredentialType: system`) via `@iobroker/ai-core`. Provider, model and key come only from Admin → System → AI. Leftover instance `aiProvider` / `aiModel` are ignored (no silent inherit). Optional instance timeout only (batch generate).
- **Script KI:** opt-in summaries prefer **comments / `common.desc`**; full `common.source` only when that intent is thin. Blockly/Rules: name only.
- **Devices:** room cards use Device Manager / type-detector kinds (`rgb`, `blind`, …) when present; otherwise ChannelDetector on the channel. Enum membership is unchanged.
- **Object AutoDoc tab:** optional one-line owner note (Objects → AutoDoc). Instance **roomNotes** / **adapterNotes** stay as fallback. Userdata and aliases show the note in the HTML tables. **Emergency short lines** in *My documentation* are a list (add rows), not four fixed fields.
- **Honest gaps:** Admin lists empty rooms and notes that do not match ioBroker; family sees empty rooms in plain language. Enabled instances show `alive`/`connected` when those states exist. Family names rule-engine adapters (scenes/Node-RED) without listing flows. Guest HTML gets one sentence only after **five or more** inventory changes.
- **Setup score:** Admin maintenance percentage is **setup only** (texts / base URL). Scan is pass/fail without mixing into the number; extra hints (diagram, custom chapter, devices in rooms) are unscored; AI is never required.
- **Easier first run:** Generate tab shows the three HTML links after a run; forum/PDF stay under More settings. Family (and guest) room pages add a scan sentence without notes. Optional **System-KI** drafts house-knowledge lines (`sendTo suggestHouseNotes`); Apply then instance Save.

### 0.9.48 (2026-09-22)

- **Admin — Automation overview:** New **Automatisierung im Überblick** chapter collects time-based JavaScript CRON, ioBroker schedule objects, adapter schedule/restart CRON, and a transparent “what AutoDoc cannot list as a schedule” summary for Blockly/subscribe/rule-engine limits.
- **User / Onboarding — automation clarity:** Family docs now keep automation summaries readable even when Blockly/scripts have no `common.desc`; Quick Start counts active JavaScript automations without exposing technical script names to guests.
- **Rooms and functions:** User/Admin exports resolve room/function members through the ioBroker object hierarchy (State → Channel → Device), deduplicate common POWER/state duplicates, show better device names, and list **functions** with per-function devices like the room device hierarchy.
- **HTML UX polish:** Connected systems, host topology, manual Mermaid diagrams, and function sections are collapsible where they would otherwise dominate the page; disclosure arrows use a more consistent muted style. Room notes now live in expanded room details instead of the compact Admin room table.
- **Mermaid / offline SVG:** `@mermaid-js/mermaid-cli` bumped to 11.16.0; logs now point more clearly at missing Chromium libraries, and `scripts/install-chromium-deps-linux.sh` documents Linux/buanet package hints. Renderer marker: `2026.09.22.9`.

### 0.9.47 (2026-09-20)

- **Repository checker (#60):** Maintainer contact email (E4052); README **`## License`** links to [`LICENSE`](https://github.com/crunchip77/ioBroker.autodoc/blob/main/LICENSE) (E6034)
- **CI:** Node.js **26.x** added to adapter test matrix (W3026)
- **Release / provenance:** npm publish via GitHub Actions **`deploy`** job (Trusted Publishing) — fixes missing attestations from workstation **0.9.46** (E2008)
- **Dependencies:** `@tsconfig/node22`, `@iobroker/adapter-core` bumps (Dependabot)
- **Docs:** Maintainer notes for latest re-listing, stable deferred (#54), platform reconnaissance
- **Runtime:** no adapter behavior changes

### 0.9.46 (2026-06-28)

- (mcm1957) `info.summary` state now outputs English text by default
- (mcm1957) Periodic documentation generation switched from `setInterval` to `setTimeout`-at-end — prevents overlapping runs
- (mcm1957) `autoGenerateInterval` code-level minimum clamp of 0.1 h with warning log
- (mcm1957) README: GitHub install instruction removed (E6013)
- (fix) `common.news` 0.9.37 / 0.9.38 / 0.9.44 translated into es, it, nl, pl, pt, ru, uk, zh-cn (E1144)
- (fix) `admin` minimum version bumped to `>=7.8.23`

### 0.9.45 (2026-06-18)

- **ioBroker conformance — object structure:** Added channel parent objects (`action`, `documentation`, `info`, `versioning`) to `instanceObjects` in `io-package.json` — required by ioBroker object checker (E3009) for **ioBroker.repositories** review.
- **ioBroker conformance — timers:** `adapter.delay()` (ioBroker base class) for AI retry delays; `window.setTimeout` / `globalThis.setTimeout` in browser-side and utility code — no bare `setTimeout` in adapter runtime (E5005/W5004 fixes).
- **i18n:** All 10 supported languages translated via `@iobroker/adapter-dev` (Google Translate); `de` and `fr` remain manually maintained. Missing keys synced across all locales.
- **Dependencies:** `@iobroker/adapter-core` → 3.4.1, `cytoscape` → 3.34.0.

### 0.9.44 (2026-05-14)

- **Chapter JSON & logs:** Each documentation run evaluates Admin/User/Onboarding chapter order and hide JSON. **English** adapter **`warn`** lines report invalid JSON shape, **unknown** chapter ids, and **duplicate** ids, with a pointer to the **[German user guide — JSON cookbook](/#/docs/adapterref/iobroker.autodoc/docs/user-guide/README.de.md#wiki-admin-json-cookbook)**. Identical warning **lines** are **deduplicated** per adapter **log** reference (process lifetime). Values read only from **legacy** native keys are labeled **`…Json via native …`** in the log. **`lib/chapterConfigWarnings.js`**; wired from **`DocumentModel.buildDocumentModel`**. **`EXTRA_HIDDEN_CHAPTER_IDS`** exported from **`docTemplateConfig`** for hide-list validation.
- **Admin i18n:** Extended **`?`** help for the six chapter order/hide JSON fields (log + GitHub links under **Which chapters to show (per profile)**) — **DE/FR** translated, **EN** + other locales as fallbacks.
- **Quick Start (5.x.2):** Room highlight **`HIGHLIGHT_CATEGORY_RANK`** extended (**`leak`**, **`co2`**, **`valve`**, **`weather`**, **`sensor`**, …); function areas with equal **member count** tie-break by **name**.
- **HTML template:** **`RENDERER_VERSION`** in **`lib/htmlRenderer.js`** bumped so instances that skip “generate on start” still **regenerate once** after the adapter update (**`info.templateVersion`** vs renderer marker).
- **Docs maintainer:** **`docs/user-guide/assets/SCREENSHOTS.md`** notes that tooltip-only changes often need **no** new PNG.

### 0.9.43 (2026-05-13)

- **Admin / Adapter Checker:** **`common.news`** lists only semver versions that exist as tarballs on **npm** (ioBroker Adapter Checker **E2004**). Removed **`news`** keys **0.9.39**, **0.9.40**, and **0.9.41** — those bumps never shipped to the registry between **0.9.38** and **0.9.42**. Full narrative for **0.9.41–0.9.39** is kept in **`CHANGELOG_OLD.md`** (README changelog window matches the **`common.news`** version set).
- **`common.news` copy:** **0.9.42** admin news now compares against **0.9.38** (last npm release before **0.9.42**).
- **Runtime:** unchanged.

## License

MIT License

Copyright (c) 2026 crunchip77 <crunchip77@gmail.com>

The complete license text is in the [LICENSE](https://github.com/crunchip77/ioBroker.autodoc/blob/main/LICENSE) file.