const { startService } = require('../../shared/http/startService');
const routes = require('./routes/ai.routes');

module.exports = startService('ai', routes);
