# Etapa 1: Construcción
FROM node:18-alpine3.19 AS builder

# Establecer el directorio de trabajo
WORKDIR /app

# Copiar los archivos necesarios
COPY package.json package-lock.json ./

# Instalar dependencias
RUN npm install --legacy-peer-deps

# Copiar el resto de los archivos
COPY . .

# Construir la aplicación
RUN npm run build

# Etapa 2: Servir la aplicación
FROM nginx:1.27.0-alpine

# Copiar los archivos construidos desde la etapa anterior
COPY --from=builder /app/.next/static /usr/share/nginx/html/_next/static
COPY --from=builder /app/public /usr/share/nginx/html

# Copiar configuración personalizada de Nginx si tienes (opcional)
# COPY nginx.conf /etc/nginx/nginx.conf

# Exponer el puerto 10000
EXPOSE 10000

# Comando por defecto para iniciar Nginx
CMD ["nginx", "-g", "daemon off;"]