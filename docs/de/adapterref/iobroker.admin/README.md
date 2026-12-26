---
BADGE-Number of Installations: https://iobroker.live/badges/admin-stable.svg
BADGE-NPM version: https://img.shields.io/npm/v/iobroker.admin.svg
BADGE-Test and Release: https://github.com/ioBroker/ioBroker.admin/workflows/Test%20and%20Release/badge.svg
BADGE-Translation status: https://weblate.iobroker.net/widgets/adapters/-/admin/svg-badge.svg
BADGE-Downloads: https://img.shields.io/npm/dm/iobroker.admin.svg
chapters: {"pages":{"de/adapterref/iobroker.admin/README.md":{"title":{"de":"no title"},"content":"de/adapterref/iobroker.admin/README.md"},"de/adapterref/iobroker.admin/admin/tab-adapters.md":{"title":{"de":"Der Reiter Adapter"},"content":"de/adapterref/iobroker.admin/admin/tab-adapters.md"},"de/adapterref/iobroker.admin/admin/tab-instances.md":{"title":{"de":"Der Reiter Instanzen"},"content":"de/adapterref/iobroker.admin/admin/tab-instances.md"},"de/adapterref/iobroker.admin/admin/tab-objects.md":{"title":{"de":"Der Reiter Objekte"},"content":"de/adapterref/iobroker.admin/admin/tab-objects.md"},"de/adapterref/iobroker.admin/admin/tab-states.md":{"title":{"de":"Der Reiter Zustände"},"content":"de/adapterref/iobroker.admin/admin/tab-states.md"},"de/adapterref/iobroker.admin/admin/tab-groups.md":{"title":{"de":"Der Reiter Gruppen"},"content":"de/adapterref/iobroker.admin/admin/tab-groups.md"},"de/adapterref/iobroker.admin/admin/tab-users.md":{"title":{"de":"Der Reiter Benutzer"},"content":"de/adapterref/iobroker.admin/admin/tab-users.md"},"de/adapterref/iobroker.admin/admin/tab-events.md":{"title":{"de":"Der Reiter Ereignisse"},"content":"de/adapterref/iobroker.admin/admin/tab-events.md"},"de/adapterref/iobroker.admin/admin/tab-hosts.md":{"title":{"de":"Der Reiter Hosts"},"content":"de/adapterref/iobroker.admin/admin/tab-hosts.md"},"de/adapterref/iobroker.admin/admin/tab-enums.md":{"title":{"de":"Der Reiter Aufzählungen"},"content":"de/adapterref/iobroker.admin/admin/tab-enums.md"},"de/adapterref/iobroker.admin/admin/tab-log.md":{"title":{"de":"Der Reiter Log"},"content":"de/adapterref/iobroker.admin/admin/tab-log.md"},"de/adapterref/iobroker.admin/admin/tab-system.md":{"title":{"de":"Die Systemeinstellungen"},"content":"de/adapterref/iobroker.admin/admin/tab-system.md"}}}
---
## ausführliche Beschreibung

Der Adapter admin dient der Bedienung der gesamten ioBroker-Installation. Er stellt ein Webinterface zur Verfügung. Dieses wird unter der `<IP-Adresse des Servers>:8081` aufgerufen. Dieser Adapter wird direkt bei der Installation von ioBroker angelegt.

Über das vom Adapter zur Verfügung gestellte GUI können u.a. folgenden Funktionen abgerufen werden:

*   Installation weiterer Adapter
*   Zugriff auf Objektübersicht
*   Zugriff auf die Zustandsübersicht der Objekte
*   Zugriff auf Benutzer und Gruppen Administration
*   Zugriff auf das Logfile
*   Verwaltung der Hosts

## Installation

Dieser Adapter wird direkt bei der Installation von ioBroker angelegt eine manuelle Installation ist nicht notwendig

## Konfiguration

![adapter_admin_konfiguration](img/admin_img_002.jpg)

#### IP

Hier wird die IP-Adresse unter der der Adapter erreichbar ist eingegeben. Verschiedene Ipv4 und Ipv6 Möglichkeiten stehen zur Auswahl. 
<span style="color: #ff0000;">**Default ist 0.0.0.0\. Dies darf nicht verändert werden!**</span>

#### Port

Hier wird der Port, unter der der Administrator aufgerufen werden kann eingestellt. Falls auf dem Server mehrere Webserver laufen muss dieser Port angepasst werden, damit es nicht zu Problemen wegen doppelter Portvergabe kommt.

#### Verschlüsselung

Soll das sichere Protokoll https verwendet werden ist hier ein Haken zu setzen.

#### Authentifikation

Soll eine Authentifizierung erfolgen ist hier ein Haken zu setzen.

## Bedienung

Über den Webbrowser die folgende Seite aufrufen: 

`<IP-Adresse des Servers>:8081`

## Reiter

Die Hauptseite des Administrators besteht aus mehreren Reitern. In der Grundinstallation werden die Reiter wie in der Abbildung angezeigt. Über das Bleistift-Icon rechts oben (1) können nach der Installation zusätzlicher Adapter weitere Reiter hinzugefügt werden. Dort können auch Reiter deaktiviert werden um eine besser Übersicht zu erhalten.

![iobroker_adapter_admin_](img/admin_img_001.jpg)

Ausführliche Informationen sind in den Seiten hinterlegt, die über die Überschriften verlinkt sind.

### [Adapter](/#/docs/adapterref/iobroker.admin/admin/tab-adapters.md)

Hier werden die verfügbaren und installierten Adapter angezeigt und verwaltet.

### [Instanzen](/#/docs/adapterref/iobroker.admin/admin/tab-instances.md)

Hier werden die bereits über den Reiter Adapter installierten Instanzen aufgelistet und können entsprechend konfiguriert werden.

### [Objekte](/#/docs/adapterref/iobroker.admin/admin/tab-objects.md)

Die verwalteten Objekte (z.B. die Geräte/Variablen/Programme der CCU). Hier können Objekte angelegt und gelöscht werden. 
Über die _Pfeil hoch_ und _Pfeil runter_ Knöpfe können ganze Objektstrukturen hoch- oder runtergeladen werden. 
Ein weiterer Knopf ermöglicht die Anzeige der Expertenansicht.

Werden Werte in roter Schrift angezeigt, sind sie noch nicht bestätigt (`ack = false`).

### [Zustände](/#/docs/adapterref/iobroker.admin/admin/tab-states.md)

Die aktuellen Zustände der Objekte.

### [Ereignisse](/#/docs/adapterref/iobroker.admin/admin/tab-events.md)

Eine Liste der laufenden Aktualisierung der Zustände.

### [Gruppen](/#/docs/adapterref/iobroker.admin/admin/tab-groups.md)

Hier werden die angelegten Usergruppen angelegt und die Rechte verwaltet

### [Benutzer](/#/docs/adapterref/iobroker.admin/admin/tab-users.md)

Hier können Benutzer angelegt und zu den bestehenden Gruppen hinzugefügt werden.

### [Aufzählungen](/#/docs/adapterref/iobroker.admin/admin/tab-enums.md)

Hier werden die Favoriten, Gewerke und Räume aus der Homematic-CCU aufgelistet.

### [hosts](/#/docs/adapterref/iobroker.admin/admin/tab-hosts.md)

Informationen über den Rechner, auf dem ioBroker installiert ist. 
Hier kann die aktuelle Version des js-Controllers upgedated werden. 
Liegt eine neue Version vor, erscheint die Beschriftung des Reiters in grüner Farbe.

### [Log](/#/docs/adapterref/iobroker.admin/admin/tab-log.md)

Hier wird das log angezeigt

Im Reiter Instanzen kann bei den einzelnen Instanzen der zu loggende Loglevel eingestellt werden. 
In dem Auswahlmenü wird der anzuzeigende Mindest-Loglevel ausgewählt. 
Sollte ein Error auftreten, erscheint die Beschriftung des Reiters in roter Farbe.

Nach der Installation zusätzlicher Adapter können noch weitere Reiter über das 
Bleistift-Icon oben rechts (1) aktiviert werden. Die Beschreibung dieser 
Reiter befindet sich bei dem entsprechenden Adapter.

### [Systemeinstellungen](/#/docs/adapterref/iobroker.admin/admin/tab-system.md)

In dem sich hier öffnenden Menü werden Einstellungen wie Sprache, Zeit- und Datumsformat sowie 
weitere systemweite Einstellungen getätigt. 

![Admin Systemeinstellungen](img/admin_img_006.jpg) 

Auch die Repositorien und Sicherheitseinstellungen können hier eingestellt werden. 
Eine tiefergehende Beschreibung ist über den Link in dem Titel dieses Abschnitts zu erreichen.

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**
- (@GermanBluefox) Overview: administrators can export a documentation of the installation as Markdown: rooms, devices and what depends on each device (#3886)
- (@GermanBluefox) Overview: the js-controller update in the "System status" tile is no longer cut off
- (@Gaspode69) Health: missing objects in the namespace of an adapter are listed apart as "Adapter diagnostics" and do not count in the score (#3854)
- (@GermanBluefox) Health: the IDs of states without an object show when they were written last and where a kept one is named
- (@GermanBluefox) Health: a room of the channel above a state without an object no longer keeps the state
- (@GermanBluefox) Health: the temporary folder of the system is a kind of its own, on Windows nothing in it is chosen
- (@GermanBluefox) Health: the question to delete in "Free up disk space" stands next to the buttons
- (@GermanBluefox) Health: the house counts the too weak signals apart, "Load the mesh" explains what it does
- (@GermanBluefox) Health: the object IDs in the findings are links to the object browser (#3842)
- (@Brainbug01) The page is reloaded after admin was updated from npm or a URL in the install dialog; the window with the command stayed open
- (@GermanBluefox) Custom settings of not installed adapters are shown in the object custom dialog and can be deleted (#3843)

### 8.4.4 (2026-12-25)
- (@searchformyusername) Quick access: the Node.js update symbol of a host is only shown for an update within the installed major version (#3152)
- (@M1kad0) An adapter listed in `ifInstalledDependencies` is no longer demanded if it is not installed (#3877)
- (@Gaspode69) Health: generic value states such as AES_KEY no longer make push-buttons silent sensors (#3858)
- (@GermanBluefox) Health: states without an object that nobody wrote for 30 days can be deleted, and all IDs of a finding copied
- (@GermanBluefox) Health: Iobix, the power button of the ioBroker logo, can be chosen instead of Mio
- (@GermanBluefox) Health: repeated or garbled text after an answer of the AI is cut off
- (@Brainbug01) Health: "Free up disk space" keeps the newest backups of each adapter instance and each host (#3848)
- (@GermanBluefox) Health: clearer text for commands that a device has not confirmed (#3868)
- (@GermanBluefox) Health: the English texts say "state" instead of "data point" (#3867)
- (@GermanBluefox) Health: old values of js-controller before 7.2.3 on instances (e.g. `hue.0`) are explained and can be deleted (#3860)
- (@GermanBluefox) Health: house view with the radio devices and their problems by room, and the Zigbee mesh
- (@GermanBluefox) Health: a device with an `unreach` state is judged by it, not by `online`, so sleeping Shelly sensors on battery are no longer unreachable
- (@GermanBluefox) Instances: the list can be grouped by the process the instances run in: own process, js-controller or compact group
- (@GermanBluefox) Instances: compact groups can get a name and a color; instances can be moved to another group or host by drag and drop
- (@GermanBluefox) Instances: a daemon with a web extension is no longer shown as running when its host does not run
- (@GermanBluefox) Instances: "default group" in the dialog of the compact group no longer moves the instance into the process of js-controller
- (@GermanBluefox) Instances: dark host icons are shown on white, so they stay visible in the dark theme
- (@GermanBluefox) Objects: the buttons to expand show the open folder again and the buttons to collapse the closed one
- (@GermanBluefox) `@tsconfig/node22` is only a development dependency and outdated e-mail addresses of the authors were removed (#3881)
- (@monlex13) Base settings: "With password" (multi-host) and "No stdout outputs" (log) stay off after saving; they were shown and saved as on again
- (@searchformyusername) The dialog of the Node.js update says that Node.js stays in the installed major version and links to the description of a major upgrade (#2553)

### 8.4.3 (2026-12-21)
- (@GermanBluefox) The prompt for external MCP clients no longer mentions admin-local tools in the knowledge part (#3812)
- (@GermanBluefox) Health: buttons and remote controls are no silent sensors (#3834)
- (@GermanBluefox) Health: a presence (`sensor.presence`) is no silent sensor (#3833)
- (@GermanBluefox) Health: unreachable devices and silent sensors can be hidden until they are reachable again (#3844)
- (@GermanBluefox) Health with Mio can be switched off completely in the settings of admin
- (@GermanBluefox) States can be selected by room and function
- (@GermanBluefox) News condition `number-of-objects` counts the objects in memory instead of loading them all from the database (#3850)
- (@GermanBluefox) System health: missing parents are also checked in 0_userdata.0, alias objects are no longer checked for data points with children (#3821)

### 8.4.2 (2026-12-19)
- (@GermanBluefox) Health: icon and widget sets are no longer adapters without an instance (#3837)
- (@GermanBluefox) Switches of Mio and the Christmas decoration are kept in `system.config`
- (@GermanBluefox) Health: a device of an instance is no longer counted again from `info.clients` (#3832)
- (@GermanBluefox) Health: states without an object; Mio deletes those of deleted instances (#3824)
- (@GermanBluefox) Updated gui-components to 10.4.18: the usage button in the object browser is as big as the other icons

### 8.4.1 (2026-12-19)
- (@GermanBluefox) Health: "Free up disk space" for old backups, logs, temporary files and caches
- (@GermanBluefox) Christmas decoration from December 1 to January 5, can be switched off
- (@GermanBluefox) Added a switch to turn off the pop-ups of the system status (#3822)
- (@dodoshell) Admin no longer stops when the answer for a closed tab cannot be delivered (#3825)
- (@GermanBluefox) Rating: a comment with a question points to the forum and the issues
- (@GermanBluefox) Health: uninstall adapters that have no instance on a host
- (@ofri-peretz) Adapter files: a directory under `/adapter/admin/` returns 404 instead of a crash
- (@GermanBluefox) Assistant: MCP tools that change something need a confirmation (#3812)
- (@GermanBluefox) Assistant: the prompt for external MCP clients lists no admin-only tools (#3812)
- (@searchformyusername) Log search includes the last hour when the clocks go back (#3813)
- (@GermanBluefox) Health: "Open" resolves placeholders like `%web_port%` in links
- (@GermanBluefox) Health: instances can be hidden in "What Mio checks"
- (@GermanBluefox) Health: the summary of Mio no longer triggers commands of the assistant
- (@GermanBluefox) Health: scenes in `scene.0` are no longer deleted by a repair (#3817)
- (@GermanBluefox) Health: missing members of scenes are found
- (@GermanBluefox) Safari over plain HTTP no longer reloads the page on navigation (#3819)
- (@GermanBluefox) Updated gui-components to 10.4.17 (#3807, #3809)
- (@GermanBluefox) Hosts: update a Docker container to its newest image via [iob-docker-agent](https://github.com/ioBroker/iob-docker-agent)
- (@GermanBluefox) Health: an offline Ping target or MQTT client is reported by itself (#3818)
- (@GermanBluefox) Object browser: usage markers follow changes without reopening the tab
- (@GermanBluefox) Health: reports misplaced objects, missing folders and objects of removed adapters (#3821)
- (@GermanBluefox) Health: `STICKY_UNREACH` of hm-rpc no longer marks a device as unreachable

### 8.4.0 (2026-12-17)
- (@GermanBluefox) Hosts: the updates of the operating system can be installed from admin, the listed packages or the whole system (`apt-get full-upgrade`), and admin shows when the system has to be restarted and restarts it after asking; also from the notifications of the host. Needs js-controller 8.1
- (@GermanBluefox) Health: the admin adapter checks all hosts, also without an open browser, writes the result to `admin.0.health.*` and reports new errors as a notification; what Mio checks and what is not reported applies to the whole system and can be changed by administrators only. See [docs/systemHealth.md](docs/systemHealth.md)
- (@GermanBluefox) Health: a picture for every kind of finding, small cards for batteries and sensors, points per repair and "Wake up" for stopped instances
- (@GermanBluefox) Health: the score of an area shows a percent sign (#3804)
- (@GermanBluefox) Log: "requesting/received all objects" only at level debug (#3801)
- (@GermanBluefox) Health: removing the settings of a deleted instance from objects works with js-controller (#3798)
- (@GermanBluefox) Health: the dialog of a repair lists the IDs of the objects that are deleted or changed (#3800)
- (@GermanBluefox) Health: "Open" shows a device or object in the tree of the object browser instead of its JSON (#3802)
- (@GermanBluefox) Health: the ID stands under the name of a device or object, names need not be unique (#3803)
- (@GermanBluefox) Health: "Enabled instances that are not running" instead of "Instances that are not running" (#3805)
- (@GermanBluefox) Health: servers on the same port are taken from the registry of the host (js-controller 8) (#3799)
- (@GermanBluefox) Menu: "Rooms and functions" under the categories, also found by the quick filter (#3810)
- (@GermanBluefox) Health: adapters report their own findings, e.g. a license that expires (`common.supportedMessages.health`, message `getHealth`, see [docs/systemHealth.md](docs/systemHealth.md))
- (@GermanBluefox) Health: certificates of servers that end within 14 days or have ended
- (@GermanBluefox) Health: after a repair, only one Mio is shown
- (@GermanBluefox) Health: devices that are reported show their own icon, with the problem as a badge
- (@GermanBluefox) Health: logins without HTTPS, databases open in the network without a password and the default password of the user admin
- (@GermanBluefox) AI chat: `@iobroker/mcp-server` 1.13.0 with `explain_state`, `storage_usage`, `list_backups` and the security check of `diagnose`
- (@GermanBluefox) Health: talk with Mio by voice or text; he explains the findings and proposes repairs (AI of the system settings, assistant or pi-agent)
- (@GermanBluefox) Health: "Ask Mio" on every finding, and a short summary by the AI after each check
- (@GermanBluefox) Health: a voice mode for Mio like a call; over HTTP he offers his own HTTPS page
- (@GermanBluefox) Health: commands that the device has not confirmed (`ack`), also for unreachable devices and adapters that never confirm
- (@GermanBluefox) Health: Mio can be switched off: a help symbol and plain words instead of the cat
- (@GermanBluefox) Health: devices with a weak radio signal (RSSI, link quality) at two checks in a row
- (@GermanBluefox) Health: own data points that nobody wrote for a year and nothing uses
- (@GermanBluefox) Health: data points of the user with very big values
- (@GermanBluefox) Health: passwords and private keys in plain text in data points
- (@GermanBluefox) Health: exceptions by ID or pattern that are never reported
- (@GermanBluefox) Health: the voice mode reads only the beginning of a long answer and has a stop button

## License

The MIT License (MIT)

Copyright (c) 2014-2026 bluefox <dogafox@gmail.com>

[Full license text](LICENSE)