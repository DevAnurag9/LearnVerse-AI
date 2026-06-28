const express = require('express');
const { AiService } = require('../services/ai.service');

const router = express.Router();
const service = new AiService();

function asyncRoute(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

router.post('/chat', asyncRoute(async (req, res) => {
  res.json(await service.chat(req.body));
}));

router.post('/quiz', asyncRoute(async (req, res) => {
  res.json(await service.quiz(req.body));
}));

router.post('/summary', asyncRoute(async (req, res) => {
  res.json(await service.summary(req.body));
}));

router.post('/flashcards', asyncRoute(async (req, res) => {
  res.json(await service.flashcards(req.body));
}));

router.post('/notes', asyncRoute(async (req, res) => {
  res.json(await service.notes(req.body));
}));

router.post('/questions', asyncRoute(async (req, res) => {
  res.json(await service.questions(req.body));
}));

module.exports = router;
