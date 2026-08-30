import express from 'express';
import { db } from '../database.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// Admin Metrics & Stats
router.get('/stats', authenticate, requireAdmin, (req, res) => {
  const stats = db.getAdminStats();
  return res.json({ success: true, stats });
});

// Admin User Management
router.post('/users/:id/status', authenticate, requireAdmin, (req, res) => {
  const { status } = req.body;
  const user = db.findUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }

  user.status = status; // 'active' | 'suspended'
  db.saveData();

  return res.json({ success: true, message: `User status updated to ${status}.` });
});

export default router;
