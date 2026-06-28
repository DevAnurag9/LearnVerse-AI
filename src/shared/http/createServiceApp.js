const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const { limiter } = require('../middleware/rateLimiter');
const { logger } = require('../utils/logger');

function createServiceApp({ service, routes }) {
  const app = express();

  app.disable('x-powered-by');
  app.use(helmet());
  app.use(cors({ origin: process.env.CORS_ORIGIN || '*', credentials: true }));
  app.use(express.json({ limit: '2mb' }));
  app.use(limiter);

  app.get('/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: service.key,
      name: service.name,
      version: process.env.npm_package_version || '1.0.0',
      timestamp: new Date().toISOString(),
      capabilities: service.capabilities
    });
  });

  app.get('/metrics', (_req, res) => {
    res.type('text/plain').send([
      '# HELP learnverse_service_info LearnVerse AI service metadata',
      '# TYPE learnverse_service_info gauge',
      `learnverse_service_info{service="${service.key}",name="${service.name}"} 1`
    ].join('\n'));
  });

  if (routes) {
    app.use(service.basePath, routes);
  }

  app.use((req, res) => {
    res.status(404).json({
      error: 'route_not_found',
      route: `${req.method} ${req.originalUrl}`,
      service: service.key
    });
  });

  app.use((err, _req, res, _next) => {
    logger.error(err.stack || err.message);
    res.status(err.statusCode || 500).json({
      error: err.code || 'internal_error',
      message: err.expose ? err.message : 'Unexpected service failure'
    });
  });

  return app;
}

module.exports = { createServiceApp };
