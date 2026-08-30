import express from 'express';
import { db } from '../database.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// List Projects
router.get('/', authenticate, (req, res) => {
  const projects = db.getUserProjects(req.user.id);
  return res.json({ success: true, projects });
});

// Create Project
router.post('/', authenticate, (req, res) => {
  const { title, description, color, icon } = req.body;
  if (!title) {
    return res.status(400).json({ success: false, error: 'Project title is required.' });
  }

  const project = db.createProject(req.user.id, { title, description, color, icon });
  return res.status(201).json({ success: true, project });
});

export default router;
