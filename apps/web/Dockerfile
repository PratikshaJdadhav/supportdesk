FROM node:20-alpine AS build
WORKDIR /app
COPY apps/web/package*.json ./apps/web/
COPY packages/shared ./packages/shared
WORKDIR /app/apps/web
RUN npm ci
RUN ln -s /app/apps/web/node_modules /app/node_modules
COPY apps/web/ ./
ARG VITE_API_BASE_URL=http://localhost:3000
ENV VITE_API_BASE_URL=$VITE_API_BASE_URL
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/apps/web/dist /usr/share/nginx/html
COPY apps/web/nginx.conf /etc/nginx/conf.d/default.conf
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
