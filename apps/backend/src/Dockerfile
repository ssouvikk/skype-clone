FROM node:20-alpine AS base
WORKDIR /app
COPY package*.json ./
RUN npm i -g pnpm@9
COPY . .
RUN pnpm i --frozen-lockfile && pnpm build

FROM node:20-alpine
WORKDIR /app
COPY --from=base /app/dist ./dist
COPY --from=base /app/package.json .
EXPOSE 4000
CMD ["node", "dist/main.js"]
