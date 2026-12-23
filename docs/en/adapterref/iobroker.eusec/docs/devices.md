---
chapters: {"pages":{"en/adapterref/iobroker.eusec/README.md":{"title":{"en":"ioBroker.euSec"},"content":"en/adapterref/iobroker.eusec/README.md"},"en/adapterref/iobroker.eusec/docs/devices.md":{"title":{"en":"Supported devices"},"content":"en/adapterref/iobroker.eusec/docs/devices.md"},"en/adapterref/iobroker.eusec/docs/debugging.md":{"title":{"en":"Debugging"},"content":"en/adapterref/iobroker.eusec/docs/debugging.md"}}}
---
# Supported devices

The adapter talks to the devices through the [eufy-security-client](https://github.com/bropat/eufy-security-client)
library (version 4.1.1). Every device that library knows works with the adapter as well; see its
[list of supported devices](https://bropat.github.io/eufy-security-client/#/supported_devices).

That library is no longer developed. The devices below are missing from its list or do not work
with the library alone; the adapter corrects them itself.

| Device | What works | Known limits | Issue |
| --- | --- | --- | --- |
| eufyCam C31 (T817L) | Livestream, motion and person detection, light, alarm. The library does not know the camera; the adapter handles it like the SoloCam Spotlight 1080. | No pan and tilt yet. The camera shows battery states although it is mains powered. | [#156](https://github.com/iobroker-community-adapters/ioBroker.eusec/issues/156) |
| eufyCam C37 (T814X) | Not confirmed yet. The library does not know the camera; the adapter handles it like the eufyCam S4, which should give it livestream, motion, person and vehicle detection, light, pan and tilt and the battery states. | Settings are sent the way the library sends them to an S4 (detection types take the SoloCam S340 route). The camera gets the S4 state for a second lens (`dualCamWatchViewMode`), and `enabled` has no value, since the camera does not report it. Notification types, motion detection type and auto night vision have no state. | [#198](https://github.com/iobroker-community-adapters/ioBroker.eusec/issues/198) |
| Floodlight Cam E30 (T8426) | Livestream, preset positions, pan and tilt. The library sends the camera the commands of older floodlights; the adapter sends it those of the Floodlight Cam E340 (T8425) instead. | Talkback, calibration and the light and detection settings are not confirmed on a real camera yet. Available from 3.4.0. | |
| Video Doorbell E340 (T8214) | Event pictures. The picture shows both cameras one above the other (640x864); the library took the wrong width and cut it into stripes of shifted blocks. The adapter finds the real width, for portrait pictures as well. | A doorbell that is its own station, linked to a HomeBase 3, gets no HomeBase chime states (`chime_homebase`, `chime_homebase_ringtone_type`, `chime_homebase_ringtone_volume`): it refused or ignored them, and they never showed the settings of the HomeBase. Set the HomeBase chime in the eufy app. A doorbell behind a HomeBase keeps the states. | [#211](https://github.com/iobroker-community-adapters/ioBroker.eusec/issues/211), [#212](https://github.com/iobroker-community-adapters/ioBroker.eusec/issues/212) |
| Cameras on a HomeBase 3 (T8030), including models the library does not know such as the T8B00 | The HomeBase's own recording of a detection as an event clip in `clip_path`. The HomeBase 3 refuses the library's download request; the adapter sends the request the station accepts. A camera without a livestream in the adapter gets `clip_path` as well. | The recording arrives about 30 seconds to 3 minutes after the event. A camera without a livestream has no `record_clip`; on the others `record_clip` records from the livestream, because the HomeBase has no recording for a manual request. | [Forum](https://forum.iobroker.net/topic/85382) |
| HomeBase 2 (T8010) | The station reports the livestream status of channel 0 after every doorbell event, though no device uses that channel any more; the library logged "Station stop rtsp livestream error" each time. The adapter drops the status of a channel without device and says so once in the log. | | [#212](https://github.com/iobroker-community-adapters/ioBroker.eusec/issues/212) |

Your device is missing from both lists or does not work as described? Open an
[issue](https://github.com/iobroker-community-adapters/ioBroker.eusec/issues) with the model number
and a debug log of the adapter start (see [Debugging](/#/docs/adapterref/iobroker.eusec/docs/debugging.md)).