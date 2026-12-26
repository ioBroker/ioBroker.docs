![Logo](admin/movieswipe.png)

# ioBroker.movieswipe

![Stable](https://iobroker.live/badges/movieswipe-stable.svg)
[![NPM version](https://img.shields.io/npm/v/iobroker.movieswipe.svg)](https://www.npmjs.com/package/iobroker.movieswipe)
[![Downloads](https://img.shields.io/npm/dm/iobroker.movieswipe.svg)](https://www.npmjs.com/package/iobroker.movieswipe)
[![License](https://img.shields.io/github/license/sadam6752-tech/ioBroker.movieswipe.svg)](LICENSE)

[![NPM](https://nodei.co/npm/iobroker.movieswipe.png?downloads=true)](https://nodei.co/npm/iobroker.movieswipe/)

[![Test and Release](https://github.com/sadam6752-tech/ioBroker.movieswipe/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/sadam6752-tech/ioBroker.movieswipe/actions/workflows/test-and-release.yml)
![Number of Installations](https://iobroker.live/badges/movieswipe-installed.svg)

## MovieSwipe PWA Adapter for ioBroker

This adapter integrates the MovieSwipe Progressive Web Application (PWA) into ioBroker, providing:

- **Web Server** - Hosts the MovieSwipe PWA application
- **Database Synchronization** - Manages movie database updates from Kinopoisk API
- **Configuration** - Easy setup through ioBroker admin interface
- **Monitoring** - Real-time sync status and progress tracking

## Features

### 🎬 MovieSwipe PWA
- Swipe-based movie discovery interface
- Mood-based movie recommendations
- Advanced filtering (genres, countries, content types, ratings, film awards)
- Favorites management
- Multi-language support (11 languages)
- Dark theme optimized
- Offline-capable PWA

### 🔄 Synchronization Management
- Multiple API key support with automatic rotation
- Configurable search criteria (rating, votes, year range)
- Real-time progress monitoring
- Automatic error handling and retry logic
- Manual and scheduled synchronization

### 📊 Monitoring
- Connection status
- Sync progress (0-100%)
- Total movies in database
- API requests usage
- Last sync timestamp
- Error reporting

## Installation

1. Open the ioBroker Admin interface
2. Go to the "Adapters" tab
3. Search for "movieswipe"
4. Click "Install"

> The adapter is in the **Latest** repository of ioBroker. If the search does not show it, switch
> the repository to "Latest" in the system settings of the admin (or install it by name from the
> ioBroker console with `iobroker install iobroker.movieswipe`).

The adapter comes without a movie database. After the installation choose the data source, enter an API key
(see [API Keys](#api-keys)) and start a sync (`sync.start`, or wait for the automatic one); the first sync fills the
database. Until then the MovieSwipe app shows an empty catalog with this hint.

## Configuration

### Basic Settings

| Setting | Description | Default |
|---------|-------------|---------|
| **Bind IP address** | Interface/IP the web server listens on. Empty = first LAN IPv4 address, `0.0.0.0` = all interfaces | empty (LAN IP) |
| **Port** | Web server port for PWA | 3000 |
| **Use HTTPS** | The web app also answers over HTTPS on its own port (see below) | off |
| **HTTPS port** | Port of the web app over HTTPS; must differ from the HTTP port | 3443 |
| **Backup access token** | A password you choose yourself; enter the same text on `/backup.html` to download or restore the database (it protects `/api/db/*`). Empty = unprotected, so set it if the server is reachable from untrusted networks | empty |
| **Data source** | PoiskKino or TMDB (see Data sources) | PoiskKino |
| **Keep both databases** | The other source gets its own database and sync too; the app chooses the catalog (see Data sources) | off |

The settings of each source have a tab of their own:

| Tab | Settings | Defaults |
|-----|----------|----------|
| **PoiskKino database** | API keys (one or more), each with its own start and end year, minimum votes and minimum rating, or *Year ranges automatically*; EU mirror; requests per run and per day; lookups per day for AI agents | year from 2020, 1000 votes, rating 5 |
| **TMDB database** | API key (v3), language and further languages, online mode, start and end year, minimum votes, minimum rating, series; requests per run and per day | from 2006, 300 votes, rating 6, series on |

### HTTPS

iOS keeps a web app on the home screen with its offline data only when it comes from a secure origin. With **Use
HTTPS** the web server opens a second port (default 3443) that answers over HTTPS with a certificate of the
certificate collection of ioBroker (**Admin → Settings → Certificates**, the same pair the web adapter uses): choose
the public certificate, the private key and, if there is one, the chain. The address is in `server.httpsUrl`.

The HTTP port stays open: the Lampa plugin on TVs and players loads from it, and those devices do not accept a
self-signed certificate. With a self-signed certificate the phone asks once to trust it; after that, add the app to the
home screen from the HTTPS address. When the certificate cannot be loaded (none chosen, missing in the collection, the
port is taken), the HTTPS port stays closed and the log says why; HTTP keeps working.

### Synchronization

| Setting | Description | Default |
|---------|-------------|---------|
| **Auto Sync** | Enable automatic synchronization | false |
| **PoiskKino sync interval** | Hours between two automatic PoiskKino syncs | 24 |
| **TMDB sync interval** | Hours between two automatic TMDB syncs (e.g. 2 to fill a large database sooner; the request limits per run and per day still apply) | 24 |

## Usage

### Accessing the Application

After installation and configuration:

1. Start the adapter instance
2. Open the application URL (shown in `server.url` state)
3. Default: `http://YOUR_IOBROKER_IP:3000`

### Starting Synchronization

Set the `sync.start` state to `true` in the Objects tab to start synchronization.

### Updating the Application After Sync

After a synchronization `sync.reloadApp` is `true`. In the app, **Settings → Update catalog** loads the new
database. When the language of the app changes, the app loads the database of that language by itself (TMDB with
further languages).

### Monitoring Progress

Monitor synchronization progress through the following states:
- `sync.status` - Current status (idle, running, completed, error)
- `sync.progress` - Progress percentage (0-100%)
- `sync.foundMovies` - Number of movies found in current sync
- `sync.newMovies` - Number of new movies added to database
- `sync.totalMovies` - Total movies in database
- `sync.totalMoviesPoiskkino` / `sync.totalMoviesTmdb` - Movies in the database of each source (0 for a database that is not kept)

## AI agents

The adapter answers `help` (`common.supportedMessages.help`), so an AI agent such as
[ioBroker.pi-agent](https://github.com/sadam6752-tech/ioBroker.pi-agent) finds its commands and can recommend what to
watch from the movie database. All commands are sent with `sendTo("movieswipe.0", command, {...})`:

| Command | Changes | What it does |
|---------|---------|--------------|
| `help` | no | Description for the agent and the list of commands |
| `suggest` | history | Random well rated titles of a type (`movie`, `series`, `cartoon`, `anime`, `any`) with optional genres, moods, rating, duration, years and country; leaves out what was watched, skipped or suggested in the last 30 days and logs the result as suggested. Each title has its poster URL, which the agent can send to Telegram as a photo (`type: "photo"`). Without a type it asks the agent to ask the user first |
| `search` | no | Search by words of the title, director or actors and by the same filters, sorted by rating, year or relevance; `suggest` and `search` also take `award`, `awardYear` and `awardWins` (see [Awards](#awards)) |
| `getMovie` | no | Full card of a title (description, cast, poster, awards) |
| `awardCategories` | no | The categories of an award (id, name, number of titles) for the filter `awardCategory` |
| `similar` | no | Titles like one title: shared genres and moods, director, actors, years; leaves out what was watched or skipped |
| `tasteProfile` | no | What the household likes: genres, moods, directors, countries and actors of the titles it watched and liked, recent ones count more. `suggest` with `byTaste: true` prefers titles that fit it |
| `watchStats` | no | What was watched and liked in a period (`year`, default this year, or `"all"`; `from`/`to`; `days`; `kind`: watched, liked, all): number of titles, types, hours of movies, average rating, the most frequent genres, directors, countries, decades and actors, the list of titles |
| `tonight` | no | Titles for tonight that fit the taste when the user does not say what: not alike each other, movies and series mixed (at most half series) unless `type` is given, a little different every day, each with `why` (shared genres, director, country, cast); takes the filters of `suggest` |
| `matches` | no | Titles two or more people of the household liked in the app (see [Household](#household)) |
| `trailer` | yes | The YouTube trailers of a title with their links; with `on: "lampa"` or `on: "youtube"` it plays one on a TV (see [Trailers and where to watch](#trailers-and-where-to-watch)) |
| `whereToWatch` | no | Where a title can be watched in a country: subscription, free, with ads, rent, buy, and a JustWatch link |
| `newTitles` | no | The highest rated titles that came into the database in the last days, not sent in a digest yet, in sections by type; `days`, `count` (per section), `types` (movie, series, cartoon, anime), `genres` (any of them) default to the digest settings; `byTaste` puts the taste of the household first |
| `markMovie` | history | Mark a title as `watched` or `skipped` (never suggested again), or `clear` the mark |
| `history` | no | What was suggested, watched or skipped in a period (`days`, or `from` / `to`) |
| `genres` | no | Genre and mood keys of the database |
| `openInLampa` | TV screen | Opens the card of a title in the Lampa app on a TV or player (see below); `device` names the device when several are online |
| `lampaDevices` | no | Lampa devices that are online now |
| `nowPlaying` | no | What the Lampa devices play now or played last: state, title, position, duration, share (see [Lampa player](#lampa-player)) |
| `addBookmark` | Lampa bookmarks | Adds a title (`id` from suggest/search, or a title in words) to a Lampa list (`list`: `book` default, `like`, `wath` = later, or a mark `look`, `viewed`, `scheduled`, `continued`, `thrown`) on all devices; needs the [Lampa sync](#lampa-sync) with bookmarks |
| `removeBookmark` | Lampa bookmarks | Removes a title from one list, or from all lists but the history |
| `bookmarks` | no | The titles in the Lampa lists, newest first |
| `markWatched` | Lampa bookmarks, history | Sets the Lampa mark `viewed` on all devices and marks the title watched in MovieSwipe |

The history is shared by the household. It lives in the instance data directory and in the ioBroker file storage
(`movieswipe.N.storage/agent-history.json`), so it is part of ioBroker backups. Swipes in the app itself stay in the
browser and are not part of it.

The search runs in a worker thread that loads the database on the first request and ends after ten minutes without
requests, so the adapter does not keep the large database in memory. The first answer after a pause takes a few
seconds.

### Data sources

In the settings (tab **General**, *Data source*) the movie database comes from one of two sources; each keeps its own database file and has a settings tab of its own:

- **PoiskKino** (default): Kinopoisk data in Russian; API keys and their daily limit of 200 requests as described below.
- **TMDB**: titles and descriptions in the chosen language (or the language of ioBroker), director, cast and countries; a free API key (v3) of your account at themoviedb.org, non-commercial use. The first sync loads the database, later runs go on where the last one stopped; once everything is loaded, a run refreshes the last two years once a day and checks all years again once a week (titles of older years that reach the minimum of votes or rating later are found too). Further languages load the titles of the main database in their language, each with the request budget of a run.

The TMDB sync can not exceed the limits of TMDB: it sends one request at a time, at most 4 per second (TMDB allows about 40), waits for `Retry-After` when TMDB answers 429 and ends the run after three of them, and stops at the budgets of the tab **Synchronization** (requests per run 50-5000 for each language, per day 100-20000, counted over all runs of the day). Values outside these ranges are clamped.

Each language has a TMDB database of its own (`movies-tmdb-de-DE.json`, `movies-tmdb-ru-RU.json` …). A changed language loads a new database in that language; the database of the old language stays and is used again, without a new sync, when its language is chosen again. With **Delete the database when the language changes** the databases of the other languages are removed at the next start. The daily request budget counts the requests of all languages together.

**Further languages** keep the same titles in more languages: after the main language, each further language loads the titles of the main database by their ids (one request per title, no lists). While a further language misses titles, the requests of a run are shared between the languages. The MovieSwipe app loads the database of its own language when there is one (otherwise the main one) and switches when its language changes; favourites and marks stay, the ids are the same. AI agents pass the language they are spoken to in (`language` of `suggest`, `search`, `getMovie`) and get titles and descriptions in it; a title search also finds a title written in another language of the database.

**Online mode** (TMDB only, checkbox *Online mode*): no own database and no sync. AI agents ask TMDB on every request (search, suggest, details) and the app gets a list of popular titles of the filters, asked from TMDB. This is slower than with the own database and its cache: every answer waits for TMDB (about a second), the app has a smaller selection and shows director and cast only with a TMDB key in its own settings, and nothing works without internet. The same limits apply: one request at a time, at most 4 per second, the budget per day of the tab Synchronization (kept across restarts); answers are cached in memory (lists 6 hours, details 24 hours).

**Second source for AI agents.** When an agent looks for a title by name and the database of the chosen source does not have it, the adapter looks in the other source; such answers carry `source`. With PoiskKino as source this needs a TMDB API key (optional field). With TMDB as source, TMDB online is asked first (an own TMDB database may not be complete yet), then PoiskKino with its first API key and a budget of its own (*PoiskKino lookups per day*, 0-50, default 20), because the sync shares the 200 requests per day of that key. Suggestions always come from the chosen source only. The online mode exists for TMDB only: with 200 requests per day per key, PoiskKino can not answer every request of an agent.

**Both databases.** With *Keep both databases* the adapter keeps and syncs the database of the other source too: a sync (by hand or automatic) loads the chosen source first and the other one after it; a source that cannot start (no key, every key used up today) is skipped and the other one still runs. In the MovieSwipe app, **Settings → Catalog** chooses between them (for example *PoiskKino · Russian* or *TMDB · German, Russian*) and loads the chosen database at once; the TMDB catalog follows the language of the app as described above. Favourites and marks of both catalogs are kept (PoiskKino ids start with `kp-`, TMDB ids with `tmdb-`); a favourite shows while its catalog is loaded. AI agents search the second database locally before asking a service online, and the PoiskKino lookups per day are not used. The online mode of TMDB is not available with both databases. `sync.totalMovies` counts the database of the chosen source.

### Languages

The MovieSwipe app speaks the eleven languages of ioBroker (the language of the browser by default). With the source PoiskKino the movie database is Russian; with TMDB it is in the language of the database and of its further languages, and the app loads the one of its own language. When the app is in a language the database does not have, the cards show the original title; with the TMDB API key of the adapter settings the card of a movie shows title and description from TMDB in the language of the app (the adapter asks TMDB, `/api/localize`; the app needs no key of its own). A key saved in the app by an older version is still used while the adapter has none.

### Lampa on the TV

The agent can open the card of a suggested title in [Lampa](https://github.com/yumata/lampa-source) on an Android TV, a Dune HD player or any other device that runs it, so the user only has to press play. No Lampac server is needed:

1. In Lampa open Settings → Extensions → Add plugin and enter `http://<ioBroker address>:<port>/lampa.js` (the address of the MovieSwipe web server, see `server.url`).
2. Restart Lampa. Under Settings → MovieSwipe give the device a name, for example `Living room TV` or `Dune`.
3. Ask the agent for a movie and say "open it in Lampa".

In the MovieSwipe app the card of a title has the buttons **Open in Lampa** and **Lampa bookmark** while a Lampa device is online.

### Household

Everyone of the household enters a name in the MovieSwipe app (Settings → Household). With a name the app sends each swipe to the adapter; a title that two or more names liked (within 60 days) is a **match**:

- titles that others liked and this name has not swiped yet come first on the swipe screen, marked "❤️ <name> liked it" (also across the PoiskKino and TMDB catalogs: same original title and year);
- the person whose like made the match sees a note on the swipe screen, everyone sees the matches at the top of Favorites;
- `household.lastMatch` (JSON with title, year, poster and names) and `household.matchText` hold the last one, for scripts;
- with **Send matches to** (tab Household, a list of the installed telegram, pushover, whatsapp-cmb, signal-cmb and email instances) the note goes to a messenger: Telegram gets the poster with the text and a button **📺 Open in Lampa**, which opens the card on a Lampa device that is online; the other messengers get the text.

**Use watched and liked titles for suggestions** (off by default) lets the agents use what the household watched and liked: the statistic of a year (`watchStats`: genres, directors, countries, decades), the taste (`tasteProfile`) and titles for tonight that fit it (`tonight`, `suggest` with `byTaste`). Watched are titles marked by an agent, by the Lampa player (90 %) or in the Lampa list "viewed"; liked are the swipes right in the app and the Lampa list "like". Recent titles count more than old ones, watched more than liked. In the app, Settings → Household → **Use my likes for suggestions by taste** sends the likes also without a name and uploads the favorites from before once, so a few minutes of swiping give the agents a taste to work with; likes without a name never make a match. With the setting on, Favorites in the app shows **📊 My year in film**: the same statistic for a year or for all time. The swipes live in the instance data directory and in `movieswipe.N.storage/household.json`.

**Language of the notes** sets the language of the match and digest texts (default: the system language of ioBroker).

**Weekly digest**: with a weekday and a time (tab Household) the adapter sends the highest rated titles that came into the database in the last days (**Titles of the last days**, default 7) to the same messenger in sections **Movies**, **Series**, **Cartoons** and **Anime** (each can be switched off), as many per section as **Titles per section** (default 5); **Only these genres** limits the digest to titles of any of the chosen genres (empty: all). It leaves out what was watched, skipped or already sent in a digest. Telegram gets a head line, the title of each section and each title as a poster with the button **📺 Open in Lampa**. The database has no date of addition, so the adapter looks every 6 hours which titles are new; until it has watched for the whole period and found nothing, a digest has the best titles of the last two years. The text is also in `household.digest`.

### Trailers and where to watch

With a TMDB API key (tab Data sources) the card of a title in the MovieSwipe app shows:

- **Trailer**: the YouTube trailer in the language of the adapter (else English). It plays on the phone, in **Lampa** on a TV that is online (like the trailer button of Lampa: the YouTube app on Android TV when Lampa is set so, else the player of Lampa), or in the YouTube app of a TV through [ioBroker.youtube-remote](https://github.com/ioBroker/ioBroker.youtube-remote) (instance set in the tab Trailers and streaming; the TV must be paired there);
- **Where to watch**: the streaming services, rent and buy offers of the country (tab Trailers and streaming, default: the country of the language) with a link to all offers on JustWatch. The data comes from TMDB, which takes it from JustWatch.

The agents get the same through `trailer` and `whereToWatch`.

### Awards

With *Awards* (tab Trailers and streaming, on by default) the adapter loads the winners and nominees of the Academy Awards (Oscar), Golden Globes, BAFTA Film Awards, Primetime Emmys, Cannes (Palme d'Or, Grand Prix), Berlin (Golden Bear), Venice (Golden Lion), the Nika and the Russian Golden Eagle from [Wikidata](https://www.wikidata.org) once a week (no key, about a minute, the file `awards.json` of the data directory). Wikidata names the TMDB and the Kinopoisk id of each title, so both databases use the same data. How complete it is depends on Wikidata: the Oscars are almost complete, the Russian awards have few titles.

- In the catalog of the MovieSwipe app the filter **Awards** shows the titles of one or more awards, with *Winners only* the winners; with one award chosen, a list picks one of its categories (e.g. best picture);
- the card of a title lists its wins and nominations (award, year of the ceremony, category);
- the agents filter `suggest` and `search` with `award` (`oscar`, `globe`, `bafta`, `emmy`, `cannes`, `berlin`, `venice`, `nika`, `eagle` or `any`), `awardYear` (year of the ceremony), `awardWins: true` and `awardCategory` (a category id or words of its name in any language), e.g. "which film won the Oscar for best picture in 2020?"; `awardCategories` lists the categories of an award with their ids; `getMovie` names the awards of a title.

Only titles of the own database are found; the TMDB online mode has no award filter.

### Lampa player

The plugin also tells the adapter what the Lampa player does, for automations: dim the lights when a movie starts, switch them on during a pause. Settings: tab Lampa sync, section Player (on by default; the sync is not needed).

- `lampa.player.playing` is `true` while any Lampa device plays; `lampa.player.device` is the device that played last.
- `lampa.player.<device>.*` per device (the device name of Settings → MovieSwipe): `state` (`play`, `pause`, `stop`), `title`, `originalTitle`, `year`, `type` (`movie`, `tv`), `season`, `episode` (text, empty for a movie), `poster`, `position` and `duration` (seconds, every 30 s while playing), `percent`, `tmdbId`, `movieId` (the title in the own database, empty when it is not there).
- A device that plays and sends nothing for three minutes (switched off) goes to `stop`.
- **Watched:** a movie played up to 90 % (settable) is marked watched in MovieSwipe, so the agent no longer suggests it. Series are not marked: one episode is not the series.
- Lampa with an external player (Android: another app plays the video) reports no progress.

### Lampa sync

The same plugin keeps watch progress, bookmarks and marks, the watched marks of online sources and torrents and the search history the same on all Lampa devices, without a CUB account. The copy lives in the file storage of ioBroker (`movieswipe.0.storage/lampa-sync.json`, next to the agent history), so backups take it along.

1. In the adapter settings, tab Lampa sync: switch it on, set a sync key (one for all devices), choose what is synced and save.
2. On each device add the plugin as `http://<ioBroker address>:<port>/lampa.js?key=<sync key>`, or keep the plugin address you already have and enter the key under Settings → MovieSwipe → Sync key.
3. Under Settings → MovieSwipe each device can choose per group: send and receive, only send, only receive, or off. For example a children's TV that receives bookmarks but keeps its search history to itself.

A device sends what changed a few seconds after the change and gets the changes of the other devices at once while Lampa is open (through the request the plugin keeps open), otherwise when Lampa starts and every ten minutes.

- **Merging:** the later change wins; changes made offline are sent when the device is back; removals are remembered for 180 days.
- **Reset sync copy** in the tab, or the state `lampa.syncReset` (a device name or `all`), builds the copy again.
- **AI agent:** `addBookmark` reaches every device; without an open Lampa the bookmark waits (`queued`).
- **Plugins** (off by default): a plugin added on one device is offered to the others and stays off until confirmed there; the MovieSwipe plugin and its key never travel.
- A device signed in to CUB keeps its bookmarks and time codes in CUB; the settings of Lampa are not synced.

### Backup on an external server (SFTP)

The data of the instance can be saved on another computer over SFTP, for example a NAS, so it survives the loss of the ioBroker host: the movie databases of every source and language, the history of the agents, the household, the Lampa sync, the digest and the progress of the sync. The copy needs no mount and no sudo; the adapter opens an SSH connection, writes the files and closes it again. Settings in the tab **Backup (SFTP)**:

1. Enter the server, the SSH port, a user and its password and the directory (e.g. `/backups/movieswipe`, created when it is missing). Use a user that may only write into that directory, not an administrator.
2. **Test connection** writes and deletes a small file. When the field **Server fingerprint** is empty, the answer and the log show the fingerprint of the server (`SHA256:…`); enter it to trust only this server — a different server is then refused before the password is sent.
3. **Automatic backup** daily or weekly (off by default). The interval counts from the last backup, also after a restart; a backup due while a synchronization runs waits 10 minutes, a failed one is tried again after one hour. **Back up now** makes one by hand.

Each backup is a directory of its own, `movieswipe-auto-<date and time>` or `movieswipe-backup-<date and time>` (by hand), in the local time of the ioBroker host,, with every data file gzip-compressed and a `manifest.json` with the sizes and SHA-256 sums. It is uploaded as `<name>.part` and renamed when every file is complete, so a directory without `.part` is always whole. **Automatic backups to keep** removes the oldest automatic backups (0 = keep all); backups made by hand and other files in the directory are never deleted. Each backup holds all databases, so mind the space on the server. The files are not encrypted on the server: keep them on a volume only you can read.

**Restore** (for example after a new installation of ioBroker): enter the SFTP settings, switch the backup on and save, choose a backup under **Backup on the server** and press **Fetch from the server and restore**. The files are downloaded and checked against the manifest first; then the adapter restarts and puts them in place before it reads them. A file that is replaced stays next to it as `<name>.before-restore`. The restore is refused while a synchronization runs.

## States

### info.*
| State | Type | Description |
|-------|------|-------------|
| `info.connection` | boolean | Adapter connection status |

### sync.*
| State | Type | R/W | Description |
|-------|------|-----|-------------|
| `sync.start` | boolean | W | Start synchronization trigger (write-only button) |
| `sync.stop` | boolean | W | Stop synchronization trigger (write-only button) |
| `sync.status` | string | R | Current status (idle/running/error/completed) |
| `sync.progress` | number | R | Progress percentage (0-100) |
| `sync.currentStep` | string | R | Current synchronization step |
| `sync.totalMovies` | number | R | Total movies in database |
| `sync.totalMoviesPoiskkino` | number | R | Movies in the PoiskKino database |
| `sync.totalMoviesTmdb` | number | R | Movies in the TMDB database (main language) |
| `sync.newMovies` | number | R | New movies added in last sync |
| `sync.requestsUsed` | number | R | API requests used |
| `sync.requestsRemaining` | number | R | API requests remaining today |
| `sync.lastSync` | string | R | Last sync timestamp (ISO 8601) |
| `sync.error` | string | R | Error message (if any) |
| `sync.reloadApp` | boolean | R | `true` after a sync: the app loads the new database with **Update catalog** |

### server.*
| State | Type | Description |
|-------|------|-------------|
| `server.url` | string | Application URL |
| `server.httpsUrl` | string | Application URL over HTTPS (empty when HTTPS is off or unavailable) |
| `server.port` | number | Server port |
| `server.running` | boolean | Server running status |

### lampa.*
| State | Type | R/W | Description |
|-------|------|-----|-------------|
| `lampa.syncDevices` | string | R | Devices of the Lampa sync with last sync and settings (JSON) |
| `lampa.syncLastChange` | string | R | Time of the last change of the sync copy |
| `lampa.syncReset` | string | W | Reset the sync copy: name of the device whose data is taken, or `all` |
| `lampa.player.playing` | boolean | R | A Lampa device is playing |
| `lampa.player.device` | string | R | The Lampa device that played last |
| `lampa.player.<device>.*` | | R | What the device plays, see [Lampa player](#lampa-player) |

### household.*
| State | Type | R/W | Description |
|-------|------|-----|-------------|
| `household.lastMatch` | string | R | The last match: id, title, year, poster, names, time (JSON) |
| `household.matchText` | string | R | The last match as a sentence in the system language |
| `household.profiles` | string | R | The names that swiped in the app (JSON) |
| `household.digest` | string | R | The text of the last weekly digest |

### backup.*
| State | Type | R/W | Description |
|-------|------|-----|-------------|
| `backup.lastRemote` | number | R | Time of the last backup on the external server |
| `backup.lastRemoteName` | string | R | Directory of the last backup on the server |
| `backup.remoteError` | string | R | Error of the last backup on the external server, empty when it worked |

## API Keys

- **PoiskKino** (source PoiskKino): get a key at https://dashboard.poiskkino.dev and add it in the settings. The free tier allows 200 requests per day per key; several keys are used in turn.

  A sync run goes through the rows of the key table one after the other; a key may appear in several rows (for example with different years), its 200 requests per day count for all its rows together. With **Year ranges automatically** each key is entered once and the adapter builds the rows itself: from the *Last year* (0 = this year) back to the *First year* in steps of *Years per row*, the keys taking turns (4 keys, 1990 to 2026, 2 years per row: 19 rows, key 1 for 2025-2026, key 2 for 2023-2024 ...). Minimum votes and rating come from the row of the key. A run uses every key that still has requests left today; the count starts again at midnight UTC.
- **TMDB**: create a free account at [themoviedb.org](https://www.themoviedb.org/), request an API key under *Settings → API* and enter the **API key (v3)**, not the read access token. It is needed for the source TMDB and optional with PoiskKino: then the app shows titles and descriptions in the language of the user and AI agents also look in TMDB for titles the database does not have. The key is set in the adapter only; the app needs no key of its own.

## Troubleshooting

### Web Server Not Starting
- Check if port is already in use
- Try changing port in configuration
- Check adapter logs for errors

### Synchronization Fails
- Verify API key is valid
- Check internet connection
- Review error message in `sync.error` state
- Check adapter logs

### Empty Catalog in the App
- The adapter has no database until the first sync: enter an API key and start a sync
- Then tap "Update catalog" in the settings of the app

### PWA Not Loading
- Ensure web server is running (`server.running` = true)
- Check firewall settings
- Verify URL in `server.url` state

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

## Credits

- **MovieSwipe PWA** - Original application
- **Kinopoisk API** - Movie database provider
- **ioBroker** - Smart home platform

## Support

- **GitHub Issues**: https://github.com/sadam6752-tech/ioBroker.movieswipe/issues
- **ioBroker Forum**: https://forum.iobroker.net/

---

**Made with ❤️ for ioBroker community**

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