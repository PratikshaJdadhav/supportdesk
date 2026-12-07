FROM node:22-alpine
WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY apps/api/package*.json ./apps/api/
RUN npm ci --prefix apps/api

COPY . .

RUN npx prisma generate --config prisma7.config.ts

WORKDIR /app/apps/api
RUN npm run build

EXPOSE 3000
USER node
CMD ["node","dist/apps/api/src/server.js"]
