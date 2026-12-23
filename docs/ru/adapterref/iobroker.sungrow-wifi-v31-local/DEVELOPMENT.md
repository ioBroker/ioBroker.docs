---
chapters: {"pages":{"en/adapterref/iobroker.sungrow-wifi-v31-local/README.md":{"title":{"en":"ioBroker.sungrow-wifi-v31-local"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/README.md"},"en/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md"},"en/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md":{"title":{"en":"Notes for further development"},"content":"en/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.sungrow-wifi-v31-local/DEVELOPMENT.md
title: Разработка
hash: 6gtYOJiUXknkwsP5bkyAz3D5/jTeWNTPqN3iFv/CRkk=
---
# Разработка

Заметки для участников. Документация для пользователей: [README.md](/#/adapters/sungrow-wifi-v31-local) (на английском) и [docs/de/README.md](https://github.com/Exc3pt10n/ioBroker.sungrow-wifi-v31-local/blob/main/docs/de/README.md) (на немецком).

## Установка и проверки

```bash
npm ci
npm run lint
npm test                   # unit and package tests
npm run test:integration   # adapter in a real js-controller test instance with a simulated WiFi dongle
```

## Быстрый тест без ioBroker

`tools/test-dongle.js` считывает регистры один раз и выводит их на экран:

```bash
node tools/test-dongle.js <dongle IP> [slave ID] [auto|on|off]
```

## Структура проекта

```
main.js                  adapter life cycle, poll loop, states
lib/sungrowModbus.js     Modbus TCP client incl. Sungrow key handshake and AES-128-ECB framing
lib/registers.js         register table, work state texts, decoding (U16/S16/U32/S32, low word first)
test/mockDongle.js       simulated WiFi dongle (plain and encrypted) for unit and integration tests
tools/test-dongle.js     command line check of a real dongle
admin/jsonConfig.json    instance settings (translated into all ioBroker languages)
```

## Протокол

Новые версии прошивки донгла оборачивают Modbus TCP в AES-128-ECB. Сеансовый ключ запрашивается незашифрованным
рукопожатием (`GET_KEY`) и складывается по XOR с фиксированным ключом. Если донгл отвечает ключом, состоящим из одних нулей или из одних 0xFF, он работает на обычном Modbus TCP.
Реализация следует за библиотекой сообщества
[SungrowModbusTcpClient](https://github.com/rpvelloso/Sungrow-Modbus).

## Релизы

Версионирование, журнал изменений и процесс выпуска описаны в [CLAUDE.md](/#/docs/adapterref/iobroker.sungrow-wifi-v31-local/CLAUDE.md). Релизы (тег, GitHub-релиз
с `.tgz`, пакет npm) создаются только workflow `.github/workflows/test-and-release.yml` после слияния в `main`.