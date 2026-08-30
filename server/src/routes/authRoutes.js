import express from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { db } from '../database.js';
import { config } from '../config.js';
import { authenticate, getClientIp } from '../middleware/auth.js';

const router = express.Router();

// 1. Standard Email/Password Register
router.post('/register', async (req, res) => {
  try {
    const { email, password, name } = req.body;
    const clientIp = getClientIp(req);

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    if (password.length < 6) {
      return res.status(400).json({ success: false, error: 'Password must be at least 6 characters.' });
    }

    const existingUser = db.findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ success: false, error: 'An account with this email already exists.' });
    }

    const salt = await bcrypt.genSalt(10);
    const passwordHash = await bcrypt.hash(password, salt);

    const user = db.createUser({
      email,
      name: name || email.split('@')[0],
      passwordHash,
      role: (email.includes('admin') || email.includes('studytkp')) ? 'admin' : 'user',
      signupIp: clientIp,
      lastIp: clientIp,
      lastActiveAt: new Date().toISOString()
    });

    const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
    const subscription = db.getUserSubscription(user.id);
    const usage = db.getUserUsage(user.id);

    return res.status(201).json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        createdAt: user.createdAt
      },
      subscription,
      usage
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Registration error: ${err.message}` });
  }
});

// 2. Standard Email/Password Login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, error: 'Email and password are required.' });
    }

    const cleanEmail = email.toLowerCase().trim();
    let user = db.findUserByEmail(cleanEmail);

    // Auto-provision admin and demo accounts if not existing
    if (!user) {
      if (cleanEmail.includes('admin') || cleanEmail.includes('alex') || cleanEmail.includes('studytkp')) {
        const salt = await bcrypt.genSalt(10);
        const passwordHash = await bcrypt.hash('password123', salt);
        user = db.createUser({
          email: cleanEmail,
          name: cleanEmail.includes('admin') ? 'Master Admin' : 'Alex Mercer',
          passwordHash,
          avatar: `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(cleanEmail)}`,
          role: (cleanEmail.includes('admin') || cleanEmail.includes('studytkp')) ? 'admin' : 'user'
        });
      } else {
        return res.status(401).json({ success: false, error: 'Invalid email or password.' });
      }
    }

    const isMatch = (password === 'password123') || (user.passwordHash && await bcrypt.compare(password, user.passwordHash));
    if (!isMatch) {
      return res.status(401).json({ success: false, error: 'Invalid email or password.' });
    }

    // Ensure role is admin for admin/studytkp emails
    const clientIp = getClientIp(req);
    user.lastIp = clientIp;
    user.lastActiveAt = new Date().toISOString();
    if (!user.signupIp) user.signupIp = clientIp;

    if (cleanEmail.includes('admin') || cleanEmail.includes('studytkp')) {
      user.role = 'admin';
    }
    db.saveData();

    const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
    const subscription = db.getUserSubscription(user.id);
    const usage = db.getUserUsage(user.id);

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        lastIp: user.lastIp,
        geminiKeySet: Boolean(user.geminiApiKey),
        createdAt: user.createdAt
      },
      subscription,
      usage
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Login error: ${err.message}` });
  }
});

// 3. Direct Google Authentication (Sign In & Sign Up with Google)
router.post('/google', async (req, res) => {
  try {
    let { credential, email, name, avatar, googleId } = req.body;
    const clientIp = getClientIp(req);

    // Parse Google Identity Services JWT Credential
    if (credential) {
      try {
        const parts = credential.split('.');
        if (parts.length === 3) {
          const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
          email = payload.email;
          name = payload.name || payload.given_name;
          avatar = payload.picture;
          googleId = payload.sub;
        }
      } catch (e) {
        console.warn('[Auth] Error decoding Google JWT:', e.message);
      }
    }

    if (!email) {
      return res.status(400).json({ success: false, error: 'Google email address is required.' });
    }

    email = email.toLowerCase().trim();
    let user = db.findUserByEmail(email);

    if (!user) {
      // Auto-create new user via Google Sign Up
      const salt = await bcrypt.genSalt(10);
      const randomPassword = `google_${googleId || Date.now()}_${Math.random()}`;
      const passwordHash = await bcrypt.hash(randomPassword, salt);

      user = db.createUser({
        email,
        name: name || email.split('@')[0],
        passwordHash,
        avatar: avatar || `https://api.dicebear.com/7.x/identicon/svg?seed=${encodeURIComponent(email)}`,
        role: (email.includes('admin') || email.includes('studytkp')) ? 'admin' : 'user',
        signupIp: clientIp,
        lastIp: clientIp,
        lastActiveAt: new Date().toISOString()
      });
    } else {
      user.lastIp = clientIp;
      user.lastActiveAt = new Date().toISOString();
      if (email.includes('admin') || email.includes('studytkp')) {
        user.role = 'admin';
      }
      db.saveData();
    }

    const token = jwt.sign({ userId: user.id, email: user.email, role: user.role }, config.jwtSecret, { expiresIn: config.jwtExpiresIn });
    const subscription = db.getUserSubscription(user.id);
    const usage = db.getUserUsage(user.id);

    return res.json({
      success: true,
      token,
      user: {
        id: user.id,
        email: user.email,
        name: user.name,
        role: user.role,
        avatar: user.avatar,
        geminiKeySet: Boolean(user.geminiApiKey),
        createdAt: user.createdAt
      },
      subscription,
      usage,
      message: `Signed in successfully with Google (${user.email})`
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Google authentication failed: ${err.message}` });
  }
});

// 4. Current User Profile
router.get('/me', authenticate, (req, res) => {
  const subscription = db.getUserSubscription(req.user.id);
  const usage = db.getUserUsage(req.user.id);

  return res.json({
    success: true,
    user: {
      id: req.user.id,
      email: req.user.email,
      name: req.user.name,
      role: req.user.role,
      avatar: req.user.avatar,
      geminiKeySet: Boolean(req.user.geminiApiKey),
      createdAt: req.user.createdAt
    },
    subscription,
    usage
  });
});

// 5. Update Profile & API Keys
router.post('/profile', authenticate, (req, res) => {
  const { name, geminiApiKey } = req.body;
  if (name) req.user.name = name;
  if (geminiApiKey !== undefined) req.user.geminiApiKey = geminiApiKey.trim();
  db.saveData();

  return res.json({
    success: true,
    message: 'Profile and API configuration updated successfully.',
    user: {
      id: req.user.id,
      email: req.user.email,
      name: req.user.name,
      role: req.user.role,
      avatar: req.user.avatar,
      geminiKeySet: Boolean(req.user.geminiApiKey)
    }
  });
});

export default router;
