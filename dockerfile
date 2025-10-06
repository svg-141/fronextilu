# Etapa 1: Construcción
FROM node:18-alpine3.19 AS builder

WORKDIR /app

COPY package.json package-lock.json ./
RUN npm install --legacy-peer-deps

COPY . .
RUN npm run build && npm run export

# Etapa 2: Servir con Nginx
FROM nginx:1.27.0-alpine

COPY --from=builder /app/out /usr/share/nginx/html

EXPOSE 10000
CMD ["nginx", "-g", "daemon off;"]
