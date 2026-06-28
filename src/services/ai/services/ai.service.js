const crypto = require('crypto');

class AiService {
  constructor({ cache } = {}) {
    this.cache = cache;
  }

  async chat({ message, context = [] }) {
    return this.buildResponse('chat', { prompt: message, context });
  }

  async quiz({ sourceText, difficulty = 'intermediate', count = 5 }) {
    const questions = Array.from({ length: Math.max(1, Math.min(count, 20)) }, (_, index) => ({
      id: index + 1,
      prompt: `Question ${index + 1} about the supplied learning material`,
      difficulty,
      options: ['A', 'B', 'C', 'D'],
      answer: 'A'
    }));
    return this.buildResponse('quiz', { sourceText, difficulty, questions });
  }

  async summary({ sourceText, style = 'study-guide' }) {
    return this.buildResponse('summary', {
      style,
      summary: sourceText ? sourceText.split(/\s+/).slice(0, 60).join(' ') : 'No source text supplied'
    });
  }

  async flashcards({ sourceText, count = 8 }) {
    const cards = Array.from({ length: Math.max(1, Math.min(count, 20)) }, (_, index) => ({
      front: `Concept ${index + 1}`,
      back: `Review point generated from ${sourceText ? 'the lesson content' : 'the requested topic'}`
    }));
    return this.buildResponse('flashcards', { cards });
  }

  async notes({ sourceText, format = 'outline' }) {
    return this.buildResponse('notes', {
      format,
      sections: [
        { title: 'Core Ideas', bullets: this.extractBullets(sourceText) },
        { title: 'Practice', bullets: ['Review key definitions', 'Attempt one applied exercise'] }
      ]
    });
  }

  async questions({ sourceText, count = 10 }) {
    const items = Array.from({ length: Math.max(1, Math.min(count, 30)) }, (_, index) => ({
      prompt: `Generated question ${index + 1}`,
      intent: sourceText ? 'check_understanding' : 'discover_prior_knowledge'
    }));
    return this.buildResponse('questions', { questions: items });
  }

  buildResponse(type, payload) {
    const id = crypto.createHash('sha256').update(`${type}:${JSON.stringify(payload)}`).digest('hex').slice(0, 16);
    return {
      id,
      type,
      provider: process.env.OPENAI_API_KEY ? 'openai' : 'local-deterministic',
      createdAt: new Date().toISOString(),
      data: payload
    };
  }

  extractBullets(text = '') {
    const words = text.split(/\s+/).filter(Boolean);
    if (!words.length) {
      return ['Define the objective', 'Connect the concept to an example', 'Test recall after the lesson'];
    }
    return [
      words.slice(0, 12).join(' '),
      words.slice(12, 24).join(' ') || 'Revisit examples and edge cases',
      words.slice(24, 36).join(' ') || 'Summarize the material in your own words'
    ];
  }
}

module.exports = { AiService };
