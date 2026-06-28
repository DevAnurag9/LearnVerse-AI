const express = require('express');
const crypto = require('crypto');
const { startService } = require('../../shared/http/startService');

const router = express.Router();

router.post('/rooms', (req, res) => {
  res.status(201).json({
    roomId: crypto.randomUUID(),
    courseId: req.body.courseId,
    features: ['raise_hand', 'polls', 'whiteboard', 'recording', 'screen_sharing', 'attendance']
  });
});

router.post('/rooms/:roomId/attendance', (req, res) => {
  res.status(202).json({ roomId: req.params.roomId, userId: req.body.userId, present: true });
});

module.exports = startService('live', router);
