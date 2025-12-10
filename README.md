<div align="center">

# 📱 Phone Repair & Sales CRM

**Современная система управления ремонтом и продажей смартфонов**

[![Next.js](https://img.shields.io/badge/Next.js-16.0-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![NestJS](https://img.shields.io/badge/NestJS-11.0-E0234E?style=for-the-badge&logo=nestjs)](https://nestjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-16-316192?style=for-the-badge&logo=postgresql)](https://www.postgresql.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.9-3178C6?style=for-the-badge&logo=typescript)](https://www.typescriptlang.org/)
[![Docker](https://img.shields.io/badge/Docker-Ready-2496ED?style=for-the-badge&logo=docker)](https://www.docker.com/)

[🚀 Быстрый старт](#-быстрый-старт) • [📋 Возможности](#-возможности) • [🏗️ Архитектура](#️-архитектура) • [🔧 Установка](#-установка) • [📚 Документация](#-документация)

</div>

---

## ✨ Возможности

### 🎯 Основной функционал

- **🔐 Безопасная авторизация** — JWT токены, защищённые API endpoints
- **👥 Ролевая модель** — 4 роли: Приёмщик, Мастер, Продавец, Администратор
- **🔧 Управление ремонтами** — Полный цикл от приёма до завершения
- **💰 Управление продажами** — Учёт продаж и инвентаря
- **📊 Аналитика** — Статистика, отчёты, финансовый учёт
- **🌙 Тёмная тема** — Адаптивный дизайн с поддержкой светлой/тёмной темы

### 🎨 UI/UX

- **💎 Современный дизайн** — Glassmorphism эффекты, градиенты, анимации
- **📱 Адаптивность** — Полностью responsive для всех устройств
- **⚡ Быстрая работа** — Оптимизированная производительность
- **🎭 Анимации** — Плавные переходы и интерактивные элементы

---

## 🏗️ Архитектура

```
┌─────────────────┐
│   Nginx (8080)  │ ← Публичный gateway
└────────┬────────┘
         │
    ┌────┴────┐
    │         │
┌───▼───┐ ┌──▼──────┐
│Frontend│ │ Backend │
│ Next.js│ │ NestJS  │
│  :3000 │ │  :3000  │
└────────┘ └────┬────┘
                │
         ┌──────▼──────┐
         │  PostgreSQL │
         │    :5432    │
         └─────────────┘
```

### 📦 Технологический стек

#### Frontend
- **Framework**: Next.js 16 (App Router)
- **UI Library**: React 18, TypeScript
- **Styling**: Tailwind CSS, Shadcn UI
- **State**: React Hooks, LocalStorage
- **Theming**: next-themes

#### Backend
- **Framework**: NestJS 11
- **Database**: PostgreSQL 16
- **ORM**: TypeORM с миграциями
- **Auth**: JWT (Passport.js)
- **Validation**: class-validator, class-transformer
- **Docs**: Swagger/OpenAPI

#### Infrastructure
- **Containerization**: Docker, Docker Compose
- **Reverse Proxy**: Nginx
- **Database**: PostgreSQL (Docker)

---

## 🚀 Быстрый старт

### 📋 Требования

- Docker & Docker Compose
- Или Node.js 20+, pnpm

### 🐳 Запуск через Docker (Рекомендуется)

```bash
# 1. Клонируйте репозиторий
git clone https://gitlab.com/edemkaaa/phonerepair.git
cd phonerepair

# 2. Настройте переменные окружения
cp backend/env.example backend/.env
cp env.local.example .env.local

# 3. Запустите все сервисы
docker compose up --build -d

# 4. Примените миграции базы данных
docker compose exec backend node dist/typeorm.config.js migration:run
```

**Готово!** Откройте http://localhost:8080

### 🔧 Локальная разработка

#### Backend

```bash
cd backend
pnpm install
cp env.example .env
# Отредактируйте .env (DATABASE_URL, JWT_SECRET)
pnpm run migration:run
pnpm run start:dev
```

Backend будет доступен на `http://localhost:3000`  
Swagger документация: `http://localhost:3000/docs`

#### Frontend

```bash
# В корне проекта
pnpm install
cp env.local.example .env.local
# Для локальной разработки: NEXT_PUBLIC_API_URL=http://localhost:3000
pnpm dev
```

Frontend будет доступен на `http://localhost:3001`

---

## 📚 Документация

### 🌐 Доступные сервисы

После запуска через Docker:

| Сервис | URL | Описание |
|--------|-----|----------|
| **Frontend** | http://localhost:8080 | Главное приложение |
| **API** | http://localhost:8080/api | REST API |
| **Swagger** | http://localhost:8080/api/docs | API документация |
| **Backend** | http://localhost:3001 | Backend напрямую |
| **PostgreSQL** | localhost:5432 | База данных |

### 🔑 Тестовые аккаунты

Все аккаунты используют пароль: `Password123!`

| Роль | Email | Доступ |
|------|-------|--------|
| 👨‍💼 **Администратор** | `admin@example.com` | Полный доступ ко всем функциям |
| 📝 **Приёмщик** | `receiver@example.com` | Приём ремонтов, создание заявок |
| 🔧 **Мастер** | `master@example.com` | Управление назначенными ремонтами |
| 💰 **Продавец** | `seller@example.com` | Продажи, управление инвентарём |

### 📡 API Endpoints

#### Аутентификация
- `POST /api/auth/register` - Регистрация нового пользователя
- `POST /api/auth/login` - Вход в систему
- `GET /api/auth/me` - Получить текущего пользователя

#### Ремонты
- `GET /api/repairs` - Список ремонтов (с фильтрацией по роли)
- `GET /api/repairs/:id` - Детали ремонта
- `POST /api/repairs` - Создать новый ремонт

#### Продажи
- `GET /api/sales` - Список продаж
- `POST /api/sales` - Создать новую продажу

#### Инвентарь
- `GET /api/inventory` - Список товаров на складе

#### Статистика
- `GET /api/stats/overview` - Общая статистика
- `GET /api/stats/cashflow` - Финансовый поток

Полная документация доступна в Swagger UI: http://localhost:8080/api/docs

---

## 🗄️ База данных

### Структура

- **users** - Пользователи системы
- **repairs** - Заявки на ремонт
- **sales** - Продажи устройств
- **inventory_items** - Товары на складе
- **transactions** - Финансовые транзакции

### Миграции

```bash
# Применить миграции
docker compose exec backend node dist/typeorm.config.js migration:run

# Или локально
cd backend
pnpm run migration:run
```

### Начальные данные

При первом запуске автоматически создаются:
- 4 тестовых пользователя (по одному на каждую роль)
- 3 примера ремонтов
- 2 примера продаж
- 4 товара в инвентаре
- 4 финансовые транзакции

---

## 🌍 Развёртывание через ngrok

Для доступа к приложению из интернета:

```bash
# 1. Установите ngrok
# https://ngrok.com/download

# 2. Запустите туннель
ngrok http http://localhost:8080

# 3. Используйте полученный URL (например: https://abc123.ngrok.io)
```

Все запросы автоматически проксируются через Nginx:
- Frontend: `https://your-url.ngrok.io/`
- API: `https://your-url.ngrok.io/api/`
- Swagger: `https://your-url.ngrok.io/api/docs`

---

## 🛠️ Разработка

### Структура проекта

```
phonerepair/
├── app/                    # Next.js App Router
│   ├── auth/              # Страницы авторизации
│   ├── dashboard/          # Дашборды по ролям
│   ├── repairs/            # Управление ремонтами
│   ├── sales/              # Управление продажами
│   └── admin/              # Административные страницы
├── backend/                # NestJS Backend
│   ├── src/
│   │   ├── auth/           # Аутентификация
│   │   ├── repairs/        # Модуль ремонтов
│   │   ├── sales/          # Модуль продаж
│   │   ├── inventory/      # Модуль инвентаря
│   │   └── stats/           # Модуль статистики
│   └── src/database/
│       └── migrations/     # Миграции БД
├── components/             # React компоненты
│   ├── ui/                 # UI компоненты (Shadcn)
│   └── dashboard/          # Компоненты дашбордов
├── lib/                    # Утилиты и клиенты
├── hooks/                  # React хуки
├── docker-compose.yml      # Docker конфигурация
└── nginx/                  # Nginx конфигурация
```

### Переменные окружения

#### Backend (.env)
```env
DATABASE_URL=postgresql://phone_admin:phone_admin@postgres:5432/phone_service
JWT_SECRET=your-secret-key-here
DB_SSL=false
PORT=3000
```

#### Frontend (.env.local)
```env
NEXT_PUBLIC_API_URL=/api
# Или для локальной разработки:
# NEXT_PUBLIC_API_URL=http://localhost:3000
```

### Полезные команды

```bash
# Backend
cd backend
pnpm run build              # Сборка проекта
pnpm run start:prod         # Запуск в production
pnpm run migration:generate # Создать новую миграцию
pnpm run test               # Запуск тестов

# Frontend
pnpm dev                    # Запуск dev сервера
pnpm build                  # Сборка для production
pnpm start                  # Запуск production сервера

# Docker
docker compose up -d        # Запуск всех сервисов
docker compose down          # Остановка всех сервисов
docker compose logs -f       # Просмотр логов
docker compose restart       # Перезапуск сервисов
```

---

## 🎨 Скриншоты

### Главная страница
Современный дизайн с градиентами и анимациями

### Дашборд
Ролевые дашборды с живой статистикой и быстрыми действиями

### Управление ремонтами
Полный цикл работы с заявками на ремонт

### Тёмная тема
Поддержка светлой и тёмной темы с плавными переходами

---

## 🤝 Вклад в проект

1. Fork проекта
2. Создайте feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit изменения (`git commit -m 'Add some AmazingFeature'`)
4. Push в branch (`git push origin feature/AmazingFeature`)
5. Откройте Merge Request

---

## 📝 Лицензия

Этот проект создан для демонстрационных целей.

---

## 👨‍💻 Автор

- GitLab: [@edemkaaa](https://gitlab.com/edemkaaa)
- Проект: [phonerepair](https://gitlab.com/edemkaaa/phonerepair)

---

<div align="center">

**Сделано с ❤️ используя Next.js и NestJS**

⭐ Если проект вам понравился, поставьте звезду!

</div>
# phonerepair_project
