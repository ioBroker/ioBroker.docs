![Logo](admin/owfs.png)
# ioBroker OWFS Adapter

![Number of Installations](http://iobroker.live/badges/owfs-installed.svg)
![Number of Installations](http://iobroker.live/badges/owfs-stable.svg)
[![NPM version](http://img.shields.io/npm/v/iobroker.owfs.svg)](https://www.npmjs.com/package/iobroker.owfs)

![Test and Release](https://github.com/ioBroker/ioBroker.owfs/workflows/Test%20and%20Release/badge.svg)
[![Translation status](https://weblate.iobroker.net/widgets/adapters/-/owfs/svg-badge.svg)](https://weblate.iobroker.net/engage/adapters/?utm_source=widget)
[![Downloads](https://img.shields.io/npm/dm/iobroker.owfs.svg)](https://www.npmjs.com/package/iobroker.owfs)

**This adapter uses Sentry libraries to automatically report exceptions and code errors to the developers.** For more details and for information how to disable the error reporting see [Sentry-Plugin Documentation](https://github.com/ioBroker/plugin-sentry#plugin-sentry)! Sentry reporting is used starting with js-controller 3.0.

## *One wire file system* adapter for ioBroker.

Supported

This adapter uses the owfs library from https://www.npmjs.com/package/owjs and accordingly requires owfs server.

## Install OWFS Linux

`sudo apt-get install owfs`

Sometimes you need to write the following steps:
- To start the server to communicate over serial interface with 1wire sensors 

`owserver -d "/dev/ttyUSB0" --nozero`

`/dev/ttyUSB0` is the name of your serial device. Here was a USB stick used for that.

This command starts the 1wire server on local port 4304.

- To show the data from the local 1wire server in the file system, call the following command: 

`owfs -C -m /mnt/1wire --allow_other`

Before you must create the directory */mnt/1wire* with command `mkdir /mnt/1wire`

## Install OWFS windows
http://sourceforge.net/projects/owfs/

## Changelog
### 1.0.0 (2026-12-01)
- (@GermanBluefox) BREAKING: The adapter was refactored to TypeScript and the settings dialog to JsonConfig. Requires Node.js >= 22.19.0 and admin >= 7.6.17 now
- (@GermanBluefox) The list of the sensors can be sorted and filtered by name, ID and property (#26)
- (@GermanBluefox) Added Ukrainian translations
- (@GermanBluefox) Reading a file of the OWFS mount no longer blocks the process
- (@GermanBluefox) Fixed wrong value type (number instead of boolean) for PIO states on read/write errors and improved error logging (#161)
- (@GermanBluefox) Fixed: writing a value in local mode (OWFS mount) crashed the adapter (`fs.writeFile` with a number)
- (@GermanBluefox) Fixed: reading the addresses of another OWFS server in the configuration replaced the server used for polling
- (@GermanBluefox) Fixed: the first poll ran before the states were created (in local mode it wrote to `wires.undefined`)
- (@GermanBluefox) Fixed: the object of the state `alarm` was never created
- (@GermanBluefox) Fixed: a sensor name with characters that are not allowed in object IDs got a state that was never updated
- (@GermanBluefox) Fixed: a wire without a property crashed the adapter

### 0.7.4 (2026-11-30)
- (@GermanBluefox) Publish to npm with trusted publishing. Version 0.7.3 was not published, because the npm token was no longer valid. This version contains the changes of 0.7.1 to 0.7.3

### 0.7.3 (2026-11-30)
- (@GermanBluefox) Version 0.7.2 was not published either, because mocha 10 does not run on Node.js 26. This version contains the changes of 0.7.1 and 0.7.2 (mocha 12)

### 0.7.2 (2026-11-30)
- (@GermanBluefox) Version 0.7.1 was not published, because its integration tests failed with js-controller 8. This version contains its changes (`@iobroker/testing` 6.3.4)

### 0.7.1 (2026-11-30)
- (@GermanBluefox) The port of the owserver (`native.port`) is no longer listed by js-controller 8 as a port used by the instance (`common.declareUsedResources: false`)
- (ioBroker-Bot) Adapter requires js-controller >= 6.0.11 now.

## License

The MIT License (MIT)

Copyright (c) 2015-2026, bluefox <dogafox@gmail.com>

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