const { AiService } = require('../services/ai.service');

async function processAiJob(job) {
  const service = new AiService();
  const handler = service[job.type];
  if (typeof handler !== 'function') {
    throw new Error(`Unsupported AI job type: ${job.type}`);
  }
  return handler.call(service, job.payload || {});
}

module.exports = { processAiJob };
