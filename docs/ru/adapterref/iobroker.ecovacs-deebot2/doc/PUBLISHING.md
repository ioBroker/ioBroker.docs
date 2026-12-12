---
chapters: {"pages":{"en/adapterref/iobroker.ecovacs-deebot2/README.md":{"title":{"en":"Ecovacs Deebot 2"},"content":"en/adapterref/iobroker.ecovacs-deebot2/README.md"},"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md":{"title":{"en":"Development"},"content":"en/adapterref/iobroker.ecovacs-deebot2/DEVELOPMENT.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md":{"title":{"en":"Dependency security: 0.10.110"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/DEPENDENCY_SECURITY.md"},"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md":{"title":{"en":"Copyright, licensing and upstream acknowledgements"},"content":"en/adapterref/iobroker.ecovacs-deebot2/THIRD_PARTY_NOTICES.md"},"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md":{"title":{"en":"Veröffentlichung in ioBroker Latest"},"content":"en/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md"}}}
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.ecovacs-deebot2/doc/PUBLISHING.md
title: Публикация в ioBroker Latest
hash: AJEMeJYSzP3GOgg4fLERbqg7d6m1YFD8PaA7V73MvMc=
---
# Публикация в ioBroker Latest

Состояние на 18.11.2026
Текущая опубликованная версия: 0.10.112
Следующая запланированная версия: 0.10.113 (еще не создана)

## Успешно завершено

- GitHub: <https://github.com/helfi9999/ioBroker.ecovacs-deebot2>
- npm: <https://www.npmjs.com/package/iobroker.ecovacs-deebot2>
- Версия 0.10.112 опубликована на GitHub и npm.
- GitHub Actions выполнены успешно.
- 60 автоматических тестов адаптера пройдено.
- 50 проверок пакета ioBroker пройдено.
- Практический тест с Luna и Sky успешен: подтверждены подключение и обновление данных состояния.
- Библиотеки поставщиков и указания о лицензиях задокументированы.
- 48 файлов поставщиков проверены по задокументированным значениям SHA-256.

## Исправления для следующей версии

- common.news сокращено до фактически опубликованных версий.
- 14 фиксированных версий зависимостей переведены на совместимые диапазоны версий.
- package-lock.json обновлен.
- 62 автоматических теста адаптера пройдено, включая два дополнительных теста безопасности MQTT.
- Управление таймерами в рабочем коде TypeScript переведено на функции таймеров ioBroker.
- Сборка TypeScript выполнена успешно.
- Новый номер версии присваивается только после завершения всех подготовительных работ.

## Оставшиеся открытые задачи

1. Приглашение npm для bluefox: принятие пока не подтверждено.
2. Проверить оставшиеся замечания официального адаптер-чекера.
3. Дополнить документацию и журнал изменений для следующей версии.
4. Повторно запустить GitHub Actions после исправлений.
5. Только после этого создать новую версию и опубликовать ее на npm.
6. Подготовить публичный тест на форуме ioBroker.
7. Подать заявку на включение в официальный репозиторий ioBroker Latest.
8. Стремиться к стабильной версии только после дополнительных тестов и отзывов.

## Известные ограничения

- Текущий практический тест не заменяет тест долгосрочной работы или перезапуска.
- E999 онлайн-чекера был связан с HTTP 404 при обращении к внешнему адресу репозитория ioBroker.
- W401 остается открытым до включения в репозиторий Latest.
- Публикация в npm еще не означает официального включения в административную систему адаптеров ioBroker.

## Квеллен

- <https://github.com/ioBroker/ioBroker.repositories>
- <https://adapter-check.iobroker.in/>
- <https://www.iobroker.dev/>

## npm Trusted Publishing

- GitHub Actions зарегистрированы в npm как доверенный издатель.
- Репозиторий: helfi9999/ioBroker.ecovacs-deebot2
- Рабочий процесс: test-and-release.yml
- Право: npm publish
- Статус на 18.11.2026: Pending validation.
- Валидация происходит только после успешной публикации через зарегистрированный рабочий процесс GitHub.
- bluefox добавлен как сопровождающий npm с правами на запись.
- Не запускать публикацию, пока проверки релиза не завершены и версия 0.10.113 не подготовлена.