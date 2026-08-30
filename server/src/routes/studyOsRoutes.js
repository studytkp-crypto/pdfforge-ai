/**
 * StudyPdfAI — My Study OS & Analytics API Routes
 */

import { Router } from 'express';
import { db } from '../database.js';

const router = Router();

// GET /api/study-os/stats — Full Study OS dashboard data
router.get('/stats', (req, res) => {
  const os = db.getStudyOs();
  const docs = db.get('documents');
  res.json({
    success: true,
    stats: {
      ...os,
      totalDocuments: docs.length,
      recentDocs: docs.slice(0, 4)
    }
  });
});

// POST /api/study-os/task-toggle — Check/uncheck today's study plan task
router.post('/task-toggle', (req, res) => {
  const { taskId, done } = req.body;
  const os = db.getStudyOs();
  const task = (os.todayPlan || []).find(t => t.id === taskId);
  if (task) {
    task.done = !!done;
    db.save();
  }
  res.json({ success: true, todayPlan: os.todayPlan });
});

// POST /api/study-os/mistake — Log a quiz mistake to Mistake Notebook
router.post('/mistake', (req, res) => {
  const { question, userAnswer, correctAnswer, mistakeType, explanation, documentName } = req.body;
  const notebook = db.logMistake({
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
  const os = db.getStudyOs();
  res.json({ success: true, mistakeNotebook: os.mistakeNotebook || [] });
});

// POST /api/study-os/countdown — Update target exam countdown
router.post('/countdown', (req, res) => {
  const { examName, targetDate } = req.body;
  const target = new Date(targetDate);
  const diffDays = Math.max(0, Math.ceil((target - Date.now()) / (1000 * 60 * 60 * 24)));

  const os = db.updateStudyOs({
    examCountdown: {
      examName: examName || 'Final Exam',
      targetDate: target.toISOString(),
      daysLeft: diffDays
    }
  });

  res.json({ success: true, examCountdown: os.examCountdown });
});

export default router;
