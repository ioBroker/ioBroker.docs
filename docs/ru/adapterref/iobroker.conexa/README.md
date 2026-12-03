---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.conexa/README.md
title: ioBroker.conexa
hash: m2njhv+g4Pv/xrR4kpDO5WDNjslvbjxoHmgWn4XDQak=
---
![Логотип](../../../en/adapterref/iobroker.conexa/admin/conexa.png)

![GitHub Actions: тестирование и релиз](https://github.com/ChristianPeymann/ioBroker.conexa/actions/workflows/test-and-release.yml/badge.svg)
![Версия GitHub](https://img.shields.io/github/package-json/v/ChristianPeymann/ioBroker.conexa)
![Лицензия](https://img.shields.io/github/license/ChristianPeymann/ioBroker.conexa)
![Тестирование и выпуск](https://github.com/ChristianPeymann/ioBroker.conexa/workflows/Test%20and%20Release/badge.svg)
![Ko-fi](https://img.shields.io/badge/Ko--fi-Buy%20me%20a%20coffee-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white)
![PayPal](https://img.shields.io/badge/PayPal-Donate-00457C?style=for-the-badge&logo=paypal&logoColor=white)

# ioBroker.conexa

## Поддержите проект ❤️

Если вам нравится этот адаптер, я буду благодарен за небольшое пожертвование!

_Прозрачность комиссий: PayPal.me взимает примерно 2,49% + 0,35 € с каждого пожертвования. Ko-fi не взимает комиссию платформы (применяются только стандартные комиссии за обработку платежей)._

## Адаптер conexa для ioBroker

Считывает показания счетчиков и тарифные профили (TAF) локально через интерфейс M2M HAN.

## Обзор & поддерживаемое оборудование

Этот адаптер считывает показания счетчиков и тарифные профили (TAF) со [шлюза умного счетчика Theben CONEXA 3.0](https://www.theben.de/de/conexa-3-0-9070900).

Он взаимодействует со шлюзом локально через интерфейс M2M HAN, используя HTTPS и XML. Облачный сервис не требуется.

## Предварительные требования

- Интерфейс M2M HAN должен быть активирован на шлюзе CONEXA 3.0.
- Хост ioBroker должен иметь возможность обращаться к шлюзу по сети, обычно через HTTPS-порт 443.
- Учетные данные пользователя M2M должны предоставляться оператором точки учета (Messstellenbetreiber).

## Конфигурация

Создайте или откройте экземпляр адаптера в ioBroker и настройте:

- **IP-адрес / имя хоста:** Сетевой адрес шлюза CONEXA 3.0.
- **Порт:** HTTPS-порт для подключения к шлюзу (обычно 443).
- **Имя пользователя:** Имя пользователя M2M.
- **Пароль:** Пароль M2M.
- **Интервал опроса:** Интервал в минутах между запросами к шлюзу.

## Структура объектов и состояния

Адаптер создает состояния в разделе `conexa.0`:

- `info.*`: Индикатор подключения и другая информация об адаптере.
- `gateway.*`: Состояние шлюза, структурированная таблица системного журнала в `logTableJson`, метка времени следующего опроса и отслеживание передачи данных оператору сети.
- `gateway.marketTransmissions.*`: Итоговые значения передачи события 16001, количество за сегодня, метка времени последней передачи и история в формате JSON.
- `usagePoints.*`: Динамически обнаруженные тарифные профили, такие как TAF-1, TAF-2 и TAF-7.
- Состояния TAF: необработанные значения, рассчитанные показания в Wh и kWh, потребление за последний интервал в `deltaWh`, средняя мощность в `averagePowerW`, а также метки времени получения.

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**

-->
### **WORK IN PROGRESS**

### 0.1.12 (2026-11-19)

- (ChristianPeymann) Removed old news entries from io-package.json

### 0.1.11 (2026-11-19)

- (ChristianPeymann) Prevented case-insensitive collisions between dynamic usage point IDs
- (ChristianPeymann) Updated existing dynamic object names with 11-language translations
- (ChristianPeymann) Added configurable polling interval and translated its label
- (ChristianPeymann) Translated remaining error messages and removed unused template configuration

### 0.1.10 (2026-11-18)

- (ChristianPeymann) Translated all log messages to English
- (ChristianPeymann) Added full 11-language i18n support for dynamic objects
- (ChristianPeymann) Improved documentation and separated developer manual into DEVELOPMENT.md
- (ChristianPeymann) Updated package description to English

### 0.1.9 (2026-10-26)

- (ChristianPeymann) Adjusted minimum Node.js version to 22

### 0.1.8 (2026-10-26)

- (ChristianPeymann) Fixed state roles and added missing translations for object definitions

## License

MIT License

Copyright (c) 2026 Christian Peymann <christian.peymann@ewe.net>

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