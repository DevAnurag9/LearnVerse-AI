const express = require('express');
const crypto = require('crypto');
const { startService } = require('../../shared/http/startService');

const router = express.Router();

router.get('/', (_req, res) => {
  res.json({ items: [], filters: ['category', 'level', 'rating', 'price'] });
});

router.post('/', (req, res) => {
  res.status(201).json({ id: crypto.randomUUID(), status: 'draft', ...req.body });
});

router.post('/:courseId/enrollments', (req, res) => {
  res.status(201).json({ courseId: req.params.courseId, studentId: req.body.studentId, progress: 0 });
});

router.post('/:courseId/publish', (req, res) => {
  res.json({ courseId: req.params.courseId, status: 'published' });
});

module.exports = startService('courses', router);
