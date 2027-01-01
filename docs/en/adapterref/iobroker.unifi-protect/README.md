![Logo](admin/unifi-protect.png)
# ioBroker.unifi-protect

[![NPM version](http://img.shields.io/npm/v/iobroker.unifi-protect.svg)](https://www.npmjs.com/package/iobroker.unifi-protect)
[![Downloads](https://img.shields.io/npm/dm/iobroker.unifi-protect.svg)](https://www.npmjs.com/package/iobroker.unifi-protect)
![Number of Installations (latest)](http://iobroker.live/badges/unifi-protect-installed.svg)
![Number of Installations (stable)](http://iobroker.live/badges/unifi-protect-stable.svg)
[![Dependency Status](https://img.shields.io/david/iobroker-community-adapters/iobroker.unifi-protect.svg)](https://david-dm.org/peterbaumert/iobroker.unifi-protect)
[![Known Vulnerabilities](https://snyk.io/test/github/peterbaumert/ioBroker.unifi-protect/badge.svg)](https://snyk.io/test/github/peterbaumert/ioBroker.unifi-protect)

[![NPM](https://nodei.co/npm/iobroker.unifi-protect.png?downloads=true)](https://nodei.co/npm/iobroker.unifi-protect/)

## unifi-protect adapter for ioBroker

Connects to Unifi Protect Controller and pulls all Data from added Cameras.

Standard Ports if not changed by yourself:
 - Cloud Key Plus Gen2: 7443
 - UDM Pro: 443

## Stored images
The images of the last motion and the manual snapshots are stored in the storage of the instance. You find them in the tab "Files" of the admin and, with the web adapter, under `/unifi-protect.0/...`. They are not part of the ioBroker backup.

If vis (not vis-2) is installed, the adapter additionally stores the images in `vis.0` under `/vis.0/unifi-protect/...`, so existing views and scripts continue to work.

The states `lastMotionEvent.thumbnailUrl`, `lastMotionEvent.snapshotUrl` and `manualSnapshotUrl` of a camera contain the matching URL. Manual snapshots are never deleted automatically.

## Examples for getThumbnail and getSnapshot

```
// Settings
const path = '/opt/iobroker/tmp/temp.jpg';
const threshold = 50;

// Send to Telegram ( or what you prefer )
function sendImage(path) {
    sendTo('telegram.0', path);
}

//Trigger Script
on({ id: 'unifi-protect.0.motions.lastMotion.thumbnail', change: "ne" }, function () {
    const thumb = getState('unifi-protect.0.motions.lastMotion.thumbnail'/*thumbnail*/).val;
    const end = getState('unifi-protect.0.motions.lastMotion.end'/*thumbnail*/).val;
    const cameraid = getState('unifi-protect.0.motions.lastMotion.camera'/*thumbnail*/).val;
    const score = getState('unifi-protect.0.motions.lastMotion.score'/*thumbnail*/).val;
    if (score < threshold) { return; }
    // if Event has ended send the Thumbnail otherwise get current Snapshot
    if (end != null) {
        sendTo('unifi-protect.0', 'getThumbnail', { "thumbnail": thumb, "path": path }, function (res) {
            sendImage(path);
        });
    } else {
        sendTo('unifi-protect.0', 'getSnapshot', { "cameraid": cameraid, "path": path }, function (res) {
            sendImage(path);
        });
    }
});
```

```
sendTo('unifi-protect.0', 'getSnapshot', { "cameraid": "5e4a861c01d12503870003f9", "path": path }, function (res) {
    sendImage(path);
});
```
## Credits
This adapter would not have been possible without the great work of Peter Baumert <ioBroker.unifi-protect@outlook.com> who implemented the inital release of this adapter.

## Changelog

<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 2.3.0 (2026-12-27)
* (GermanBluefox) The adapter was ported to TypeScript and split into modules. Objects, states and settings stay the same
* (GermanBluefox) If the controller is not reachable at the start of the adapter, the objects and the realtime connection are created as soon as it is reachable
* (GermanBluefox) The objects of new cameras are created without a restart of the adapter
* (GermanBluefox) Settings of the cameras that were read from the controller are no longer sent back to it. Changed settings must be written with `ack = false` and are acknowledged when the controller has accepted them

### 2.2.0 (2026-12-27)
* (GermanBluefox) The images are stored in the instance's own storage, so vis is not required anymore. If vis is installed, they are still stored in `vis.0` too, and the URLs stay the same

### 2.1.2 (2026-12-26)
* (GermanBluefox) `isMotionDetected` of the cameras is updated immediately by the realtime events and not only by polling
* (GermanBluefox) Wrong types of states created by older versions are corrected at the start, so the message "has to be stringified" no longer appears

### 2.1.1 (2026-12-26)
* (GermanBluefox) The realtime connection uses the configured port now. Before, it always used port 443

### 2.1.0 (2026-12-26)
* (GermanBluefox) The configuration dialog was migrated to jsonConfig. All settings are kept
* (GermanBluefox) Show a hint if the image of the last motion cannot be downloaded, because its state is not selected
* (GermanBluefox) New instances create the states of the last motion event again. The default selection used old names

## Code Usage
The code in [protect_api](https://github.com/iobroker-community-adapters/ioBroker.unifi-protect/blob/master/src/protect_api) is mostly copied from [hjdhjd's homebridge-unifi-protect](https://github.com/hjdhjd/homebridge-unifi-protect).
Thank you very much for providing this code. His codes license you can find [here](https://github.com/hjdhjd/homebridge-unifi-protect/blob/master/LICENSE.md).

## License
MIT License

Copyright (c) 2024-2026 iobroker-community-adapters <iobroker-community-adapters@gmx.de>  
Copyright (c) 2020-2022 Peter Baumert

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