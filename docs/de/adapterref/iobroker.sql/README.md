---
translatedFrom: en
translatedWarning: Wenn Sie dieses Dokument bearbeiten möchten, löschen Sie bitte das Feld "translationsFrom". Andernfalls wird dieses Dokument automatisch erneut übersetzt
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/de/adapterref/iobroker.sql/README.md
title: ioBroker.sql
hash: erqC2i6AyDB6WeTPYuHAsUnMRWJ4xE7A60kTVjuJdII=
---
![Logo](../../../en/adapterref/iobroker.sql/admin/sql.png)

![Anzahl der Installationen](https://iobroker.live/badges/sql-stable.svg)
![NPM-Version](https://img.shields.io/npm/v/iobroker.sql.svg)
![Downloads](https://img.shields.io/npm/dm/iobroker.sql.svg)
![Testen und Veröffentlichen](https://github.com/ioBroker/ioBroker.sql/actions/workflows/test-and-release.yml/badge.svg)

# ioBroker.sql

Dieser Adapter speichert den Verlauf von ioBroker-Datenpunkten in einer SQL-Datenbank, damit Sie ihn in Diagrammen anzeigen und in Skripten verwenden können. Unterstützt werden SQLite, MySQL/MariaDB, PostgreSQL und Microsoft SQL Server.

**Dieser Adapter verwendet Sentry-Bibliotheken, um Ausnahmen und Codefehler automatisch an die Entwickler zu melden.** Weitere Details und Informationen dazu, wie Sie die Fehlermeldung deaktivieren können, finden Sie in der [Sentry-Plugin-Dokumentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!

## Erste Schritte

1. **Wählen Sie eine Datenbank** auf dem Reiter _DB-Einstellungen_ der Instanz:
   - **SQLite**: Es muss nichts installiert werden, der Verlauf ist eine einzelne Datei auf dem ioBroker-Rechner. Geeignet für wenige Dutzend Datenpunkte.
   - **MySQL in Docker**: Falls Docker auf dem ioBroker-Rechner läuft, aktivieren Sie _Selbst gehostetes MySQL in Docker verwenden_. Der Adapter erstellt den Container und trägt die Verbindungsdaten selbst ein. MySQL übernimmt das _Root-Passwort_ nur, wenn es die Datenbank erstellt: Ein Passwort, das später eingegeben oder geändert wird, ändert nicht das Passwort einer bestehenden Datenbank. War das Feld vorher leer, setzen Sie es direkt in der Datenbank (`ALTER USER 'root'@'%' IDENTIFIED BY '...'`, ebenso für `'root'@'localhost'`).
   - **Ein eigener Datenbankserver** (MySQL/MariaDB, PostgreSQL, MS SQL, auch einer bei Ihrem Webhoster): Legen Sie einen Benutzer für ioBroker an (siehe [Tipps zur Datenbankinstallation](#database-installation-tips)) und geben Sie Host, Benutzer und Passwort ein.
2. Klicken Sie auf **Verbindung testen** und speichern Sie anschließend. Der Adapter erstellt die Datenbank und die zugehörigen Tabellen selbst
   (Details: [Verbindungseinstellungen](#connection-settings)).
3. **Protokollierung für einen Datenpunkt aktivieren**: Wechseln Sie im Admin zu _Objekte_, klicken Sie in der Zeile des Datenpunkts auf das Zahnrad-Symbol am Ende, öffnen Sie den Abschnitt von _sql.0_, schalten Sie _Aktiviert_ ein und speichern Sie. Die Einstellungen auf dem Reiter _Standardeinstellungen_ der Instanz sind dort bereits vorausgefüllt (siehe [Standardeinstellungen](#default-settings)).
4. **Daten ansehen**: Über dasselbe Zahnrad-Symbol werden die gespeicherten Werte als Tabelle und Diagramm angezeigt. Der Reiter _Datenbrowser_ der Instanz listet alle Werte auf (siehe [Datenbrowser und Export](#data-browser-and-export)), und Diagramme in vis (z. B. mit dem Flot- oder eCharts-Adapter) lesen die Werte von hier aus.

Jede Einstellung hat eine kurze Erläuterung unter ihrem Feld. Die folgenden Abschnitte beschreiben sie ausführlicher.

## Verbindungseinstellungen

- **DB-Typ** : Typ der SQL-Datenbank: MySQL, PostgreSQL, MS-SQL oder SQLite3
- **Host**: IP-Adresse oder Hostname des SQL-Servers. MS SQL nimmt hier auch den Port entgegen (`192.168.1.5:1433`); eine IPv6-Adresse mit Port wird in eckige Klammern gesetzt (`[2001:db8::1]:1433`)
- **Unix-Socket** (nur MySQL): Pfad eines lokalen Unix-Sockets, z. B. `/var/run/mysqld/mysqld.sock` Ist diese Option aktiviert, verbindet sich der Adapter über diesen Socket und ignoriert Host und Port, da diese ausgeblendet sind. Dies ist nützlich, wenn der Server auf demselben Rechner läuft – es ist schneller als TCP – und die einzige Möglichkeit, von einem Container in einem Macvlan-Netzwerk auf eine Datenbank auf dem Docker-Host zuzugreifen.
- **Port**: Port des SQL-Servers. Lassen Sie das Feld leer oder geben Sie 0 ein, um den üblichen Port der Datenbank zu verwenden.
- **Datenbankname** : Datenbankname. Standardmäßig iobroker
- **Anmeldung über die Systemanmeldedaten**: Anstatt Benutzer und Passwort hier einzugeben, wählen Sie eine zentral im Admin unter Einstellungen → Anmeldedaten gespeicherte Anmeldung aus (Admin 7.9 oder neuer; die Liste zeigt die Anmeldedaten der Kategorie _Benutzerdefiniert_). Der Adapter liest und entschlüsselt sie beim Start. Wird sie dort geändert, startet die Instanz mit der neuen Anmeldung neu. Wird die Anmeldedaten gelöscht oder handelt es sich nicht um eine Anmeldung, stellt der Adapter keine Verbindung her. Nicht verwendet bei SQLite und beim MySQL-Docker-Container. _Verbindung testen_ nutzt sie ebenfalls, allerdings nur, wenn es aus dem Admin gestartet wird.
- **Benutzer** : Benutzername für SQL. Muss in der Datenbank vorhanden sein.
- **Passwort** : Das Passwort für SQL. Es wird verschlüsselt in ioBroker gespeichert.
- **Passwortbestätigung** : Bitte wiederholen Sie hier Ihr Passwort.
- **Verschlüsseln** : Einige Datenbanken unterstützen Verschlüsselung.
- **Runde die Zahl auf** : Anzahl der Ziffern nach dem Komma.
- **Parallele Anfragen zulassen** : Gleichzeitige SQL-Anfragen an die Datenbank zulassen.
- **Der Reiter „Statistiken“** listet alle IDs in der Datenbank mit Speichertyp, Status (angemeldet/abgemeldet/gelöscht), Anzahl der Werte, geschätzter Größe und dem abgedeckten Zeitraum auf. Die Schaltfläche **„Bereinigen“** zeigt zunächst die zu löschenden Einträge an und entfernt sie erst nach Bestätigung. Status, bei denen die Protokollierung deaktiviert ist, werden standardmäßig ausgeschlossen, sofern Sie das entsprechende Kontrollkästchen nicht aktivieren, da deren Verlauf weiterhin abrufbar und möglicherweise relevant ist.
- **Datenbank nicht erstellen** : Aktivieren Sie diese Option, wenn bereits eine Datenbank erstellt wurde (z. B. vom Administrator) und der ioBroker-Benutzer nicht über ausreichende Rechte zum Erstellen einer Datenbank verfügt.
- **Schreibfenster (ms)**: Nur bei PostgreSQL, standardmäßig 0. Bei 0 wird jeder Wert sofort geschrieben, wie bisher. Bei z. B. 500 werden die Werte aller Datenpunkte 500 ms lang gesammelt und in einer einzigen Transaktion geschrieben. So kosten 70 Werte pro Sekunde 2 Commits statt 70, was deutlich weniger Festplatten-E/A und Verschleiß bedeutet. Mit einem Fenster wartet auch ein Datenpunkt, dessen "Im RAM pro Datenpunkt gehaltene Werte" 0 ist, auf das Fenster; er wird früher geschrieben, wenn er mehr Werte als diese Einstellung (falls größer als 0) oder 500 Werte hat. Lesezugriffe sehen die gesammelten Werte, und ein normales Beenden schreibt sie. Stürzt der Adapter oder der Host ab, gehen die Werte von bis zu einem Fenster verloren. Schlägt die Transaktion fehl, wird jeder Datenpunkt einzeln geschrieben, wie ohne Fenster. Das Fenster beträgt mindestens 100 ms und höchstens 60000 ms (eine Minute); ein kleinerer oder größerer Wert wird auf diesen Bereich angehoben bzw. gesenkt.
- **PostgreSQL-Commit-Durability reduzieren** : Nur für PostgreSQL, standardmäßig deaktiviert. Verwendet die eigenen Verbindungen des Adapters mit `synchronous_commit=off` Ein Commit wartet daher nicht mehr, bis das Write-Ahead-Log auf die Festplatte geschrieben wurde. Dies reduziert die Festplattenzugriffe und den Verschleiß, z. B. auf SD-Karten und SSDs, erheblich. Stürzt der PostgreSQL-Server ab, können die in den letzten paar hundert Millisekunden gespeicherten Werte verloren gehen; im Gegensatz zu `fsync=off` Diese Einstellung kann die Datenbank nicht beschädigen. Andere Clients desselben Servers sind nicht betroffen.
- **In PostgreSQL aggregieren**: Nur bei PostgreSQL, standardmäßig aus. Eine `getHistory` eines numerischen Datenpunkts mit der Aggregation `min`, `max`, `minmax`, `average` oder `total` lässt die Datenbank den aufwendigen Teil übernehmen: Pro Intervall werden nur der erste, der letzte, der kleinste und der größte Wert bzw. die Summe und die Anzahl der Werte übertragen. Der Adapter berechnet daraus das Ergebnis wie bisher, sodass dieses gleich bleibt. Ein Diagramm über einen langen Zeitraum verschiebt nicht mehr jeden gespeicherten Wert zum Adapter. Die übrigen Aggregationen berechnet der Adapter wie bisher.

## Standardeinstellungen

- **Entprellzeit** – Schutz vor instabilen Werten, um sicherzustellen, dass nur stabile Werte protokolliert werden, wenn sich der Wert innerhalb der definierten Millisekunden nicht geändert hat. ACHTUNG: Ändern sich die Werte häufiger als in dieser Einstellung festgelegt, wird kein Wert protokolliert (da jeder Wert instabil ist).
- **Blockzeit** – Definiert, wie lange nach dem Speichern des letzten Werts kein weiterer Wert gespeichert wird. Nach Ablauf der angegebenen Zeit in Millisekunden wird der nächste Wert protokolliert, der alle anderen Bedingungen erfüllt.
- **Nur Änderungen protokollieren** – Diese Funktion stellt sicher, dass nur geänderte Werte protokolliert werden, sofern sie weitere Prüfungen bestehen (siehe unten). Gleiche Werte werden nicht protokolliert.
- **weiterhin dieselben Werte aufzeichnen (Sekunden)** - Bei Verwendung von "Nur Änderungen aufzeichnen" können Sie hier ein Zeitintervall in Sekunden festlegen, nach dem auch unveränderte Werte erneut in die Datenbank geschrieben werden. Der Maximalwert beträgt 2147483 Sekunden (etwa 24,8 Tage). Die erneut protokollierten Werte erkennen Sie anhand des Feldes "from" durch den Adapter.
- **Minimale Abweichung vom letzten Wert** – Bei der Option „Nur Änderungen aufzeichnen“ können Sie die erforderliche minimale Abweichung zwischen dem neuen Wert und dem letzten Wert festlegen. Wird diese Abweichung nicht erreicht, wird der Wert nicht aufgezeichnet.
- **Nullwerte ignorieren (==0)** - Sie können festlegen, ob Nullwerte ignoriert werden sollen.
- **Werte unter Null ignorieren (<0)** - Sie können festlegen, ob Werte unter Null ignoriert werden sollen.
- **Deaktivierung der optimierten Protokollierung übersprungener Werte für die Diagrammerstellung** – Standardmäßig versucht der Adapter, die Werte für die optimierte Diagrammerstellung zu erfassen. Dies kann bedeuten, dass zusätzliche Werte (die z. B. nicht alle oben genannten Prüfungen erfüllt haben) automatisch protokolliert werden. Wenn dies nicht gewünscht ist, können Sie diese Funktion deaktivieren.
- **Alias-ID** – Sie können einen Alias für die ID definieren. Dies ist hilfreich, wenn Sie ein Gerät gewechselt haben und eine kontinuierliche Datenprotokollierung wünschen. Bitte erwägen Sie zukünftig die Verwendung echter Alias-Status!
- **Speicherdauer** – Wie viele Werte aus der Vergangenheit auf der Festplatte gespeichert werden. Daten werden gelöscht, sobald die festgelegte Zeit erreicht ist und neue Daten für einen Datenpunkt gespeichert werden sollen.
- **Maximale Anzahl im RAM speichern** – Legen Sie fest, wie viele Werte im RAM gespeichert werden, bevor sie auf der Festplatte abgelegt werden. Sie können so den Umfang der E/A-Operationen steuern.
- **Erweiterte Debug-Protokolle für den Datenpunkt aktivieren** – Wenn Sie detailliertere Protokolle für diesen Datenpunkt anzeigen möchten, können Sie diese Option aktivieren. Sie müssen weiterhin den Protokollierungsgrad „Debug“ aktivieren, damit diese zusätzlichen Werte sichtbar sind! Dies hilft bei der Fehlersuche oder beim Verständnis, warum der Adapter einen Wert protokolliert (oder nicht).

Die meisten dieser Werte können in den Instanzeinstellungen vordefiniert werden und werden dann vorausgefüllt oder für den Datenpunkt verwendet.

## Tipps zur Datenbankinstallation

### MS-SQL:

Verwenden `localhost\instance` Prüfen Sie auf dem Host, ob TCP/IP-Verbindungen aktiviert sind. <https://msdn.microsoft.com/en-us/library/bb909712(v=vs.90).aspx>

SQL Server 2012 oder neuer wird benötigt.

Tabellen, die der Adapter jetzt erstellt, speichern jedes Zeichen (z. B. kyrillische Buchstaben oder Emojis, die vorher zu `?` wurden) und halten IDs auseinander, die sich nur in Groß- und Kleinschreibung unterscheiden. Bereits bestehende Tabellen werden nicht automatisch verändert und funktionieren wie bisher weiter.

Um bestehende Tabellen umzuwandeln: Beenden Sie die SQL-Instanz und erstellen Sie ein Backup der Datenbank. Datenpunkte, deren ID bereits ein `?` statt eines Sonderzeichens enthält (suchen Sie nach `?` in der Spalte `name` von `datapoints`), würden nach der Umwandlung einen neuen, leeren Verlauf erhalten. Benennen Sie diese daher zuerst mit der korrekten ID um, z. B. `UPDATE [iobroker].dbo.datapoints SET name = N'alias.0.Кухня' WHERE id = 12;`. Führen Sie dann diese Befehle aus (ersetzen Sie `iobroker` durch den Namen Ihrer Datenbank) und starten Sie die Instanz anschließend neu. Der letzte Befehl schreibt die gesamte Tabelle `ts_string` neu, was bei einer großen Datenbank eine Weile dauert. Zeichen in Werten, die bereits als `?` gespeichert wurden, können nicht wiederhergestellt werden.

```sql
ALTER TABLE [iobroker].dbo.datapoints ALTER COLUMN name nvarchar(255) COLLATE Latin1_General_100_CS_AS_SC;
ALTER TABLE [iobroker].dbo.sources ALTER COLUMN name nvarchar(255) COLLATE Latin1_General_100_CS_AS_SC;
ALTER TABLE [iobroker].dbo.ts_string ALTER COLUMN val nvarchar(max);
```

Zahlen: Tabellen, die der Adapter jetzt erstellt, speichern Zahlen mit etwa 15 Stellen. Ältere Tabellen behalten etwa 7 Stellen, z. B. wird ein Zählerstand von `12345.678` als `12345.677734375` zurückgegeben. Bestehende Tabellen werden nicht automatisch geändert. Zum Umwandeln beenden Sie die SQL-Instanz, erstellen ein Backup der Datenbank und führen diese Befehle aus (ersetzen Sie `iobroker` durch den Namen Ihrer Datenbank). Sie schreiben beide Tabellen neu, was bei einer großen Datenbank eine Weile dauert und die Tabellen sperrt. **Bereits gespeicherte Werte bleiben gerundet** (z. B. weiterhin `12345.677734375`); nur Werte, die nach der Umwandlung geschrieben werden, behalten alle Stellen.

```sql
ALTER TABLE [iobroker].dbo.ts_number ALTER COLUMN val FLOAT;
ALTER TABLE [iobroker].dbo.ts_counter ALTER COLUMN val FLOAT;
```

### PostgreSQL:

Zahlen: Tabellen, die der Adapter jetzt erstellt, speichern Zahlen mit etwa 15 Stellen. Ältere Tabellen behalten etwa 7 Stellen, z. B. wird ein Zählerstand von `1234567.89` als `1234567.9` zurückgegeben. Bestehende Tabellen werden nicht automatisch geändert. Zum Umwandeln beenden Sie die SQL-Instanz, erstellen ein Backup der Datenbank, verbinden sich mit der Datenbank des Adapters und führen diese Befehle aus (PostgreSQL 12 oder neuer). Sie schreiben beide Tabellen neu, was bei einer großen Datenbank eine Weile dauert und die Tabellen sperrt. **Bereits gespeicherte Werte bleiben gerundet** (z. B. weiterhin `1234567.9`); nur Werte, die nach der Umwandlung geschrieben werden, behalten alle Stellen. Die Befehle wandeln bewusst über Text um: Ein einfaches `ALTER COLUMN val TYPE DOUBLE PRECISION` würde die gespeicherten Werte mit ihren Binärstellen anzeigen, z. B. `12345.678` als `12345.677734375`.

```sql
ALTER TABLE ts_number ALTER COLUMN val TYPE DOUBLE PRECISION USING val::text::double precision;
ALTER TABLE ts_counter ALTER COLUMN val TYPE DOUBLE PRECISION USING val::text::double precision;
```

### SQLite:

Es muss nichts installiert werden: Die Datenbank ist eine einzelne Datei (Einstellung _Datei für SQLite_, standardmäßig `iobroker-data/sqlite/sqlite.db` im ioBroker-Ordner). Nehmen Sie diese Datei in Ihr Backup auf. SQLite schreibt Anfragen nacheinander, daher ist es für wenige Dutzend Datenpunkte gedacht. Für viele Datenpunkte oder einen langen Verlauf verwenden Sie MySQL/MariaDB oder PostgreSQL.

Wenn die Instanz protokolliert, dass das Modul `sqlite3` nicht geladen werden kann (z. B. nach einem Node.js-Update), bauen Sie es auf dem ioBroker-Rechner neu:

```bash
iobroker stop sql
iobroker rebuild sqlite3
iobroker start sql
```

### MySQL:

Sie können MySQL auf Linux-Systemen wie folgt installieren:

```bash
apt-get install mysql-server mysql-client

mysql -u root -p

CREATE USER 'iobroker'@'%' IDENTIFIED BY 'iobroker';
GRANT ALL PRIVILEGES ON * . * TO 'iobroker'@'%';
FLUSH PRIVILEGES;
```

Bearbeiten Sie gegebenenfalls _die Datei /etc/mysql/my.cnf_ , um die Bindung an die IP-Adresse für die Remote-Verbindung festzulegen.

**Warnung** : Der Benutzer iobroker hat die Rechte „admin“. Falls erforderlich, sollten dem Benutzer iobroker eingeschränkte Rechte gewährt werden.

Unter Windows kann es einfach über den Installer installiert werden: <https://dev.mysql.com/downloads/installer/> .

#### Emojis und Groß-/Kleinschreibung in einer bestehenden Datenbank

Die vom Adapter erstellten Tabellen speichern nun jedes Zeichen (auch Emojis) und halten IDs getrennt, die sich nur in Groß-/Kleinschreibung unterscheiden (`alias.0.Licht` Und `alias.0.licht` Bereits vorhandene Tabellen werden nicht automatisch geändert, da die Konvertierung einer großen Tabelle einige Zeit in Anspruch nimmt und diese blockiert.

Wenn Sie dies für eine bestehende Datenbank wünschen: Stoppen Sie die SQL-Instanz, erstellen Sie eine Sicherungskopie der Datenbank und führen Sie diese drei Befehle aus, z. B. in phpMyAdmin (ersetzen Sie `iobroker` (mit dem Namen Ihrer Datenbank):

```sql
ALTER TABLE `iobroker`.datapoints MODIFY name TEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
ALTER TABLE `iobroker`.sources MODIFY name TEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
ALTER TABLE `iobroker`.ts_string MODIFY val TEXT CHARACTER SET utf8mb4;
```

Starten Sie die Instanz anschließend neu. Andernfalls funktioniert alles wie zuvor; lediglich Werte mit Emojis können nicht gespeichert werden.

## Struktur der Datenbanken

Der Standarddatenbankname lautet: `iobroker` Das kann aber in der Konfiguration geändert werden.

### Quellen

Diese Tabelle ist eine Liste der Adapterinstanzen, die die Einträge geschrieben haben. (state.from)

| DB         | Name in der Abfrage  |
| ---------- | -------------------- |
| MS-SQL     | iobroker.dbo.sources |
| MySQL      | iobroker.sources     |
| PostgreSQL | Quellen              |
| SQLite     | Quellen              |

Struktur:

| Feld    | Typ                                        | Beschreibung                                          |
| ------- | ------------------------------------------ | ----------------------------------------------------- |
| Ausweis | INTEGER NOT NULL PRIMARY KEY IDENTITY(1,1) | eindeutige ID                                         |
| Name    | varchar(255) / TEXT                        | Instanz des Adapters, der den Eintrag geschrieben hat |

_Hinweis:_ MS-SQL verwendet varchar(255), andere Datenbanken verwenden TEXT.

### Datenpunkte

Diese Tabelle ist eine Liste von Datenpunkten (IDs).

| DB         | Name in der Abfrage     |
| ---------- | ----------------------- |
| MS-SQL     | iobroker.dbo.datapoints |
| MySQL      | iobroker.datapoints     |
| PostgreSQL | Datenpunkte             |
| SQLite     | Datenpunkte             |

Struktur:

| Feld    | Typ                                        | Beschreibung                                    |
| ------- | ------------------------------------------ | ----------------------------------------------- |
| Ausweis | INTEGER NOT NULL PRIMARY KEY IDENTITY(1,1) | eindeutige ID                                   |
| Name    | varchar(255) / TEXT                        | Variablen-ID, z. B. hm-rpc.0.JEQ283747.1.STATE  |
| Typ     | GANZE ZAHL                                 | 0 – Zahl, 1 – Zeichenkette, 2 – boolescher Wert |

_Hinweis:_ MS-SQL verwendet varchar(255), andere Datenbanken verwenden TEXT.

### Zahlen

Werte für Zustände vom Typ „Zahl“. **ts** bedeutet „Zeitreihe“.

| DB         | Name in der Abfrage     |
| ---------- | ----------------------- |
| MS-SQL     | iobroker.dbo.ts\_number |
| MySQL      | iobroker.ts\_number     |
| PostgreSQL | ts\_number              |
| SQLite     | ts\_number              |

Struktur:

| Feld    | Typ              | Beschreibung                                                                                                                  |
| ------- | ---------------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Ausweis | GANZE ZAHL       | ID des Bundesstaates aus der Tabelle „Datenpunkte“                                                                            |
| ts      | BIGINT / INTEGER | Zeit in Millisekunden seit dem 1. Januar 1970. Kann mit „new Date(ts)“ in eine Zeitangabe umgewandelt werden.                 |
| Wert    | REAL             | Wert                                                                                                                          |
| ack     | BIT/BOOLEAN      | Bestätigt: 0 – keine Bestätigung, 1 – Bestätigung                                                                             |
| \_aus   | GANZE ZAHL       | ID der Quelle aus der Tabelle „Quellen“                                                                                       |
| Q       | GANZE ZAHL       | Qualität als Zahl. Die Beschreibung finden Sie [hier.](https://github.com/ioBroker/ioBroker/blob/master/doc/SCHEMA.md#states) |

_Hinweis:_ MS-SQL verwendet BIT, andere SQL-Server verwenden BOOLEAN. SQLite verwendet für ts INTEGER und für alle anderen Datentypen BIGINT.

Der Benutzer kann zusätzliche Angaben zum Typ definieren. `number` die Funktionalität von `counters` Zu diesem Zweck wird die folgende Tabelle erstellt:

| DB         | Name in der Abfrage      |
| ---------- | ------------------------ |
| MS-SQL     | iobroker.dbo.ts\_counter |
| MySQL      | iobroker.ts\_counter     |
| PostgreSQL | ts\_counter              |
| SQLite     | ts\_counter              |

Struktur:

| Feld    | Typ              | Beschreibung                                                                                                  |
| ------- | ---------------- | ------------------------------------------------------------------------------------------------------------- |
| Ausweis | GANZE ZAHL       | ID des Bundesstaates aus der Tabelle „Datenpunkte“                                                            |
| ts      | BIGINT / INTEGER | Zeit in Millisekunden seit dem 1. Januar 1970. Kann mit „new Date(ts)“ in eine Zeitangabe umgewandelt werden. |
| Wert    | REAL             | Wert                                                                                                          |

Diese Tabelle speichert die Werte, wenn der Zähler ausgetauscht wurde und der Wert sich nicht erhöht, sondern nicht auf Null oder einen niedrigeren Wert gesunken ist.

### Saiten

Werte für Zustände vom Typ `string` Die

| DB         | Name in der Abfrage     |
| ---------- | ----------------------- |
| MS-SQL     | iobroker.dbo.ts\_string |
| MySQL      | iobroker.ts\_string     |
| PostgreSQL | ts\_string              |
| SQLite     | ts\_string              |

Struktur:

| Feld    | Typ         | Beschreibung                                                                                                                  |
| ------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Ausweis | GANZE ZAHL  | ID des Bundesstaates aus der Tabelle „Datenpunkte“                                                                            |
| ts      | BIGINT      | Zeit in Millisekunden seit dem 1. Januar 1970. Kann mit „new Date(ts)“ in eine Zeitangabe umgewandelt werden.                 |
| Wert    | TEXT        | Wert                                                                                                                          |
| ack     | BIT/BOOLEAN | Bestätigt: 0 – keine Bestätigung, 1 – Bestätigung                                                                             |
| \_aus   | GANZE ZAHL  | ID der Quelle aus der Tabelle „Quellen“                                                                                       |
| Q       | GANZE ZAHL  | Qualität als Zahl. Die Beschreibung finden Sie [hier.](https://github.com/ioBroker/ioBroker/blob/master/doc/SCHEMA.md#states) |

_Hinweis:_ MS-SQL verwendet BIT, andere SQL-Server verwenden BOOLEAN. SQLite verwendet für ts INTEGER und für alle anderen Datentypen BIGINT.

### Boolesche Werte

Werte für Zustände vom Typ `boolean` Die

| DB         | Name in der Abfrage   |
| ---------- | --------------------- |
| MS-SQL     | iobroker.dbo.ts\_bool |
| MySQL      | iobroker.ts\_bool     |
| PostgreSQL | ts\_bool              |
| SQLite     | ts\_bool              |

Struktur:

| Feld    | Typ         | Beschreibung                                                                                                                  |
| ------- | ----------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Ausweis | GANZE ZAHL  | ID des Bundesstaates aus der Tabelle „Datenpunkte“                                                                            |
| ts      | BIGINT      | Zeit in Millisekunden seit dem 1. Januar 1970. Kann mit „new Date(ts)“ in eine Zeitangabe umgewandelt werden.                 |
| Wert    | BIT/BOOLEAN | Wert                                                                                                                          |
| ack     | BIT/BOOLEAN | Bestätigt: 0 – keine Bestätigung, 1 – Bestätigung                                                                             |
| \_aus   | GANZE ZAHL  | ID der Quelle aus der Tabelle „Quellen“                                                                                       |
| Q       | GANZE ZAHL  | Qualität als Zahl. Die Beschreibung finden Sie [hier.](https://github.com/ioBroker/ioBroker/blob/master/doc/SCHEMA.md#states) |

_Hinweis:_ MS-SQL verwendet BIT, andere SQL-Server verwenden BOOLEAN. SQLite verwendet für ts INTEGER und für alle anderen Datentypen BIGINT.

## Nachrichten für Skripte und KI-Agenten

`sendTo('sql.0', 'help', {})` Antworten `{help, commands}`: eine Beschreibung aller Nachrichten und der Tabellen für KI-Agenten (z. B. ioBroker.pi-agent) und Skriptautoren sowie die Liste aller Befehle mit `write: true` Für diejenigen, die etwas verändern.

`getHistory`, `aggregate` und `lastChange` sind Standardbefehle des gemeinsamen Katalogs der sendTo-Befehle (Familie `history`, in der Antwort von `help` mit `standard` gekennzeichnet), die in history, sql, influxdb und recorder gleich sind:

- `aggregate {id, start, end?, fn, value?}` liefert eine Zahl für einen Zeitraum, `{value, ts?, unit?, count}`. `fn`: `min`, `max`, `avg`, `sum`, `count` (mit `value`: wie oft der Datenpunkt diesen Wert annahm), `delta` (wie stark ein Zähler gestiegen ist, Resets eingerechnet), `first`, `last`, `integral` (Wert × Stunden, W ergibt Wh), `duration` (mit `value`: Sekunden, in denen der Datenpunkt den Wert hatte).
- `lastChange {id, value?, before?}` liefert, wann der Datenpunkt zuletzt geändert wurde (auf `value`): `{ts, val}`.

## Werte vom JavaScript-Adapter abrufen

Auf die sortierten Werte kann über den JavaScript-Adapter zugegriffen werden.

- Rufe die 50 zuletzt gespeicherten Ereignisse für alle IDs ab.

```js
sendTo('sql.0', 'getHistory', {
    id: '*',
    options: {
        end:       Date.now(),
        count:     50,
        aggregate: 'onchange',
        addId: true
    }
}, function (result) {
    for (var i = 0; i < result.result.length; i++) {
        console.log(result.result[i].id + ' ' + new Date(result.result[i].ts).toISOString());
    }
});
```

- Gespeicherte Werte für "system.adapter.admin.0.memRss" der letzten Stunde abrufen

```js
var end = Date.now();
sendTo('sql.0', 'getHistory', {
    id: 'system.adapter.admin.0.memRss',
    options: {
        start:      end - 3600000,
        end:        end,
        aggregate: 'onchange',
        addId: true
    }
}, function (result) {
    for (var i = 0; i < result.result.length; i++) {
        console.log(result.result[i].id + ' ' + new Date(result.result[i].ts).toISOString());
    }
});
```

Mögliche Optionen:

- **Start** - (optional) Zeit in ms - _Date.now()_
- **Ende** - (optional) Zeit in ms - _Date.now()_ , standardmäßig ist `(now + 5000 seconds)`
- **Schritt** - (optional) wird in aggregierten Werten (Maximum, Minimum, Durchschnitt, Gesamt, ...) verwendet. Schrittweite in Millisekunden der Intervalle.
- **Anzahl** – Anzahl der Werte, wenn die Aggregation auf „onchange“ eingestellt ist, oder Anzahl der Intervalle bei anderen Aggregationsmethoden. Die Anzahl wird ignoriert, wenn eine Schrittweite festgelegt ist; andernfalls ist der Standardwert 500.
- **Von** - falls das Feld " _Von_ " in die Antwort aufgenommen werden soll
- **ack** - falls _das ack-_ Feld in die Antwort aufgenommen werden soll
- **q** - falls das Feld _q_ in die Antwort aufgenommen werden soll
- **addId** – falls _das ID-_ Feld in die Antwort aufgenommen werden soll
- **Limit** – Es werden nicht mehr Einträge zurückgegeben als das Limit.
- **Runden** – Runden Sie das Ergebnis auf die gewünschte Anzahl Nachkommastellen. Standard: „Reelle Zahl runden auf“ des Datenpunkts, dann der Instanz. Die gespeicherten Werte bleiben unverändert.
- **ignoreNull** - Gibt an, ob Nullwerte eingeschlossen (false), durch den letzten nicht-nullen Wert ersetzt (true) oder durch 0 (0) ersetzt werden sollen.
- **removeBorderValues** – Standardmäßig werden zusätzliche Rahmenwerte zurückgegeben, um die Diagrammdarstellung zu optimieren. Setzen Sie diese Option auf „true“, wenn dies nicht gewünscht ist (z. B. bei der Skriptdatenverarbeitung).
- **returnNewestEntries** – Die zurückgegebenen Daten sind immer aufsteigend nach Zeitstempel sortiert. Bei Verwendung von „none“ für die Aggregation und gleichzeitiger Angabe von „count“ oder „limit“ werden normalerweise die ältesten Einträge zurückgegeben (sofern keine Startdaten angegeben sind). Setzen Sie diese Option auf „true“, um stattdessen die neuesten Einträge zu erhalten.
- **Aggregation** - Aggregationsmethode (Standard: `average`):
  - _minmax_ – verwendet einen speziellen Algorithmus. Der gesamte Zeitbereich wird in kleine Intervalle unterteilt, und für jedes Intervall werden Maximal-, Minimal-, Start- und Endwerte ermittelt.
  - _max_ - Teile den gesamten Zeitbereich in kleine Intervalle auf und ermittle für jedes Intervall den Maximalwert, der dann für dieses Intervall verwendet wird (Nullwerte werden ignoriert).
  - _min_ - Gleiches gilt wie max, jedoch mit dem Minimalwert.
  - _Durchschnitt_ - Dasselbe wie Maximum, nur dass der Durchschnittswert verwendet wird.
  - _total_ - Gleiches gilt für max, aber es wird der Gesamtwert berechnet.
  - _count_ - Gleiches wie max, aber Anzahl der Werte wird berechnet (Nullwerte werden mitgezählt).
  - _Perzentil_ - Berechne das n-te Perzentil (n ist gegeben in `options.percentile` (oder standardmäßig 50, falls nicht angegeben).
  - _Quantil_ - Berechne das n-Quantil (n ist gegeben in `options.quantile` (oder standardmäßig 0,5, falls nicht angegeben).
  - _Integral_ - Integral berechnen (weitere Parameter siehe unten).
  - _keine_ – Es erfolgt keinerlei Aggregation. Nur Rohwerte in einem bestimmten Zeitraum.
- **Perzentil** - (optional) Bei Verwendung der Aggregationsmethode definiert "Perzentil" die Perzentilebene (0..100) (Standardwert: 50)
- **Quantil** - (optional) Bei Verwendung der Aggregationsmethode definiert "Quantil" das Quantilniveau (0..1) (Standardwert: 0,5).
- **integralUnit** – (optional) Bei Verwendung der Aggregationsmethode „integral“ definiert dieser Parameter die Einheit in Sekunden (Standardwert: 60 Sekunden). Um beispielsweise das Integral in Stunden für Wh oder Ähnliches zu erhalten, setzen Sie den Wert auf 3600.
- **integralInterpolation** - (optional) Bei Verwendung der Aggregationsmethode definiert "integral" die Interpolationsmethode (Standardwert ist "none").
  - _lineare_ - lineare Interpolation
  - _keine_ - keine/schrittweise Interpolation

Bei Aggregationen werden der erste und der letzte Punkt berechnet, außer bei der Aggregation `none` Wenn Sie manuell eine Aggregation anfordern, sollten Sie den ersten und letzten Wert ignorieren, da diese aus Werten außerhalb eines Zeitraums berechnet werden.

## Zähler abrufen

Der Benutzer kann den Wert eines Zählers (Typ=Zahl, Zähler=wahr) für einen bestimmten Zeitraum abfragen.

```js
var now = Date.now();
// get consumption value for last 30 days
sendTo('sql.0', 'getCounter', {
    id: 'system.adapter.admin.0.memRss',
    options: {
        start:      now - 3600000 * 24 * 30,
        end:        now,
    }
}, result => {
    console.log(`In last 30 days the consumption was ${result.result} kWh`);    
});
```

Wird das Zählgerät ausgetauscht, wird dies ebenfalls berechnet.

## Benutzerdefinierte Abfragen

Der Benutzer kann über den JavaScript-Adapter benutzerdefinierte Abfragen auf Tabellen ausführen:

```js
sendTo('sql.0', 'query', 'SELECT * FROM datapoints', function (result) {
    if (result.error) {
        console.error(result.error);
    } else {
        // show result
         console.log('Rows: ' + JSON.stringify(result.result));
    }
});
```

Oder rufen Sie die Einträge der letzten Stunde für die ID=system.adapter.admin.0.memRss ab.

```js
sendTo('sql.0', 'query', "SELECT id FROM datapoints WHERE name='system.adapter.admin.0.memRss'", function (result) {
    if (result.error) {
        console.error(result.error);
    } else {
        // show result
        console.log('Rows: ' + JSON.stringify(result.result));
        var now = new Date();
        now.setHours(now.getHours() - 1);
        sendTo('sql.0', 'query', 'SELECT * FROM ts_number WHERE ts >= ' + now.getTime() + ' AND id=' + result.result[0].id, function (result) {
            console.log('Rows: ' + JSON.stringify(result.result));
        });
    }
});
```

_Notiz:_

Je nach Datenbank muss entweder der Datenbankname oder der Datenbankname + das Schema vor dem Tabellennamen eingefügt werden – siehe die Kästchen oben unter „Struktur der Datenbanken“.

Beispiel, wenn Ihre Datenbank den Namen „iobroker“ trägt:

| DB     | Name in der Abfrage                         |
| ------ | ------------------------------------------- |
| MS-SQL | `SELECT * FROM iobroker.dbo.datapoints ...` |
| MySQL  | `SELECT * FROM iobroker.datapoints ...`     |

## Datenbrowser und Export

Die Instanzeinstellungen enthalten den Tab **„Datenbrowser“** : Links werden alle Datenpunkte angezeigt, die Daten in der Datenbank enthalten, rechts die gespeicherten Werte des ausgewählten Datenpunkts. Die Werte können durchgeblättert, bearbeitet, gelöscht und durch neue ergänzt werden. Für diesen Tab ist eine laufende Instanz erforderlich.

Die Export-Schaltfläche in der Symbolleiste schreibt alle Werte des ausgewählten Datenpunkts im ausgewählten Zeitbereich in eine Datei, beginnend mit dem ältesten:

- **CSV-Datei** mit den Spalten `ts` (Millisekunden seit 1970, UTC), `time` (Ortszeit), `val`, `ack`, `q` Und `from` Spalten- und Dezimaltrennzeichen können ausgewählt werden; die Vorauswahl (`;` Und `,` für die meisten Sprachen `,` Und `.` (für Englisch und Chinesisch) ist das, was Excel normalerweise als Sprache des Administrators erwartet.
- **JSON** als ein Array von `{ts, val, ack, q, from}` - das Format[`storeState`](#storestate) akzeptiert, sodass die Werte zurückgeschrieben werden können, z. B. in einen anderen Datenpunkt:

```javascript
const fs = require('fs');
const values = JSON.parse(fs.readFileSync('/opt/export/hm-rpc.0.ABC123.1.TEMPERATURE.json', 'utf8'));
sendTo('sql.0', 'storeState', { id: 'javascript.0.temperatureCopy', state: values }, result =>
    console.log(JSON.stringify(result)),
);
```

Im Gegensatz zu `getRawEntries`, beide Formate enthalten `ack` und die Werte eines booleschen Datenpunkts als `true` /`false` in jeder Datenbank, so dass `storeState` Erzeugt erneut einen booleschen Datenpunkt.

Der Export liest den Bereich in Zeitfenstern von jeweils einigen Tausend Werten, wobei jeder Wert eine Bereichsabfrage auf dem `(id, ts)` Index. Selbst bei einem Datenpunkt mit Millionen von Werten muss die Datenbank also nie Millionen von Zeilen überspringen. `OFFSET` Auch ein sehr großer Export dauert eine Weile und benötigt den gesamten Speicherplatz des Browsers für die Datei.

Die Datenpunktliste stammt aus der Nachricht **getDatapoints** , die auch in Skripten verwendet werden kann:

```js
sendTo('sql.0', 'getDatapoints', {}, result => {
    // [{id: 'system.adapter.admin.0.memRss', index: 1, type: 'Number'}, ...]
    console.log(JSON.stringify(result.result));
});
```

Es gibt jeden Datenpunkt zurück `datapoints` Tabelle – einschließlich derer, deren Protokollierung deaktiviert ist – sortiert nach ID. Im Gegensatz zu `getDpOverview` Es ermittelt nicht den ersten Zeitstempel jedes Datenpunkts und antwortet sofort.

## Rohwerte lesen

`getHistory` Diese Funktion ist für Diagramme konzipiert: Sie aggregiert, interpoliert, rundet und addiert die Werte direkt vor und nach dem angeforderten Bereich. Um die gespeicherten Zeilen genau so anzuzeigen und durchzublättern, wie sie in der Datenbank vorliegen, verwenden Sie **getRawEntries** .

```js
sendTo(
    'sql.0',
    'getRawEntries',
    {
        id: 'system.adapter.admin.0.memRss',
        start: Date.now() - 3600000, // optional, inclusive
        end: Date.now(),             // optional, inclusive
        limit: 100,                  // optional, default 100, maximum 5000
        offset: 0,                   // optional, default 0
        sort: 'desc',                // optional, 'desc' (newest first, default) or 'asc'
        noTotal: false,              // optional, true skips counting the entries: `total` is then missing
    },
    result => {
        if (result.error) {
            console.error(result.error);
        } else {
            // total = number of all entries matching start/end, so a table can page through them
            console.log(`${result.result.length} of ${result.total} entries`);
            // [{ts: 1589458809352, val: 51.5, ack: 1, q: 0, from: 'system.adapter.admin.0'}, ...]
            console.log(JSON.stringify(result.result));
        }
    },
);
```

Die Antwort enthält außerdem `id`, `index` (die ID in der `datapoints` Tisch), `type` (`Number`, `String` oder `Boolean`), `table` (`ts_number`, `ts_string` oder `ts_bool` und die verwendeten `limit`, `offset` Und `sort` Die

Die Werte werden **unverändert** aus der Datenbank zurückgegeben: `ack` und boolesche Werte sind `0` /`1` in den meisten Datenbanken, und `val` Ein String-Datenpunkt ist die gespeicherte Zeichenkette. `from` Ist `null` Wenn keine Quelle gespeichert wurde. Nur `ts` ist immer eine Zahl, obwohl PostgreSQL und MS SQL sie als Zeichenkette liefern.

Das Zählen der Einträge entspricht einem Scan des gesamten Bereichs. Ein Aufrufer, der einen langen Bereich in aufeinanderfolgenden Fenstern liest (`start` /`end` (einschließlich eines Fensters) benötigt die Zählung nur einmal und kann übergeben werden `noTotal: true` für alle anderen Anfragen.

Wie `update`, `delete` Und `storeState` Dies funktioniert auch für Datenpunkte, deren Protokollierung deaktiviert ist, solange noch Einträge in der Datenbank vorhanden sind. Wenn der Datenpunkt unbekannt ist, enthält die Antwort einen `error` Die

## storeState

Wenn Sie andere Daten in die SQL-Datenbank schreiben möchten, können Sie die integrierte Systemfunktion **storeState** verwenden. Diese Funktion kann auch genutzt werden, um Daten aus anderen History-Adaptern wie InfluxDB oder SQL zu konvertieren.

Eine erfolgreiche Antwort bedeutet nicht, dass die Daten tatsächlich auf die Festplatte geschrieben wurden. Es bedeutet lediglich, dass sie verarbeitet wurden!

Die angegebenen IDs werden nicht mit der ioBroker-Datenbank abgeglichen und müssen dort nicht eingerichtet oder aktiviert werden. Werden eigene IDs ohne Einstellungen verwendet, wird der Parameter „rules“ nicht unterstützt und führt zu einem Fehler. Für solche IDs wird der Standardwert „Maximale Anzahl im RAM gespeicherter Werte“ verwendet.

Die Nachricht kann eines der folgenden drei Formate haben:

1. ein ID- und ein Statusobjekt
2. eine ID und ein Array von Zustandsobjekten
3. Array mit mehreren IDs, wobei jede ID ein Zustandsobjekt enthält.

```javascript
// 1.
sendTo('sql.0', 'storeState', {
    id: 'mbus.0.counter.xxx',
    state: {
        ts: 1589458809352,
        val: 123,
        ack: false,
        from: 'system.adapter.whatever.0'
    }
}, result => console.log('added'));

// 2.
sendTo('sql.0', 'storeState', {
    id: 'mbus.0.counter.xxx',
    state: [
        {
            ts: 1589458809352,
            val: 123,
            ack: false,
            from: 'system.adapter.whatever.0'
        },
        {
            ts: 1589458809353,
            val: 123,
            ack: false,
            from: 'system.adapter.whatever.0'
        }
    ]
}, result => console.log('added'));

// 3.
sendTo('sql.0', 'storeState', [
    {
        id: 'mbus.0.counter.xxx',
        state: {
            ts: 1589458809352,
            val: 123,
            ack: false,
            from: 'system.adapter.whatever.0'
        }
    },
    {
        id: 'mbus.0.counter.yyy',
        state: {
            ts: 1589458809353,
            val: 123,
            ack: false,
            from: 'system.adapter.whatever.0'
        }
    }
], result => console.log('added'));
```

Zusätzlich können Sie Attribute hinzufügen. `rules: true` in einer Nachricht zur Aktivierung aller Regeln, wie `counter`, `changesOnly`, `de-bounce` und so weiter.

Im Fehlerfall wird ein Array mit allen einzelnen Fehlermeldungen sowie eine Erfolgsanzahl zurückgegeben, um zu sehen, wie viele Einträge erfolgreich gespeichert wurden.

## Löschstatus

Wenn Sie einen Eintrag aus der Datenbank löschen möchten, können Sie die integrierte Systemfunktion **delete** verwenden:

```javascript
sendTo('sql.0', 'delete', [
    {id: 'mbus.0.counter.xxx', state: {ts: 1589458809352}}, 
    {id: 'mbus.0.counter.yyy', state: {ts: 1589458809353}},
], result => console.log('deleted'));
```

Um ALLE Verlaufsdaten für einen bestimmten Datenpunkt zu löschen, führen Sie Folgendes aus:

```javascript
sendTo('sql.0', 'deleteAll', [
    {id: 'mbus.0.counter.xxx'}, 
    {id: 'mbus.0.counter.yyy'}
], result => console.log('deleted'));
```

Um Verlaufsdaten für einen bestimmten Datenpunkt und einen bestimmten Bereich zu löschen, führen Sie folgenden Befehl aus:

```javascript
sendTo('sql.0', 'deleteRange', [
    {id: 'mbus.0.counter.xxx', start: '2019-01-01T00:00:00.000Z', end: '2019-12-31T23:59:59.999'}, 
    {id: 'mbus.0.counter.yyy', start: 1589458809352, end: 1589458809353}
], result => console.log('deleted'));
```

Die Zeitangabe kann in Millisekunden seit der Unix-Epoche oder als Zeichenkette vorliegen, die mithilfe eines JavaScript-Date-Objekts konvertiert werden kann.

Werte einschließlich definierter Grenzwerte werden gelöscht. `ts >= start AND ts <= end`

Alle drei Befehle akzeptieren auch einen einzelnen Datenpunkt als Objekt, z. B. `sendTo('sql.0', 'deleteAll', {id: 'mbus.0.counter.xxx'}, result => ...)`.
In diesem Fall wird die Antwort gesendet, nachdem die Löschung ausgeführt wurde, und sie lautet entweder `{success: true}` oder `{error: "..."}`.
Bei einem Array wird die Antwort nach der letzten Löschung gesendet: `{success: true}`, oder `{error: "...", errors: [...]}`, falls Einträge fehlgeschlagen sind.

## Zustand ändern

Wenn Sie den Wert, die Qualität oder das Bestätigungsflag eines Eintrags in der Datenbank ändern möchten, können Sie die integrierte Systemfunktion **update** verwenden:

```javascript
sendTo('sql.0', 'update', [
    {id: 'mbus.0.counter.xxx', state: {ts: 1589458809352, val: 15, ack: true, q: 0}}, 
    {id: 'mbus.0.counter.yyy', state: {ts: 1589458809353, val: 16, ack: true, q: 0}},
], result => console.log('deleted'));
```

`ts` ist obligatorisch. Mindestens ein weiteres Flag muss in einem Zustandsobjekt enthalten sein.

Sei vorsichtig mit `counters`. Der `counters` Die Datenbank wird nicht zurückgesetzt, Sie müssen dies selbst handhaben.

## Verlaufsprotokollierung über Javascript

Der Adapter unterstützt das Aktivieren und Deaktivieren der Verlaufsprotokollierung über JavaScript sowie das Abrufen der Liste der aktivierten Datenpunkte mit ihren Einstellungen.

### aktivieren

Die Nachricht erfordert die „ID“ des Datenpunkts. Zusätzlich sind optionale „Optionen“ zur Definition der datenpunktspezifischen Einstellungen verfügbar.

```javascript
sendTo('sql.0', 'enableHistory', {
    id: 'system.adapter.sql.0.memRss',
    options: {
        changesOnly:  true,
        debounce:     0,
        retention:    31536000,
        maxLength:    3,
        changesMinDelta: 0.5,
        aliasId: ''
    }
}, function (result) {
    if (result.error) {
        console.log(result.error);
    }
    if (result.success) {
        //successful enabled
    }
});
```

### deaktivieren

Für die Meldung wird die "ID" des Datenpunkts benötigt.

```javascript
sendTo('sql.0', 'disableHistory', {
    id: 'system.adapter.sql.0.memRss',
}, function (result) {
    if (result.error) {
        console.log(result.error);
    }
    if (result.success) {
        // successful enabled
    }
});
```

### Liste abrufen

Die Nachricht enthält keine Parameter.

```javascript
sendTo('sql.0', 'getEnabledDPs', {}, function (result) {
    //result is object like:
    console.log({
        "system.adapter.sql.0.memRss": {
            "changesOnly":true,
            "debounce":0,
            "retention":31536000,
            "maxLength":3,
            "changesMinDelta":0.5,
            "enabled":true,
            "changesRelogInterval":0,
            "aliasId": ""
        },
        // ...
    });
});
```

## Für Entwickler

Der Datenbrowser ist eine JSON-Config-`custom`-Komponente. Ihre Quellen liegen in `src-admin`, das erstellte Bundle in `admin/custom` ist committet:

```bash
npm run npm            # install the dependencies of the adapter and of the component (only once)
npm run build:admin    # clean, build and copy into admin/custom
cd src-admin && npm start   # development server on http://localhost:4173
```

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### **WORK IN PROGRESS**
* (@GermanBluefox) Reports to the system health of admin 8.4: values kept in memory because the database does not take them, requests refused by the full queue, and datapoints whose values the database refuses
* (@ticaki) Three or more values of one datapoint within the same millisecond each get their own timestamp; before, every second one collided with an earlier value and was dropped by the database. A late value keeps its timestamp, unless that is already taken as well
* (@Schimi1983) Every message is answered: also an unknown command, a list in `storeState` with an empty entry and a failed connection test. `getHistory` with the ID `*`, `enableHistory` and `disableHistory` report the reason of an error. `getDpOverview` writes its results to the log only with log level debug
* (@Schimi1983) *Log changes only*: a relog interval of more than 24.8 days no longer floods the database, it is limited to 24.8 days now. A change of the object (e.g. its name) no longer writes the unchanged value again
* (@Schimi1983, @GermanBluefox) Text datapoints: the first value of a new datapoint, after a start or after changed settings, and values from `storeState` are stored as they are. Before, `1.10` was stored as `1.1` and an empty text as `NaN`
* (@Schimi1983) Disabling a datapoint while its data type is still being read no longer stops the instance. SQLite: values that arrive after a `deleteAll` are no longer deleted with the old ones
* (@Schimi1983) Compact mode: an instance that is stopped while it connects to the database no longer opens the connection again
* (@Schimi1983) Stopping the instance no longer logs "No database connection" many times: old values are not deleted during the stop any more, but after the next start
* (@Schimi1983) Docker: the phpMyAdmin page can be reached on the configured port
* (@Schimi1983) Docker: the root password of the MySQL container must not be empty. Before, an empty field created a database whose administrator had no password
* (@Schimi1983) Data browser: rows of a datapoint selected before no longer replace the ones of the selected datapoint
* (@Schimi1983) "Write NULL values on start/stop boundaries" is hidden with SQLite and without parallel requests, where it never had an effect
* (@GermanBluefox) Updated packages: `mysql2` 3.27, `mssql` 12.8.9, `@iobroker/plugin-docker` 1.5 (a container that lost its network is connected to it again) and the libraries of the data browser

### 4.9.0 (2026-12-10)
* (@GermanBluefox) The database login can be taken from the system credentials (admin 7.9 or newer: Settings → Credentials) instead of user and password in the instance settings
* (@DutchmanNL) PostgreSQL: new opt-in setting "Aggregate in PostgreSQL". A `getHistory` of one numeric datapoint with `min`, `max`, `minmax`, `average` or `total` gets per interval only the values that decide it, or their sum and number, from the database instead of every stored value. The answer stays the same (#516)
* (@DutchmanNL) PostgreSQL: new opt-in setting "Write window (ms)" collects the values of all datapoints for that time and writes them in one transaction instead of one per value, which strongly reduces commits and disk I/O. 0 (the default) keeps the current behaviour (#516)

### 4.8.4 (2026-12-08)
* (@Schimi1983) With *log changes only*, a relog interval and a block time, a change back to the previous value after a relog is no longer lost; a counter no longer reports a wrong type while the type of a new datapoint is not known yet (#587)

### 4.8.3 (2026-12-06)
* (@GermanBluefox) Updated packages: the database drivers `mssql` 12.8 and `mysql2` 3.26, `@iobroker/plugin-docker` 1.4, and the libraries of the data browser in the settings
* (@Schimi1983) PostgreSQL and MS SQL: new tables store numbers with about 15 digits instead of 7 (`DOUBLE PRECISION` / `FLOAT` instead of `REAL`), so meter readings are no longer rounded; the README explains how to convert existing tables (#587)

### 4.8.2 (2026-12-04)
* (@GermanBluefox) js-controller 8 no longer lists the port of the database server as a port used by the instance: the adapter only connects to it. Listed are the ports of the MySQL and phpMyAdmin containers, if they are enabled
* (@Schimi1983) Settings: every setting has a short explanation below its field; the README starts with a short guide for beginners. Port limit 65535, a `getHistory` for a datapoint that was never logged no longer logs a warning (#587)

### 4.8.1 (2026-11-28)
* (@Schimi1983) While the database is not reachable, the values are kept for the next write without trying a new connection for every value, and without an error line per value; writes waiting for a connection no longer stay in memory until the database is back. The regular flush of the buffers and the stop use at most 10 connections at once instead of up to 100 (#587)
* (@Schimi1983) Fewer lost values in special setups: PostgreSQL restarts (`57P01`, `57P03`, ...) and aborted connections count as connection errors, so the values are kept for the next write; SQLite waits up to 5 s instead of 1 s for a file that another program has locked; the PostgreSQL database name keeps its upper case letters and may contain `-`; an MS SQL server given as IPv6 address works, with a port in brackets: `[2001:db8::1]:1433` (#587)
* (@GermanBluefox) PostgreSQL: a connection whose session the server ended (e.g. terminated by an administrator, server restart) is no longer put back into the pool, so the next statement no longer fails once with "Connection terminated unexpectedly"

## License

The MIT License (MIT)

Copyright (c) 2015-2026 bluefox <dogafox@gmail.com>, Apollon77

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.