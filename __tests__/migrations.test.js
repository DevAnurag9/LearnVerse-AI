const { buildMigrationPlan } = require('../src/shared/database/migrations');

describe('migration plan', () => {
  it('covers the core LearnVerse collections', () => {
    const collections = buildMigrationPlan().map((item) => item.collection);

    expect(collections).toEqual(expect.arrayContaining([
      'users',
      'courses',
      'lectures',
      'videos',
      'payments',
      'transactions',
      'messages',
      'notifications',
      'certificates',
      'achievements',
      'leaderboards',
      'submissions'
    ]));
  });
});
