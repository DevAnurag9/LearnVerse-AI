const express = require('express');
const { startService } = require('../../shared/http/startService');

const router = express.Router();

router.get('/overview', (_req, res) => {
  res.json({
    revenue: { currency: 'USD', gross: 0, refunds: 0 },
    engagement: { activeStudents: 0, averageWatchMinutes: 0 },
    completion: { courseCompletionRate: 0 },
    retention: { thirtyDayRetention: 0 }
  });
});

router.get('/teachers/:teacherId', (req, res) => {
  res.json({ teacherId: req.params.teacherId, courses: 0, students: 0, revenue: 0 });
});

module.exports = startService('analytics', router);
