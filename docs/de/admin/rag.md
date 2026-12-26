---
title:       "Doku-Suche für KI (RAG)"
lastChanged: "26.12.2026"
---

# Doku-Suche für KI: der RAG-Server

Sprachmodelle kennen ioBroker nur aus ihren Trainingsdaten, und die sind oft
veraltet. Dann nennt die KI Funktionen, die es nicht gibt, oder Einstellungen,
die längst umgezogen sind. Der **RAG-Server** von ioBroker hilft dagegen: Die KI
sucht vor der Antwort in der aktuellen Dokumentation und bekommt die passenden
Abschnitte samt Quelle.

RAG steht für *Retrieval Augmented Generation*: erst nachschlagen, dann
antworten.

```text
https://rag.iobroker.net/mcp
```

Das ist die Adresse für jeden KI-Client, der entfernte MCP-Server unterstützt.
Der Server ist öffentlich. Zum Suchen braucht man weder ein Konto noch einen
Schlüssel, und in ioBroker ist nichts zu installieren.

?> Die Adresse ist nur für KI-Clients gedacht. Im Browser geöffnet, zeigt sie
eine leere Seite oder den Fehler 405. Das ist normal und keine Störung. Ob der
Server läuft, zeigt
[rag.iobroker.net/health](https://rag.iobroker.net/health).

## Unterschied zum KI-Zugang

Beide Server sprechen MCP, haben aber verschiedene Aufgaben:

| | RAG-Server | [KI-Zugang (MCP)](/docs/admin/mcp.md) |
|---|---|---|
| Kennt | Dokumentation und Quellcode | die eigene Installation |
| Beantwortet | „Wie lege ich einen Alias an?“ | „Welche Fenster sind offen?“ |
| Kann schalten und ändern | nein | ja, soweit freigegeben |
| Läuft | im Internet, für alle | auf dem eigenen ioBroker |
| Anmeldung | keine | ioBroker-Benutzer oder ioBroker.pro-Konto |

Am meisten bringen beide zusammen: Über den KI-Zugang sieht das Modell die
echten Objekte, über den RAG-Server schlägt es nach, wie man damit richtig
umgeht.

?> Der RAG-Server sieht die eigene Installation nicht. Seine Ergebnisse sind
Hintergrundwissen, nicht der Zustand der eigenen Anlage.

## Was durchsucht wird

* die Dokumentation von ioBroker, also auch diese Seiten,
* die Dokumentation der Adapter, soweit deren Lizenz es erlaubt,
* Quellcode und Dokumentation wichtiger Bausteine wie js-controller und
  adapter-core,
* Vorlagen und Beispiele für Adapterentwickler,
* die geprüfte Wissenssammlung
  [ioBroker/ai-knowledge](https://github.com/ioBroker/ai-knowledge) mit
  Stolperfallen und Lösungen, die noch nicht in der Dokumentation stehen.

Der Index wird täglich erneuert. Eine Änderung an der Dokumentation ist also in
der Regel am nächsten Tag zu finden.

## Verbinden

**Claude Code**

```bash
claude mcp add --transport http --scope user iobroker-docs https://rag.iobroker.net/mcp
```

**Codex**

```bash
codex mcp add iobroker-docs --url https://rag.iobroker.net/mcp
```

**Gemini CLI**

```bash
gemini mcp add --transport http --scope user iobroker-docs https://rag.iobroker.net/mcp
```

In Claude Code und Gemini CLI zeigt danach der Befehl `/mcp`, ob die Verbindung
steht.

**Claude im Browser und Claude Desktop:** in den Einstellungen für Connectors
einen benutzerdefinierten Connector mit der Adresse oben anlegen und die
Variante ohne Anmeldung wählen. Im kostenlosen Tarif ist nur ein eigener
Connector möglich. Wer ihn schon für den KI-Zugang verwendet, muss sich
entscheiden.

**ChatGPT:** einen eigenen MCP-Server mit der Adresse oben und ohne
Authentifizierung hinzufügen. Ob das möglich ist, hängt vom Tarif und vom
Arbeitsbereich ab.

Die einzelnen Schritte für jeden Client, auch für die Programmierschnittstellen
der Anbieter, stehen in der
[Anleitung zum RAG-Server](https://iobroker.github.io/ai-knowledge/de/).

## Die Werkzeuge

Welches Werkzeug passt, entscheidet das Modell selbst.

| Werkzeug | Aufgabe |
|---|---|
| `search_iobroker_docs` | Sucht in allen Quellen: Skripte, Adapter, Objekte, Blockly, Visualisierung, Admin, Installation, Fehlermeldungen |
| `search_adapter_development` | Sucht nur in dem, was Adapterentwickler brauchen: Entwicklerdokumentation, Vorlagen, Beispiele, Regeln des Repository-Checkers |
| `propose_knowledge` | Schlägt einen Eintrag für die Wissenssammlung vor. Dafür ist ein Schreib-Token der Betreuer nötig |

## Gut fragen

Man fragt in eigenen Worten, zum Beispiel:

* „Wie sichere ich meine ioBroker-Installation und stelle sie wieder her?“
* „Wie aktualisiere ich den js-controller?“
* „Gehört der build-Ordner eines TypeScript-Adapters ins Git-Repository?“

Ein paar Hinweise helfen dabei:

* Antwortet das Modell aus dem Gedächtnis, genügt ein Satz: „Such zuerst in der
  ioBroker-Dokumentation.“
* Nach der Quelle fragen: „Nenn die Datei, aus der du das hast.“ So lässt sich
  die Antwort prüfen.
* Fehlermeldungen im genauen Wortlaut aus dem Protokoll übernehmen.
* Die Version nennen, wenn es darauf ankommt, etwa „Admin 8“.

Eine Suche kann einige Sekunden dauern.

!> Die Suchanfragen gehen an `rag.iobroker.net`. Passwörter, Tokens, IP-Adressen
und persönliche Daten gehören nicht hinein. Beim Kopieren aus dem Protokoll
sollte man sie vorher entfernen.

## Für Adapterentwickler

Damit ein KI-Agent nachschlägt, bevor er Code schreibt, kommt eine Anweisung in
die Datei `AGENTS.md` oder `CLAUDE.md` des Adapters:

```text
Before you write or change ioBroker adapter code, search with
search_adapter_development (MCP server https://rag.iobroker.net/mcp) for the
API, the templates and the rules of the repository checker.
```

## Ohne MCP: die REST-Schnittstelle

Eigene Programme und Skripte fragen den Server direkt per HTTP:

```bash
curl https://rag.iobroker.net/query \
  -H "Content-Type: application/json" \
  -d '{"question": "How do I create an alias for a state?", "top_k": 3}'
```

| Feld | Bedeutung |
|---|---|
| `question` | die Frage, 2 bis 2000 Zeichen |
| `top_k` | Anzahl der Treffer, 1 bis 20, voreingestellt 5 |
| `topic` | grenzt die Suche ein: `docs` für die Benutzung, `dev` für die Adapterentwicklung, `adapter` für die Dokumentation einzelner Adapter |

In der Antwort stehen unter `sources` die Treffer mit Datei, Abschnitt und
Lizenz und unter `context` alle Textstellen am Stück, fertig für einen Prompt.
Unter [rag.iobroker.net/docs](https://rag.iobroker.net/docs) lässt sich die
Schnittstelle ausprobieren.

## Selbst betreiben

Wer keine Suchanfragen nach außen geben möchte, betreibt den Server im eigenen
Netz. Der Quellcode steht unter der MIT-Lizenz im Projekt
[ioBrokerRAG](https://github.com/bloop16/ioBrokerRAG), dort ist auch
die Installation beschrieben. Nötig sind Python 3.12 oder 3.13, etwa 6 GB
Arbeitsspeicher und 16 GB Speicherplatz.

!> Der erste vollständige Aufbau des Index dauert ohne Grafikkarte viele
Stunden, laut Projekt etwa 17. Zum Ausprobieren gibt es einen kleinen Index, der
mit der Option `--quick` gebaut wird.

Der eigene Server ist danach unter `http://<host>:8321/mcp` erreichbar, wenn er
mit diesem Port und für das eigene Netz gestartet wurde. Die Fragen an das
Sprachmodell selbst gehen weiterhin an dessen Anbieter, es sei denn, auch das
Modell läuft im eigenen Netz.

Der Adapter [pi-agent](/adapters/pi-agent) kann einen solchen Server ebenfalls
nutzen. Die Adresse wird in seinen Einstellungen im Block zur
Dokumentationssuche eingetragen, ohne `/mcp` am Ende.

## Wissen beitragen

Fehlt etwas oder ist etwas falsch, gibt es zwei Wege:

* **Die Dokumentation verbessern**, siehe
  [Einen Artikel schreiben](/docs/community/doc.md).
* **Einen Eintrag für die Wissenssammlung vorschlagen**, über das
  [Formular auf GitHub](https://github.com/ioBroker/ai-knowledge/issues/new?template=knowledge.yml)
  oder als Pull Request. Die Einträge sind auf Englisch, brauchen eine Quelle und
  werden vor der Aufnahme geprüft.

## Weiter

* [KI-Zugang (MCP)](/docs/admin/mcp.md)
* [KI-Assistent](/docs/admin/assistant.md)
