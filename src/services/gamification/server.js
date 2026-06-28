const express = require('express');
const { startService } = require('../../shared/http/startService');

const router = express.Router();

router.get('/profile/:userId', (req, res) => {
  res.json({ userId: req.params.userId, xp: 0, streak: 0, badges: [], achievements: [] });
});

router.post('/events', (req, res) => {
  res.status(202).json({ accepted: true, event: req.body.type, xpAwarded: 0 });
});

router.get('/leaderboards', (_req, res) => {
  res.json({ scope: 'global', entries: [] });
});

module.exports = startService('gamification', router);
