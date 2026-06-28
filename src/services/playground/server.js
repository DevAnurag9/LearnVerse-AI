const express = require('express');
const crypto = require('crypto');
const { startService } = require('../../shared/http/startService');

const router = express.Router();
const languages = ['cpp', 'java', 'python', 'javascript'];

router.get('/languages', (_req, res) => {
  res.json({ languages });
});

router.post('/submissions', (req, res) => {
  const language = req.body.language;
  if (!languages.includes(language)) {
    return res.status(422).json({ error: 'unsupported_language', languages });
  }
  return res.status(202).json({
    submissionId: crypto.randomUUID(),
    language,
    status: 'queued',
    testCases: req.body.testCases || []
  });
});

module.exports = startService('playground', router);
