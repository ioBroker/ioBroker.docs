---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.movieswipe/README.md
title: ioBroker.movieswipe
hash: sHpYom+OV6EY+8MjcMYgKp+AabPt8s9NI6sUCf3Gd8M=
---
![Logo](../../../en/adapterref/iobroker.movieswipe/admin/movieswipe.png)

![Stabil](https://iobroker.live/badges/movieswipe-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.movieswipe.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.movieswipe.svg)
![Lizenz](https://img.shields.io/github/license/sadam6752-tech/ioBroker.movieswipe.svg)
![NPM](https://nodei.co/npm/iobroker.movieswipe.png?downloads=true)
![Testen und Veröffentlichen](https://github.com/sadam6752-tech/ioBroker.movieswipe/actions/workflows/test-and-release.yml/badge.svg)
![Anzahl der Installationen](https://iobroker.live/badges/movieswipe-installed.svg)

# ioBroker.movieswipe

## MovieSwipe PWA-Adapter für ioBroker

Dieser Adapter integriert die MovieSwipe Progressive Web Application (PWA) in ioBroker und bietet:

- **Webserver** - Stellt die MovieSwipe-PWA bereit
- **Datenbanksynchronisation** - Verwaltet Filmdatenbank-Updates von der Kinopoisk-API
- **Konfiguration** - Einfache Einrichtung über die ioBroker-Admin-Oberfläche
- **Überwachung** - Synchronisationsstatus und Fortschritt in Echtzeit

## Merkmale

### 🎬 MovieSwipe PWA

- Wischbasierte Filmentdeckung
- Stimmungsbasierte Filmempfehlungen
- Erweiterte Filter (Genres, Länder, Inhaltstypen, Bewertungen, Filmpreise)
- Verwaltung von Favoriten
- Mehrsprachige Unterstützung (11 Sprachen)
- Für das dunkle Design optimiert
- Offline-fähige PWA

### 🔄 Synchronisationsverwaltung

- Unterstützung mehrerer API-Schlüssel mit automatischer Rotation
- Konfigurierbare Suchkriterien (Bewertung, Stimmenanzahl, Jahresbereich)
- Fortschrittsüberwachung in Echtzeit
- Automatische Fehlerbehandlung und Wiederholungslogik
- Manuelle und zeitgesteuerte Synchronisation

### 📊 Überwachung

- Verbindungsstatus
- Synchronisationsfortschritt (0-100 %)
- Filme insgesamt in der Datenbank
- Nutzung der API-Anfragen
- Zeitstempel der letzten Synchronisation
- Fehlermeldungen

## Installation

1. Öffnen Sie die ioBroker-Admin-Oberfläche
2. Wechseln Sie zum Tab "Adapter"
3. Suchen Sie nach "movieswipe"
4. Klicken Sie auf „Installieren“.

> Der Adapter ist im **Latest**-Repository von ioBroker enthalten. Falls die Suche ihn nicht anzeigt, wechseln Sie in den Systemeinstellungen des Admins das Repository auf "Latest" (oder installieren Sie ihn über die ioBroker-Konsole namentlich mit `iobroker install iobroker.movieswipe`).

Der Adapter wird ohne Filmdatenbank ausgeliefert. Wählen Sie nach der Installation die Datenquelle, geben Sie einen API-Schlüssel ein (siehe [API-Schlüssel](#api-keys)) und starten Sie eine Synchronisation (`sync.start`) oder warten Sie auf die automatische. Die erste Synchronisation füllt die Datenbank. Bis dahin zeigt die MovieSwipe-App einen leeren Katalog mit diesem Hinweis an.

## Konfiguration

### Grundeinstellungen

| Einstellung                    | Beschreibung                                                                                                                                                                                                                                                                  | Standard      |
| ------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------- |
| **Bind-IP-Adresse**            | Schnittstelle/IP, auf der der Webserver lauscht. Leer = erste LAN-IPv4-Adresse, `0.0.0.0` = alle Schnittstellen                                                                                                                                                               | leer (LAN-IP) |
| **Hafen**                      | Webserver-Port für die PWA                                                                                                                                                                                                                                                    | 3000          |
| **HTTPS verwenden**            | Die Web-App antwortet zusätzlich über HTTPS auf einem eigenen Port (siehe unten)                                                                                                                                                                                              | aus           |
| **HTTPS-Port**                 | Port der Web-App über HTTPS; muss sich vom HTTP-Port unterscheiden                                                                                                                                                                                                            | 3443          |
| **Zugriffstoken für Backups**  | Ein selbst gewähltes Passwort; geben Sie denselben Text auf `/backup.html` ein, um die Datenbank herunterzuladen oder wiederherzustellen (er schützt `/api/db/*`). Leer = ungeschützt. Setzen Sie es, wenn der Server aus nicht vertrauenswürdigen Netzwerken erreichbar ist. | leer          |
| **Datenquelle**                | PoiskKino oder TMDB (siehe Datenquellen)                                                                                                                                                                                                                                      | PoiskKino     |
| **Beide Datenbanken behalten** | Die andere Quelle erhält ebenfalls eine eigene Datenbank und Synchronisation; die App wählt den Katalog (siehe Datenquellen)                                                                                                                                                  | aus           |

Die Einstellungen jeder Quelle haben einen eigenen Tab:

| Tab                     | Einstellungen                                                                                                                                                                                                                      | Standardwerte                                |
| ----------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------- |
| **PoiskKino-Datenbank** | API-Schlüssel (einer oder mehrere), jeweils mit eigenem Start- und Endjahr, Mindeststimmenzahl und Mindestbewertung, oder _Jahresbereiche automatisch_; EU-Spiegel; Anfragen pro Lauf und pro Tag; Abfragen pro Tag für KI-Agenten | Jahr ab 2020, 1000 Stimmen, Bewertung 5      |
| **TMDB-Datenbank**      | API-Schlüssel (v3), Sprache und weitere Sprachen, Online-Modus, Start- und Endjahr, Mindeststimmenzahl, Mindestbewertung, Serien; Anfragen pro Lauf und pro Tag                                                                    | ab 2006, 300 Stimmen, Bewertung 6, Serien an |

### HTTPS

iOS behält eine Web-App auf dem Startbildschirm mit ihren Offline-Daten nur, wenn sie von einem sicheren Ursprung stammt. Mit **HTTPS verwenden** öffnet der Webserver einen zweiten Port (Standard 3443), der über HTTPS mit einem Zertifikat aus der Zertifikatssammlung von ioBroker antwortet (**Admin → Einstellungen → Zertifikate**, dasselbe Paar, das der Web-Adapter verwendet): Wählen Sie das öffentliche Zertifikat, den privaten Schlüssel und, falls vorhanden, die Zertifikatskette. Die Adresse steht in `server.httpsUrl`.

Der HTTP-Port bleibt geöffnet: Das Lampa-Plugin auf Fernsehern und Playern lädt darüber, und diese Geräte akzeptieren kein selbstsigniertes Zertifikat. Bei einem selbstsignierten Zertifikat fragt das Telefon einmal nach, ob es dem Zertifikat vertrauen soll; danach können Sie die App über die HTTPS-Adresse zum Startbildschirm hinzufügen. Kann das Zertifikat nicht geladen werden (keins ausgewählt, in der Sammlung nicht vorhanden, Port belegt), bleibt der HTTPS-Port geschlossen und das Protokoll nennt den Grund; HTTP funktioniert weiter.

### Synchronisation

| Einstellung                             | Beschreibung                                                                                                                                                               | Standard |
| --------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------- |
| **Automatische Synchronisation**        | Automatische Synchronisation aktivieren                                                                                                                                    | FALSCH   |
| **PoiskKino-Synchronisationsintervall** | Stunden zwischen zwei automatischen PoiskKino-Synchronisationen                                                                                                            | 24       |
| **TMDB-Synchronisationsintervall**      | Stunden zwischen zwei automatischen TMDB-Synchronisationen (z. B. 2, um eine große Datenbank schneller zu füllen; die Anfragelimits pro Lauf und pro Tag gelten weiterhin) | 24       |

## Verwendung

### Zugriff auf die Anwendung

Nach Installation und Konfiguration:

1. Starten Sie die Adapter-Instanz
2. Öffnen Sie die Anwendungs-URL (angezeigt im Datenpunkt `server.url`)
3. Standard: `http://YOUR_IOBROKER_IP:3000`

### Synchronisation starten

Setzen Sie den Datenpunkt `sync.start` im Tab Objekte auf `true`, um die Synchronisation zu starten.

### Anwendung nach der Synchronisation aktualisieren

Nach einer Synchronisation wird `sync.reloadApp` auf `true` gesetzt. In der App lädt **Einstellungen → Katalog aktualisieren** die neue Datenbank. Wenn sich die Sprache der App ändert, lädt die App die Datenbank dieser Sprache automatisch (bei TMDB mit weiteren Sprachen).

### Fortschritt überwachen

Überwachen Sie den Synchronisationsfortschritt über die folgenden Datenpunkte:

- `sync.status` - Aktueller Status (idle, running, completed, error)
- `sync.progress` - Fortschritt in Prozent (0-100 %)
- `sync.foundMovies` - Anzahl der Filme in der aktuellen Synchronisation
- `sync.newMovies` - Anzahl der neu zur Datenbank hinzugefügten Filme
- `sync.totalMovies` - Filme insgesamt in der Datenbank
- `sync.totalMoviesPoiskkino` / `sync.totalMoviesTmdb` - Filme in der Datenbank jeder Quelle (0 für eine Datenbank, die nicht geführt wird)

## KI-Agenten

Der Adapter beantwortet `help` (`common.supportedMessages.help`), sodass ein KI-Agent wie [ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent) seine Befehle findet und aus der Filmdatenbank Empfehlungen geben kann, was sich anzuschauen lohnt. Alle Befehle werden mit `sendTo("movieswipe.0", command, {...})` gesendet:

| Befehl            | Änderungen                 | Was es tut                                                                                                                                                                                                                                                                                                                                                                                                                                                                              |
| ----------------- | -------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `help`            | NEIN                       | Beschreibung für den Agenten und die Liste der Befehle                                                                                                                                                                                                                                                                                                                                                                                                                                  |
| `suggest`         | Verlauf                    | Zufällige, gut bewertete Titel eines Typs (`movie`, `series`, `cartoon`, `anime`, `any`) mit optionalen Genres, Stimmungen, Bewertung, Dauer, Jahren und Land; lässt alles aus, was in den letzten 30 Tagen angesehen, übersprungen oder vorgeschlagen wurde, und protokolliert das Ergebnis als vorgeschlagen. Jeder Titel hat seine Poster-URL, die der Agent als Foto an Telegram senden kann (`type: "photo"`). Ohne Typ fordert es den Agenten auf, zuerst den Benutzer zu fragen. |
| `search`          | NEIN                       | Suche nach Wörtern aus dem Titel, Regisseur oder Schauspielern sowie mit denselben Filtern, sortiert nach Bewertung, Jahr oder Relevanz; `suggest` und `search` akzeptieren zusätzlich `award`, `awardYear` und `awardWins` (siehe [Auszeichnungen](#awards)).                                                                                                                                                                                                                          |
| `getMovie`        | NEIN                       | Vollständige Karte eines Titels (Beschreibung, Besetzung, Poster, Auszeichnungen)                                                                                                                                                                                                                                                                                                                                                                                                       |
| `awardCategories` | NEIN                       | Die Kategorien einer Auszeichnung (ID, Name, Anzahl der Titel) für den Filter `awardCategory`                                                                                                                                                                                                                                                                                                                                                                                           |
| `similar`         | NEIN                       | Titel ähnlich einem bestimmten Titel: gemeinsame Genres und Stimmungen, Regisseur, Schauspieler, Jahre; lässt angesehene oder übersprungene Titel aus                                                                                                                                                                                                                                                                                                                                   |
| `tasteProfile`    | NEIN                       | Was der Haushalt mag: Genres, Stimmungen, Regisseure, Länder und Schauspieler der angesehenen und gemochten Titel, wobei neuere stärker gewichtet werden. `suggest` mit `byTaste: true` bevorzugt Titel, die dazu passen.                                                                                                                                                                                                                                                               |
| `watchStats`      | NEIN                       | Was in einem Zeitraum angesehen und gemocht wurde (`year`, Standard ist dieses Jahr, oder `"all"`; `from`/`to`; `days`; `kind`: angesehen, gemocht, alle): Anzahl der Titel, Typen, Filmstunden, durchschnittliche Bewertung, die häufigsten Genres, Regisseure, Länder, Jahrzehnte und Schauspieler, die Liste der Titel                                                                                                                                                               |
| `tonight`         | NEIN                       | Titel für heute Abend, die zum Geschmack passen, wenn der Benutzer nichts Bestimmtes angibt: untereinander nicht ähnlich, Filme und Serien gemischt (höchstens die Hälfte Serien), sofern nicht `type` angegeben ist, jeden Tag etwas anders, jeweils mit `why` (gemeinsame Genres, Regisseur, Land, Besetzung); übernimmt die Filter von `suggest`                                                                                                                                     |
| `matches`         | NEIN                       | Titel, die zwei oder mehr Personen des Haushalts in der App gemocht haben (siehe [Haushalt](#household))                                                                                                                                                                                                                                                                                                                                                                                |
| `trailer`         | Ja                         | Die YouTube-Trailer eines Titels mit ihren Links; mit `on: "lampa"` oder `on: "youtube"` wird einer davon auf einem Fernseher abgespielt (siehe [Trailer und Bezugsquellen](#trailers-and-where-to-watch))                                                                                                                                                                                                                                                                              |
| `whereToWatch`    | NEIN                       | Wo ein Titel in einem Land angesehen werden kann: Abonnement, kostenlos, mit Werbung, leihen, kaufen, sowie ein JustWatch-Link                                                                                                                                                                                                                                                                                                                                                          |
| `newTitles`       | NEIN                       | Die am höchsten bewerteten Titel, die in den letzten Tagen in die Datenbank aufgenommen wurden und noch nicht in einer Übersicht gesendet wurden, nach Typ gegliedert; `days`, `count` (pro Abschnitt), `types` (Film, Serie, Zeichentrick, Anime), `genres` (beliebige davon) verwenden standardmäßig die Einstellungen der Übersicht; `byTaste` stellt den Geschmack des Haushalts an die erste Stelle.                                                                               |
| `markMovie`       | Verlauf                    | Einen Titel als `watched` oder `skipped` markieren (wird nie wieder vorgeschlagen) oder `clear` die Markierung                                                                                                                                                                                                                                                                                                                                                                          |
| `history`         | NEIN                       | Was in einem Zeitraum vorgeschlagen, angesehen oder übersprungen wurde (`days`, oder `from` / `to`)                                                                                                                                                                                                                                                                                                                                                                                     |
| `genres`          | NEIN                       | Genre- und Stimmungsschlüssel der Datenbank                                                                                                                                                                                                                                                                                                                                                                                                                                             |
| `openInLampa`     | Fernsehbildschirm          | Öffnet die Karte eines Titels in der Lampa-App auf einem Fernseher oder Player (siehe unten); `device` benennt das Gerät, wenn mehrere online sind                                                                                                                                                                                                                                                                                                                                      |
| `lampaDevices`    | NEIN                       | Lampa-Geräte, die jetzt online sind                                                                                                                                                                                                                                                                                                                                                                                                                                                     |
| `nowPlaying`      | NEIN                       | Was die Lampa-Geräte jetzt abspielen oder zuletzt abgespielt haben: Status, Titel, Position, Dauer, Anteil (siehe [Lampa-Player](#lampa-player))                                                                                                                                                                                                                                                                                                                                        |
| `addBookmark`     | Lampa-Lesezeichen          | Fügt einen Titel (`id` aus Vorschlag/Suche oder ein Titel in Worten) einer Lampa-Liste hinzu (`list`: `book` Standard, `like`, `wath` = später, oder eine Markierung `look`, `viewed`, `scheduled`, `continued`, `thrown`) auf allen Geräten; benötigt die [Lampa-Synchronisierung](#lampa-sync) mit Lesezeichen.                                                                                                                                                                       |
| `removeBookmark`  | Lampa-Lesezeichen          | Entfernt einen Titel aus einer Liste oder aus allen Listen außer dem Verlauf                                                                                                                                                                                                                                                                                                                                                                                                            |
| `bookmarks`       | NEIN                       | Die Titel in den Lampa-Listen, neueste zuerst                                                                                                                                                                                                                                                                                                                                                                                                                                           |
| `markWatched`     | Lampa-Lesezeichen, Verlauf | Setzt die Lampa-Markierung `viewed` auf allen Geräten und markiert den Titel in MovieSwipe als angesehen.                                                                                                                                                                                                                                                                                                                                                                               |

Der Verlauf wird vom Haushalt gemeinsam genutzt. Er liegt im Datenverzeichnis der Instanz und im Dateispeicher von ioBroker (`movieswipe.N.storage/agent-history.json`), ist also Teil der ioBroker-Backups. Wischbewegungen in der App selbst bleiben im Browser und gehören nicht dazu.

Die Suche läuft in einem Worker-Thread, der die Datenbank bei der ersten Anfrage lädt und nach zehn Minuten ohne Anfragen beendet wird, sodass der Adapter die große Datenbank nicht dauerhaft im Speicher hält. Die erste Antwort nach einer Pause dauert einige Sekunden.

### Datenquellen

In den Einstellungen (Reiter **Allgemein**, _Datenquelle_) stammt die Filmdatenbank aus einer von zwei Quellen; jede behält eine eigene Datenbankdatei und hat einen eigenen Einstellungsreiter:

- **PoiskKino** (Standard): Kinopoisk-Daten auf Russisch; API-Schlüssel und deren tägliches Limit von 200 Anfragen, wie unten beschrieben.
- **TMDB**: Titel und Beschreibungen in der gewählten Sprache (oder der Sprache von ioBroker), Regisseur, Besetzung und Länder; ein kostenloser API-Schlüssel (v3) Ihres Kontos auf themoviedb.org, für nicht-kommerzielle Nutzung. Die erste Synchronisierung lädt die Datenbank, spätere Läufe setzen dort fort, wo der letzte aufgehört hat; sobald alles geladen ist, aktualisiert ein Lauf die letzten zwei Jahre einmal täglich und prüft einmal pro Woche alle Jahre erneut (Titel älterer Jahrgänge, die später die Mindestanzahl an Stimmen oder die Mindestbewertung erreichen, werden ebenfalls gefunden). Weitere Sprachen laden die Titel der Hauptdatenbank in ihrer Sprache, jeweils mit dem Anfragebudget eines Laufs.

Die TMDB-Synchronisierung kann die Grenzen von TMDB nicht überschreiten: Sie sendet jeweils eine Anfrage, höchstens 4 pro Sekunde (TMDB erlaubt etwa 40), wartet `Retry-After`, wenn TMDB mit 429 antwortet, und beendet den Lauf nach dreimal 429. Außerdem hält sie die Budgets des Reiters **Synchronisierung** ein (Anfragen pro Lauf 50-5000 für jede Sprache, pro Tag 100-20000, gezählt über alle Läufe des Tages). Werte außerhalb dieser Bereiche werden auf die Grenzen gesetzt.

Jede Sprache hat eine eigene TMDB-Datenbank (`movies-tmdb-de-DE.json`, `movies-tmdb-ru-RU.json` …). Bei einer Sprachänderung wird eine neue Datenbank in dieser Sprache geladen; die Datenbank der alten Sprache bleibt erhalten und wird wieder verwendet, sobald diese Sprache erneut gewählt wird, ohne dass eine neue Synchronisierung nötig ist. Mit **Datenbank beim Sprachwechsel löschen** werden die Datenbanken der anderen Sprachen beim nächsten Start entfernt. Das tägliche Anfragebudget zählt die Anfragen aller Sprachen zusammen.

**Weitere Sprachen** halten dieselben Titel in weiteren Sprachen vor: Nach der Hauptsprache lädt jede weitere Sprache die Titel der Hauptdatenbank anhand ihrer IDs nach (eine Anfrage pro Titel, keine Listen). Solange einer weiteren Sprache Titel fehlen, teilen sich die Anfragen eines Laufs die Sprachen. Die MovieSwipe-App lädt die Datenbank ihrer eigenen Sprache, sofern es eine gibt (andernfalls die Hauptdatenbank), und wechselt, wenn sich ihre Sprache ändert; Favoriten und Markierungen bleiben erhalten, die IDs sind gleich. KI-Agenten übergeben die Sprache, in der sie angesprochen werden (`language` von `suggest`, `search`, `getMovie`), und erhalten Titel und Beschreibungen in dieser Sprache; eine Titelsuche findet außerdem einen Titel, der in einer anderen Sprache der Datenbank geschrieben ist.

**Online-Modus** (nur TMDB, Kontrollkästchen _Online-Modus_): keine eigene Datenbank und keine Synchronisierung. KI-Agenten fragen bei jeder Anfrage (Suche, Vorschläge, Details) TMDB ab, und die App erhält eine Liste beliebter Titel der Filter, die bei TMDB angefragt wird. Das ist langsamer als mit der eigenen Datenbank und deren Zwischenspeicher: Jede Antwort wartet auf TMDB (etwa eine Sekunde), die Auswahl der App ist kleiner, und Regisseur und Besetzung werden nur mit einem TMDB-Schlüssel in den eigenen Einstellungen der App angezeigt; ohne Internet funktioniert nichts. Es gelten dieselben Grenzen: jeweils eine Anfrage, höchstens 4 pro Sekunde, das Tagesbudget des Reiters Synchronisierung (über Neustarts hinweg erhalten); Antworten werden im Arbeitsspeicher zwischengespeichert (Listen 6 Stunden, Details 24 Stunden).

**Zweite Quelle für KI-Agenten.** Sucht ein Agent einen Titel anhand des Namens und hat die Datenbank der gewählten Quelle ihn nicht, sucht der Adapter in der anderen Quelle; solche Antworten tragen `source`. Mit PoiskKino als Quelle wird dafür ein TMDB-API-Schlüssel benötigt (optionales Feld). Mit TMDB als Quelle wird zuerst TMDB online abgefragt (eine eigene TMDB-Datenbank ist möglicherweise noch nicht vollständig), danach PoiskKino mit seinem ersten API-Schlüssel und einem eigenen Budget (_PoiskKino-Abfragen pro Tag_, 0-50, Standard 20), weil die Synchronisierung die 200 Anfragen pro Tag dieses Schlüssels mit nutzt. Vorschläge stammen immer nur aus der gewählten Quelle. Der Online-Modus gibt es nur für TMDB: Bei 200 Anfragen pro Tag und Schlüssel kann PoiskKino nicht jede Anfrage eines Agenten beantworten.

**Beide Datenbanken.** Mit _Beide Datenbanken behalten_ behält der Adapter auch die Datenbank der anderen Quelle und synchronisiert sie: Eine Synchronisierung (von Hand oder automatisch) lädt zuerst die gewählte Quelle und danach die andere. Eine Quelle, die nicht starten kann (kein Schlüssel, alle Schlüssel für heute aufgebraucht), wird übersprungen, und die andere läuft trotzdem. In der MovieSwipe-App wählt **Einstellungen → Katalog** zwischen beiden (zum Beispiel _PoiskKino · Russisch_ oder _TMDB · Deutsch, Russisch_) und lädt die gewählte Datenbank sofort; der TMDB-Katalog folgt der Sprache der App wie oben beschrieben. Favoriten und Markierungen beider Kataloge bleiben erhalten (PoiskKino-IDs beginnen mit `kp-`, TMDB-IDs mit `tmdb-`); ein Favorit wird angezeigt, während sein Katalog geladen ist. KI-Agenten durchsuchen die zweite Datenbank lokal, bevor sie einen Dienst online fragen, und die PoiskKino-Abfragen pro Tag werden dabei nicht verbraucht. Der Online-Modus von TMDB ist bei beiden Datenbanken nicht verfügbar. `sync.totalMovies` zählt die Datenbank der gewählten Quelle.

### Sprachen

Die MovieSwipe-App spricht die elf Sprachen von ioBroker (standardmäßig die Sprache des Browsers). Mit der Quelle PoiskKino ist die Filmdatenbank russisch; mit TMDB liegt sie in der Sprache der Datenbank und ihrer weiteren Sprachen, und die App lädt die Datenbank ihrer eigenen Sprache. Ist die App in einer Sprache, die die Datenbank nicht hat, zeigen die Karten den Originaltitel an; mit dem TMDB-API-Schlüssel in den Adaptereinstellungen zeigt die Karte eines Films Titel und Beschreibung aus TMDB in der Sprache der App (der Adapter fragt bei TMDB an, `/api/localize`; die App braucht keinen eigenen Schlüssel). Ein von einer älteren Version in der App gespeicherter Schlüssel wird weiterhin verwendet, solange der Adapter keinen hat.

### Lampa auf dem Fernseher

Der Agent kann die Karte eines vorgeschlagenen Titels in [Lampa](https://github.com/yumata/lampa-source) auf einem Android-TV, einem Dune-HD-Player oder einem anderen Gerät, auf dem sie läuft, öffnen, sodass die Person nur noch auf Wiedergabe drücken muss. Ein Lampac-Server ist nicht nötig:

1. Öffnen Sie in Lampa Einstellungen → Erweiterungen → Plugin hinzufügen und geben Sie `http://<ioBroker address>:<port>/lampa.js` ein (die Adresse des MovieSwipe-Webservers, siehe `server.url`).
2. Lampa neu starten. Unter Einstellungen → MovieSwipe dem Gerät einen Namen geben, zum Beispiel `Living room TV` oder `Dune`.
3. Den Agenten um einen Film bitten und sagen: "Öffne ihn in Lampa".

In der MovieSwipe-App haben die Karten eines Titels die Schaltflächen **In Lampa öffnen** und **Lampa-Lesezeichen**, solange ein Lampa-Gerät online ist.

### Haushalt

Jede Person im Haushalt gibt in der MovieSwipe-App einen Namen ein (Einstellungen → Haushalt). Mit einem Namen sendet die App jeden Wisch an den Adapter; ein Titel, den zwei oder mehr Namen gemocht haben (innerhalb von 60 Tagen), ist ein **Treffer**:

- Titel, die andere gemocht haben und dieser Name noch nicht gewischt hat, stehen auf dem Wischbildschirm zuerst, markiert mit "❤️ <name> hat es gefallen" (auch über die Kataloge PoiskKino und TMDB hinweg: gleicher Originaltitel und gleiches Jahr);
- die Person, deren Like den Treffer ausgelöst hat, sieht auf dem Wischbildschirm einen Hinweis, alle sehen die Treffer oben in den Favoriten;
- `household.lastMatch` (JSON mit Titel, Jahr, Poster und Namen) und `household.matchText` enthalten den letzten Treffer, für Skripte;
- Mit **Treffer senden an** (Reiter Haushalt, eine Liste der installierten Instanzen von telegram, pushover, whatsapp-cmb, signal-cmb und email) geht der Hinweis an einen Messenger: Telegram erhält das Poster mit dem Text und einer Schaltfläche **📺 In Lampa öffnen**, die die Karte auf einem online befindlichen Lampa-Gerät öffnet; die anderen Messenger erhalten den Text.

**Gesehene und gemochte Titel für Vorschläge nutzen** (standardmäßig aus) erlaubt den Agenten, das zu nutzen, was der Haushalt gesehen und gemocht hat: die Statistik eines Jahres (`watchStats`: Genres, Regisseure, Länder, Jahrzehnte), den Geschmack (`tasteProfile`) und Titel für heute Abend, die dazu passen (`tonight`, `suggest` mit `byTaste`). Als gesehen gelten Titel, die ein Agent markiert hat, die der Lampa-Player (90 %) oder die in der Lampa-Liste "angesehen" stehen; gemocht sind die Wischer nach rechts in der App und die Lampa-Liste "Like". Neuere Titel zählen stärker als alte, gesehene stärker als gemochte. In der App sendet Einstellungen → Haushalt → **Meine Likes für Vorschläge nach Geschmack nutzen** die Likes auch ohne Namen und lädt einmalig die bisherigen Favoriten hoch, sodass wenige Minuten Wischen den Agenten einen Geschmack zum Arbeiten geben. Likes ohne Namen lösen nie einen Treffer aus. Ist die Einstellung aktiv, zeigen die Favoriten in der App **📊 Mein Filmjahr**: dieselbe Statistik für ein Jahr oder für die gesamte Zeit. Die Wischer liegen im Datenverzeichnis der Instanz und in `movieswipe.N.storage/household.json`.

**Sprache der Hinweise** legt die Sprache der Texte für Treffer und Übersichten fest (Standard: die Systemsprache von ioBroker).

**Wöchentliche Übersicht**: Mit einem Wochentag und einer Uhrzeit (Reiter Haushalt) sendet der Adapter die bestbewerteten Titel, die in den letzten Tagen in die Datenbank aufgenommen wurden (**Titel der letzten Tage**, Standard 7), an denselben Messenger, gegliedert in die Abschnitte **Filme**, **Serien**, **Zeichentrick** und **Anime** (jeder einzeln abschaltbar); pro Abschnitt so viele, wie **Titel pro Abschnitt** angibt (Standard 5). **Nur diese Genres** beschränkt die Übersicht auf Titel mit mindestens einem der gewählten Genres (leer: alle). Ausgelassen wird, was gesehen, übersprungen oder bereits in einer Übersicht gesendet wurde. Telegram erhält eine Kopfzeile, den Titel jedes Abschnitts und jeden Titel als Poster mit der Schaltfläche **📺 In Lampa öffnen**. Die Datenbank kennt kein Aufnahmedatum, daher prüft der Adapter alle 6 Stunden, welche Titel neu sind; bis er den gesamten Zeitraum beobachtet und nichts gefunden hat, enthält eine Übersicht die besten Titel der letzten zwei Jahre. Der Text steht außerdem in `household.digest`.

### Trailer und Wo ansehen

Mit einem TMDB-API-Schlüssel (Reiter Datenquellen) zeigt die Karte eines Titels in der MovieSwipe-App:

- **Trailer**: den YouTube-Trailer in der Sprache des Adapters (sonst Englisch). Er läuft auf dem Telefon, in **Lampa** auf einem online befindlichen Fernseher (wie die Trailer-Schaltfläche von Lampa: die YouTube-App auf Android TV, wenn Lampa so eingestellt ist, sonst der Player von Lampa) oder in der YouTube-App eines Fernsehers über [ioBroker.youtube-remote](https://github.com/ioBroker/ioBroker.youtube-remote) (Instanz im Reiter Trailer und Streaming eingestellt; der Fernseher muss dort gekoppelt sein);
- **Wo ansehen**: die Streamingdienste sowie Miet- und Kaufangebote des Landes (Reiter Trailer und Streaming, Standard: das Land der Sprache) mit einem Link zu allen Angeboten auf JustWatch. Die Daten stammen von TMDB, das sie von JustWatch bezieht.

Die Agenten erhalten dasselbe über `trailer` und `whereToWatch`.

### Auszeichnungen

Mit _Auszeichnungen_ (Reiter Trailer und Streaming, standardmäßig aktiv) lädt der Adapter einmal pro Woche die Gewinner und Nominierten der Academy Awards (Oscar), der Golden Globes, der BAFTA Film Awards, der Primetime Emmys, von Cannes (Goldene Palme, Grand Prix), Berlin (Goldener Bär), Venedig (Goldener Löwe), der Nika und des russischen Goldenen Adlers aus [Wikidata](https://www.wikidata.org) (kein Schlüssel, etwa eine Minute, die Datei `awards.json` des Datenverzeichnisses). Wikidata nennt zu jedem Titel die TMDB- und die Kinopoisk-ID, sodass beide Datenbanken dieselben Daten nutzen. Wie vollständig das ist, hängt von Wikidata ab: Die Oscars sind nahezu vollständig, die russischen Auszeichnungen haben wenige Titel.

- Im Katalog der MovieSwipe-App zeigt der Filter **Auszeichnungen** die Titel einer oder mehrerer Auszeichnungen, mit _Nur Gewinner_ nur die Gewinner; ist eine Auszeichnung gewählt, lässt eine Liste eine ihrer Kategorien auswählen (z. B. bester Film);
- die Karte eines Titels listet seine Gewinne und Nominierungen auf (Auszeichnung, Jahr der Verleihung, Kategorie);
- Der Agent filtert `suggest` und `search` mit `award` (`oscar`, `globe`, `bafta`, `emmy`, `cannes`, `berlin`, `venice`, `nika`, `eagle` oder `any`), `awardYear` (Jahr der Verleihung), `awardWins: true` und `awardCategory` (eine Kategorie-ID oder Wörter ihres Namens in einer beliebigen Sprache), z. B. "Welcher Film hat 2020 den Oscar für den besten Film gewonnen?"; `awardCategories` listet die Kategorien einer Auszeichnung mit ihren IDs auf; `getMovie` nennt die Auszeichnungen eines Titels.

Nur Titel der eigenen Datenbank werden gefunden; der TMDB-Online-Modus bietet keinen Auszeichnungsfilter.

### Lampa-Player

Das Plugin teilt dem Adapter außerdem mit, was der Lampa-Player tut, für Automatisierungen: Licht dimmen, wenn ein Film startet, und es bei einer Pause wieder einschalten. Einstellungen: Reiter Lampa-Sync, Abschnitt Player (standardmäßig aktiviert; der Sync wird dafür nicht benötigt).

- `lampa.player.playing` ist `true`, solange ein Lampa-Gerät wiedergibt; `lampa.player.device` ist das Gerät, das zuletzt wiedergegeben hat.
- `lampa.player.<device>.*` pro Gerät (der Gerätename aus Einstellungen → MovieSwipe): `state` (`play`, `pause`, `stop`), `title`, `originalTitle`, `year`, `type` (`movie`, `tv`), `season`, `episode` (Text, leer bei einem Film), `poster`, `position` und `duration` (Sekunden, alle 30 s während der Wiedergabe), `percent`, `tmdbId`, `movieId` (der Titel in der eigenen Datenbank, leer, wenn er dort nicht vorhanden ist).
- Ein Gerät, das wiedergibt und drei Minuten lang nichts sendet (ausgeschaltet), wechselt zu `stop`.
- **Gesehen:** Ein Film, der zu 90 % (einstellbar) abgespielt wurde, wird in MovieSwipe als gesehen markiert, damit der Agent ihn nicht mehr vorschlägt. Serien werden nicht markiert: Eine Folge ist nicht die ganze Serie.
- Lampa mit einem externen Player (Android: eine andere App gibt das Video wieder) meldet keinen Fortschritt.

### Lampa-Sync

Dasselbe Plugin hält Fortschritte, Lesezeichen und Markierungen, die Gesehen-Markierungen von Online-Quellen und Torrents sowie den Suchverlauf auf allen Lampa-Geräten gleich, ohne CUB-Konto. Die Kopie liegt im Dateispeicher von ioBroker (`movieswipe.0.storage/lampa-sync.json`, neben dem Verlauf des Agenten), sodass Backups sie mitnehmen.

1. In den Adaptereinstellungen, Reiter Lampa-Sync: einschalten, einen Sync-Schlüssel setzen (einer für alle Geräte), auswählen, was synchronisiert wird, und speichern.
2. Auf jedem Gerät das Plugin als `http://<ioBroker address>:<port>/lampa.js?key=<sync key>` hinzufügen oder die bereits vorhandene Plugin-Adresse beibehalten und den Schlüssel unter Einstellungen → MovieSwipe → Sync-Schlüssel eintragen.
3. Unter Einstellungen → MovieSwipe kann jedes Gerät pro Gruppe wählen: senden und empfangen, nur senden, nur empfangen oder aus. Zum Beispiel ein Kinder-Fernseher, der Lesezeichen empfängt, seinen Suchverlauf aber für sich behält.

Ein Gerät sendet Änderungen wenige Sekunden nach der Änderung und empfängt die Änderungen der anderen Geräte sofort, solange Lampa geöffnet ist (über die Anfrage, die das Plugin offen hält), andernfalls beim Start von Lampa und alle zehn Minuten.

- **Zusammenführen:** Die spätere Änderung gewinnt; Änderungen, die offline gemacht wurden, werden gesendet, sobald das Gerät wieder online ist; Löschungen werden 180 Tage lang gespeichert.
- **Sync-Kopie zurücksetzen** im Reiter oder der Datenpunkt `lampa.syncReset` (ein Gerätename oder `all`) erstellt die Kopie neu.
- **KI-Agent:** `addBookmark` erreicht alle Geräte; ohne geöffnetes Lampa wartet das Lesezeichen (`queued`).
- **Plugins** (standardmäßig aus): Ein auf einem Gerät hinzugefügtes Plugin wird den anderen angeboten und bleibt dort aus, bis es bestätigt wird; das MovieSwipe-Plugin und sein Schlüssel werden nie übertragen.
- Ein Gerät, das bei CUB angemeldet ist, behält seine Lesezeichen und Zeitmarken in CUB; die Einstellungen von Lampa werden nicht synchronisiert.

### Backup auf einem externen Server (SFTP)

Die Daten der Instanz können über SFTP auf einem anderen Computer gespeichert werden, zum Beispiel einem NAS, damit sie den Verlust des ioBroker-Hosts überstehen: die Filmdatenbanken aller Quellen und Sprachen, den Verlauf der Agenten, den Haushalt, den Lampa-Sync, den Tagesbericht und den Fortschritt des Syncs. Die Kopie benötigt weder ein Mount noch sudo; der Adapter öffnet eine SSH-Verbindung, schreibt die Dateien und schließt die Verbindung wieder. Einstellungen im Reiter **Backup (SFTP)**:

1. Server, SSH-Port, Benutzer mit Passwort und Verzeichnis eintragen (z. B. `/backups/movieswipe`; es wird angelegt, falls es fehlt). Verwenden Sie einen Benutzer, der nur in dieses Verzeichnis schreiben darf, keinen Administrator.
2. **Verbindung testen** schreibt und löscht eine kleine Datei. Ist das Feld **Server-Fingerprint** leer, zeigen die Antwort und das Protokoll den Fingerprint des Servers (`SHA256:…`); tragen Sie ihn ein, um nur diesem Server zu vertrauen – ein anderer Server wird dann abgelehnt, bevor das Passwort gesendet wird.
3. **Automatisches Backup** täglich oder wöchentlich (standardmäßig aus). Das Intervall zählt ab dem letzten Backup, auch nach einem Neustart; ein fälliges Backup, während ein Sync läuft, wartet 10 Minuten, ein fehlgeschlagenes wird nach einer Stunde erneut versucht. **Jetzt sichern** erstellt manuell ein Backup.

Jedes Backup ist ein eigenes Verzeichnis namens `movieswipe-auto-<date and time>` oder `movieswipe-backup-<date and time>` (manuell), in der Ortszeit des ioBroker-Hosts. Jede Datendatei ist gzip-komprimiert, dazu kommt eine `manifest.json` mit den Größen und SHA-256-Prüfsummen. Es wird als `<name>.part` hochgeladen und erst umbenannt, wenn alle Dateien vollständig sind. Ein Verzeichnis ohne `.part` ist daher immer vollständig. **Automatische Backups behalten** entfernt die ältesten automatischen Backups (0 = alle behalten). Manuell erstellte Backups und andere Dateien im Verzeichnis werden nie gelöscht. Jedes Backup enthält alle Datenbanken, achten Sie daher auf den Speicherplatz auf dem Server. Die Dateien sind auf dem Server nicht verschlüsselt: Bewahren Sie sie auf einem Datenträger auf, den nur Sie lesen können.

**Wiederherstellen** (zum Beispiel nach einer Neuinstallation von ioBroker): Geben Sie die SFTP-Einstellungen ein, aktivieren Sie das Backup und speichern Sie. Wählen Sie unter **Backup auf dem Server** ein Backup aus und drücken Sie **Vom Server abrufen und wiederherstellen**. Die Dateien werden zuerst heruntergeladen und anhand des Manifests geprüft. Danach startet der Adapter neu und setzt die Dateien ein, bevor er sie liest. Eine ersetzte Datei bleibt daneben als `<name>.before-restore` erhalten. Die Wiederherstellung wird verweigert, solange eine Synchronisation läuft.

## Staaten

### Info.\*

| Zustand           | Typ             | Beschreibung             |
| ----------------- | --------------- | ------------------------ |
| `info.connection` | boolescher Wert | Adapterverbindungsstatus |

### sync.\*

| Zustand                     | Typ             | R/W | Beschreibung                                                                                     |
| --------------------------- | --------------- | --- | ------------------------------------------------------------------------------------------------ |
| `sync.start`                | boolescher Wert | W   | Auslöser zum Starten der Synchronisation (nur Schaltfläche)                                      |
| `sync.stop`                 | boolescher Wert | W   | Auslöser zum Stoppen der Synchronisation (nur Schaltfläche)                                      |
| `sync.status`               | Zeichenkette    | R   | Aktueller Status (idle/running/error/completed)                                                  |
| `sync.progress`             | Nummer          | R   | Fortschritt in Prozent (0-100)                                                                   |
| `sync.currentStep`          | Zeichenkette    | R   | Aktueller Synchronisationsschritt                                                                |
| `sync.totalMovies`          | Nummer          | R   | Filme insgesamt in der Datenbank                                                                 |
| `sync.totalMoviesPoiskkino` | Nummer          | R   | Filme in der PoiskKino-Datenbank                                                                 |
| `sync.totalMoviesTmdb`      | Nummer          | R   | Filme in der TMDB-Datenbank (Hauptsprache)                                                       |
| `sync.newMovies`            | Nummer          | R   | Neue Filme bei der letzten Synchronisation hinzugefügt                                           |
| `sync.requestsUsed`         | Nummer          | R   | Verbrauchte API-Anfragen                                                                         |
| `sync.requestsRemaining`    | Nummer          | R   | Heute verbleibende API-Anfragen                                                                  |
| `sync.lastSync`             | Zeichenkette    | R   | Zeitstempel der letzten Synchronisation (ISO 8601)                                               |
| `sync.error`                | Zeichenkette    | R   | Fehlermeldung (falls vorhanden)                                                                  |
| `sync.reloadApp`            | boolescher Wert | R   | `true` nach einer Synchronisation: Die App lädt die neue Datenbank mit **Katalog aktualisieren** |

### server.\*

| Zustand           | Typ             | Beschreibung                                                                      |
| ----------------- | --------------- | --------------------------------------------------------------------------------- |
| `server.url`      | Zeichenkette    | Anwendungs-URL                                                                    |
| `server.httpsUrl` | Zeichenkette    | Anwendungs-URL über HTTPS (leer, wenn HTTPS deaktiviert oder nicht verfügbar ist) |
| `server.port`     | Nummer          | Server-Port                                                                       |
| `server.running`  | boolescher Wert | Laufstatus des Servers                                                            |

### lampa.\*

| Zustand                   | Typ             | R/W | Beschreibung                                                                                    |
| ------------------------- | --------------- | --- | ----------------------------------------------------------------------------------------------- |
| `lampa.syncDevices`       | Zeichenkette    | R   | Geräte der Lampa-Synchronisation mit letzter Synchronisation und Einstellungen (JSON)           |
| `lampa.syncLastChange`    | Zeichenkette    | R   | Zeitpunkt der letzten Änderung der Synchronisationskopie                                        |
| `lampa.syncReset`         | Zeichenkette    | W   | Synchronisationskopie zurücksetzen: Name des Geräts, dessen Daten übernommen werden, oder `all` |
| `lampa.player.playing`    | boolescher Wert | R   | Ein Lampa-Gerät spielt gerade ab                                                                |
| `lampa.player.device`     | Zeichenkette    | R   | Das Lampa-Gerät, das zuletzt abgespielt hat                                                     |
| `lampa.player.<device>.*` |                 | R   | Was das Gerät abspielt, siehe [Lampa-Player](#lampa-player)                                     |

### household.\*

| Zustand               | Typ          | R/W | Beschreibung                                                    |
| --------------------- | ------------ | --- | --------------------------------------------------------------- |
| `household.lastMatch` | Zeichenkette | R   | Der letzte Treffer: ID, Titel, Jahr, Poster, Namen, Zeit (JSON) |
| `household.matchText` | Zeichenkette | R   | Der letzte Treffer als Satz in der Systemsprache                |
| `household.profiles`  | Zeichenkette | R   | Die Namen, die in der App gewischt haben (JSON)                 |
| `household.digest`    | Zeichenkette | R   | Der Text des letzten Wochenrückblicks                           |

### backup.\*

| Zustand                 | Typ          | R/W | Beschreibung                                                                     |
| ----------------------- | ------------ | --- | -------------------------------------------------------------------------------- |
| `backup.lastRemote`     | Nummer       | R   | Zeitpunkt des letzten Backups auf dem externen Server                            |
| `backup.lastRemoteName` | Zeichenkette | R   | Verzeichnis des letzten Backups auf dem Server                                   |
| `backup.remoteError`    | Zeichenkette | R   | Fehler des letzten Backups auf dem externen Server, leer wenn es erfolgreich war |

## API-Schlüssel

- **PoiskKino** (Quelle PoiskKino): Holen Sie sich einen Schlüssel unter <https://dashboard.poiskkino.dev> und tragen Sie ihn in den Einstellungen ein. Die kostenlose Stufe erlaubt 200 Anfragen pro Tag und Schlüssel, mehrere Schlüssel werden abwechselnd verwendet.

  Ein Synchronisationslauf arbeitet die Zeilen der Schlüsseltabelle nacheinander ab. Ein Schlüssel kann in mehreren Zeilen vorkommen (zum Beispiel mit unterschiedlichen Jahren), seine 200 Anfragen pro Tag zählen dann für alle seine Zeilen zusammen. Mit **Jahresbereiche automatisch** wird jeder Schlüssel nur einmal eingetragen, und der Adapter erstellt die Zeilen selbst: vom _Letzten Jahr_ (0 = dieses Jahr) rückwärts bis zum _Ersten Jahr_ in Schritten von _Jahren pro Zeile_, wobei sich die Schlüssel abwechseln (4 Schlüssel, 1990 bis 2026, 2 Jahre pro Zeile: 19 Zeilen, Schlüssel 1 für 2025-2026, Schlüssel 2 für 2023-2024 ...). Mindeststimmen und Bewertung kommen aus der Zeile des Schlüssels. Ein Lauf verwendet jeden Schlüssel, der heute noch Anfragen übrig hat. Der Zähler beginnt um Mitternacht UTC neu.
- **TMDB**: Erstellen Sie ein kostenloses Konto auf [themoviedb.org](https://www.themoviedb.org/), beantragen Sie unter _Einstellungen → API_ einen API-Schlüssel und tragen Sie den **API-Schlüssel (v3)** ein, nicht das Read-Access-Token. Er wird für die Quelle TMDB benötigt und ist bei PoiskKino optional: Dann zeigt die App Titel und Beschreibungen in der Sprache des Benutzers an, und KI-Agenten suchen zusätzlich in TMDB nach Titeln, die die Datenbank nicht hat. Der Schlüssel wird nur im Adapter eingestellt, die App braucht keinen eigenen.

## Fehlerbehebung

### Webserver startet nicht

- Prüfen Sie, ob der Port bereits belegt ist
- Ändern Sie den Port in der Konfiguration
- Prüfen Sie die Logs des Adapters auf Fehler

### Synchronisation schlägt fehl

- Prüfen Sie, ob der API-Schlüssel gültig ist
- Prüfen Sie die Internetverbindung
- Sehen Sie sich die Fehlermeldung im Datenpunkt `sync.error` an
- Prüfen Sie die Logs des Adapters

### Leerer Katalog in der App

- Der Adapter hat keine Datenbank bis zur ersten Synchronisation: Tragen Sie einen API-Schlüssel ein und starten Sie eine Synchronisation
- Tippen Sie danach in den Einstellungen der App auf "Katalog aktualisieren"

### PWA lädt nicht

- Stellen Sie sicher, dass der Webserver läuft (`server.running` = true)
- Firewall-Einstellungen prüfen
- Prüfen Sie die URL im Datenpunkt `server.url`

## Credits

- **MovieSwipe PWA** - Ursprüngliche Anwendung
- **Kinopoisk API** - Anbieter der Filmdatenbank
- **ioBroker** - Smart-Home-Plattform

## Unterstützung

- **GitHub Issues**: <https://github.com/sadam6752-tech/ioBroker.movieswipe/issues>
- **ioBroker-Forum**: <https://forum.iobroker.net/>

---

**Mit ❤️ für die ioBroker-Community gemacht**

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 1.14.1
- (sadam6752-tech) New states `sync.totalMoviesPoiskkino` and `sync.totalMoviesTmdb` count the movies of each database; `sync.totalMovies` still counts the chosen source. The README says the adapter is in the Latest repository

### 1.14.0
- (sadam6752-tech) PoiskKino API keys are now issued at https://dashboard.poiskkino.dev: the settings and the README point there
- (sadam6752-tech) Dependencies: protobufjs 7.6.6 in the lock file (a dependency of the development tools only)
- (sadam6752-tech) Film awards from Wikidata (Oscar, Golden Globe, BAFTA, Emmy, Cannes, Berlin, Venice, Nika, Golden Eagle): winners and nominees as a filter in the catalog of the app, on the card of a title and as filters award, awardYear, awardWins and awardCategory of suggest and search for AI agents (command awardCategories); for both databases, once a week, switch Awards in the tab Trailers and streaming
- (sadam6752-tech) My year in film: the tiles watched, liked and the new tile disliked (swiped left, nobody liked, or marked skipped) show only those titles, a title opens its card and back returns to the same list; the statistic lists up to 500 titles
- (sadam6752-tech) App: the swipe page no longer offers favorites, titles swiped before (on this device or with the same name on another), titles marked watched or skipped and titles in the Lampa bookmarks; the catalog no longer puts the titles others liked first
- (sadam6752-tech) PoiskKino: the online lookups of AI agents use the API v1.5 like the sync; the API documentation lists v1.5 only

### 1.13.5
- (sadam6752-tech) TMDB: once a week a run checks all years again, not only the last two: titles an earlier pass missed (for example after a change of the minimum rating or of the main language) and titles of older years that reach the minimum of votes or rating later are found. A refresh that the request budget stops goes on in the next run
- (sadam6752-tech) TMDB: each further language gets the request budget of a run of its own (the daily budget still holds for all together), so it catches up with the main language sooner
- (sadam6752-tech) A TMDB run stopped by its request budget logs this and names what is left (the year of the main language, the titles a further language misses); before, the log could say "completed successfully" because the end of the script came before the last output was read

### 1.13.4
- (sadam6752-tech) Review fix for the repository PR: the PoiskKino API keys are encrypted by js-controller (`encryptedNative` path `apiKeys.key`) instead of the settings table (`encryptedAttributes`, deprecated). Keys stored by 1.13.3, or as plain text before, are encrypted anew once at the next start, and the adapter restarts once. Needs js-controller 7.2.4 and admin 8.1.0 or newer

### 1.13.3
- (sadam6752-tech) Review fixes for the repository PR: the PoiskKino API keys (table in the tab PoiskKino) are stored encrypted with the system secret, as the admin does it for an encrypted table column; keys saved before are encrypted once at the next start, and the adapter restarts once. Needs admin 8.3.6 and js-controller 7.0.7 or newer (repository checker W5062)
- (sadam6752-tech) The state `server.running` has the role `indicator.connected` instead of the deprecated `indicator.reachable`; existing objects are changed at start. The README lists `sync.totalMovies` and `sync.newMovies` once

Older changes are in CHANGELOG_OLD.md.

## License

MIT License

Copyright (c) 2026 sadam6752-tech <sadam6752@gmail.com>

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.