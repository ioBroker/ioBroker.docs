---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.waipu/README.md
title: ioBroker.waipu
hash: 3fzgcasTGptzZZpOLQC3Qp+3NO8G0vNYmf2kH+FomiQ=
---
# ioBroker.waipu

**Немецкий:** [README.de.md](README.de.md)

Интегрирует **waipu.tv** в ioBroker: список каналов, EPG (телепрограмма), текущие передачи и облачные записи (DVR) - напрямую как объекты данных ioBroker.

> **Примечание:** Этот адаптер не авторизован компанией waipu.tv. Он использует неофициальный API, конечные точки которого могут измениться в любой момент.

**Производитель / сервис:** <https://www.waipu.tv>

## Происхождение

Знания об API основаны на проекте с открытым исходным кодом **ha-waipu** (интеграция для Home Assistant от GB-1972). Этот адаптер представляет собой новую, независимую реализацию для ioBroker - со своей структурой, обработкой ошибок и управлением состояниями. Спасибо за основу ha-waipu! 🙏

## Функции

- **Список каналов:** все каналы, входящие в вашу подписку, в виде объектов данных
- **EPG:** текущая и следующая передача для каждого канала, а также окно EPG-JSON (30 мин назад / 2 ч вперед)
- **Облачные записи (DVR):** список, количество и подробности ваших записей waipu.tv
- **Статус подключения:** `info.connection` отображает состояние входа/подключения
- **Автоматическое обновление токена:** сессия поддерживается через refresh token; токены хранятся в зашифрованном виде

## Требования

- ioBroker с js-controller >= 3.3.0
- Действительная **учетная запись waipu.tv** (подписка - каналы, EPG и DVR зависят от вашего тарифа)

## Установка

1. Откройте ioBroker → **Адаптеры** → установите адаптер (из npm или из архива)
2. Добавьте экземпляр (например, `waipu.0`)
3. Введите ваши **e-mail waipu.tv** и **пароль** в настройках экземпляра
4. Выберите интервал обновления (по умолчанию: 15 минут) и сохраните - адаптер выполнит вход и заполнит объекты данных

## Конфигурация

| Поле                                     | Описание                                                             |
| ---------------------------------------- | -------------------------------------------------------------------- |
| **E-mail waipu.tv**                      | E-mail вашей учетной записи waipu.tv                                 |
| **Пароль waipu.tv**                      | Пароль вашей учетной записи waipu.tv (хранится в зашифрованном виде) |
| **Интервал обновления (минуты)**         | 5-1440, по умолчанию 15                                              |
| Device ID / Access Token / Refresh Token | Заполняется адаптером автоматически при входе (только для чтения)    |

## Точки данных

| Состояние           | Тип        | Описание                                                                                    |
| ------------------- | ---------- | ------------------------------------------------------------------------------------------- |
| `info.connection`   | логический | Подключение к waipu.tv активно                                                              |
| `channels.<id>.*`   | различный  | Название канала, логотип, EPG JSON, `currentProgram`, `nextProgram`, время начала/окончания |
| `recordings.list`   | JSON       | Все облачные записи (JSON)                                                                  |
| `recordings.count`  | число      | Количество записей                                                                          |
| `recordings.<id>.*` | различный  | Название, статус, канал, время начала, продолжительность каждой записи                      |

## Поиск неисправностей

- ** `info.connection = false` + ошибки входа в журнале:** проверьте учетные данные, затем перезапустите экземпляр
- **Нет каналов / нет EPG:** проверьте ваш тариф (некоторые каналы заблокированы) и журнал на предмет изменений API
- **Изменения API:** поскольку API неофициальный, конечные точки могут измениться в любой момент - обновление адаптера обычно это исправляет

## Отказ от ответственности

- Неофициальный API, не поддерживается waipu.tv
- Используйте на свой страх и риск, предназначено для личного использования; пожалуйста, соблюдайте условия использования waipu.tv
- Ответственность за ущерб или сбои не несется

## Changelog
### 0.1.38
- Object dump i18n completed (all recommended languages)
- CI: skip re-publish on existing npm version; id-token:write for npm trusted publishing (provenance)

### 0.1.37
- Review fixes for official latest repo: English log messages, i18n object names (en/de), `common.custom` check before deleting stale recording objects, code-level `updateInterval` bounds (5–1440 min), removed invalid `role` on channel objects

### 0.1.36
- Release alignment and checker fixes.

### 0.1.35
- Compact mode disabled: fixes connection issues during first login after adapter start.

### 0.1.34
- Compact mode enabled (S1039); .vscode settings committed (S4036).
### 0.1.28
- Checker fixes: full news translations, changelog link, token-free trusted publishing.
### 0.1.27
- Publish switched back to the proven npm token flow.
### 0.1.25
- npm publish via environment pinning (release).
### 0.1.24
- Trusted publishing fully configured; publish now with environment pinning.
### 0.1.23
- OIDC login verified; publish attempt after npm configuration.
### 0.1.22
- Trusted publishing configured at npm.
### 0.1.21
- Repository URL pinned to final location.
### 0.1.20
- News window trimmed to 7 entries.
### 0.1.19
- Re-check triggered from CI.
### 0.1.15
- Changelog 0.1.10 completed; 0.1.11 removed (never on npm).
### 0.1.14
- News trimmed to exactly 7.
### 0.1.13
- Changelog 0.1.9 added.
### 0.1.12
- Changelog 0.1.11 completed.
### 0.1.11
- README changelog completed.
### 0.1.10
- News entries aligned to published npm versions.
### 0.1.9
- Re-check triggered from CI.
### 0.1.5
- npm provenance activated.
### 0.1.4
- Release v0.1.3 removed (never released); versions cleaned up.
### 0.1.2
- Release-Automation enabled.
### 0.1.0
- First public version: channels, EPG, recordings.

Older entries: CHANGELOG_OLD.md

## License

MIT — full text: [LICENSE](LICENSE).

Copyright (c) 2026 Thorhammer1967 <junk-alles@t-online.de>