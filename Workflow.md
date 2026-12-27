# Как работать над проектом

## Окружение

Для удобства работы над проектом используются инструменты из **Node.js** и **npm**. Все необходимые настройки произведены. Убедитесь, что на рабочем компьютере установлен актуальный LTS релиз Node.js**. Актуальная версия **Node.js** указана в файле `package.json` в поле `node`. Затем, в терминале, перейдите в директорию с проектом и _единожды_ запустите команду:

```bash
npm install
```

## Переменные окружения

Настройки сервиса задаются в файле `.env` в корне проекта (пример значений см. в `.env.example`):

- `PORT=4000` — порт, на котором запускается REST API сервер.
- `HOST=localhost` — хост, на котором запускается REST API сервер.
- `SALT=secret-salt` — соль для хеширования паролей пользователей.
- `DB_HOST=127.0.0.1` — IP-адрес сервера базы данных MongoDB.
- `DB_PORT=27017` — порт подключения к MongoDB.
- `DB_NAME=six-cities` — имя базы данных MongoDB.
- `DB_USER=admin` — имя пользователя для подключения к MongoDB.
- `DB_PASSWORD=test` — пароль пользователя для подключения к MongoDB.
- `UPLOAD_DIRECTORY=upload` — директория для хранения загружаемых пользователями файлов (аватаров).
- `STATIC_DIRECTORY_PATH=static` — директория со статическими ресурсами (например, аватар по умолчанию).
- `JWT_SECRET=secret-jwt-key` — секретный ключ для подписи и проверки JWT-токенов.

## Запуск проекта

1. Установите зависимости:

   ```bash
   npm install
   ```

2. Создайте файл `.env` в корне проекта на основе `.env.example` и при необходимости скорректируйте значения:

   ```bash
   cp .env.example .env
   ```

3. Запустите базу данных MongoDB с помощью Docker:

   ```bash
   docker compose up -d
   ```

4. *(Опционально)* Сгенерируйте и импортируйте тестовые данные через CLI:
   - В отдельном терминале запустите мок-сервер:
     ```bash
     npm run mock:server
     ```
   - Сгенерируйте TSV-файл с тестовыми предложениями:
     ```bash
     npm run cli -- --generate 10 ./mocks/mock-data.tsv http://localhost:3000/api
     ```
   - Импортируйте данные из TSV в MongoDB:
     ```bash
     npm run cli -- --import ./mocks/mock-data.tsv admin test 127.0.0.1 six-cities secret-salt
     ```

5. Запустите REST API сервер:

   ```bash
   npm start
   ```

   Для разработки с автоматическим перезапуском и форматированием логов используйте:

   ```bash
   npm run dev-rest
   ```

## Сценарии

В `package.json` доступны следующие сценарии:

### `npm start`

Выполняет сборку проекта (`npm run build`) и запускает собранный REST API сервер (`dist/main.rest.js`).

### `npm run cli`

Выполняет сборку проекта (`npm run build`) и запускает собранное CLI-приложение (`dist/main.cli.js`). Поддерживает команды `--help`, `--version`, `--generate <n> <filepath> <url>`, `--import <filepath> <login> <password> <host> <database> <salt>`. При запуске без аргументов выводит справку (`--help`).

### `npm run dev-rest`

Запускает REST API сервер (`src/main.rest.ts`) в режиме разработки с отслеживанием изменений (`vite-node --watch`) и цветным форматированием логов через `pino-pretty`.

### `npm run dev-cli`

Запускает CLI-приложение (`src/main.cli.ts`) через `vite-node` без предварительной сборки — удобно для разработки и отладки CLI-команд.

### `npm run build`

Выполняет полную сборку проекта: проверяет типы (`typecheck`), очищает директорию `dist`, собирает бандлы `dist/main.rest.js` и `dist/main.cli.js` через **Vite** и выдаёт права на исполнение для CLI-файла (`chmod u+x dist/main.cli.js`).

### `npm run lint`

Запускает статический анализ кода **ESLint** для всех `.ts`-файлов в директории `src`.

### `npm run typecheck`

Запускает компилятор TypeScript (`tsc --noEmit`) для проверки типов без генерации JS-файлов.

### `npm run compile`

Компилирует проект стандартным компилятором `tsc` в директорию `dist` согласно `tsconfig.json`.

### `npm run clean`

Удаляет директорию `dist`.

### `npm run mock:server`

Запускает локальный мок-сервер (`json-server`) на порту `3000` с данными из `./mocks/mock-server-data.json` для генерации тестовых TSV-файлов.

## Структура проекта

### Директория `src`

Исходный код проекта: REST API, CLI, модули сущностей и общие библиотеки.

### Директория `specification`

OpenAPI-спецификация REST API (`specification/specification.yml`).

### Файл `Readme.md`

Инструкции по работе с учебным репозиторием.

### Файл `Contributing.md`

Советы и инструкции по внесению изменений в учебный репозиторий.
