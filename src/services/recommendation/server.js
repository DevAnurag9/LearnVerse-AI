const express = require('express');
const { startService } = require('../../shared/http/startService');

const router = express.Router();

router.get('/courses', (_req, res) => {
  res.json({ strategy: 'personalized_courses', signals: ['progress', 'ratings', 'goals'], items: [] });
});

router.get('/path', (_req, res) => {
  res.json({ strategy: 'adaptive_learning_path', milestones: [] });
});

router.get('/teachers', (_req, res) => {
  res.json({ strategy: 'teacher_match', signals: ['subject', 'availability', 'rating'], items: [] });
});

router.get('/similar', (_req, res) => {
  res.json({ strategy: 'content_similarity', items: [] });
});

module.exports = startService('recommendation', router);
