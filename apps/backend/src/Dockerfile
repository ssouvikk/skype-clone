FROM node:20-alpine AS deps
WORKDIR /repo
RUN npm i -g pnpm@9
COPY pnpm-*.yaml ./
COPY package.json turbo.json tsconfig.base.json ./
COPY packages ./packages
COPY apps/backend ./apps/backend
RUN pnpm install --frozen-lockfile --filter @apps/backend...

FROM node:20-alpine AS build
WORKDIR /repo
RUN npm i -g pnpm@9
COPY --from=deps /repo /repo
WORKDIR /repo/apps/backend
RUN pnpm build

FROM node:20-alpine
WORKDIR /app
COPY --from=build /repo/apps/backend/dist ./dist
COPY --from=build /repo/apps/backend/package.json .
EXPOSE 4000
CMD ["node", "dist/main.js"]
