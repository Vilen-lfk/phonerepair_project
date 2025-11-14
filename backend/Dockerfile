FROM node:20-alpine AS base
RUN corepack enable
WORKDIR /app

FROM base AS deps
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --no-frozen-lockfile

FROM deps AS build
COPY . .
RUN pnpm run build

FROM base AS production
ENV NODE_ENV=production
ENV CI=true
WORKDIR /app
COPY --from=build /app/package.json /app/pnpm-lock.yaml ./
RUN pnpm install --prod --ignore-scripts --prefer-offline
COPY --from=build /app/dist ./dist
EXPOSE 3000
CMD ["pnpm","run","start:prod"]


