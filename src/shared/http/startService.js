const config = require('../config/env');
const { services, getPort } = require('../config/services');
const { logger } = require('../utils/logger');
const { createServiceApp } = require('./createServiceApp');

function findService(key) {
  const service = services.find((candidate) => candidate.key === key);
  if (!service) {
    throw new Error(`Unknown service: ${key}`);
  }
  return service;
}

function startService(key, routes) {
  const service = findService(key);
  const app = createServiceApp({ service, routes });
  const port = config[service.portKey] || getPort(service);

  app.listen(port, () => {
    logger.info(`${service.name} running on port ${port}`);
  });

  return app;
}

module.exports = { findService, startService };
