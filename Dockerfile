# Stage 1: Build Angular app
FROM node:22.14.0 AS builder
# Set the working directory
WORKDIR /app
COPY package*.json ./
RUN npm install --legacy-peer-deps
COPY . .
RUN npm run build 
# Stage 2: Create production image with Nginx on Alpine Edge
FROM nginx:1.26-alpine AS production

# Switch repository to Alpine edge for updated libexpat
RUN echo "https://dl-cdn.alpinelinux.org/alpine/edge/main" >> /etc/apk/repositories && \

    echo "https://dl-cdn.alpinelinux.org/alpine/edge/community" >> /etc/apk/repositories && \
    apk update && apk upgrade && \
    apk add --no-cache curl libexpat

COPY --from=builder /app/dist/find-me-frontend\browser /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf
