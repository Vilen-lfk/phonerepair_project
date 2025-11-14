FROM node:20-alpine AS deps
RUN apk add --no-cache libc6-compat && corepack enable
WORKDIR /app
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --no-frozen-lockfile

FROM deps AS builder
COPY . .
RUN pnpm run build

FROM node:20-alpine AS production
ENV NODE_ENV=production
RUN corepack enable
WORKDIR /app
COPY --from=builder /app ./
EXPOSE 3000
CMD ["pnpm","start"]


