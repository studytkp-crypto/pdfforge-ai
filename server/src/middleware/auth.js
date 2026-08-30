import jwt from 'jsonwebtoken';
import { config } from '../config.js';
import { db } from '../database.js';

export function authenticate(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ success: false, error: 'Authentication required. Please log in.' });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, config.jwtSecret);
    const user = db.findUserById(decoded.userId);
    if (!user) {
      return res.status(401).json({ success: false, error: 'User account no longer exists.' });
    }
    if (user.status === 'suspended') {
      return res.status(403).json({ success: false, error: 'Your account has been suspended by administration.' });
    }

    req.user = user;
    next();
  } catch (err) {
    return res.status(401).json({ success: false, error: 'Invalid or expired session token.' });
  }
}

export function requireAdmin(req, res, next) {
  if (!req.user || req.user.role !== 'admin') {
    return res.status(403).json({ success: false, error: 'Access denied. Administrator privileges required.' });
  }
  next();
}

export function getCreditCostForType(type) {
  switch (type) {
    case 'notes':
    case 'flashcards':
    case 'summary':
      return 1;
    case 'quiz':
    case 'revision_sheet':
    case 'audio_lesson':
    case 'study_plan':
      return 2;
    case 'exam':
    case 'presentation':
    case 'mindmap':
    case 'research':
      return 3;
    case 'comparison':
      return 4;
    default:
      return 1;
  }
}

export function checkCredits(creditsNeeded = 1) {
  return (req, res, next) => {
    const userId = req.user.id;
    const sub = db.getUserSubscription(userId);
    const usage = db.getUserUsage(userId);

    const cost = req.body.type ? getCreditCostForType(req.body.type) : creditsNeeded;
    const maxCredits = sub.plan.monthlyAiCredits;
    const available = Math.max(0, maxCredits - usage.creditsUsedThisMonth);

    if (available < cost) {
      return res.status(402).json({
        success: false,
        error: `AI Credit limit reached. Required ${cost} credits for this action, but only ${available} remaining (${usage.creditsUsedThisMonth}/${maxCredits} used).`,
        code: 'CREDIT_LIMIT_REACHED',
        quota: { available, required: cost, total: maxCredits, used: usage.creditsUsedThisMonth }
      });
    }

    req.calculatedCreditCost = cost;
    next();
  };
}

export function checkUploadLimit(req, res, next) {
  const userId = req.user.id;
  const sub = db.getUserSubscription(userId);
  const usage = db.getUserUsage(userId);

  const maxDocs = sub.plan.monthlyDocLimit;
  if (usage.docsUploadedThisMonth >= maxDocs) {
    return res.status(402).json({
      success: false,
      error: `Monthly document upload limit reached (${usage.docsUploadedThisMonth}/${maxDocs}). Upgrade your plan to upload more.`,
      code: 'UPLOAD_LIMIT_REACHED',
      quota: { used: usage.docsUploadedThisMonth, total: maxDocs }
    });
  }
  next();
}
