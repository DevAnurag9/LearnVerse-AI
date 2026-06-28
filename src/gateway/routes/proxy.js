const { createProxyMiddleware } = require('http-proxy-middleware');
const { getPublicCatalog } = require('../../shared/config/services');

const proxies = getPublicCatalog().reduce((acc, service) => {
  acc[service.key] = createProxyMiddleware({
    target: service.internalUrl,
    changeOrigin: true
  });
  return acc;
}, {});

module.exports = proxies;
