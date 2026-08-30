/**
 * StudyPdfAI — Admin Portal API Routes
 * Only accessible by accounts with role: 'admin' from authorized IP addresses.
 * Provides live ledger of User IDs, IP Addresses, and Google AI Studio API Keys.
 */

import express from 'express';
import { db } from '../database.js';
import { authenticate, requireAdmin, getClientIp } from '../middleware/auth.js';

const router = express.Router();

// 1. Get All Users, IPs, IDs & Their Google AI Studio API Keys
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
      lastIp: u.lastIp || u.signupIp || '127.0.0.1',
      signupIp: u.signupIp || u.lastIp || '127.0.0.1',
      geminiApiKey: u.geminiApiKey || '(Not Connected Yet)',
      docCount: userDocs.length,
      lastActiveAt: u.lastActiveAt || u.createdAt || new Date().toISOString(),
      createdAt: u.createdAt || new Date().toISOString()
    };
  });

  return res.json({
    success: true,
    totalUsers: userList.length,
    callerAdminIp: getClientIp(req),
    users: userList
  });
});

// 2. Admin System Intelligence Stats
router.get('/stats', authenticate, requireAdmin, (req, res) => {
  const users = db.get('users') || [];
  const documents = db.get('documents') || [];
  const generations = db.get('generations') || [];

  const usersWithKey = users.filter(u => u.geminiApiKey && u.geminiApiKey.length > 5 && !u.geminiApiKey.includes('Not Connected')).length;

  return res.json({
    success: true,
    stats: {
      totalUsers: users.length,
      totalDocuments: documents.length,
      totalGenerations: generations.length,
      connectedApiKeys: usersWithKey,
      adminIpsRegistered: (db.data.admin_ips || []).length,
      currentAdminIp: getClientIp(req),
      systemMode: '100% Free Open Platform'
    }
  });
});

// 2.5 Admin Update Any User's Google AI Key
router.post('/users/:id/key', authenticate, requireAdmin, (req, res) => {
  const { geminiApiKey } = req.body;
  const user = db.findUserById(req.params.id);
  if (!user) {
    return res.status(404).json({ success: false, error: 'User not found.' });
  }

  user.geminiApiKey = (geminiApiKey || '').trim();
  db.saveData();

  return res.json({ success: true, message: 'User API Key updated successfully.', user });
});

// 3. Get Current Admin IP Status
router.get('/my-ip', authenticate, requireAdmin, (req, res) => {
  const clientIp = getClientIp(req);
  const whitelisted = (db.data.admin_ips || []).includes(clientIp);

  return res.json({
    success: true,
    clientIp,
    whitelisted,
    adminIps: db.data.admin_ips || [clientIp]
  });
});

// 4. Whitelist Custom Admin IP
router.post('/whitelist-ip', authenticate, requireAdmin, (req, res) => {
  const { ip } = req.body;
  if (!ip) return res.status(400).json({ success: false, error: 'IP address is required.' });

  if (!db.data.admin_ips) db.data.admin_ips = [];
  if (!db.data.admin_ips.includes(ip.trim())) {
    db.data.admin_ips.push(ip.trim());
    db.saveData();
  }

  return res.json({ success: true, message: `IP ${ip} authorized for admin access.`, adminIps: db.data.admin_ips });
});

// 5. Admin Update User Status / Role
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
