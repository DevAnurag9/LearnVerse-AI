const express = require('express');
const { startService } = require('../../shared/http/startService');

const router = express.Router();

router.get('/me', (_req, res) => {
  res.json({ id: 'current-user', role: 'student', preferences: {} });
});

router.patch('/me/preferences', (req, res) => {
  res.json({ updated: true, preferences: req.body });
});

module.exports = startService('users', router);
