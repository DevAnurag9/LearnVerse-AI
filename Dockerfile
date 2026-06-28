FROM node:20-alpine AS builder

WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev

FROM node:20-alpine

WORKDIR /app
RUN apk add --no-cache ffmpeg
COPY --from=builder /app/node_modules ./node_modules
COPY . .

ARG SERVICE
ENV SERVICE=$SERVICE

RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001 -G nodejs && \
    chown -R nodejs:nodejs /app

USER nodejs

EXPOSE 3000-3014 8000

HEALTHCHECK --interval=30s --timeout=10s --start-period=40s --retries=3 \
  CMD node -e "require('http').get('http://localhost:' + (process.env.PORT || process.env.GATEWAY_PORT || process.env.AI_PORT || 8000) + '/health', (r) => { r.statusCode === 200 ? process.exit(0) : process.exit(1); }).on('error', () => process.exit(1))"

CMD ["sh", "-c", "if [ \"$SERVICE\" = \"gateway\" ]; then node src/gateway/server.js; else node src/services/${SERVICE}/server.js; fi"]
