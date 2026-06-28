require('dotenv').config();
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { createProxyMiddleware } = require('http-proxy-middleware');

const config = require('../shared/config/env');
const { getPublicCatalog } = require('../shared/config/services');
const { logger } = require('../shared/utils/logger');
const { limiter } = require('../shared/middleware/rateLimiter');

const app = express();
const PORT = config.GATEWAY_PORT;

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(limiter);

app.get('/health', (req, res) => {
  const catalog = getPublicCatalog();
  res.json({
    status: 'ok',
    product: 'LearnVerse AI',
    tagline: 'Learn Smarter. Teach Better.',
    service: 'gateway',
    timestamp: new Date().toISOString(),
    services: catalog.map((service) => ({
      key: service.key,
      name: service.name,
      basePath: service.basePath,
      health: `${service.internalUrl}/health`
    }))
  });
});

app.get('/api/v1', (_req, res) => {
  res.json({
    product: 'LearnVerse AI',
    organization: 'DevAnurag9',
    apiVersion: 'v1',
    services: getPublicCatalog()
  });
});

for (const service of getPublicCatalog()) {
  app.use(service.basePath, createProxyMiddleware({
    target: service.internalUrl,
    changeOrigin: true
  }));
}

app.use('/ws/chat', createProxyMiddleware({
  target: `ws://localhost:${config.CHAT_PORT}`,
  ws: true,
  changeOrigin: true
}));

// WebSocket for signaling
app.use('/ws/signaling', createProxyMiddleware({
  target: `ws://localhost:${config.SIGNALING_PORT}`,
  ws: true,
  changeOrigin: true
}));

// WebSocket for media
app.use('/ws/media', createProxyMiddleware({
  target: `ws://localhost:${config.MEDIA_PORT}`,
  ws: true,
  changeOrigin: true
}));

// 404 handler
app.use((req, res) => {
  res.status(404).json({ error: `Route not found: ${req.method} ${req.path}` });
});

// Error handler
app.use((err, req, res, next) => {
  logger.error(err.stack);
  res.status(500).json({ error: 'Internal server error' });
});

app.listen(PORT, () => {
  logger.info(`LearnVerse AI Gateway running on port ${PORT}`);
  for (const service of getPublicCatalog()) {
    logger.info(`  ${service.basePath} -> ${service.name} (${service.port})`);
  }
});

module.exports = app;
