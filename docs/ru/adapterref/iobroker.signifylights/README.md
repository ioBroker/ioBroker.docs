---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.signifylights/README.md
title: ioBroker.signifylights
hash: BLD36+xffcAa7/aAxFzGX6SvyBx1hI5g1Mo2nQ4JAfk=
---
![Логотип](../../../en/adapterref/iobroker.signifylights/admin/signifylights.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.signifylights.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.signifylights.svg)
![Количество установок](https://iobroker.live/badges/signifylights-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/signifylights-stable.svg)
![NPM](https://nodei.co/npm/iobroker.signifylights.png?downloads=true)
![Тестирование и выпуск](https://github.com/disaster123/ioBroker.signifylights/workflows/Test%20and%20Release/badge.svg)

# ioBroker.signifylights

## Адаптер signifylights для ioBroker

Адаптер Signify Lights подходит для всех типов беспроводных светильников Signify WLAN, таких как WIZ, Philips WLAN и многих других...

Вопросы и обсуждения здесь: <https://forum.iobroker.net/topic/69656/test-adapter-signifylights>

### ОТКАЗ ОТ ОТВЕТСТВЕННОСТИ

Данный проект НЕ связан, не финансируется и никоим образом не ассоциируется с WIZ, Signify или Philips. Все названия брендов и продуктов являются товарными знаками или зарегистрированными товарными знаками соответствующих владельцев. Упоминание компании или продукта не подразумевает одобрения или рекомендации этой компании или продукта в ущерб другим.

## Диагностика UDP-ответов

Отказы устройств (включая Invalid params `-32602`, Security error `-32605` и
`success: false`) останавливают повторные попытки только для сопоставленного запроса и не переводят лампу
в состояние offline и не подтверждают запрошенную запись. В логах указываются IP-адрес и порт источника,
известный метод, код ошибки и стандартное описание ошибки. Произвольные сообщения об ошибках устройства
и полезная нагрузка опускаются, так как они могут содержать учетные данные. Ошибки безопасности
требуют отдельного расследования; поддержка аутентификации/HMAC в это изменение не входит.

Ответы без ID, как правило, требуют уникального ожидающего запроса с тем же
IP-адресом источника, портом и методом. Неоднозначные параллельные запросы сохраняются и (за исключением
снимков getPilot) не могут сопоставляться по отсутствию ID, пока не покинут очередь.
Явные ID имеют приоритет; устаревший ID запроса getPilot `0` остается
подстановочным значением только тогда, когда ни один точный ID не совпадает. Любые другие несовпадения явных ID
никогда не завершают запрос.

Успешный снимок getPilot может удовлетворить все эквивалентные ожидающие опросы с ID `0`
и обновляет состояния чтения однократно. Снимок без ID оставляет ожидающими любые опросы с ненулевым ID,
если присутствуют подстановочные опросы. Отказы по-прежнему требуют уникального совпадения.
Последовательные запросы без ID и частый опрос не имеют задержки, в том числе после отказов или исчерпания
повторных попыток. Задержанные или дублированные UDP-ответы без ID нельзя отличить от свежих ответов на более
поздний запрос с идентичными метаданными; это неустранимое ограничение действует и после повторных попыток,
и после перезапуска адаптера.

Трафик с ожидаемого IP-адреса и порта источника подтверждает доступность конечной точки для ожидающих
запросов к этой конечной точке, отдельно от отслеживания получения для конкретного метода. Ответ на один метод
не означает корреляции с несвязанными методами, однако исчерпание их попыток не переведет устройство в offline,
если трафик был получен. Некорректный трафик также является признаком доступности, а не успешным ответом.
Неожиданные порты источника игнорируются без обновления данных о доступности (порты протокола 38899/38900
и явно ожидающие адресаты принимаются). Полное молчание сохраняет существующее поведение повторных попыток
и перехода в offline.

## Changelog
### 1.0.2 (2026-09-13)
- (disaster123) Hue changes now preserve the current saturation and brightness.
- (disaster123) Corrected configuration defaults and improved handling of missing device states.
- (disaster123) Replaced the UUID dependency with Node.js built-in UUID generation.
- (disaster123) Updated development tools and made type checks and regression tests mandatory in CI.

### 1.0.1 (2026-09-12)
- (iobroker-bot) Adapter requires node.js >= 22 now.
- (iobroker-bot) Adapter requires js-controller >= 6.0.11 now.

### 1.0.0 (2025-04-27)
* signifylights is now stable
* replaced the old device specific code with generic code
  to automatically support new devices without the need to get added

### 0.4.5 (2025-04-21)
* fix minimum deps

### 0.4.4 (2025-04-21)
* fix minimum deps

## License
MIT License

Copyright (c) 2025-2026 disaster123 <stefan-iobroker@prie.be>

originally developed by Copyright (c) 2022 nxtstep <privat@konzeptplus.net>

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