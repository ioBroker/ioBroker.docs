---
chapters: {"pages":{"en/adapterref/iobroker.bambulab/README.md":{"title":{"en":"ioBroker.bambulab"},"content":"en/adapterref/iobroker.bambulab/README.md"},"en/adapterref/iobroker.bambulab/docs/CLOUD.md":{"title":{"en":"Cloud-Verbindung (Fork / geplanter Upstream)"},"content":"en/adapterref/iobroker.bambulab/docs/CLOUD.md"},"en/adapterref/iobroker.bambulab/DEV.md":{"title":{"en":"Entwicklung (Fork Cloud)"},"content":"en/adapterref/iobroker.bambulab/DEV.md"},"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md":{"title":{"en":"Nachricht an Maintainer (Issue #186) – zum Kopieren"},"content":"en/adapterref/iobroker.bambulab/MAINTAINER_HANDOFF.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.bambulab/docs/CLOUD.md
title: Облачное подключение (форк / запланированный upstream)
hash: kOry4YotOs8cn4re/TOSEfxv711kvrH9h+NIt8JjWRw=
---
# Облачное подключение (форк / запланированный upstream)

> **По умолчанию остается LAN.** Облако необязательно и не заменяет ни Bambu Studio, ни LAN Access Code для полного управления.

## Настройка

1. Admin: **Режим подключения** → **Облако (MQTT через аккаунт Bambu)**
2. Укажите **серийный номер** и **модель принтера** (например, H2D-Series)
3. **Регион облака:** Global (EU/US) - протестировано; **China** можно только выбрать, **не протестировано**
4. Вход:
   - **Код из e-mail** (рекомендуется для аккаунтов Google/OAuth): запустить экземпляр → получить код по почте → поле **Cloud: код подтверждения по e-mail** → сохранить → перезапустить один раз
   - **E-Mail + пароль Bambu:** пароль приложения, а не пароль Google
5. Успех в логе: `Printer connected`, токен в ** `iobroker-data/<instanz>/cloud-credentials.json` **

## Токен и безопасность

- Срок действия JWT обычно **\~360 дней**; адаптер **не обновляет токен автоматически** (поведение API Bambu неясно).
- За **\~14 дней до истечения** в логе появляется **предупреждение**; после этого: очистить токен и войти заново.
- Пароль используется только для входа; постоянно сохраняется токен (файл + необязательное поле в Admin).

## 2FA

- **Вход с двухфакторной аутентификацией в приложении Bambu не поддерживается.**
- Сообщение об ошибке в логе и обходной путь: **вход по коду из e-mail** или **временно отключить** 2FA в приложении и использовать вход по паролю.

## Что умеет Облако (H2D, по результатам тестов)

| Берейх                                                   | Облако                                                                                            |
| -------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Статус, температуры, AMS, HMS, Airduct (чтение)          | джа                                                                                               |
| LED камеры (`control.lightChamber`)                      | джа                                                                                               |
| Состояние H2D «Logo» (левая полоса камеры)               | джа                                                                                               |
| Рабочий свет (`lightWorkHead`)                           | Облако часто ненадежно; **LAN + режим разработчика: работает** (тест H2D)                         |
| Вентилятор камеры (`big_fan2_speed`)                     | Облако блокирует; **LAN: работает** (включая Airduct/заслонку)                                    |
| Вентилятор Heatbreak (`heatbreak_fan_speed`)             | на H2D **нет команды MQTT** (адаптер, как в HA)                                                   |
| Вентиляторы, целевая температура, пользовательский G-код | на H2D часто **заблокировано** → `info.cloudPrintControlBlocked`                                  |
| Пауза / Стоп / Продолжить                                | **Пауза на H2D протестирована: `failed` ** (2026-11-02); Stop/Resume через Облако не рекомендуются |

Справка: [Home Assistant Bambu Lab #1330](https://github.com/greghesp/ha-bambulab/issues/1330) (политика удаленной печати).

## Полное управление

**Режим LAN на принтере** + Admin **LAN** + IP-адрес принтера + **LAN Access Code** ([Bambu Wiki - Сеть](https://wiki.bambulab.com/en/general/printer-network-ports)).

## Общее время печати (H2D)

На устройстве: Настройки → Информация об устройстве. В ioBroker (MQTT, протестировано через Облако):

- ** `bambulab.0.<serial>.printer.print_time` ** - значение в **часах** (техническое имя MQTT `print_time`, **не** время работы текущего задания)

После обновления экземпляра до `state_attr` состояние в интерфейсе называется «Total usage hours (device)».

## Штаты

- ** `info.cloudPrintControlBlocked` ** - `true`, если прошивка `print.*` отклоняет управление через Облако; затронутые состояния **control** (включая Pause/Stop/Resume на H2D) тогда становятся **read-only**.
- ** `info.mqttPrintFun` ** - сырой флаг из MQTT (hex).
- ** `control.cloudRequestEmailCode` ** - кнопка: запросить новый код по e-mail.

Дополнительные заметки для разработчиков: [`DEV.md`](/#/docs/adapterref/iobroker.bambulab/DEV.md) в корне репозитория.