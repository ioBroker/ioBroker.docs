![Logo](admin/victoriametrics.png)
# ioBroker.victoriametrics

[![NPM version](https://img.shields.io/npm/v/iobroker.victoriametrics.svg)](https://www.npmjs.com/package/iobroker.victoriametrics)
[![Downloads](https://img.shields.io/npm/dm/iobroker.victoriametrics.svg)](https://www.npmjs.com/package/iobroker.victoriametrics)
<!-- These badges need acceptance into the official ioBroker repository resp. Weblate and
     therefore don't work yet - uncomment once either of these steps has happened:
![Number of Installations](https://iobroker.live/badges/victoriametrics-installed.svg)
![Number of Installations](https://iobroker.live/badges/victoriametrics-stable.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/victoriametrics/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
-->
![Test and Release](https://github.com/seaspotter/ioBroker.victoriametrics/workflows/Test%20and%20Release/badge.svg)

Writes ioBroker datapoint history natively to [VictoriaMetrics](https://victoriametrics.com/) –
via its [JSON-lines import API](https://docs.victoriametrics.com/#how-to-import-data-in-json-line-format),
with real Prometheus labels instead of field-name suffixes (as produced e.g. when writing
through the InfluxDB compatibility layer, such as `Living_Room_Temperature_value`).

Buffers and writes datapoint changes to VictoriaMetrics, and answers `getHistory()` requests
(so vis chart widgets can query this adapter directly) – see [Read path](#read-path) below for
details and known limitations. For visualization outside of vis (e.g. Grafana), query
VictoriaMetrics directly via PromQL instead. The adapter is available in the ioBroker *latest*
(beta) repository.

Documentation in other languages: [Deutsch](https://github.com/seaspotter/ioBroker.victoriametrics/blob/main/docs/de/victoriametrics.md)

## Requirements

- A running VictoriaMetrics instance (single-node), reachable via HTTP(S) – see
  [Installing VictoriaMetrics](#installing-victoriametrics) below
- ioBroker js-controller >= 6.0.11, Admin >= 7.7.2, Node.js >= 22.19.0

## Installing VictoriaMetrics

VictoriaMetrics runs as a single, self-contained binary/Docker image – no separate database
server setup like InfluxDB is needed. Official installation guides for all platforms
(Linux binary, Docker, Kubernetes Helm chart, …): see the
[VictoriaMetrics documentation](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/).

### Via Docker

```bash
docker run -d --name victoriametrics \
  -p 8428:8428 \
  -v victoria-metrics-data:/victoria-metrics-data \
  victoriametrics/victoria-metrics:latest \
  --storageDataPath=/victoria-metrics-data \
  --retentionPeriod=100y
```

VictoriaMetrics is then reachable at `http://<docker-host>:8428` (health check:
`http://<docker-host>:8428/health`, VMUI: `http://<docker-host>:8428/vmui/`). Official
Docker image: [victoriametrics/victoria-metrics on Docker Hub](https://hub.docker.com/r/victoriametrics/victoria-metrics/).
For persistent operation, use a volume/bind mount for `-storageDataPath` (see above) and,
depending on your environment, a `docker-compose.yml` with `restart: unless-stopped`.

### Docker managed by the adapter

The adapter can start and maintain its own VictoriaMetrics container, like the InfluxDB and SQL
adapters do. Docker must be installed on the ioBroker host and the `iobroker` user must be
allowed to use it (run `iob fix` if it is not).

1. Open the instance settings and enable **Use self-hosted VictoriaMetrics in Docker** on the
   "Connection" tab. The connection fields (protocol, host, port, authentication) are hidden
   then, because the adapter configures the connection itself.
2. Adjust the panel **VictoriaMetrics Docker** if needed, then save. The adapter creates and starts
   the container.

| Setting | Default | Description |
|---------|---------|-------------|
| Start container on IP | `127.0.0.1` | The container is reachable on this host only. Set `0.0.0.0` or the host's IP to reach VictoriaMetrics (VMUI, other tools) from another computer – **only in a trusted network**, VictoriaMetrics has no access restriction here. |
| Port | `8428` | Port on which the container is published on the host |
| Retention period | `100y` | Passed as `-retentionPeriod`. A plain number means months, otherwise add a unit `h`, `d`, `w` or `y` (e.g. `12`, `90d`, `100y`). Changing it re-creates the container; the data is kept. |
| Stop container when instance stops | off | Leave it off if other tools use the same VictoriaMetrics |
| Auto-update Docker image | on | Pulls the latest `victoriametrics/victoria-metrics` image when the adapter starts |

- The data lives in the Docker volume `victoriametrics_data` (prefixed with the instance, e.g.
  `iob_victoriametrics_0_victoriametrics_data`) and survives updates and re-creation of the container.
  The volume is included in ioBroker backups.
- Docker is **off by default**; nothing is created for existing installations.
- Disabling the option does not delete the container or the data.
- The "Test connection" button is hidden while Docker is enabled, because the container does not
  exist before the first start. The state `info.connection` shows whether VictoriaMetrics is reachable.
- The VMUI link in the Admin sidebar works with the Docker option, too: while it is enabled, the adapter
  keeps the (hidden) connection settings in sync with the container, so Admin can build the link from
  them. With **Start container on IP** `0.0.0.0` the host name of the ioBroker host is used. A change
  restarts the instance once. When you disable the Docker option later, these values stay in the
  connection settings - set them to your own server then.

### Without Docker

Download the statically linked binary for your platform from the
[GitHub releases page](https://github.com/VictoriaMetrics/VictoriaMetrics/releases), unpack
and start it:

```bash
./victoria-metrics-prod --storageDataPath=/path/to/data --retentionPeriod=100y
```

Detailed installation guides (incl. systemd service, Kubernetes, cluster setup) in the
[official documentation](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/#how-to-start-victoriametrics).

## Configuration

### "Connection" tab

| Field | Description |
|-------|--------------|
| Protocol | `http` or `https` |
| Host / IP address | Hostname/IP of the VictoriaMetrics instance, without protocol |
| Port | Default: `8428` |
| Use basic auth | Enables username/password (VictoriaMetrics `-httpAuth.*`) |
| Timeout (ms) | HTTP request timeout |

The **"Test connection"** button checks VictoriaMetrics' `/health` endpoint using the
currently entered (not yet saved) values; on success, the message also shows the currently
configured retention.

On adapter start, the currently configured retention on the VM server is also logged
(`VictoriaMetrics reachable at ... (Retention: 100y)`) – read-only display, see
[Retention](#retention) below for why this can't be changed via the adapter.

The left sidebar of ioBroker.admin also gets a **"VictoriaMetrics"** menu entry (similar to
Node-RED/Zigbee2MQTT), embedding VMUI (VictoriaMetrics' own web UI for running PromQL
queries, graphs, etc.) directly at `http://<host>:<port>/vmui/`. **Note:** if ioBroker.admin
runs over HTTPS but VictoriaMetrics only over HTTP, the browser blocks the embed (mixed-content
protection) and an empty page opens instead. The only fix is making VictoriaMetrics reachable
over HTTPS as well – there is no workaround inside the adapter.

![VictoriaMetrics sidebar tab embedding VMUI](admin/victoriametrics_AdminTab.png)

### "Write behavior" tab

| Field | Description |
|-------|--------------|
| Write interval (seconds) | How often buffered values are written in a batch |
| Max. buffer size (points) | Triggers an immediate write once reached |

### Enabling history for a datapoint

In the object tree, open the **"History"** tab for the desired datapoint, select this
adapter and enable it via the **"Enabled"** switch.

| Field | Description |
|-------|--------------|
| Debounce time (ms, optional) | Only logs the value once it has stayed unchanged for the given time (waits for a "settled" value before writing) |
| Block time (ms, optional) | Ignores new values for the given time after the last written value (rate limit) |
| Ignore values below/above (optional) | Threshold filter, e.g. to discard obvious sensor outliers |
| Ignore zero values (0) | Skips values that are exactly 0 |
| Metric name (optional) | Overrides the metric (`__name__`) automatically derived from the object ID, see below |
| Round to decimal places (optional) | Rounds the value before writing; leave empty for no rounding |
| Minimum change (optional) | Values that differ from the last written value by less than this amount are not written; leave empty for no filtering |
| Log changes only | Only writes a value if it differs from the last written value |
| Relog interval (ms, optional) | Only effective when "Log changes only" is enabled: writes an unchanged value again at the latest after this time, so charts don't show gaps |

Debounce time and block time can be combined with the other filters: debounce time delays
writing until the value has been stable for a while; block time limits how often a datapoint
is written at most, regardless of whether it changes. "Log changes only" is usable
independently of "Minimum change": the former only writes on an *exact* value change (with an
optional periodic relog), the latter filters changes below a *threshold*.

### "Defaults" tab

The same fields (except metric name) can also be set **instance-wide**, in the instance
config tab "Defaults". They apply to all datapoints that don't set their own field in the
History tab – so not every single datapoint has to be configured. A datapoint's own value
always overrides the instance-wide default.

## Metric name derivation

The Prometheus metric name (`__name__`) is determined as follows:

1. If a **metric name** (`aliasId`) is set in the History tab, it is used.
2. Otherwise the **ioBroker object ID** is used (not the object name, since that could change
   unnoticed and silently split the time series).

The chosen name is then normalized: lowercased, `.` becomes `_`, any run of invalid characters
is collapsed into a single `_`, leading/trailing `_` are removed, and a `_` is prepended if the
result starts with a digit.

Example: `javascript.0.Room Temperature` → `javascript_0_room_temperature`. For a short,
descriptive name like `room_temperature`, use the **metric name** field.

## Data type handling

VictoriaMetrics metrics are fundamentally numeric:

- **Numbers** are written unchanged.
- **Booleans** are converted to `0.0`/`1.0`.
- **Strings** are parsed as a number (e.g. `"21.5"` → `21.5`); strings that can't be parsed
  are skipped with a log warning (no string-label is written, to avoid a cardinality
  explosion).

A `unit` label is also set automatically if the ioBroker object defines a unit
(`common.unit`).

## Connection loss & data-loss protection

Values are first collected in a buffer and written to VictoriaMetrics in a batch, at the
configured write interval (or once the maximum buffer size is reached).

If a write fails, the values stay in the buffer and are retried at every write interval:
- While VictoriaMetrics is unreachable or fails itself (network error, timeout, HTTP 5xx, 408, 429), **all**
  values are kept until it is back, however long that takes. Only above `200000` buffered points the oldest are
  dropped (with a warning), so the memory cannot grow without limit. The failure is logged as a warning once, the
  retries as debug, and an info line says when writing works again.
- If VictoriaMetrics **refuses** the data (HTTP 4xx), waiting does not help: a point that failed `10` times is
  dropped, so one bad value cannot block the others.
- The buffer size setting only triggers an immediate write while writing works; during a failure only the write
  interval retries.

The buffer is also persisted on clean adapter shutdown, and (throttled to at most once a
minute) after failed write attempts, so a hard crash (e.g. container restart) doesn't lose
data under normal circumstances.

## Read path

The adapter answers `getHistory()` requests (what vis chart widgets call) by reading
datapoints of the requested metric from VictoriaMetrics and handing them to the shared
[`@iobroker/aggregate`](https://github.com/ioBroker/aggregate) library – the same library
`iobroker.influxdb`, `iobroker.sql` and `iobroker.history` use for bucket aggregation
(average/min/max/total/count/percentile/...), gap handling and border interpolation. This
means all standard aggregation types work without this adapter having to reimplement the
bucket logic itself.

**Server-side pushdown:** for the aggregation methods `average`, `min`, `max`, `total` and
`count` with a known time `step`, VictoriaMetrics computes the result itself via PromQL
(`avg_over_time`, `min_over_time`, `max_over_time`, `sum_over_time`, `count_over_time`) – the
adapter then only transfers the finished bucket values instead of every raw point. For
`onchange`/`none`/`minmax` as well as `percentile`/`quantile`/`integral` (no direct PromQL
equivalent), and whenever pushdown fails, it transparently falls back to the raw-data path
(`/api/v1/export` + JS-side aggregation).

**Custom intervals:** the `intervalBorders` option of `@iobroker/aggregate` (e.g. calendar days that are 23 or
25 hours long at daylight-saving changes) is supported. The read range is taken from the borders and the
raw-data path is used, since pushdown works with a fixed step only.

**`id: '*'`:** returns the latest raw values across all datapoints *currently enabled in
Admin* (not orphaned metrics from datapoints disabled in the meantime), each with an `id`
field. Aggregation is not supported for this case (doesn't make sense across different
metrics) – raw values are always returned.

**Further known limitations:**
- Responses don't include `ack`/`q`/`from` – the adapter doesn't store these fields in
  VictoriaMetrics at all
- No pre-flush of not-yet-written buffered values before a query (unlike
  `iobroker.influxdb`) – a `getHistory()` call right after a state change may not see the
  newest value until the next write interval

### Access from the JavaScript adapter

```javascript
// Last 50 raw values
sendTo('victoriametrics.0', 'getHistory', {
    id: 'javascript.0.exampleValue',
    options: {
        end: Date.now(),
        count: 50,
        aggregate: 'onchange',
    }
}, function (result) {
    for (var i = 0; i < result.result.length; i++) {
        console.log(result.result[i].ts + ' ' + result.result[i].val);
    }
});

// Hourly average of the last 24h
var end = Date.now();
sendTo('victoriametrics.0', 'getHistory', {
    id: 'javascript.0.exampleValue',
    options: {
        start: end - 24 * 3600000,
        end: end,
        aggregate: 'average',
        step: 3600000,
    }
}, function (result) {
    console.log(JSON.stringify(result.result));
});

// Last 20 raw values across all enabled datapoints
sendTo('victoriametrics.0', 'getHistory', {
    id: '*',
    options: {
        end: Date.now(),
        count: 20,
        addId: true,
    }
}, function (result) {
    for (var i = 0; i < result.result.length; i++) {
        console.log(result.result[i].id + ' ' + result.result[i].val);
    }
});
```

Supported `options` fields and `aggregate` values match the ioBroker standard (see the
[`iobroker.history` documentation](https://github.com/ioBroker/ioBroker.history#access-values-from-javascript-adapter)
for the full reference) – with the limitations noted above.

## Data management / script interfaces

The adapter also answers three additional ioBroker message commands (`sendTo`), e.g. for
scripts or migration tools:

### features

Capability discovery:

```javascript
sendTo('victoriametrics.0', 'features', {}, function (result) {
    console.log(JSON.stringify(result.supportedFeatures)); // ['storeState', 'deleteAll']
});
```

### aggregate

One number for a period instead of a list (the standard command `history.aggregate` of the shared catalog, the same in the history, sql and influxdb adapters). `fn` is one of `min`, `max`, `avg`, `sum`, `count`, `delta`, `first`, `last`, `integral`, `duration`.

```js
// How many Wh did the power state use in the last 24 h?
sendTo('victoriametrics.0', 'aggregate', {
    id: 'javascript.0.power', start: Date.now() - 24 * 3600 * 1000, fn: 'integral',
}, result => console.log(JSON.stringify(result))); // {value: 1234.5, unit: 'Wh', count: 4310}

// How long was the heating on (state = 1) today, in seconds?
sendTo('victoriametrics.0', 'aggregate', {
    id: 'javascript.0.heating', start: new Date().setHours(0, 0, 0, 0), fn: 'duration', value: 1,
}, result => console.log(result.value));
```

`end` defaults to now. `count` is the number of stored values in the period (at most 50000, otherwise the answer is `{error, reason: 'TOO_MANY_VALUES'}`). With `value`, `count` returns how often the state became this value. `integral` is value × hours (W → Wh), `duration` is in seconds, `delta` counts resets of a counter.

### lastChange

When did the state last change (to `value`)? Answer: `{ts, val}`, or `{error, reason: 'NOT_FOUND'}`.

```js
sendTo('victoriametrics.0', 'lastChange', { id: 'javascript.0.window', value: true },
    result => console.log(new Date(result.ts).toString()));
```

`before` restricts it to values before this time. Only the newest 10000 stored values are searched; if the state had the value for longer, the answer contains `limited: true`.

### help

`sendTo('victoriametrics.0', 'help', {}, result => …)` answers `{help, commands}`: a description of all messages, written for AI agents and script authors.

### storeState

Writes one or more historical points, e.g. to import old history from another source
(e.g. InfluxDB):

```javascript
sendTo('victoriametrics.0', 'storeState', {
    id: 'javascript.0.exampleValue',
    state: { ts: 1690000000000, val: 512.3 },
    rules: true, // apply rounding + threshold/zero filters (see below)
}, result => console.log(JSON.stringify(result)));

// also as a batch for the same id:
sendTo('victoriametrics.0', 'storeState', {
    id: 'javascript.0.exampleValue',
    state: [
        { ts: 1690000000000, val: 512.3 },
        { ts: 1690000060000, val: 498.1 },
    ],
}, result => console.log(JSON.stringify(result)));

// or as an array of multiple ids:
sendTo('victoriametrics.0', 'storeState', [
    { id: 'javascript.0.a', state: { ts: 1690000000000, val: 1 } },
    { id: 'javascript.0.b', state: { ts: 1690000000000, val: 2 } },
], result => console.log(JSON.stringify(result)));
```

`rules: true` applies rounding and threshold/zero filters (value validity, also useful for
imports); debounce time/block time/minimum change are **always** ignored, since these are
designed for live state changes and don't make sense for backdated bulk imports. Doesn't
require the datapoint to currently be enabled for live history. On partial failure, the
response is `{error, errors: [...], successCount}`, on full success `{success: true,
successCount}`.

### deleteAll

Deletes a datapoint's entire history stored in VictoriaMetrics:

```javascript
sendTo('victoriametrics.0', 'deleteAll', { id: 'javascript.0.exampleValue' },
    result => console.log(JSON.stringify(result)));

// also as an array of multiple ids:
sendTo('victoriametrics.0', 'deleteAll', [
    { id: 'javascript.0.a' },
    { id: 'javascript.0.b' },
], result => console.log(JSON.stringify(result)));
```

**Deliberately not implemented:** `delete`/`deleteRange`/`update` (single-point
deletion/editing, as offered by the influxdb Admin UI when clicking a chart point).
VictoriaMetrics technically cannot delete or edit individual datapoints – only whole time
series via label match, since storage is based on immutable, time-sorted blocks (like
Prometheus). "Deleting a single point" would in reality delete the entire time series – that
would be surprising and dangerous, so it's deliberately left out.

## Retention

VictoriaMetrics' retention is a **server-side start flag** (`-retentionPeriod`) of the VM
process itself, not changeable at runtime via HTTP API (unlike e.g. InfluxDB, where the
adapter can actively set a value via `ALTER RETENTION POLICY`). This adapter therefore only
displays the currently configured retention read-only – to change it, VM must be restarted
with a different `-retentionPeriod` value (own Docker: change the `--retentionPeriod=...`
parameter in `docker run`/`docker-compose.yml` and recreate the container; with the
[Docker option of the adapter](#docker-managed-by-the-adapter): change the field **Retention period**).

The current retention is visible in three places (all read-only, read once from the
`/flags` endpoint on adapter start):
- Datapoint **`<instance>.info.retention`** (string, e.g. `"100y"`) – for scripts/vis
- Log entry on start (`VictoriaMetrics reachable at ... (Retention: 100y)`)
- Success message of the **"Test connection"** button in the "Connection" tab

**Details:**
- **Default retention**, if `-retentionPeriod` is not set: **1 month (31 days)**.
- **Minimum**: 24h/1 day. VictoriaMetrics doesn't support "unlimited" retention in the
  strict sense, but arbitrarily high values are possible, e.g. `-retentionPeriod=100y`.
- Data is deleted **per month partition**, on the first day of each new month – not
  immediately once the limit is reached. Maximum disk usage is therefore
  `retentionPeriod + 1 month`.
- An existing retention can be **extended** at any time without losing data. If it is
  **shortened**, data outside the new limit is deleted at the next month change.
- Full details: [VictoriaMetrics documentation, "Retention" section](https://docs.victoriametrics.com/victoriametrics/single-server-victoriametrics/#retention).

## Other known limitations

- No multi-cluster support (vminsert/vmselect) – single-node target only.
- Free, per-datapoint configurable extra labels (beyond `unit`) are not implemented.

## Development

| Script | Description |
|--------|--------------|
| `npm run build` | Compiles the TypeScript sources in `src/` to `build/` (required before starting the adapter) |
| `npm run lint` | ESLint |
| `npm run check` | Type check (`tsc --noEmit`) |
| `npm test` | Unit tests (`npm run test:js`) and package checks (`npm run test:package`) |
| `npm run test:integration` | Starts the built adapter in a test js-controller against a mock VictoriaMetrics |
| `npm run dev-server` | Starts [`dev-server`](https://github.com/ioBroker/dev-server) for a local test run incl. Admin UI |
| `npm run release` | Cuts a release (version bump, changelog/news sync, git tag) via [`@alcalzone/release-script`](https://github.com/AlCalzone/release-script) |

### Code structure

| File | Purpose |
|------|---------|
| `src/main.ts` | Adapter class: lifecycle, subscriptions, buffering, flush, message dispatch |
| `src/lib/filters.ts` | Per-datapoint value filters (thresholds, rounding, minimum change, changes only, block time) |
| `src/lib/vmClient.ts` | HTTP client for the VictoriaMetrics API |
| `src/lib/history.ts` | `getHistory`, including PromQL pushdown |
| `src/lib/dataManagement.ts` | `storeState`, `deleteAll`, `features` |
| `src/lib/standardHistory.ts` | `aggregate` and `lastChange` (shared verbatim with history, sql, influxdb) |
| `src/lib/standardValues.ts` | Reads the stored values for them from VictoriaMetrics |
| `src/lib/help.ts` | The answer of `help` |
| `src/lib/buffer.ts` | Write buffer and import payload |
| `src/lib/metricName.ts` | Metric name and label derivation |
| `src/lib/config.ts` | Constants and timer validation |

## Changelog
### 0.8.0 (2026-12-04)
* (@GermanBluefox) With the Docker container enabled, the port it publishes is reported to js-controller 8, which warns when a port is used twice
* (SeaSpotter) Added the standard commands of the shared catalog: `aggregate` (one number for a period: min, max, avg, sum, count, delta, first, last, integral, duration) and `lastChange`; `getHistory` is marked as `history.getHistory`
* (SeaSpotter) Fixed: `getHistory` with a date text as `start` or `end` (e.g. "2026-11-19T08:00") sent `NaN` to VictoriaMetrics; date texts and numeric texts are accepted now, an unparsable one is refused with "is not a valid date"
* (SeaSpotter) Fixed: values are no longer lost when VictoriaMetrics is unreachable or answers with a server error for longer than 10 write intervals; they stay buffered (at most 200000 points) until writing works again. Only data that VictoriaMetrics refuses (HTTP 4xx) is dropped after 10 attempts
* (SeaSpotter) Dev dependencies: `@iobroker/dev-server` is started with `npx` instead of being installed (it pulled in 20+ vulnerable packages with no fix); `minimatch` and `glob` of the dev tooling are pinned to patched versions; `npm audit` reports 0 vulnerabilities
* (SeaSpotter) Added the message `help`: a description of all messages for AI agents, and `common.supportedMessages`

### 0.7.0 (2026-11-16)
* (SeaSpotter) Code review and cleanup: removed unused code, merged duplicated logic (value filters in `lib/filters.ts`, HTTP error handling, datapoint lookups, timer validation), shortened and translated code comments; no functional changes except the two items below
* (SeaSpotter) `getHistory`: supports the `intervalBorders` option of `@iobroker/aggregate`; an aggregate name like `constructor` no longer selects a non-existent PromQL pushdown
* (SeaSpotter) Added unit tests for filters, buffer, HTTP client and `getHistory`, and an integration test that writes a state change to a mock VictoriaMetrics
* (SeaSpotter) Dependency updates (axios 1.21.1, `@iobroker/aggregate` 1.1.0, `@iobroker/testing` 6.3.2, TypeScript 6.0, others); README and German manual updated

### 0.6.1 (2026-11-08)
* (SeaSpotter) Raised the minimum Node.js version to 22.19.0, as required by `@iobroker/plugin-docker` (flagged by the repository checker, W0069)

### 0.6.0 (2026-11-05)
* (SeaSpotter) New: optional self-hosted VictoriaMetrics in Docker, managed by the adapter like in the InfluxDB and SQL adapters (retention period configurable, default `100y`); Admin >= 7.7.2 required (feature request #26)
* (SeaSpotter) Set `common.nogit` in `io-package.json`: the compiled `build/` directory is not committed, so the adapter is installable from npm only (flagged by the repository checker, E5019)

### 0.5.0 (2026-11-04)
* (SeaSpotter) Rewrote the adapter in TypeScript (sources in `src/`, compiled to `build/`); no functional changes

Older changelog entries can be found in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2026 SeaSpotter <seatowage@gmail.com>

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