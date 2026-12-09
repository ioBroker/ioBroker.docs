![Logo](admin/mysensors.png)
# ioBroker.mysensors

![Number of Installations](http://iobroker.live/badges/mysensors-installed.svg) ![Number of Installations](http://iobroker.live/badges/mysensors-stable.svg) [![NPM version](http://img.shields.io/npm/v/iobroker.mysensors.svg)](https://www.npmjs.com/package/iobroker.mysensors)
[![Downloads](https://img.shields.io/npm/dm/iobroker.mysensors.svg)](https://www.npmjs.com/package/iobroker.mysensors)
[![Tests](https://travis-ci.org/ioBroker/ioBroker.mysensors.svg?branch=master)](https://travis-ci.org/ioBroker/ioBroker.mysensors)

[![NPM](https://nodei.co/npm/iobroker.mysensors.png?downloads=true)](https://nodei.co/npm/iobroker.mysensors/)

This adapter communicates with [mysensors](http://www.mysensors.org) serial or ethernet gateway (TCP or UDP).
If ethernet gateway selected in this case ioBroker is server, that expects connections.

## TCP Client
This option works only together with TCP&lt;=&gt;Serial bridge, like [esp-link](https://github.com/jeelabs/esp-link).

## Pre requires
To use serial port on Windows it is VS required to build the binary.
To use serial port on linux it is build-essential and python2.7 required. To install them just write:

```
sudo apt-get update
sudo apt-get install build-essential
sudo apt-get install python2.7
```

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->

## Changelog
### 3.1.0 (2026-12-05)
- (ioBroker-Bot) Adapter requires js-controller >= 6.0.11 now.
- (@GermanBluefox) The used server port or serial port is reported to js-controller 8, which warns when a port is used twice. In the TCP client mode, the port of the gateway is no longer listed as used

### 3.0.0 (2022-03-21)
* (bluefox) Updated serialport package

### 2.0.3 (2021-11-10)
* (sergeyksv) Added the support of deep sleep

### 2.0.1 (2020-06-01)
* (jangatzke) compare integer values

### 2.0.0 (2019-05-15)
* (Apollon77) Support for nodejs 12 added, nodejs 4 is no longer supported!