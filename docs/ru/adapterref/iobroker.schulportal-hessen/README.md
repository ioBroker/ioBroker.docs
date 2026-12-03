---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.schulportal-hessen/README.md
title: ioBroker.schulportal-hessen
hash: 688kCsnJ6VHF9FYqjq60eWOhkTdqdQH2RoQBtsK68yg=
---
![Версия NPM](https://img.shields.io/npm/v/iobroker.schulportal-hessen.svg)
![Стабильный](https://iobroker.live/badges/schulportal-hessen-stable.svg)
![Количество установок](https://iobroker.live/badges/schulportal-hessen-installed.svg)

<img src="admin/Banner.png" alt="Banner" width="50%">

# ioBroker.schulportal-hessen

## Обзор

Этот адаптер считывает данные из [Schulportal Hessen](https://schulportal.hessen.de/) в ioBroker. Каждый экземпляр подключается к одной школе и одной учетной записи; для дополнительной учетной записи используйте другой экземпляр. Доступные данные зависят от модулей, включенных в школе, и от ваших прав доступа в учетной записи.

## Требования

- Node.js 22 или новее, js-controller 7.2.2 или новее и ioBroker Admin 8.3.5 или новее.
- Активная учетная запись Schulportal Hessen и школа, включенная в публичный каталог школ.

## Настраивать

1. В **Admin → Settings → Credentials** создайте учетные данные типа **Custom** с именем пользователя портала в `login` и паролем в `password`.
2. Во время настройки оставьте экземпляр адаптера запущенным. В поле **Search schools by name, town, or ID** введите не менее двух символов, затем выберите школу в списке **Select a matching school**. Если ссылка для входа заканчивается на `i=5202`, выполните поиск по `5202`.
3. Выберите учетные данные и сохраните настройки. При необходимости задайте отображаемое имя и **Refresh interval** (от 5 до 1440 минут; по умолчанию: 60).

## Используя адаптер

Данные находятся в дереве объектов ioBroker в разделе `schulportal-hessen.<instance>`:

| Объекты                                                                                                                      | Данные                                                                                                                                                                                                                                  |
| ---------------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `profile`                                                                                                                    | Информация профиля, включая имя и школу, если они доступны                                                                                                                                                                              |
| `students.timetable`, `students.lessons`                                                                                     | Данные расписания и уроков; для учетных записей родителей личные расписания и уроки отображаются в `students.<student>`, если это поддерживается                                                                                        |
| `students.<student>.timetable.today`, `students.<student>.timetable.tomorrow`, `students.<student>.timetable.week.<weekday>` | Каждый канал дня содержит доступные только для чтения состояния `schoolStart` и `schoolEnd` для самого раннего допустимого начала урока и самого позднего допустимого окончания урока; значения пусты, если допустимое время недоступно |
| `substitutions.today.json`, `substitutions.tomorrow.json`                                                                    | Замены на сегодня и завтра; для других доступных дат используются каналы с именами дат в `substitutions`                                                                                                                                |
| `calendar.portal`, `calendar.school`                                                                                         | Текущие и предстоящие события портала и школьного календаря                                                                                                                                                                             |
| `learningGroups`                                                                                                             | Учебные группы и оценки                                                                                                                                                                                                                 |
| `inbox`                                                                                                                      | Сообщения входящих и ответы на них                                                                                                                                                                                                      |
| `files`                                                                                                                      | Информация о файлах и папках; сами файлы не загружаются                                                                                                                                                                                 |

Чтобы обновить данные немедленно, запишите `true` в `info.refresh`. Для диагностики проверьте `info.connection`, `info.status`, `info.lastError`, а также `status` и `lastUpdate` затронутой области данных. При неудачном или неполном чтении сохраняются последние успешно полученные данные.

## Конфиденциальность и ограничения

Адаптер не отправляет и не редактирует содержимое портала. Получение переписки **может отметить ее как прочитанную** в портале. Адаптер хранит персональные данные, включая сообщения входящих, в ioBroker. Ограничьте доступ к этим состояниям и будьте осторожны при передаче экспортов или резервных копий. Учетные данные для входа хранятся в центральном хранилище учетных данных ioBroker.

<a href="https://www.paypal.com/donate/?hosted_button_id=3RJQGSJNRSHUJ">
  <img src=".github/Donate_eng.png" alt="Mit PayPal spenden" width="220">
</a>

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 0.2.1 (2026-11-29)

- (Voodoo2man) Kept today's and tomorrow's substitutions in their relative channels without duplicate date-named channels.

### 0.2.0 (2026-11-26)

- (Voodoo2man) Added earliest lesson start and latest lesson end states to timetable day channels.

## License

[MIT License](https://github.com/Voodoo2man/ioBroker.schulportal-hessen/blob/main/LICENSE)

Copyright (c) 2026 Voodoo2man <Voodoo2man@outlook.de>