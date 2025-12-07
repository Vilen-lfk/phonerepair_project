FROM node:20-alpine
RUN npm install -g pnpm
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --no-frozen-lockfile
COPY . .

# ✅ билдим через Nest CLI, который у тебя уже есть в devDependencies
RUN pnpm install   # ← пересоздаёт виртуальное хранилище модулей
RUN pnpm exec nest build

EXPOSE 3000
CMD ["node", "dist/src/main.js"]
