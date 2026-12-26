![Logo](admin/sql.png)
# ioBroker.sql

![Number of Installations](http://iobroker.live/badges/sql-installed.svg) ![Number of Installations](http://iobroker.live/badges/sql-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.sql.svg)](https://www.npmjs.com/package/iobroker.sql)
[![Downloads](https://img.shields.io/npm/dm/iobroker.sql.svg)](https://www.npmjs.com/package/iobroker.sql)
[![Test and Release](https://github.com/ioBroker/ioBroker.sql/actions/workflows/test-and-release.yml/badge.svg)](https://github.com/ioBroker/ioBroker.sql/actions/workflows/test-and-release.yml)

This adapter stores the history of ioBroker datapoints in an SQL database, so you can show it in charts
and use it in scripts. It supports SQLite, MySQL/MariaDB, PostgreSQL and Microsoft SQL Server.

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting, see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!

## Getting started

1. **Choose a database** on the *DB settings* tab of the instance:
   - **SQLite**: nothing to install, the history is a single file on the ioBroker computer. Good for a
     few dozen datapoints.
   - **MySQL in Docker**: if Docker runs on the ioBroker computer, turn on *Use self-hosted MySQL in
     Docker*. The adapter creates the container and fills in the connection itself. MySQL takes over the
     *Root password* only when it creates the database: a password entered or changed later does not change
     the one of an existing database. If the field was empty before, set it in the database itself
     (`ALTER USER 'root'@'%' IDENTIFIED BY '...'`, the same for `'root'@'localhost'`).
   - **Your own database server** (MySQL/MariaDB, PostgreSQL, MS SQL, also one at your web host): create a
     user for ioBroker (see [Database installation tips](#database-installation-tips)) and enter host,
     user and password.
2. Press **Test connection**, then save. The adapter creates the database and its tables itself
   (details: [Connection Settings](#connection-settings)).
3. **Turn on logging for a datapoint**: in the admin go to *Objects*, click the gear icon at the end of
   the row of the datapoint, open the section of *sql.0*, switch on *Enabled* and save. The settings on
   the *Default settings* tab of the instance are pre-filled there (see [Default Settings](#default-settings)).
4. **Look at the data**: the same gear icon shows the stored values as table and chart, the *Data browser*
   tab of the instance lists all of them (see [Data browser and export](#data-browser-and-export)), and
   charts in vis (e.g. with the Flot or eCharts adapter) read them from here.

Every setting has a short explanation below its field. The sections below describe them in more detail.

## Connection Settings
- **DB Type**: Type of the SQL DB: MySQL, PostgreSQL, MS-SQL or SQLite3
- **Host**: IP address or host name with SQL Server. MS SQL also takes the port here (`192.168.1.5:1433`); an IPv6 address with port goes in brackets (`[2001:db8::1]:1433`)
- **Unix socket** (MySQL only): Path of a local unix socket, e.g. `/var/run/mysqld/mysqld.sock`. When set, the adapter connects through that socket and ignores Host and Port, which are hidden. Useful when the server runs on the same machine — it is faster than TCP — and it is the only way to reach a database on the Docker host from a container on a macvlan network.
- **Port**: Port of SQL Server. Leave it empty or 0 for the usual port of the database.
- **Database name**: Database name. Default iobroker
- **Login from the system credentials**: instead of entering user and password here, select a login stored centrally in the admin under Settings → Credentials (admin 7.9 or newer; the list shows the credentials of the category *Custom*). The adapter reads and decrypts it on start; if it is changed there, the instance restarts with the new login. If the credential is deleted or is not a login, the adapter does not connect. Not used with SQLite and with the MySQL Docker container. *Test connection* uses it too, but only when started from the admin.
- **User**: Username for SQL. Must exist in the DB.
- **Password**: Password for SQL. It is stored encrypted in ioBroker.
- **Password confirm**: Just repeat password here.
- **Encrypt**: Some DBs support encryption.
- **Round real to**: Number of digits after the comma.
- **Allow parallel requests**: Allow simultaneous SQL requests to DB.
- **Statistics tab**: lists every ID in the database with its storage type, status (logged / logging off / state deleted), number of values, estimated size and the covered time range. The **Clean up** button first shows what would be deleted and removes it only after confirmation. States that still exist but merely have logging switched off are excluded unless you tick the checkbox, because their history is still reachable and may be wanted.
- **Do not create database**: Activate this option if a database already created (e.g. by administrator) and the ioBroker-user does not have enough rights to create a DB.
- **Write window (ms)**: PostgreSQL only, 0 by default. 0 writes every value at once, as before. With e.g. 500, the values of all datapoints are collected for 500 ms and written in one transaction, so 70 values per second cost 2 commits instead of 70: much less disk I/O and wear. With a window, a datapoint whose "Values kept in RAM per datapoint" is 0 also waits for the window; it is written earlier when it has more values than that setting (if above 0) or 500 values. Reads see the collected values, and a normal stop writes them; if the adapter or the host crashes, the values of up to one window are lost. If the transaction fails, every datapoint is written on its own as without the window. The window is at least 100 ms and at most 60000 ms (one minute); a smaller or larger value is raised or lowered to that.
- **Relax PostgreSQL commit durability**: PostgreSQL only, off by default. Runs the adapter's own connections with `synchronous_commit=off`, so a commit no longer waits until the write-ahead log is flushed to disk. This strongly reduces disk I/O and wear, e.g. on SD cards and consumer SSDs. If the PostgreSQL server crashes, the values stored in the last few hundred milliseconds can be lost; unlike `fsync=off` this setting cannot corrupt the database. Other clients of the same server are not affected.
- **Aggregate in PostgreSQL**: PostgreSQL only, off by default. A `getHistory` of one numeric datapoint with the aggregate `min`, `max`, `minmax`, `average` or `total` lets the database do the heavy part: per interval it sends only the first, the last, the smallest and the largest value, or the sum and the number of the values. The adapter calculates the answer from these as before, so the result is the same; a chart over a long range no longer moves every stored value to the adapter. The other aggregates are calculated by the adapter as before.

## Default Settings
- **Debounce Time** - Protection against unstable values to make sure that only stable values are logged when the value did not change in the defined amount of Milliseconds. ATTENTION: If values change more often than this setting effectively, no value will be logged (because any value is unstable)
- **Blocktime** - Defines for how long after storing the last value no further value is stored. When the given time in Milliseconds is over, then the next value that fulfills all other checks is logged.
- **Record changes only** - This function makes sure that only changed values are logged if they fulfill other checks (see below). Same values will not be logged.
- **still record the same values (seconds)** - When using "Record changes only" you can set a time interval in seconds here after which also unchanged values will be re-logged into the DB. The maximum is 2147483 seconds (about 24.8 days). You can detect the values re-logged by the adapter with the "from" field.
- **Minimum difference from the last value** - When using "Record changes only" you can define the required minimum difference between the new value and the last value. If this is not reached, the value is not recorded.
- **ignore 0 or null values (==0)** - You can define if 0 or null values should be ignored.
- **ignore values below zero (<0)** - You can define if values below zero should be ignored.
- **Disable charting optimized logging of skipped values** - By default, the adapter tries to record the values for optimized charting. This can mean that additional values (that e.g. not fulfilled all checks above) are logged automatically. If this is not wanted, you can disable this feature.
- **Alias-ID** - You can define an alias for the ID. This is useful if you have changed a device and want to have continuous data logging. Please consider switching to real alias States in the future!
- **Storage retention** - How many values in the past will be stored on disk. Data are deleted when the time is reached as soon as new data should be stored for a datapoint.
- **Maximal number of stored in RAM values** - Define how many numbers of values will be held in RAM before persisting them on disk. You can control how much I/O is done.
- **Enable enhanced debug logs for the datapoint** - If you want to see more detailed logs for this datapoint, you can enable this option. You still need to enable "debug" loglevel for these additional values to be visible! This helps in debugging issues or understanding why the adapter is logging a value (or not).

Most of these values can be pre-defined in the instance settings and are then pre-filled or used for the datapoint.

## Database installation tips

### MS-SQL:
Use `localhost\instance` for the host and check TCP/IP connections enabled.
https://msdn.microsoft.com/en-us/library/bb909712(v=vs.90).aspx

SQL Server 2012 or newer is needed.

Tables that the adapter creates now store every character (e.g. Cyrillic letters or emojis, before they became `?`) and keep IDs apart that differ only in upper/lower case. Tables that already exist are not changed automatically and keep working as before.

To convert existing tables: stop the SQL instance and make a backup of the database. Datapoints whose ID already contains a `?` instead of a special character (look for `?` in the `name` column of `datapoints`) would get a new, empty history after the conversion; rename them first with the correct ID, e.g. `UPDATE [iobroker].dbo.datapoints SET name = N'alias.0.Кухня' WHERE id = 12;`. Then run these commands (replace `iobroker` with the name of your database) and start the instance again. The last command rewrites the whole `ts_string` table, which takes a while on a large database. Characters in values that were already stored as `?` cannot be restored.

```sql
ALTER TABLE [iobroker].dbo.datapoints ALTER COLUMN name nvarchar(255) COLLATE Latin1_General_100_CS_AS_SC;
ALTER TABLE [iobroker].dbo.sources ALTER COLUMN name nvarchar(255) COLLATE Latin1_General_100_CS_AS_SC;
ALTER TABLE [iobroker].dbo.ts_string ALTER COLUMN val nvarchar(max);
```

Numbers: tables that the adapter creates now store numbers with about 15 digits. Older tables keep about 7 digits, e.g. a meter reading of `12345.678` comes back as `12345.677734375`. Existing tables are not changed automatically. To convert them: stop the SQL instance, make a backup of the database and run these commands (replace `iobroker` with the name of your database). They rewrite both tables, which takes a while and blocks the tables on a large database. **Values that are already stored stay rounded** (e.g. still `12345.677734375`); only values written after the conversion keep all digits.

```sql
ALTER TABLE [iobroker].dbo.ts_number ALTER COLUMN val FLOAT;
ALTER TABLE [iobroker].dbo.ts_counter ALTER COLUMN val FLOAT;
```

### PostgreSQL:
Numbers: tables that the adapter creates now store numbers with about 15 digits. Older tables keep about 7 digits, e.g. a meter reading of `1234567.89` comes back as `1234567.9`. Existing tables are not changed automatically. To convert them: stop the SQL instance, make a backup of the database, connect to the database of the adapter and run these commands (PostgreSQL 12 or newer). They rewrite both tables, which takes a while and blocks the tables on a large database. **Values that are already stored stay rounded** (e.g. still `1234567.9`); only values written after the conversion keep all digits. The commands convert via text on purpose: a plain `ALTER COLUMN val TYPE DOUBLE PRECISION` would show the stored values with their binary digits, e.g. `12345.678` as `12345.677734375`.

```sql
ALTER TABLE ts_number ALTER COLUMN val TYPE DOUBLE PRECISION USING val::text::double precision;
ALTER TABLE ts_counter ALTER COLUMN val TYPE DOUBLE PRECISION USING val::text::double precision;
```

### SQLite:
Nothing to install: the database is a single file (setting *File for sqlite*, by default
`iobroker-data/sqlite/sqlite.db` in the ioBroker folder). Include that file in your backup. SQLite writes one request after the other, so it is
meant for a few dozen datapoints. For many datapoints or a long history use MySQL/MariaDB or PostgreSQL.

If the instance logs that the `sqlite3` module cannot be loaded (e.g. after a Node.js update), rebuild it
on the ioBroker computer:

```bash
iobroker stop sql
iobroker rebuild sqlite3
iobroker start sql
```

### MySQL:
You can install mysql on linux systems as following:

```bash
apt-get install mysql-server mysql-client

mysql -u root -p

CREATE USER 'iobroker'@'%' IDENTIFIED BY 'iobroker';
GRANT ALL PRIVILEGES ON * . * TO 'iobroker'@'%';
FLUSH PRIVILEGES;
```

If required, edit */etc/mysql/my.cnf* to set bind to IP-Address for remote connecting.

**Warning**: iobroker user is "admin". If required, give limited rights to iobroker user.

On the "windows" it can be easily installed via installer: https://dev.mysql.com/downloads/installer/.

#### Emojis and upper/lower case in an existing database

Tables that the adapter creates now store every character (also emojis) and keep IDs apart that differ only in upper/lower case (`alias.0.Licht` and `alias.0.licht`). Tables that already exist are not changed automatically, because converting a large table takes a while and blocks it.

If you want this for an existing database: stop the SQL instance, make a backup of the database, and run these three commands, e.g. in phpMyAdmin (replace `iobroker` with the name of your database):

```sql
ALTER TABLE `iobroker`.datapoints MODIFY name TEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
ALTER TABLE `iobroker`.sources MODIFY name TEXT CHARACTER SET utf8mb4 COLLATE utf8mb4_bin;
ALTER TABLE `iobroker`.ts_string MODIFY val TEXT CHARACTER SET utf8mb4;
```

Then start the instance again. Without this, everything keeps working as before; only values with emojis cannot be stored.

## Structure of the DBs
The default Database name is `iobroker`, but it can be changed in the configuration.
### Sources
This table is a list of adapter's instances that wrote the entries. (state.from)

| DB         | Name in query        |
|------------|----------------------|
| MS-SQL     | iobroker.dbo.sources |
| MySQL      | iobroker.sources     |
| PostgreSQL | sources              |
| SQLite     | sources              |

Structure:

| Field | Type                                       | Description                               |
|-------|--------------------------------------------|-------------------------------------------|
| id    | INTEGER NOT NULL PRIMARY KEY IDENTITY(1,1) | unique ID                                 |
| name  | varchar(255) / TEXT                        | instance of adapter, that wrote the entry |

*Note:* MS-SQL uses varchar(255), and others use TEXT

### Data points
This table is a list of data points. (IDs)

| DB         | Name in query           |
|------------|-------------------------|
| MS-SQL     | iobroker.dbo.datapoints |
| MySQL      | iobroker.datapoints     |
| PostgreSQL | datapoints              |
| SQLite     | datapoints              |

Structure:

| Field | Type                                       | Description                                     |
|-------|--------------------------------------------|-------------------------------------------------|
| id    | INTEGER NOT NULL PRIMARY KEY IDENTITY(1,1) | unique ID                                       |
| name  | varchar(255) / TEXT                        | ID of variable, e.g. hm-rpc.0.JEQ283747.1.STATE |
| type  | INTEGER                                    | 0 - number, 1 - string, 2 - boolean             |

*Note:* MS-SQL uses varchar(255), and others use TEXT

### Numbers
Values for states with type "number". **ts** means "time series".

| DB         | Name in query          |
|------------|------------------------|
| MS-SQL     | iobroker.dbo.ts_number |
| MySQL      | iobroker.ts_number     |
| PostgreSQL | ts_number              |
| SQLite     | ts_number              |

Structure:

| Field  | Type                                       | Description                                                                                                               |
|--------|--------------------------------------------|---------------------------------------------------------------------------------------------------------------------------|
| id     | INTEGER                                    | ID of state from "Data points" table                                                                                      |
| ts     | BIGINT / INTEGER                           | Time in ms till epoch. Can be converted to time with "new Date(ts)"                                                       |
| val    | REAL                                       | Value                                                                                                                     |
| ack    | BIT/BOOLEAN                                | Is acknowledged: 0 - not ack, 1 - ack                                                                                     |
| _from  | INTEGER                                    | ID of source from "Sources" table                                                                                         |
| q      | INTEGER                                    | Quality as number. You can find description [here](https://github.com/ioBroker/ioBroker/blob/master/doc/SCHEMA.md#states) |

*Note:* MS-SQL uses BIT, and others use BOOLEAN. SQLite uses for ts INTEGER and all others BIGINT.

The user can define additional to type `number` the functionality of `counters`. For this purpose, the following table is created:

| DB         | Name in the query       |
|------------|-------------------------|
| MS-SQL     | iobroker.dbo.ts_counter |
| MySQL      | iobroker.ts_counter     |
| PostgreSQL | ts_counter              |
| SQLite     | ts_counter              |

Structure:

| Field  | Type             | Description                                                         |
|--------|------------------|---------------------------------------------------------------------|
| id     | INTEGER          | ID of state from "Data points" table                                |
| ts     | BIGINT / INTEGER | Time in ms till epoch. Can be converted to time with "new Date(ts)" |
| val    | REAL             | Value                                                               |
 
This table stores the values when the counter was exchanged and the value does not increase, but failed to zero or lower value. 

### Strings
Values for states with type `string`.

| DB         | Name in query          |
|------------|------------------------|
| MS-SQL     | iobroker.dbo.ts_string |
| MySQL      | iobroker.ts_string     |
| PostgreSQL | ts_string              |
| SQLite     | ts_string              |

Structure:

| Field  | Type                  | Description                                                                                                               |
|--------|-----------------------|---------------------------------------------------------------------------------------------------------------------------|
| id     | INTEGER               | ID of state from "Data points" table                                                                                      |
| ts     | BIGINT                | Time in ms till epoch. Can be converted to time with "new Date(ts)"                                                       |
| val    | TEXT                  | Value                                                                                                                     |
| ack    | BIT/BOOLEAN           | Is acknowledged: 0 - not ack, 1 - ack                                                                                     |
| _from  | INTEGER               | ID of source from "Sources" table                                                                                         |
| q      | INTEGER               | Quality as number. You can find description [here](https://github.com/ioBroker/ioBroker/blob/master/doc/SCHEMA.md#states) |

*Note:* MS-SQL uses BIT, and others use BOOLEAN. SQLite uses for ts INTEGER and all others BIGINT.

### Booleans
Values for states with type `boolean`.

| DB         | Name in query           |
|------------|-------------------------|
| MS-SQL     | iobroker.dbo.ts_bool    |
| MySQL      | iobroker.ts_bool        |
| PostgreSQL | ts_bool                 |
| SQLite     | ts_bool                 |

Structure:

| Field  | Type        | Description                                                                                                               |
|--------|-------------|---------------------------------------------------------------------------------------------------------------------------|
| id     | INTEGER     | ID of state from "Data points" table                                                                                      |
| ts     | BIGINT      | Time in ms till epoch. Can be converted to time with "new Date(ts)"                                                       |
| val    | BIT/BOOLEAN | Value                                                                                                                     |
| ack    | BIT/BOOLEAN | Is acknowledged: 0 - not ack, 1 - ack                                                                                     |
| _from  | INTEGER     | ID of source from "Sources" table                                                                                         |
| q      | INTEGER     | Quality as number. You can find description [here](https://github.com/ioBroker/ioBroker/blob/master/doc/SCHEMA.md#states) |

*Note:* MS-SQL uses BIT, and others use BOOLEAN. SQLite uses for ts INTEGER and all others BIGINT.

## Messages for scripts and AI agents
`sendTo('sql.0', 'help', {})` answers `{help, commands}`: a description of all messages and of the tables for AI agents (e.g. ioBroker.pi-agent) and script authors, and the list of all commands with `write: true` for the ones that change something.

`getHistory`, `aggregate` and `lastChange` are standard commands of the shared catalog of sendTo commands (family `history`, marked with `standard` in the answer of `help`), the same in history, sql, influxdb and recorder:
- `aggregate {id, start, end?, fn, value?}` answers one number for a period, `{value, ts?, unit?, count}`. `fn`: `min`, `max`, `avg`, `sum`, `count` (with `value`: how often the state became it), `delta` (how much a counter rose, resets included), `first`, `last`, `integral` (value × hours, W gives Wh), `duration` (with `value`: seconds the state had it).
- `lastChange {id, value?, before?}` answers when the state last changed (to `value`): `{ts, val}`.

## Access values from Javascript adapter
The sorted values can be accessed from JavaScript adapter.

* Get 50 last stored events for all IDs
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

* Get stored values for "system.adapter.admin.0.memRss" in last hour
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

Possible options:
- **start** - (optional) time in ms - *Date.now()*
- **end** - (optional) time in ms - *Date.now()*, by default is `(now + 5000 seconds)`
- **step** - (optional) used in aggregate (max, min, average, total, ...) step in ms of intervals
- **count** - number of values if aggregate is 'onchange' or number of intervals if other aggregate method. Count will be ignored if a step is set, else default is 500 if not set
- **from** - if *from* field should be included in answer
- **ack** - if *ack* field should be included in answer
- **q** - if *q* field should be included in answer
- **addId** - if *id* field should be included in answer
- **limit** - do not return more entries than limit
- **round** - round result to number of digits after decimal point. Default: "Round real to" of the datapoint, then of the instance. The stored values are not changed.
- **ignoreNull** - if null values should be included (false), replaced by last not null value (true) or replaced with 0 (0)
- **removeBorderValues** - By default, additional border values are returned to optimize charting. Set this option to true if this is not wanted (e.g. for script data processing)
- **returnNewestEntries** - The returned data are always sorted by timestamp ascending. When using aggregate "none" and also providing "count" or "limit", this means that normally the oldest entries are returned (unless no start data is provided). Set this option to true to get the newest entries instead.
- **aggregate** - aggregate method (Default: `average`):
    - *minmax* - used special algorithm. Splice the whole time range in small intervals and find for every interval max, min, start and end values.
    - *max* - Splice the whole time range in small intervals and find for every interval max value and use it for this interval (nulls will be ignored).
    - *min* - Same as max, but take minimal value.
    - *average* - Same as max, but take average value.
    - *total* - Same as max, but calculate total value.
    - *count* - Same as max, but calculate number of values (nulls will be calculated).
    - *percentile* - Calculate n-th percentile (n is given in `options.percentile` or defaults to 50 if not provided).
    - *quantile* - Calculate n quantile (n is given in `options.quantile` or defaults to 0.5 if not provided).
    - *integral* - Calculate integral (additional parameters see below).
    - *none* - No aggregation at all. Only raw values in a given period.
- **percentile** - (optional) when using aggregate method "percentile" defines the percentile level (0..100)(defaults to 50)
- **quantile** - (optional) when using aggregate method "quantile" defines the quantile level (0..1)(defaults to 0.5)
- **integralUnit** - (optional) when using aggregate method "integral" defines the unit in seconds (default to 60s). e.g. to get integral in hours for Wh or such, set to 3600.
- **integralInterpolation** - (optional) when using aggregate method "integral" defines the interpolation method (defaults to "none").
    - *linear* - linear interpolation
    - *none* - no/stepwise interpolation

The first and last points will be calculated for aggregations, except aggregation `none`.
If you manually request some aggregation, you should ignore first and last values because they are calculated from values outside of a period.

## Get counter
User can ask the value of some counter (type=number, counter=true) for a specific period.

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
If the counter-device is replaced, it will be calculated too.

## Custom queries
The user can execute custom queries on tables from javascript adapter:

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

Or get entries for the last hour for ID=system.adapter.admin.0.memRss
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

*Note:*

Depending on the database, the database name or database name + schema must be inserted before the table name - see boxes above under 'Structure of the DBs'.

Example if your database is called 'iobroker':

| DB      | Name in query                               |
|---------|---------------------------------------------|
| MS-SQL  | `SELECT * FROM iobroker.dbo.datapoints ...` |
| MySQL   | `SELECT * FROM iobroker.datapoints ...`     |

## Data browser and export
The instance settings contain a tab **Data browser**: on the left all datapoints that have data in the
database, on the right the stored values of the selected one. The values can be paged through, edited,
deleted and new ones can be inserted. The tab needs a running instance.

The export button in its toolbar writes all values of the selected datapoint in the selected time range
into a file, oldest first:

- **CSV** with the columns `ts` (milliseconds since 1970, UTC), `time` (local time), `val`, `ack`, `q` and
  `from`. Column and decimal separator can be chosen; the preselection (`;` and `,` for most languages,
  `,` and `.` for English and Chinese) is what Excel usually expects with the language of the admin.
- **JSON** as an array of `{ts, val, ack, q, from}` - the format [`storeState`](#storestate) accepts, so
  the values can be written back, e.g. to another datapoint:

```javascript
const fs = require('fs');
const values = JSON.parse(fs.readFileSync('/opt/export/hm-rpc.0.ABC123.1.TEMPERATURE.json', 'utf8'));
sendTo('sql.0', 'storeState', { id: 'javascript.0.temperatureCopy', state: values }, result =>
    console.log(JSON.stringify(result)),
);
```

In contrast to `getRawEntries`, both formats contain `ack` and the values of a boolean datapoint as
`true`/`false` in every database, so that `storeState` creates a boolean datapoint again.

The export reads the range in time windows of a few thousand values each, every one a range query on the
`(id, ts)` index. So even for a datapoint with millions of values the database never has to skip
millions of rows for an `OFFSET`. A very large export still takes a while and needs the memory of the
browser for the whole file.

The datapoint list comes from the message **getDatapoints**, which can also be used from scripts:

```js
sendTo('sql.0', 'getDatapoints', {}, result => {
    // [{id: 'system.adapter.admin.0.memRss', index: 1, type: 'Number'}, ...]
    console.log(JSON.stringify(result.result));
});
```

It returns every datapoint of the `datapoints` table - including the ones whose logging is disabled -
sorted by ID. In contrast to `getDpOverview`, it does not determine the first timestamp of every
datapoint and answers immediately.

## Read raw values
`getHistory` is made for charts: it aggregates, interpolates, rounds and adds the values directly before and
after the requested range. To see and page through the stored rows exactly as they are in the database, use
**getRawEntries**:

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

The answer additionally contains `id`, `index` (the ID in the `datapoints` table), `type`
(`Number`, `String` or `Boolean`), `table` (`ts_number`, `ts_string` or `ts_bool`) and the used
`limit`, `offset` and `sort`.

The values are returned as they come from the database and are **not** converted: `ack` and boolean values
are `0`/`1` in most databases, and `val` of a string datapoint is the stored string. `from` is `null` if no
source was stored. Only `ts` is always a number, although PostgreSQL and MS SQL deliver it as string.

Counting the entries is a scan of the whole range. A caller that reads a long range in consecutive windows
(`start`/`end` of one window inclusive) needs the count only once and can pass `noTotal: true` for all
other requests.

Like `update`, `delete` and `storeState`, this works for datapoints whose logging is disabled too, as long as
they still have entries in the database. If the datapoint is unknown, the answer contains an `error`.

## storeState

If you want to write other data into the SQL database, you can use the build
in system function **storeState**. This function can also be used to convert
data from other History adapters like InfluxDB or SQL.

A successful response does not mean that the data is really written out to the disk. It just means that they were processed!

The given ids are not checked against the ioBroker database and do not need to be set up or enabled there. If own IDs are used without settings, then the "rules" parameter is not supported and will result in an error. The default "Maximal number of stored in RAM values" is used for such IDs.

The Message can have one of the following three formats:

1. one ID and one state object
2. one ID and array of state objects
3. array of multiple IDs with one state object each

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

Additionally, you can add attribute `rules: true` in a message to activate all rules, like `counter`, `changesOnly`, `de-bounce` and so on.

In case of errors, an array with all single error messages is returned and also a successCount to see how many entries were stored successfully.

## delete state
If you want to delete entry from the Database, you can use the build in system function **delete**:

```javascript
sendTo('sql.0', 'delete', [
    {id: 'mbus.0.counter.xxx', state: {ts: 1589458809352}}, 
    {id: 'mbus.0.counter.yyy', state: {ts: 1589458809353}},
], result => console.log('deleted'));
```

To delete ALL history data for some data point, execute:

```javascript
sendTo('sql.0', 'deleteAll', [
    {id: 'mbus.0.counter.xxx'}, 
    {id: 'mbus.0.counter.yyy'}
], result => console.log('deleted'));
``` 

To delete history data for some data point and for some range, execute:

```javascript
sendTo('sql.0', 'deleteRange', [
    {id: 'mbus.0.counter.xxx', start: '2019-01-01T00:00:00.000Z', end: '2019-12-31T23:59:59.999'}, 
    {id: 'mbus.0.counter.yyy', start: 1589458809352, end: 1589458809353}
], result => console.log('deleted'));
``` 

Time could be ms since epoch or ans string, that could be converted by JavaScript Date object.

Values will be deleted including defined limits. `ts >= start AND ts <= end`

All three commands accept one single data point as object too, e.g. `sendTo('sql.0', 'deleteAll', {id: 'mbus.0.counter.xxx'}, result => ...)`.
In this case, the answer is sent after the deletion was executed and it is either `{success: true}` or `{error: "..."}`.
With an array, the answer is sent after the last deletion: `{success: true}`, or `{error: "...", errors: [...]}` if entries failed.

## change state
If you want to change entry's value, quality or acknowledge flag in the database, you can use the build in system function **update**:

```javascript
sendTo('sql.0', 'update', [
    {id: 'mbus.0.counter.xxx', state: {ts: 1589458809352, val: 15, ack: true, q: 0}}, 
    {id: 'mbus.0.counter.yyy', state: {ts: 1589458809353, val: 16, ack: true, q: 0}},
], result => console.log('deleted'));
```

`ts` is mandatory. At least one other flag must be included in a state object.

Be careful with `counters`. The `counters` in DB will not be reset, and you must handle it yourself. 

## History Logging Management via Javascript
The adapter supports enabling and disabling of history logging via JavaScript and also retrieving the list of enabled data points with their settings.

### enable
The message requires having the "id" of the data point. Additionally, optional "options" to define the data point specific settings:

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

### disable
The message requires having the "id" of the data point.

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

### get List
The message has no parameters.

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

## For developers

The data browser is a JSON-Config `custom` component. Its sources are in `src-admin`, the built bundle in
`admin/custom` is committed:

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