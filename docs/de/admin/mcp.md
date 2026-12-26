---
title:       "KI-Zugang (MCP)"
lastChanged: "26.12.2026"
---

# KI-Zugang über MCP

MCP steht für *Model Context Protocol*, einen offenen Standard, über den
KI-Anwendungen die Werkzeuge anderer Systeme benutzen. ioBroker bietet einen
solchen **MCP-Server** an. Ein KI-Client wie Claude (im Browser, in Claude
Desktop oder Claude Code), ChatGPT, Codex oder Gemini CLI kann damit gezielt
Datenpunkte lesen, Geräte schalten, die Historie abfragen oder ins Protokoll
sehen. Jeder Zugriff läuft über ein fest definiertes Werkzeug und mit den Rechten
eines ioBroker-Benutzers.

Der Weg ist umgekehrt zum [KI-Assistenten im Admin](/docs/admin/assistant.md):
Dort ruft ioBroker ein Sprachmodell auf und braucht dafür einen API-Schlüssel.
Über MCP ruft die KI ioBroker auf. Dafür genügt das normale Chat-Abonnement des
KI-Anbieters, ein API-Schlüssel ist nicht nötig.

<img src="media/mcp_claude.webp" width="900" alt="Claude Desktop fragt über MCP die Temperaturhistorie eines Raums ab" />

?> Soll die KI in der ioBroker-Dokumentation nachschlagen, statt auf die eigene
Installation zuzugreifen, ist ein anderer Server zuständig: die
[Doku-Suche für KI (RAG)](/docs/admin/rag.md). Beide lassen sich gleichzeitig
verbinden.

## Wo der MCP-Server herkommt

Es gibt zwei MCP-Server, beide auf Grundlage desselben Pakets
`@iobroker/mcp-server`:

* **Der Adapter [mcp](/adapters/mcp)** ist der vollständige Server für fremde
  KI-Clients. Er läuft eigenständig auf einem eigenen Port, voreingestellt
  **8011**, oder als Erweiterung einer vorhandenen `web`-Instanz. Dann teilt er
  sich deren Port, Anmeldung und Zertifikate.
* **Der Admin** bringt einen eingebauten MCP-Endpunkt mit. Er ist vor allem dafür
  da, den KI-Assistenten des Admin mit einem eigenen Client zu nutzen, siehe
  [KI-Assistent](/docs/admin/assistant.md), Abschnitt *Ohne eigenen Schlüssel*.

Der Adapter **assistant** benutzt dieselben Werkzeuge, aber intern: Er bringt
sein eigenes Sprachmodell mit und braucht keinen fremden Client.

## Was der Server anbietet

* **Lesen und Untersuchen:** Werte einzelner oder vieler Datenpunkte, auch mit
  Platzhaltern wie `hue.0.*.brightness`; Objektsuche nach Name, Rolle, Raum oder
  Adapter; die nach Räumen gruppierte Geräteliste; Instanzen, Adapter, Hosts,
  Räume und Funktionen; Protokolle, Dateien und Systeminformationen.
* **Historie:** Abfragen über die History-Adapter mit Auswertungen wie Minimum,
  Maximum, Mittelwert, Perzentil oder Integral.
* **Adapter-Repository:** Das Modell kann alle Adapter durchsuchen, auch die noch
  nicht installierten, und so etwa beantworten, welcher Adapter zu einer Wallbox
  passt.
* **Schalten:** Werte setzen, auch mehrere auf einmal, etwa „alle Lichter aus“.
* **Ändern:** Objekte und Dateien ändern, Instanzen steuern, Adapter verwalten,
  Skripte ändern, Nachrichten an andere Adapter senden. Diese Werkzeuge sind ab
  Werk ausgeschaltet, siehe unten.

## Drei Wege zum Server

**1. Im eigenen Netz.** Läuft der KI-Client auf einem Rechner im selben Netz,
etwa Claude Code, Codex oder Gemini CLI, spricht er den Server direkt über
seine lokale Adresse an, zum Beispiel `http://192.168.1.10:8011/mcp`. Aus dem
Internet muss nichts erreichbar sein. In Claude Code genügt ein Befehl, Adresse
und Port sind durch die eigenen zu ersetzen:

```bash
claude mcp add --transport http iobroker http://192.168.1.10:8011/mcp
```

**2. Über den ioBroker-Fernzugriff.** Der Client verbindet sich mit
`https://mcp.iobroker.in/mcp`, angemeldet wird mit dem
[ioBroker.pro](https://iobroker.pro)-Konto. Ein Port muss nicht geöffnet werden.
Das ist der empfohlene Weg für Claude im Browser und ChatGPT, denn diese Dienste
verbinden sich aus der Cloud und erreichen keine lokale Adresse.

Voraussetzungen:

* ein ioBroker.pro-Konto mit Assistenten- oder Fernzugriffs-Lizenz, siehe
  [Cloud-Lizenzen](/docs/licenses/cloud.md),
* der [iot-Adapter](/docs/cloud/iot.md), in dessen Einstellungen die
  MCP-Instanz ausgewählt wird.

Beim Einrichten öffnet sich eine Anmeldeseite von ioBroker. Dort meldet man sich
mit dem ioBroker.pro-Konto an und erlaubt den Zugriff. Der KI-Client bekommt das
Passwort nie zu sehen.

<img src="media/mcp_verbindung.webp" width="900" alt="Die Anmeldeseite von ioBroker beim Verbinden eines KI-Clients" />

**3. Direkt aus dem Internet.** Die eigene Installation ist per HTTPS aus dem
Internet erreichbar, über eine Portweiterleitung oder einen Reverse Proxy.
Angemeldet wird mit einem ioBroker-Benutzer, die Clients nutzen dafür OAuth,
also eine Anmeldung im Browser. Außer für `localhost` ist HTTPS Pflicht. Hinter
einem Reverse Proxy muss im Adapter die öffentliche Adresse eingetragen sein.

### In den Clients eintragen

* **Claude im Browser und Claude Desktop:** ioBroker als benutzerdefinierten
  Connector anlegen. Das geht in allen Tarifen, im kostenlosen mit einem
  Connector.
* **ChatGPT:** Dafür ist der Entwicklermodus nötig, der ab dem Tarif Plus zur
  Verfügung steht.
* **Claude Code, Codex, Gemini CLI:** die Adresse als HTTP-MCP-Server
  eintragen, wie oben gezeigt.

Fertige Anleitungen für ChatGPT und Claude stehen in der Dokumentation des
[mcp-Adapters](/adapters/mcp).

## Rechte und Sicherheit

Ein Modell kann nur untersuchen und ändern, worauf es Zugriff hat. Zwei
Einstellungen entscheiden darüber.

**Der Benutzer.** Alle Zugriffe laufen mit den Rechten eines ioBroker-Benutzers.
Mit Anmeldung ist das der angemeldete Benutzer, ohne Anmeldung der im Adapter
eingestellte Standardbenutzer. Am wirksamsten ist ein eigener Benutzer für die
KI mit eingeschränkten Rechten, siehe [Benutzer](/docs/admin/users.md).

**Die Freigaben.** Alle Optionen, die das System verändern, sind ab Werk
ausgeschaltet: Objekte und Dateien ändern, Instanzen steuern, Adapter verwalten,
Skripte ändern und Nachrichten an andere Adapter senden. Ist eine Option aus,
wird das Werkzeug dem Modell gar nicht erst angeboten. Man schaltet nur ein, was
man wirklich braucht.

<img src="media/mcp_einstellungen.webp" width="900" alt="Die Einstellungen des mcp-Adapters mit den Freigaben" />

!> Ohne Anmeldung kann jeder im eigenen Netz auf den MCP-Server zugreifen. Das
ist nur in einem vertrauenswürdigen Netz vertretbar, und der Standardbenutzer
sollte dann nicht `admin` sein.

?> Vor gefährlichen Aktionen wie dem Löschen eines Objekts oder dem Stoppen einer
Instanz fragen geeignete Clients standardmäßig nach. Was das Modell liest,
Objekte, Werte und Protokolle, geht an den Anbieter des KI-Clients.
