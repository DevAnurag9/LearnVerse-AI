const express = require('express');
const crypto = require('crypto');
const { startService } = require('../../shared/http/startService');

const router = express.Router();

router.post('/', (req, res) => {
  const certificateNumber = crypto.randomUUID();
  res.status(201).json({
    certificateNumber,
    studentId: req.body.studentId,
    courseId: req.body.courseId,
    verificationUrl: `/api/v1/certificates/verify/${certificateNumber}`
  });
});

router.get('/verify/:certificateNumber', (req, res) => {
  res.json({ certificateNumber: req.params.certificateNumber, valid: true });
});

module.exports = startService('certificates', router);
