---
translatedFrom: en
translatedWarning: Если вы хотите отредактировать этот документ, удалите поле «translationFrom», в противном случае этот документ будет снова автоматически переведен
editLink: https://github.com/ioBroker/ioBroker.docs/edit/master/docs/ru/adapterref/iobroker.weatherflow-tempest-api/README.md
title: ioBroker.weatherflow-tempest-api
hash: mZyytPGIesqLsY8wM9xQnUvYwVwJ1FkrXmmzqf6IQCM=
---
![Логотип](../../../en/adapterref/iobroker.weatherflow-tempest-api/admin/weatherflow-tempest-api.png)

![Версия NPM](https://img.shields.io/npm/v/iobroker.weatherflow-tempest-api.svg)
![Загрузки](https://img.shields.io/npm/dm/iobroker.weatherflow-tempest-api.svg)
![Количество установок](https://iobroker.live/badges/weatherflow-tempest-api-installed.svg)
![Текущая версия в стабильном репозитории](https://iobroker.live/badges/weatherflow-tempest-api-stable.svg)
![NPM](https://nodei.co/npm/iobroker.weatherflow-tempest-api.png?downloads=true)
![Тестирование и выпуск](https://github.com/Scrounger/ioBroker.weatherflow-tempest-api/workflows/Test%20and%20Release/badge.svg)
![Покрытие](https://img.shields.io/badge/coverage-99%25-brightgreen)

# ioBroker.weatherflow-tempest-api

## адаптер weatherflow-tempest-api для ioBroker

Получайте данные для вашей [метеостанции Tempest](https://tempest.earth/tempest-home-weather-system/) из [API WeatherFlow Tempest.](https://weatherflow.github.io/Tempest/api/)

### Интегрированные конечные точки

| конечная точка |  Тип  | Успех |
| -------------- | :---: | :---: |
| наблюдения     | Отдых |  тбд  |
| станции        | Отдых |  тбд  |
| прогноз        | Отдых |   ✔   |

## Разработка

Тесты с реальным API WeatherFlow и записанными фикстурами:

1. Создайте git-ignored `.env` в корне проекта:

   ```env
   WFT_STATION_ID=your-station-id
   WFT_ACCESS_TOKEN=your-access-token    
   ```

   - `WFT_ACCESS_TOKEN`: обязательный параметр, токен доступа к вашей учетной записи WeatherFlow
   - `WFT_STATION_ID`: обязательный параметр, ID вашей станции Tempest

2. Записать ответы API (только чтение, записывает `api/better_forecast.json`):

   ```bash
   npm run record:api
   ```

   - `-- --dry-run`: показывает только, какие файлы будут записаны.
   - `-- --no-anonymize`: сохраняет необработанные данные без анонимизации (только для локальной отладки, никогда не коммитьте)

3. Запустите тесты:

   ```bash
   npm run test:ts        # offline, uses recorded fixtures
   npm run test:package   # validates the package files
   npm run test:live      # against the WeatherFlow API
   npm run test:all       # test:ts, test:package and test:live
   npm run test:coverage  # runs test:ts with coverage report in coverage/ and updates the coverage badge
   ```

4. Запустите проверки:

   ```bash
   npm run check          # TypeScript type check (adapter and tools)
   npm run lint           # ESLint
   ```

Фикстуры сохраняются в `test/fixtures/local/api/` и игнорируются git, так как содержат данные станции. Для тестов с реальным API необходимы учетные данные из файла `.env`, который также игнорируется git. Отчет о покрытии записывается в `coverage/` (игнорируется git).

## Changelog

<!--
	Placeholder for the next version (at the beginning of the line):
	### **WORK IN PROGRESS**
-->
### 1.2.0 (2026-11-24)

- (Scrounger) momment replaced with day.js
- (Scrounger) bug fixes found by adapter checker
- (Scrounger) bug fixes
- (Scrounger) dependencies updated
- (iobroker-bot) Adapter requires node.js >= 22 now.

### 1.1.4 (2026-03-17)

- (Scrounger) dependencies updated
- (Scrounger) downgrade @iobroker/adapter-core to v3.3.1 to prevent conflicts with js-controller < v7.1.0 in rare cases

### 1.1.3 (2025-10-19)

- (Scrounger) dependencies updated

### 1.1.2 (2025-10-08)

- (Scrounger) weather specific roles added #21
- (Scrounger) auto translation bug fix
- (Scrounger) dependencies updated

### 1.1.1 (2025-09-30)

- (Scrounger) bug fixes

## License

MIT License

Copyright (c) 2025-2026 Scrounger <scrounger@gmx.net>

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