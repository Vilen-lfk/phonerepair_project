# Phone Repair & Sales – Backend + Frontend

## Backend (NestJS + PostgreSQL)

```bash
cd backend
pnpm install
cp env.example .env             # отредактируйте DATABASE_URL и JWT_SECRET
pnpm run migration:run          # применяем миграции
pnpm run start:dev
```

Документация Swagger будет доступна на `http://localhost:3000/docs`.


### Docker + Nginx + ngrok

```bash
cp backend/env.example backend/.env
cp env.local.example .env.local                      # при локальной разработке
docker compose up --build postgres backend frontend nginx
```

Сервисы:

- Nginx gateway: `http://localhost:8080`
- Frontend: доступен через Nginx (`/`)
- API: `http://localhost:8080/api` (проксируется в backend)
- Swagger: `http://localhost:8080/api/docs` или `http://localhost:3001/docs`
- PostgreSQL: `localhost:5432` (см. `POSTGRES_*` в `.env`)

Чтобы расшарить и фронт, и API, поднимите туннель поверх Nginx:

```bash
ngrok http http://localhost:8080
```

Полученный публичный URL (`https://*.ngrok.io`) автоматически прокидывает запросы к Next.js и к API (`/api/*`), т.к. фронтенд ходит к бэку по относительному пути `/api`.

## Локальная разработка (без Docker)

```bash
# backend
cd backend
pnpm install
cp env.example .env
pnpm run migration:run
pnpm run start:dev

# frontend
cd ..
pnpm install
cp env.local.example .env.local   # здесь можно указать http://localhost:3001
pnpm dev
```

- Если работаете через Nginx/ngrok — оставьте `NEXT_PUBLIC_API_URL=/api` (значение по умолчанию).
- Если обращаетесь к бэкенду напрямую, выставьте `NEXT_PUBLIC_API_URL=http://localhost:3001`.

## Технологии

- **Frontend**: Next.js 16, React, TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: NestJS, TypeORM, PostgreSQL, JWT Authentication
- **Infrastructure**: Docker, Docker Compose, Nginx
- **Database**: PostgreSQL 16

## Тестовые аккаунты

- `admin@example.com` / `Password123!` - Администратор
- `receiver@example.com` / `Password123!` - Приёмщик
- `master@example.com` / `Password123!` - Мастер
- `seller@example.com` / `Password123!` - Продавец
