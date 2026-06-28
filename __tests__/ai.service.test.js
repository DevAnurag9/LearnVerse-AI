const { AiService } = require('../src/services/ai/services/ai.service');

describe('AiService', () => {
  it('generates deterministic quiz payloads', async () => {
    const service = new AiService();
    const result = await service.quiz({ sourceText: 'Dependency injection improves testability.', count: 3 });

    expect(result.type).toBe('quiz');
    expect(result.data.questions).toHaveLength(3);
    expect(result.provider).toBe('local-deterministic');
  });

  it('creates study notes when source text is empty', async () => {
    const service = new AiService();
    const result = await service.notes({});

    expect(result.type).toBe('notes');
    expect(result.data.sections[0].bullets.length).toBeGreaterThan(0);
  });
});
