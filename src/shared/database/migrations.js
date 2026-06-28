const { collections, indexes } = require('../domain/catalog');

function buildMigrationPlan() {
  return Object.entries(collections).map(([collection, fields]) => ({
    collection,
    validation: {
      required: fields.slice(0, Math.min(fields.length, 3)),
      knownFields: fields
    },
    indexes: indexes[collection] || []
  }));
}

module.exports = { buildMigrationPlan };
