/**
 * StudyPdfAI — Dynamic Spaced Repetition & Study OS API Routes
 */

import { Router } from 'express';
import { db } from '../database.js';
import { authenticate } from '../middleware/auth.js';

const router = Router();

// GET /api/study-os/stats — Real dynamic calculations
router.get('/stats', (req, res) => {
  const userId = req.headers.authorization ? req.user?.id : null;
  const stats = db.getUserStudyStats(userId);
  res.json({ success: true, stats });
});

// POST /api/study-os/review-card — Interactive card review
router.post('/review-card', (req, res) => {
  const { cardId, status } = req.body;
  const userId = req.user?.id || 'demo_user';
  const updatedStats = db.recordCardReview(userId, cardId, status);
  res.json({ success: true, stats: updatedStats });
});

// POST /api/study-os/reset — Reset metrics to fresh baseline
router.post('/reset', (req, res) => {
  const userId = req.user?.id || 'demo_user';
  const freshStats = db.resetUserStats(userId);
  res.json({ success: true, message: 'Study OS metrics reset to fresh baseline.', stats: freshStats });
});

// POST /api/study-os/mistake — Log a quiz mistake to Mistake Notebook
router.post('/mistake', (req, res) => {
  const { question, userAnswer, correctAnswer, mistakeType, explanation, documentName } = req.body;
  const userId = req.user?.id || null;
  const notebook = db.logMistake({
    userId,
    question,
    userAnswer,
    correctAnswer,
    mistakeType: mistakeType || 'Concept Mistake',
    explanation: explanation || 'Detailed conceptual reteaching.',
    documentName: documentName || 'Course Document'
  });
  res.json({ success: true, mistakeNotebook: notebook });
});

// GET /api/study-os/mistakes — Get all logged mistakes
router.get('/mistakes', (req, res) => {
  const userId = req.user?.id || null;
  const mistakes = db.getMistakes(userId);
  res.json({ success: true, mistakeNotebook: mistakes });
});

export default router;
