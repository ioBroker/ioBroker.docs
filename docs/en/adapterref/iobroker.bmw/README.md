<img src="admin/bmw.png" alt="Logo" width="200">

# ioBroker.bmw

[![NPM version](https://img.shields.io/npm/v/iobroker.bmw.svg)](https://www.npmjs.com/package/iobroker.bmw)
[![Downloads](https://img.shields.io/npm/dm/iobroker.bmw.svg)](https://www.npmjs.com/package/iobroker.bmw)
![node-lts](https://img.shields.io/node/v-lts/iobroker.bmw?style=flat-square)
![Libraries.io dependency status for latest release](https://img.shields.io/librariesio/release/npm/iobroker.bmw?label=npm%20dependencies&style=flat-square)

![GitHub](https://img.shields.io/github/license/TA2k/iobroker.bmw?style=flat-square)
![GitHub repo size](https://img.shields.io/github/repo-size/TA2k/iobroker.bmw?logo=github&style=flat-square)
![GitHub commit activity](https://img.shields.io/github/commit-activity/m/TA2k/iobroker.bmw?logo=github&style=flat-square)
![GitHub last commit](https://img.shields.io/github/last-commit/TA2k/iobroker.bmw?logo=github&style=flat-square)
![GitHub issues](https://img.shields.io/github/issues/TA2k/iobroker.bmw?logo=github&style=flat-square)

![GitHub Workflow Status](https://img.shields.io/github/actions/workflow/status/TA2k/iobroker.bmw/test-and-release.yml?branch=master&logo=github&style=flat-square)
[![SNYK Known Vulnerabilities](https://snyk.io/test/github/TA2k/ioBroker.bmw/badge.svg)](https://snyk.io/test/github/TA2k/ioBroker.bmw)

## Versions

![Beta](https://img.shields.io/npm/v/iobroker.bmw.svg?color=red&label=beta)
![Stable](https://iobroker.live/badges/bmw-stable.svg)
![Installed](https://iobroker.live/badges/bmw-installed.svg)

[![NPM](https://nodei.co/npm/iobroker.bmw.png?downloads=true)](https://nodei.co/npm/iobroker.bmw/)

## BMW Adapter for ioBroker

This adapter integrates BMW vehicles into ioBroker using the new BMW CarData API with OAuth2 authentication and real-time MQTT streaming. It provides comprehensive vehicle data monitoring for all BMW models linked to your BMW account.

## Sentry

This adapter employs Sentry libraries to automatically report exceptions and code errors to the developers. For more details and information on how to disable error reporting, please consult the [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)!

## Data Updata while charging

While charging it can happens that the battery level is not updated via stream because the car is sleeping/standby when turn on the car the data will be updated. You can trigger an update via API `bmw.0.vin.remote.fetchViaAPI`

## Datapoint Description

A detailed datapoint description you can find here [telematic.json](https://github.com/TA2k/ioBroker.bmw/blob/master/telematic.json)

## Setup Instructions

### 1. BMW ConnectedDrive Portal Setup

1. Visit the BMW ConnectedDrive portal: **https://www.bmw.de/de-de/mybmw/vehicle-overview** or https://www.mini.de/de-de/mymini/vehicle-overview
2. Navigate to the **BMW CarData** section (you'll see various service categories)

![BMW Portal Overview](img/bmw-portal-overview.png)

3. Click on **"CarData Client erstellen"** (Create CarData Client) button
4. Copy the client_id
5. Wait 30 seconds
6. Click on CarData API
7. Wait 30 seconds
8. Click CarData Streaming

![CarData Client Setup](img/cardata-client-setup.png)

## **CRITICAL**: Click one service and wait 30 seconds if you see an error message, then click again. Don't press on "Gerät Authentifizieren/Devict authentication" Enter the client_id in iobroker settings. If it is not working try all letters as lowercase.

### 2. CarData Streaming Configuration

**YOU MUST CONFIGURE CARDATA STREAMING AND SELECT ALL 244 DATA POINTS**

After creating your Client ID, configure streaming:

1. In the CarData section, look for **"CARDATA STREAMING"**
2. You should see the configuration status as **"ready"**
3. Note the **"Letztes Konfigurationsupdate"** (Last Configuration Update) timestamp

![CarData Streaming Setup](img/cardata-streaming-setup.png)

4. Click **"Datenauswahl ändern"** (Change Data Selection) button
5. **Select ALL categories** (Vehicle Status, Charging, Trip Data, etc.)
6. **Manually check ALL 244 individual data points**
7. Or enter this in Google Developer Console press F12 `document.querySelectorAll('label.chakra-checkbox:not([data-checked])').forEach(l => l.click());`
8. Save your configuration by clicking **"Stream löschen"** if needed to reset, then reconfigure

**Without selecting all data points, MQTT streaming will not provide complete data!**

### 3. Adapter Configuration

1. Enter your **Client ID** in the adapter settings
2. Select your vehicle **brand** (BMW, Mini, Toyota Supra)
3. Set **update interval** (minimum 10 minutes due to API quota)
4. Configure **VIN ignore list** if needed

### 3a. Optional A Better Routeplanner (ABRP) live telemetry

The adapter can forward BMW high-voltage battery telemetry to ABRP without an OBD dongle. This feature is disabled by default and does not create additional BMW API calls. It uses only fresh data that the adapter already receives through BMW MQTT streaming or its configured telematic refresh. The primary SoC source is `vehicle.drivetrain.batteryManagement.header`; `vehicle.powertrain.electric.battery.stateOfCharge.displayed` is used as a compatibility fallback.

You need two ABRP credentials:

1. Create a free **Telemetry API key** at https://abetterrouteplanner.com/home/app/api-keys/telemetry.
2. In ABRP, save/select your vehicle, open its live-data settings, link the **Generic** provider, and copy the vehicle-specific token.
3. Enable ABRP in the BMW adapter settings and enter the Telemetry API key.
4. Add one row per vehicle with its BMW VIN and matching ABRP Generic token.
5. Save/restart the instance and wait for a fresh BMW SoC update.

Only these values are transmitted:

- `soc`: current high-voltage battery percentage
- `utc`: original BMW measurement timestamp
- `is_charging`: `1` while actively charging, otherwise `0`
- `is_dcfc`: `1` for DC charging and `0` for AC, sent only while charging
- `est_battery_range`: remaining electric range in kilometres

The adapter does not send the VIN, location, speed, route, or driving history to ABRP. API keys and Generic tokens are stored as protected encrypted settings and are never written to adapter states or logs.

ABRP configuration requires ioBroker Admin 8.2.0 or newer so vehicle tokens inside the configuration table are encrypted and decrypted correctly. Installations affected by the older double-encryption configuration are recovered at runtime; re-enter and save each Generic token once after updating to migrate the stored setting.

The ABRP Telemetry API key is transmitted in the v1 API's `Authorization: APIKEY ...` header. Only the vehicle-specific Generic token and telemetry JSON are sent as URL-encoded request parameters; the API key is not placed in the request URL.

ABRP allows at most two telemetry requests per second and API key. The adapter applies one shared limiter to all configured vehicles, retries, and manual sends. If BMW MQTT delivers a burst, older unsent values are replaced by the newest SoC for that VIN instead of being queued indefinitely.

Status is available below `bmw.0.VIN.abrp.*`. These objects are created from the local ABRP configuration before BMW vehicle discovery, so they are also available while the BMW REST quota is exhausted. `lastAttempt` records an outgoing request, `lastSuccess` and `lastSoc` are updated only after ABRP accepted it, and `lastError` contains the HTTP status plus ABRP's sanitized error message when available. The adapter also logs the first accepted update at info level and rejected updates at warning level. The `sendNow` button resends only a cached, still-fresh SoC and never triggers a BMW API request. “Live” remains limited by when BMW CarData publishes a new SoC; a sleeping vehicle may not update immediately.

After every adapter start, the latest valid stored SoC is sent once as a current initialization value. This allows the ABRP connection to be tested while the vehicle is parked or sleeping. This one-time startup seed uses the send time as `utc`; all later live updates use the original BMW measurement timestamp and must pass the normal freshness check. No additional BMW API call is made for the seed.

### 3b. Optional Spritmonitor.de charging log

The adapter can file each finished charge as an entry in your vehicle on [Spritmonitor.de](https://www.spritmonitor.de), a free site that works out consumption and costs from your fill-ups and charges. This feature is disabled by default. It sends only charges that end after you switch it on; older charges are never back-filled.

The adapter keeps no charging sessions of its own, so the charge comes from BMW's charging history:

- When the MQTT stream reports that the charging cable was unplugged (`vehicle.body.chargingPort.combinedStatus`, falling back to `vehicle.body.chargingPort.status`), the adapter waits five minutes and then makes **one** `chargingHistory` call.
- If BMW has not closed the session yet, it asks again after 30 minutes, 2 hours, 6 hours and 24 hours, but only after a plug-in in which the stream showed the car charging.
- Every call counts against the 50-calls-a-day CarData quota. The first call after an unplug is made while any call is left; the retries wait while fewer than 10 are left, so the telematic refresh is never starved.
- Your BMW CarData stream must include the charging port status. Without it the adapter never sees the unplug; the `checkNow` button below still works.

Setup:

1. Create a free account on Spritmonitor.de and add the car (fuel type **Electricity**, with its **battery capacity**: without it Spritmonitor refuses the charge level, and the adapter then sends the charge without it and logs a warning).
2. On Spritmonitor.de open **Change password → API Access Tokens → Create new token** and copy the token.
3. Enable the Spritmonitor charging log in the BMW adapter settings and add one row per vehicle with its BMW VIN and the token. Leave the vehicle id empty if the account has one electric vehicle. Otherwise enter the number from the vehicle's page address (for example `1234567` from `https://www.spritmonitor.de/en/detail/1234567.html`); the log lists the candidates when it is needed.

Each charge becomes one entry, built from BMW's session record:

| Spritmonitor         | From BMW's charging history                                                                                                              |
| -------------------- | ---------------------------------------------------------------------------------------------------------------------------------------- |
| date                 | `endTime`, in the session's time zone                                                                                                    |
| odometer             | `mileage`, converted to the Spritmonitor vehicle's unit                                                                                  |
| quantity (kWh)       | `energyConsumedFromPowerGridKwh`, marked as measured at the charger                                                                      |
| type, charge level   | `displayedSoc`: full from 99.5 %, otherwise partial with the level; the first entry of an empty Spritmonitor tank is marked as the first |
| charging time, power | `totalChargingDurationSec`, highest `averagePowerGridKw` of the charging blocks                                                          |

Sessions without energy or odometer are skipped. No VIN or route data is sent.

Two optional columns per vehicle:

- **Home price per kWh.** BMW's history has no price. If you enter your home tariff (for example `0.32`), a charge within 200 m of ioBroker's own location (System settings → Main settings) gets energy × price as its total cost, in the currency set above the table (ISO code as on Spritmonitor.de, default `EUR`). Charges elsewhere get no cost, so a public or fast-charging price is never guessed; you can add it on the site. The cost uses BMW's own energy figure, not your meter, so it can differ by a few percent. ioBroker's location is only compared, never sent.
- **Location** (off by default). Also sends the charge's position (`chargingLocation.mapMatchedLatitude/Longitude`), a short address, and away from home the charge point operator when all of BMW's candidate charge points name the same one. For a home charge this is your home address. On Spritmonitor.de only you see these fields (entry list tooltip, API, CSV export); the public vehicle page never shows them.

Every entry carries an id derived from the session (a salted hash of VIN and session start). Spritmonitor stores a resend with the same id as the same entry, so a reply lost on the way never creates a duplicate, and the sent log in `bmw.0.VIN.spritmonitor.sentLog` keeps a restart from sending a charge twice.

Switching a vehicle off (or the whole feature) resets what it sent, so switching it on again starts from then instead of back-filling the charges of the break. Like the ABRP table, the token column needs ioBroker Admin 8.2.0 or newer to be stored encrypted correctly.

The adapter identifies itself to Spritmonitor with an application id issued by Spritmonitor for this adapter; it grants nothing without your own token, so it is part of the source code. Tokens are stored as protected encrypted settings and are never written to states or logs.

Status is available below `bmw.0.VIN.spritmonitor.*`: `status` (`waiting`, `ok`, `token_refused`, `app_refused`, `no_vehicle`, `error`), `lastSuccess`, `lastEntryId` and `lastError`. A refused token or vehicle pauses sending for six hours, and the charges wait. `app_refused` means Spritmonitor no longer accepts this adapter version; update the adapter. If Spritmonitor does not answer, the adapter retries every hour, and gives up a charge only after three server errors. The `checkNow` button asks BMW for new charges immediately; this costs one CarData call.

### 4. Authentication Process

1. Start the adapter
2. Check the logs for the OAuth2 authorization URL
3. Visit the URL and login with your BMW account
4. Authorize the application
5. The adapter will automatically continue after authorization

## Data Structure

Vehicle data is organized under `bmw.0.VIN.*` where `VIN` represents your Vehicle Identification Number:

### Main Folder Structure

- **`bmw.0.VIN.api.*`** - API Data (Periodic Updates)
  - Data fetched via BMW CarData REST API via .remote.
  - Uses API quota (50 calls per 24 hours)

- **`bmw.0.VIN.stream.*`** - Stream Data (Real-time MQTT)
  - Data received via real-time MQTT streaming or remote.fetchViaAPI
  - Instant updates when vehicle data changes
  - Includes all 244 configured data points

### Available API Endpoints (Configurable)

You can enable/disable these endpoints in adapter settings (BMW CarData API v1):

- `bmw.0.VIN.api.basicData.*` - Vehicle information, model, brand, series ✅ **(Default: Enabled)**
- `bmw.0.VIN.api.chargingHistory.*` - Charging sessions and history ✅ **(Default: Enabled)**
- `bmw.0.VIN.api.image.*` - Vehicle image for display purposes
- `bmw.0.VIN.api.locationBasedChargingSettings.*` - Location-specific charging preferences and settings
- `bmw.0.VIN.api.smartMaintenanceTyreDiagnosis.*` - Smart maintenance system tyre condition and diagnosis

### Metadata

- `bmw.0.VIN.lastStreamViaAPIUpdate` - Timestamp of last data update (API)
- `bmw.0.VIN.lastStreamUpdate` - Timestamp of last MQTT stream update

## Real-time Updates

The adapter receives real-time updates via MQTT streaming when:

- The car is not in sleep/standby
- Vehicle status changes (doors, windows, lights)
- Charging status updates
- Location changes during driving
- Climate control activation
- Service notifications

## Remote Commands

**Available Remote Controls:**

The BMW CarData API is read-only, so this adapter does not provide vehicle command functionality directly. To trigger commands such as climate control from ioBroker, see the [iOS Shortcuts workaround](#ios-shortcuts-workaround) below. For remote control capabilities, use:

**Official BMW Solutions:**

- **MyBMW Mobile App** - Full remote control functionality
- **BMW ConnectedDrive Portal** - Web-based vehicle management
- **BMW Alexa Skill** - Voice control integration with Amazon Alexa for commands like:
  - "Alexa, ask BMW to lock my car"
  - "Alexa, ask BMW to start climate control"
  - "Alexa, ask BMW to flash my lights"

**Remote Controls Available in This Adapter:**

- `fetchViaAPI` - Fetch latest telematic data via container API
- `basicData` - Refresh vehicle basic information (model, brand, series)
- `chargingHistory` - Fetch charging sessions from last 30 days
- `image` - Retrieve current vehicle image
- `locationBasedChargingSettings` - Get location-based charging preferences
- `smartMaintenanceTyreDiagnosis` - Fetch tyre diagnosis data

_Note: These are data retrieval commands only - no vehicle control commands are supported by the BMW CarData API._

### iOS Shortcuts workaround

You can use an iPhone with the My BMW app to trigger vehicle commands such as climate control from ioBroker. ioBroker sends an email or Telegram message to your iPhone, an automation in Apple's **Shortcuts** app matches it, and a BMW shortcut action starts climate control. The vehicle command is sent by the My BMW app; this does not add command support to the CarData API.

#### Prepare the iPhone

1. Open the **My BMW app**, go to your profile and set up or allow **"Siri und iOS-Steuerung"** (Siri and iOS controls).
2. Open **Shortcuts** ("Kurzbefehle") and create an automation. Depending on your iOS version, use **Automation > +**, or create a shortcut with **+**, select **Edit** ("Bearbeiten") and add an automation trigger under **When** ("Wenn"). If your version offers AI-generated shortcuts, you can also describe the automation and then check its trigger, filters and BMW action in the editor.
3. Add the My BMW action **"Klimaanlage starten"** or **"Climatize (Control Center)"** and select your vehicle if prompted. Use the BMW action itself, rather than an action that only opens the app. Run it once manually to grant any required permissions and verify that it works.
4. Enable the automation and configure it to run without confirmation: select **Run Immediately** or disable **"Vor dem Ausführen bestätigen"**, depending on the interface. If needed, allow the shortcut to run while the iPhone is locked in its privacy settings. For unattended operation, the selected BMW action must also run without an additional Face ID check or other confirmation.

#### Option 1: Email

1. Configure the receiving mailbox in **Apple Mail** on the iPhone. The email must actually arrive in that mailbox on the device.
2. Choose the **Email** trigger ("Wenn ich eine E-Mail erhalte"). Set both filters: **Sender** is the address used by ioBroker, and **Subject contains** `BMW Klima an`. Use a dedicated subject so unrelated emails do not trigger the command.
3. Use the BMW climate action and the automatic execution settings described above.
4. In ioBroker, send an email to that mailbox using your email adapter whenever your desired trigger occurs, for example a button press or a schedule. Use the configured sender and the subject `BMW Klima an`.

The example below shows the sender/subject filters, the enabled automation, confirmation disabled and the BMW climate action:

![iOS email automation with subject BMW Klima an and the BMW climate action](img/siri.png)

#### Option 2: Telegram

1. Configure your ioBroker Telegram adapter to send a message to the Telegram account on your iPhone. Make sure notifications for the receiving chat are enabled and reach the device.
2. In Shortcuts, choose the **Notification** trigger ("Mitteilung") and select **Telegram**: **"Wenn ich eine Mitteilung von Telegram erhalte"**. This option requires an iOS version that offers the notification trigger. If it is not available on your device, use the email option instead.
3. Filter the notification message so it matches your command text exactly, for example `BMW Klima an`. If needed, add an **If** ("Wenn") condition before the BMW action to compare the text. Only run the action when the text matches.
4. Add **"Klimaanlage starten"** or **"Climatize (Control Center)"** from My BMW and enable automatic execution as described above.
5. Have ioBroker send exactly `BMW Klima an` when your chosen trigger occurs. The incoming Telegram notification then triggers the BMW action.

SMS is another option if your ioBroker setup can send SMS: use the **Message** trigger with the expected sender and command text, then run the same BMW action.

Test the complete flow with the iPhone locked. The iPhone must be online and able to receive the email or notification; delivery delays also delay the vehicle command. Other commands can be set up in the same way if My BMW exposes a suitable shortcut action for your vehicle.

Apple documents the automation setup and permissions in the [Shortcuts User Guide](https://support.apple.com/guide/shortcuts/add-automations-apdfbdbd7123/ios). Menu names and available triggers can differ between iOS and My BMW app versions.

## Troubleshooting

### Authentication Issues (400 Bad Request)

If you encounter authentication errors:

1. Verify CarData API is activated for your Client ID
2. Ensure CarData Streaming is enabled
3. Check that all 244 data points are selected
4. Consider regenerating your Client ID

### No MQTT Data

If you're not receiving real-time updates:

1. Verify CarData Streaming is subscribed and active
2. Ensure all data descriptors (244 points) are selected
3. Check that your vehicle supports CarData streaming
4. Restart the adapter after descriptor configuration changes

### API Quota Exceeded

The adapter manages the 50 API calls per 24-hour limit automatically:

- **Disable unnecessary API endpoints** in adapter settings to reduce quota usage
- Increase update interval if you hit quota limits frequently
- MQTT streaming doesn't count against API quota and provides real-time data
- Each enabled API endpoint uses one quota call per update interval

### Missing Data in API Folder

If you're not seeing expected data in `VIN.api.*`:

1. Check if the corresponding endpoint is enabled in adapter settings
2. Verify you haven't exceeded API quota (check adapter logs)
3. Some endpoints may not be available for all vehicle types
4. Check adapter logs for specific endpoint errors (404, 403, etc.)

### Understanding Data Sources

- **`VIN.api.*`** - Updated periodically based on interval and enabled endpoints
- **`VIN.stream.*`** - Updated in real-time via MQTT when vehicle data changes
- **`VIN.lastUpdate`** - Timestamp of most recent data update (API or MQTT)
- **`VIN.lastStreamUpdate`** - Timestamp of most recent MQTT stream update

## Source

This adapter is available at: [https://github.com/TA2k/ioBroker.bmw](https://github.com/TA2k/ioBroker.bmw)

## Changelog

<!--
  Placeholder for the next version (at the beginning of the line):
  ### **WORK IN PROGRESS**
-->
### **WORK IN PROGRESS**

- (HombachC) create missing parent folders, channels and devices above the adapter objects (Admin health check "missingParents"), e.g. the intermediate levels of dotted BMW CarData telemetry keys and `<vin>.position`

### 5.1.1 (2026-12-26)

- (HombachC) updated adapter-core to 3.5.0
- (HombachC) updated dependencies
- (HombachC) run adapter tests on Ubuntu and Windows only (removed macOS from the GitHub Actions test matrix)
- (HombachC) skip expensive debug serialization when debug logging is disabled, add a 30 s HTTP timeout, prevent overlapping periodic telematic updates and cancel the reverse-geocode debounce timer via the adapter
- (HombachC) write telemetry states only when their value changes and subscribe only to the writable control states instead of all states
- (Sickboy78) fix MQTT streaming with mqtt 5.18.1: the subscription failed with "Invalid qos for topic resubscribe", so `info.mqttConnected` stayed false and no stream data arrived
- (HombachC) drop unused axios-retry and replace qs with URLSearchParams, load the optional ABRP and Spritmonitor modules only when enabled

### 5.1.0 (2026-12-10)

- (FundF) add optional Spritmonitor.de charging log: each finished charge from BMW's charging history becomes one entry in the owner's vehicle on Spritmonitor.de, fetched once after the unplug
- (HombachC) enable type checking and build step in CI; fail CI if the committed `build/` does not match a fresh build of `src/`
- (HombachC) migrate the adapter to TypeScript (sources in `src/`, compiled to `build/`); no functional changes
- (HombachC) split `src/main.ts` into modules under `src/lib/` (auth, CarData requests/quota, vehicles, telematic container, remote API, MQTT, reverse geocoding, ABRP states); no functional changes
- (HombachC) updated dependencies

### 5.0.7 (2026-12-04)

- (HombachC) enable automated npm releases via GitHub Actions with npm trusted publishing (provenance) and GitHub releases; align npm scripts (`test` incl. integration, `make`)
- (HombachC) add unit tests for token refresh, reverse-geocode debounce, telematic container fallback and charging history paging
- (HombachC) retry vehicle discovery and always schedule periodic telematic updates when the vehicle lookup fails at startup (e.g. DNS not ready after a host reboot); network errors without a server response no longer count against the daily API quota
- (HombachC) updated @iobroker/testing to 6.3.4
- (HombachC) add typings for the session, quota and map state to prepare a later TypeScript migration
- (HombachC) updated dependencies
- (HombachC) add @iobroker/types as a direct devDependency

### 5.0.6 (2026-11-18)

- (HombachC) report MQTT as connected only after a successful subscription acknowledgement
- (TA2k) add optional ABRP live telemetry using per-vehicle Generic tokens
- (TA2k) send charging state, DC charging state, and estimated electric range alongside SoC
- (TA2k) enforce the ABRP limit of two requests per second and API key across all vehicles and retries
- (TA2k) encrypt and protect ABRP credentials and expose sanitized delivery status states
- (TA2k) create ABRP diagnostics independently of BMW REST quota and log ABRP response errors without credentials
- (TA2k) stop further BMW CarData REST calls temporarily after the server reports quota error `CU-429` and preserve that cooldown across adapter restarts
- (TA2k) prevent BMW OAuth refresh tokens from appearing in debug logs
- (HombachC) updated iobroker/testing
- (HombachC) updated dependencies

### 5.0.5 (2026-10-26)

- (TA2k) container now includes non-streaming data keys again (e.g. charging level), so the adapter shows more values
- (TA2k) existing installations update to the new container automatically

### Old Changes see CHANGELOG OLD

## License

MIT License

Copyright (c) 2021-2026 TA2k <tombox2020@gmail.com>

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