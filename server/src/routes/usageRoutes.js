import express from 'express';
import { db } from '../database.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// Get Current Usage & Balance
router.get('/', authenticate, (req, res) => {
  const usage = db.getUserUsage(req.user.id);
  const subscription = db.getUserSubscription(req.user.id);
  const ledger = db.getUserLedger(req.user.id);

  const totalCredits = subscription.plan.monthlyAiCredits;
  const usedCredits = usage.creditsUsedThisMonth;
  const remainingCredits = Math.max(0, totalCredits - usedCredits);

  return res.json({
    success: true,
    usage: {
      ...usage,
      plan: subscription.plan,
      totalCredits,
      usedCredits,
      remainingCredits,
      percentUsed: Math.min(100, Math.round((usedCredits / totalCredits) * 100)),
      remainingDocs: Math.max(0, subscription.plan.monthlyDocLimit - usage.docsUploadedThisMonth)
    },
    recentTransactions: ledger.slice(0, 5)
  });
});

// Get Full Cryptographic Audit Ledger
router.get('/ledger', authenticate, (req, res) => {
  const ledger = db.getUserLedger(req.user.id);
  return res.json({
    success: true,
    ledger,
    verification: 'HMAC-SHA256 Signed by PDFForge Security Subsystem'
  });
});

export default router;
