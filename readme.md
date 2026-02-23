# Сервис сбора тарифов Wildberries

Сервис для автоматического сбора и хранения тарифов Wildberries на доставку и хранение коробов. Данные обновляются ежечасно и сохраняются в PostgreSQL.

## Функциональность

- Ежечасный сбор данных из API Wildberries (тарифы для коробов)
- Автоматическое сохранение в PostgreSQL с обновлением данных за текущий день
- Выгрузка данных в Google Sheets (поддерживается множество таблиц)
- Полная контейнеризация с Docker
- Автоматические миграции базы данных при запуске

## Быстрый старт

### 1. Клонирование репозитория

```bash
git clone https://github.com/imalexeyromashev/btlz-wb-test-main.git
cd btlz-wb-test-main
```

### 2. Настройка переменных окружения

Создайте файл `.env` в корне проекта:

```env
POSTGRES_HOST=postgres
POSTGRES_PORT=5432
POSTGRES_DB=postgres
POSTGRES_USER=postgres
POSTGRES_PASSWORD=postgres

APP_PORT=3000

# Токен API Wildberries 
WB_API_TOKEN=ваш_токен

# Для интеграции с Google Sheets 
GOOGLE_SERVICE_ACCOUNT_EMAIL=your-service-account@project.iam.gserviceaccount.com
GOOGLE_PRIVATE_KEY="-----BEGIN PRIVATE KEY-----\ваш_токен...\n-----END PRIVATE KEY-----\n"
```

### 3. Запуск приложения

```bash
docker compose up --build
```

Приложение автоматически:
- Создаст таблицы в PostgreSQL
- Добавит тестовую запись для Google Sheets
- Начнет ежечасный сбор данных (в 0 минут каждого часа)

### 4. Проверка работы

**Просмотр логов:**
```bash
docker compose logs -f app
```

**Проверка данных в PostgreSQL:**
```bash
docker exec -it postgres psql -U postgres -d postgres
SELECT * FROM tariffs LIMIT 10;
\q
```

## Команды для разработки

```bash
# Запуск в режиме разработки
npm run dev

# Миграции
npm run knex:dev migrate latest
npm run knex:dev seed run

# Остановка и полная пересборка
docker compose down --rmi local --volumes
docker compose up --build
```