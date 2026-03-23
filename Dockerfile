# Etapa 1: build de dependencias y Prisma
FROM node:18 AS builder

WORKDIR /app

# Copia dependencias
COPY package*.json ./

# Instala dependencias (incluyendo Prisma CLI)
RUN npm install

# Copia los esquemas de Prisma y genera el cliente
COPY prisma ./prisma
RUN npx prisma generate

# Copia el resto del código
COPY . .

# Compila NestJS
RUN npm run build


# Etapa 2: Producción final
FROM node:18

# Install GraphicsMagick and Ghostscript for PDF processing
RUN apt-get update && apt-get install -y \
    graphicsmagick \
    ghostscript \
    && rm -rf /var/lib/apt/lists/*

WORKDIR /app

# Copia solo lo necesario desde el builder
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/package*.json ./
COPY --from=builder /app/prisma ./prisma
COPY --from=builder /app/dist ./dist

# Genera nuevamente el cliente de Prisma (opcional, pero seguro)
RUN npx prisma generate

# 🔁 Ejecuta migraciones (si usas migraciones en producción)
# Descomenta esta línea si haces `prisma migrate deploy`
# RUN npx prisma migrate deploy

# Expón el puerto usado por Railway
ENV PORT=3000
EXPOSE 3000


# Comando para iniciar la app Nest
CMD ["node", "/app/dist/src/main.js"]
