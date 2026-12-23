---
chapters: {"pages":{"en/adapterref/iobroker.philips-air-cloud/README.md":{"title":{"en":"ioBroker.philips-air-cloud"},"content":"en/adapterref/iobroker.philips-air-cloud/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md":{"title":{"en":"Philips Cloud connection"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/cloud.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md":{"title":{"en":"Philips device connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md":{"title":{"en":"Philips/Versuni CX3550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx3550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md":{"title":{"en":"Philips/Versuni CX7550/01 - local CoAP"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/devices/cx7550.md"},"en/adapterref/iobroker.philips-air-cloud/docs/README.md":{"title":{"en":"Documentation"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/README.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md":{"title":{"en":"Home.ID / OneID authentication reconstruction"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md":{"title":{"en":"Philips DA IoT cloud connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md":{"title":{"en":"Shared DA/NCP device profiles"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md":{"title":{"en":"Legacy CDP / CDP2 LAN connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/legacy-http.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md":{"title":{"en":"Gaoda / MXCHIP cloud MQTT and local routing"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/gaoda-mqtt.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md":{"title":{"en":"DA IoT REST API and device identity"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-rest.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md":{"title":{"en":"AC0651 application schema"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/ac0651-control.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md":{"title":{"en":"Espressif provisioning wire reference"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/espressif-provisioning.md"},"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md":{"title":{"en":"Local onboarding connections"},"content":"en/adapterref/iobroker.philips-air-cloud/docs/protocols/device-provisioning.md"}}}
---
# Philips Cloud connection

Philips Cloud is an additional connection for devices already paired with the
Philips Air+ app. It needs an Internet connection and the manufacturer's
services. HTTP and CoAP remain local connections with their existing settings.
Cloud support is experimental. It currently targets the DA/NCP platform, not every Philips product
or every account platform described in the protocol inventory.

## Sign in and connect account devices

Sign in as an ioBroker user in the `administrator` group (including the built-in
`admin` user). Cloud login requires **js-controller >= 7.2.5** and **Admin >= 8.1.0**.
The settings check the controller on the adapter host and the Admin instance
used to open the settings, and show their versions if an update is needed.
These requirements apply to Cloud login; local HTTP/CoAP updates remain available.

1. Select **Philips Cloud**, enter the account's two-letter country code (empty
   by default), save the settings and start the instance. The country is used
   for Cloud routing, for example `DE`, `AT`, `CH`, `GB` or `US`.
2. Open the settings as an administrator, enter your Cloud account email and select
   **Send verification code**. This sends an email through Philips/Home.ID.
3. Enter the six-digit code from that email and select **Confirm verification
   code**. No account password is required. A rejected code can be corrected;
   after ten minutes or an instance restart, request a new code.
4. After successful login, the controller restarts the instance and settings
   reload automatically. If the restart interrupts the response, wait for the
   instance and refresh the browser before saving settings again.
5. All account devices are discovered automatically. No device selection,
   local device address or device ID is required.

Complete any pending account registration or consent in the Philips app first.
Accounts that can sign in only through a social provider are not supported.
Requesting a new code replaces the previous attempt.

The settings show the saved sign-in status and access-token expiry. Tokens renew
automatically without restarting the adapter. If renewal is rejected, sign in
again. Refresh the settings to update the displayed status.

`info.cloudTokenExpiresAt` exposes the access-token expiry as a Unix timestamp
in milliseconds for scripts and visualizations. Zero means no saved token is
available at startup. This is not the end of the account session: the access
token renews automatically when needed.

Before the MQTT session's access token expires, the adapter obtains current
credentials and reconnects the device session. This causes a brief connection
interruption without restarting the adapter. Planned renewals are logged at
debug level. The connection indicator still changes immediately on disconnect.

## Multiple devices and local connections

One Cloud instance discovers all devices in the signed-in account at startup.
Each device has a separate `devices.<deviceId>` object tree with its own
`control`, `status`, `device`, `filter`, `unknownStates` and `info` channels. Unsupported
characters in device IDs are encoded for safe, stable object IDs. Controls
always target the corresponding device. `devices.<deviceId>.info.connection`
shows that device's connection. Its sibling `info.unreachable` is the inverse.
The instance's `info.connection` is true while
at least one device is connected. To detect any individual device outage,
monitor each device’s connection state. Restart the instance to discover newly paired
devices. Previously created objects are retained.

HTTP and CoAP connect one configured local device per instance. Use another
instance for each additional local device. Switching protocols retains existing
objects and user customizations.

## Available readings and controls

Cloud profiles are selected automatically. See the
[supported-device list](/#/adapters/philips-air-cloud#philips-cloud-air-account) for available
profiles and hardware compatibility.

Readings and controls appear as the device reports its capabilities. Available
controls depend on the model and firmware. Unknown properties are exposed
read-only under `unknownStates`.

`control.power` switches the device on or off. `device.platform` identifies its
platform; `status.statusBits` exposes its numeric status field for diagnostics.
`control.standbyMonitor` retains its existing path but is read-only until a
hardware write has been verified. Reporting a 0/1 value does not prove write support.
Control values are updated from device reports. A sent command does not by
itself confirm that the device applied it.

## Mapping evidence

Cloud mappings follow the inspected HomeCare app’s model-specific readers and
writers. They are not inferred from identical register names in local CoAP
profiles. `status.statusBits` is an app-derived diagnostic field; individual bits
are not decoded. App code establishes the filter total/remaining pairs, but not
their units. Automated tests use synthetic reports and do not establish physical
command effects. In particular, no hardware write to `D03134` has been verified.

## Filters and maintenance

Cleaning/replacement counters and percentages use the observed filter port.
The mappings follow the inspected app’s filter readers, not the local transport
profiles. Counter units have not been established, so the Cloud mapping does not label
them as hours. Zero totals, unavailable sentinels and invalid pairs do not
produce a percentage.

Reset buttons appear only after a valid corresponding filter counter pair is
observed. Write unacknowledged boolean `true` to `devices.<deviceId>.control.resetPreFilter` or
`devices.<deviceId>.control.resetHepaFilter` only after carrying out the appropriate maintenance.
The adapter reads the current counters before resetting and requests them again
afterwards. Check the reported counters to confirm the result. Resetting changes
device maintenance counters; an ioBroker configuration backup cannot undo it.

## Connection problems

Failed device connections and failed startup device discovery are retried
automatically with increasing delays, capped at five minutes. Each device logs short
MQTT outages at debug level. After 60 seconds offline it warns once, then logs
recovery at info level when the MQTT subscription succeeds. Startup discovery
still warns on the first five failures.

After connecting, the adapter retries failed initial reads once after five
seconds and groups any remaining failures into one warning per device.
Invalid credentials may still require signing in again. A command
with an unknown outcome is not retried automatically.

If saved credentials cannot be loaded, sign in again in the instance settings.
Keep ioBroker backups so credentials and configuration can be restored together.

Developer details: [authentication and token storage](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/account-authentication.md#adapter-credential-persistence),
[MQTT](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/da-iot-mqtt.md) and [device profiles](/#/docs/adapterref/iobroker.philips-air-cloud/docs/protocols/cloud-device-profiles.md).