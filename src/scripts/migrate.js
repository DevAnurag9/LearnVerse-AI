const { buildMigrationPlan } = require('../shared/database/migrations');

const plan = buildMigrationPlan();

process.stdout.write(`${JSON.stringify({ product: 'LearnVerse AI', migrations: plan }, null, 2)}\n`);
