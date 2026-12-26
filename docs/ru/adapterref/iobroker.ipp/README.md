---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ipp/README.md
title: Протокол интернет-печати ioBroker
hash: ceAcJf+Ghtkd1PbLdYCIw3Y7fF62Sth1KZQRirmDTYY=
---
# Протокол интернет-печати ioBroker

![NPM-версия](https://img.shields.io/npm/v/iobroker.ipp.svg)
![Количество установок](https://iobroker.live/badges/ipp-installed.svg)

![Иллюстрация мониторинга сетевого принтера](../../../en/adapterref/iobroker.ipp/admin/ipp-banner.jpg)

## ioBroker Internet Printing Protocol Adapter

Адаптер опрашивает настроенные сетевые принтеры с использованием протокола интернет-печати (IPP) и публикует информацию о доступности только для чтения, состоянии принтера, уровне тонера или чернил, а также поддерживаемых счетчиках страниц. Он использует `Get-Printer-Attributes` Совместимость осуществляется через IPP/2.0; поддержка устройств и микропрограмм различается, поэтому не все принтеры могут отображать дополнительные атрибуты. Совместимость зависит от реализации IPP в каждом принтере; совместимость с данной реализацией не проверялась ни на одном конкретном устройстве.

Описание модели протокола и определение атрибутов см. в [RFC 8011](https://www.rfc-editor.org/rfc/rfc8011.html) .

Для работы требуются Node.js версии 22 или новее, Admin версии 8.2.0 или новее и js-controller версии 7.2.2 или новее.

## Конфигурация

Настройте интервал опроса и таймаут запроса в верхней части страницы конфигурации адаптера. Добавляйте и управляйте принтерами ниже, используя Device Manager. Используйте его действия **Добавить принтер**, **Обнаружить принтеры**, **Изменить** и **Удалить**. Карточки принтеров показывают настроенный хост, текущее состояние подключения и модель, если её передаёт принтер. При удалении принтера или очистке устаревших данных адаптер сохраняет поддерево объектов, если в каком-либо вложенном состоянии есть настройки `common.custom`, и записывает предупреждение в журнал. Удалённый принтер больше не опрашивается, поэтому сохранённые значения могут устареть. После переноса или удаления пользовательских настроек при необходимости удалите сохранённые объекты вручную.

Конфигурации принтеров используют резервируемое файловое хранилище для каждого экземпляра (например, `ipp.0/printer-config.json`). Устаревшие файлы `native.printers` и файлы для каждого экземпляра переносятся автоматически. Прежний общий `ipp/printer-config.json` необходимо восстановить вручную через Device Manager соответствующего экземпляра. Существующие идентификаторы `info` остаются пригодными для использования, но новые принтеры не могут их использовать: `info`.

## Автоматическое обнаружение принтеров

Используйте **Обнаружить принтеры** в Device Manager, чтобы найти службы `_ipp._tcp` и `_ipps._tcp` через mDNS на доступных интерфейсах IPv4 и IPv6 (до десяти секунд). Сканирование объединяет записи из разных ответов, запрашивает сведения SRV/TXT и не обращается к принтерам и не отправляет задания печати.

Проверяйте каждый результат перед добавлением. Объявленная запись SRV задаёт хост и порт, а TXT `rp` задаёт путь к ресурсу. Если `rp` отсутствует или некорректен, проверьте путь перед сохранением. Если оба протокола определяют один и тот же принтер, предпочтение отдаётся IPPS, а существующие конфигурации пропускаются. `ioBroker.discovery` может предложить экземпляр адаптера, но отдельные принтеры добавляйте здесь.

Для обнаружения необходима передача mDNS по многоадресной рассылке (multicast) в сеть принтеров. Её могут блокировать брандмауэры или изолированные VLAN. Сканирование подсетей и портов не выполняется. Журнал отладки выводит количество ответов, записей служб и принятых результатов.

| Параметр                 | Описание                                                                                                                                                                                                                                                                                                        |
| ------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ИДЕНТИФИКАТОР            | Стабильный идентификатор дерева объектов; используйте от 1 до 32 букв, цифр, подчеркиваний или дефисов. Немецкие умлауты транслитерируются. `ä` к `ae`, `ö` к `oe`, `ü` к `ue`, `ß` к `ss` Идентификатор нельзя изменить после создания, поскольку он определяет идентификаторы состояний принтера.             |
| Этикетка                 | Отображаемое имя для принтера.                                                                                                                                                                                                                                                                                  |
| Хозяин                   | Имя хоста или IP-адрес принтера без схемы, порта, учетных данных, пути, запроса, фрагмента или встроенных пробелов. Литералы IPv6 должны быть заключены в скобки.                                                                                                                                               |
| Порт                     | Порт IPP; по умолчанию используется `631`.                                                                                                                                                                                                                                                                      |
| Путь к ресурсу IPP       | Абсолютный путь к ресурсу без `..` пробел, запрос или фрагмент; по умолчанию используется `/ipp/print`.                                                                                                                                                                                                         |
| Используйте TLS          | Используйте IPPS вместо TLS.                                                                                                                                                                                                                                                                                    |
| Проверить сертификат TLS | Рекомендуется использовать IPPS. Если флажок снят, соединение шифруется, но принтер не аутентифицируется. Оставляйте флажок снятым только в доверенной сети и только для принтера, сертификат которого невозможно проверить. Текущее значение по умолчанию (флажок снят) и сохранённые настройки не изменяются. |

Интервал опроса по умолчанию составляет 60 секунд и ограничен 10 секундами в течение 24 часов. Время ожидания запроса по умолчанию составляет 5000 мс и ограничено 500-30000 мс; это жесткий крайний срок для полного запроса и ответа, включая медленные или неполные ответы. Адаптер отправляет только данные для чтения. `Get-Printer-Attributes` Эта функция не отправляет задания на печать и не изменяет настройки принтера. Настраивайте только принтеры, которые предоставляют конечную точку IPP на выбранном хосте, порту и пути к ресурсу.

Пустые строки-заполнители игнорируются во время запуска и миграции. Другие недопустимые строки принтера пропускаются с предупреждением, указывающим на недопустимые поля. В отладочном журнале отображаются настроенные имена полей и типы значений без вывода настроенных значений.

Когда принтер выключен или временно недоступен, адаптер помечает его как находящийся в автономном режиме без добавления предупреждений в журнал; сведения о подключении и таймауте доступны на уровне отладки. Ошибки протокола IPP, TLS и конфигурации остаются предупреждениями.

## Штаты

У каждого принтера есть каналы `status`, `supplies`, `counters` и `details`.

- **Статус:** `status.unreach` — индикатор подключения (`true`, когда офлайн, `false`, когда доступен; роль `indicator.maintenance.unreach`). Существующее состояние `status.online` сохраняется рядом с ним для совместимости и запланировано к удалению. При поддержке публикуются модель, сообщения и числовые состояния. Недоступный принтер имеет состояние `0` (`off`), а его последние показания сохраняются, пока он офлайн. Значения модели используют полную `printer-make-and-model`; сообщения используют английские метки IPP reason/state.
- **Расходные материалы:** уровни тонера и чернил берутся из IPP `marker-levels` напрямую в виде процентов. Отображаемые названия формируются по распознанным меткам типа и цвета маркера или, если они не распознаны, берутся из `Supply N`. Подтверждённая замена в том же слоте маркера IPP очищает старое числовое значение, но не удаляет его состояние и настройки истории. Если принтер не передаёт данные для слота или данные некорректны, сохраняется последнее показание, а его временная метка не обновляется.
- **Счётчики:** `pages_completed`, `impressions_completed` и `media_sheets_completed` создаются только тогда, когда их передаёт принтер. Отсутствующие значения счётчиков и подробностей очищаются после успешного опроса, в том числе после перезапуска.
- **Подробности:** возвращаемые скалярные числовые, логические и строковые атрибуты, которые не представлены в других местах, публикуются, за исключением атрибутов, которые адаптер явно исключает (например, поля возможностей и значений по умолчанию, а также необработанные значения маркеров). Массивы и объекты пропускаются. Идентификаторы формируются из имён атрибутов и могут измениться для неканонических имён или при совпадении имён.

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog
<!--
    Placeholder for the next version (at the beginning of the line):
    ### **WORK IN PROGRESS**
-->
### 0.5.0 (2026-12-22)

- (Voodoo2man) Cleared readings for replaced toner and ink markers without deleting state objects, and clarified IPPS certificate verification.
- (Voodoo2man) Updated dependencies to address npm audit findings and improved CI validation.
- (Voodoo2man) Added the `unreach` state with the new `indicator.maintenance.unreach` role alongside `online`.

### 0.4.1 (2026-11-25)

- (Voodoo2man) Improved discovery across IPv4 addresses and scoped IPv6 interfaces, matched DNS-SD names case-insensitively, and combined split mDNS service records with diagnostics.

### 0.4.0 (2026-11-22)

- (Voodoo2man) Added manual IPP/IPPS printer discovery with review-before-save in the Device Manager and shared-instance detection support for `ioBroker.discovery`.

### 0.3.0 (2026-11-19)

- (Voodoo2man) Exposed printer online/offline status in ioBroker Admin.
- (Voodoo2man) Preserved custom states in printer objects during cleanup.
- (Voodoo2man) Prevented empty legacy printer rows from causing startup warnings.

### 0.2.1 (2026-11-11)

- (Voodoo2man) Hardened printer configuration storage with normalized request timeouts, safer migration, per-instance file isolation, and cleanup of owned orphaned legacy roots.
- (Voodoo2man) Treated temporary printer gateway errors as offline states without warning-level logs.
- (Voodoo2man) Improved published printer data with stable detail IDs, English IPP reason labels, complete model names, and scalar text details that may retain printer-localized wording.
- (Voodoo2man) Combined basic settings and printer management on one configuration page.

Older release notes are available in CHANGELOG_OLD.md.

## License
MIT License

Copyright (c) 2026 Voodoo2man <Voodoo2man@outlook.de>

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