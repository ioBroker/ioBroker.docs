---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md
title: Авторские права, лицензирование и благодарности вышестоящим проектам
hash: lk9k52/MxsnwM5HYn23bZg1zgQ0lj4Yx8UuYvGx/L6Q=
---
# Авторские права, лицензирование и благодарности вышестоящим проектам

## Этот проект

ioBroker.ecovacs-deebot2: Copyright (c) 2026 Thomas H. (GitHub: helfi9999).
Проект распространяется под GNU General Public License версии 3 только
(SPDX: GPL-3.0-only). Полный текст находится в LICENSE. Это относится к
реализации проекта и его оригинальной геометрической иконке робота; это не заменяет
исходные уведомления или лицензии сторонних компонентов.

До публичного выпуска локальные версии для разработки распространялись под MIT. Исходное
уведомление для этого кода разработки сохранено в
licenses/PROJECT-MIT-before-publication.txt. Подготовка этого выпуска не
отменяет разрешения, уже предоставленные для предыдущих копий.

## ioBroker.ecovacs-map

Источник: <https://github.com/helfi9999/ioBroker.ecovacs-map>
Проверенная локальная версия: 0.8.0.
Copyright (c) 2026 Helfi9999 <helfi9999@gmail.com>.
Исходная лицензия: MIT; полное уведомление сохранено в
licenses/ioBroker.ecovacs-map-MIT.txt.

Новый адаптер интегрирует функциональность карт из этого более раннего проекта.
Сравнение выявило совпадающие фрагменты кода в src/map/SvgRenderer.ts и
src/ioBroker/StateProjector.ts. При распространении сохраните исходное уведомление MIT для
этих частей вместе с условиями GPL для этого проекта.

## IoBroker.ecovacs-deebot

Источник: <https://github.com/mrbungle64/ioBroker.ecovacs-deebot>
Проверенная локальная версия: 1.4.16-alpha.7.
Copyright (c) 2024 Sascha Hölzel <mrb1232@posteo.de>.
Исходная лицензия: MIT; полное уведомление сохранено в licenses/ioBroker.ecovacs-deebot-MIT.txt.

Этот адаптер использовался как справочный материал для поддержки устройств и функциональности.
Автоматическое сравнение не установило прямого копирования исходного кода. Его уведомление MIT
сохраняется на всякий случай для любых адаптированных частей; это не заявляет об авторстве
его кода и не утверждает, что его полная реализация включена в проект. Его иконка больше
не включена в проект и не используется в нем.

## Библиотека ecovacs-deebot.js

Источник: <https://github.com/mrbungle64/ecovacs-deebot.js>
Включенная исходная база: ecovacs-deebot 0.9.6-beta.12 (с локальными изменениями).
Copyright (c) 2025 Sascha Hölzel <mrb1232@posteo.de>, как указано в README этой
версии. Метаданные пакета объявляют GPL-3.0; LICENSE.txt содержит GPLv3.

Адаптер включает необходимые исходные коды библиотеки в vendor/ecovacs-deebot,
в том числе устаревшие протоколы и каталог моделей. Его оригинальный текст GPL и
уведомления сохранены; этот проект не перелицензирует его под MIT. Изменения в импортах,
метаданные зависимостей и отключенный неиспользуемый растровый рендерер описаны в
vendor/README.md и vendor/PROVENANCE.json.
Исследования протокола приписываются вышестоящему автору wpietri:
<https://github.com/wpietri/sucks/blob/master/protocol.md>.

Другие зависимости npm сохраняют собственные лицензии и уведомления в своих пакетах.
Этот файл представляет собой целевую запись о происхождении, а не подтверждение
всех транзитивных зависимостей или прав на облачный контент.

## Включенный исходный код XMPP и HTTP-замена

simple-xmpp 2.3.1 включен в vendor/simple-xmpp вместе с уведомлением MIT:
Copyright (c) 2011 Arunoda Susiripala. Исходный код, указанный вышестоящим проектом:
<https://github.com/arunoda/node-simple-xmpp>.

node-xmpp-client 3.2.0 включен в vendor/node-xmpp-client. Его вышестоящий
пакет объявляет MIT; архив не содержит отдельного уведомления об авторских правах.
Его исходные метаданные и уведомления сохранены, а объявленные условия MIT
воспроизведены в vendor/node-xmpp-client/LICENSE. Репозиторий, указанный вышестоящим проектом:
<https://github.com/node-xmpp/node-xmpp>.

Клиент использует @cypress/request 4.0.1 (Apache-2.0), поддерживаемый форк request,
установленный через npm со своими оригинальными уведомлениями. Источник:
<https://github.com/cypress-io/request>. Он заменяет неподдерживаемый пакет request
в реализации BOSH этого адаптера. Эти изменения внесены этим проектом локально и не являются
выпусками, одобренными оригинальными мейнтейнерами.

## Доступность исходного кода и ресурсов

Пакет npm включает исходные коды TypeScript в src, скомпилированную среду выполнения в build/src, включенные библиотеки, уведомления о лицензиях и документацию. Тестовые файлы разработки и скомпилированные тесты исключены из пакета npm. Репозиторий и
архив исходного кода также включают package-lock.json; для сборки выполните
npm ci, а затем npm run build из полного репозитория. Подготовленное публичное расположение исходного кода:
<https://github.com/helfi9999/ioBroker.ecovacs-deebot2>.
Не публикуйте сборки только в бинарном виде без соответствующего исходного кода и инструкций по сборке, требуемых GPLv3.

admin/ecovacs-deebot2.png нарисован для этого проекта с использованием простых геометрических
фигур. В нем не используется логотип Ecovacs или исходная иконка адаптера.
Изображения роботов, предоставляемые облачным сервисом Ecovacs, остаются внешним контентом производителя и не являются
ресурсами, лицензированными этим проектом. Это независимый проект сообщества, и он не означает
одобрения со стороны Ecovacs или вышестоящих мейнтейнеров.