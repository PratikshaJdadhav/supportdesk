FROM node:20-alpine

WORKDIR /app

COPY apps/api/package*.json ./

RUN npm ci

COPY . .

WORKDIR /app/apps/api

RUN npm run build

EXPOSE 3000

USER node

CMD ["node","dist/apps/api/src/server.js"]
