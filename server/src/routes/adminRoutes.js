/**
 * StudyPdfAI — Admin Portal API Routes
 * Only accessible by accounts with role: 'admin'. Allows viewing all registered users and their Google AI Studio API Keys.
 */

import express from 'express';
import { db } from '../database.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';

const router = express.Router();

// 1. Get All Users & Their Google AI Studio API Keys
router.get('/users', authenticate, requireAdmin, (req, res) => {
  const users = db.get('users') || [];
  const documents = db.get('documents') || [];

  const userList = users.map(u => {
    const userDocs = documents.filter(d => d.userId === u.id || !d.userId);
    return {
      id: u.id,
      name: u.name || 'Scholar User',
      email: u.email,
      role: u.role || 'user',
      status: u.status || 'active',
      geminiApiKey: u.geminiApiKey || '(Not Connected Yet)',
      docCount: userDocs.length,
      createdAt: u.createdAt || new Date().toISOString()
    };
  });

  return res.json({
    success: true,
    totalUsers: userList.length,
    users: userList
  });
});

// 2. Admin System Overview Stats
router.get('/stats', authenticate, requireAdmin, (req, res) => {
  const users = db.get('users') || [];
  const documents = db.get('documents') || [];
  const generations = db.get('generations') || [];

  const usersWithKey = users.filter(u => u.geminiApiKey && u.geminiApiKey.startsWith('AIzaSy')).length;

  return res.json({
    success: true,
    stats: {
      totalUsers: users.length,
      totalDocuments: documents.length,
      totalGenerations: generations.length,
      connectedApiKeys: usersWithKey,
      systemMode: '100% Free Open Platform'
    }
  });
});

// 3. Admin Update User Status / Role
router.post('/users/:id/status', authenticate, requireAdmin, (req, res) => {
  const { status, role } = req.body;
  const user = db.findUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }

  if (status) user.status = status;
  if (role) user.role = role;
  db.saveData();

  return res.json({ success: true, message: `User record updated.`, user });
});

export default router;
