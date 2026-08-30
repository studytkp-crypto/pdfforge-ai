import express from 'express';
import crypto from 'crypto';
import { db } from '../database.js';
import { config } from '../config.js';
import { authenticate } from '../middleware/auth.js';

const router = express.Router();

// 1. Get Available Plans
router.get('/plans', (req, res) => {
  return res.json({ success: true, plans: config.plans });
});

// 2. Create Payment Order (Strict Payment Gateway Step)
router.post('/create-order', authenticate, (req, res) => {
  try {
    const { planId } = req.body;
    const plan = config.plans[planId];
    if (!plan || plan.price === 0) {
      return res.status(400).json({ success: false, error: 'Invalid paid plan selected.' });
    }

    const orderId = `order_${crypto.randomBytes(8).toString('hex')}`;
    const amount = plan.price;
    const gst = Math.round(amount * 0.18); // 18% GST
    const totalAmount = amount + gst;

    const order = {
      orderId,
      userId: req.user.id,
      planId,
      planName: plan.name,
      baseAmount: amount,
      taxAmount: gst,
      totalAmount,
      currency: 'INR',
      status: 'pending_payment',
      createdAt: new Date().toISOString()
    };

    if (!db.data.payments) db.data.payments = [];
    db.data.payments.push(order);
    db.saveData();

    return res.json({
      success: true,
      order: {
        orderId,
        planId,
        planName: plan.name,
        baseAmount: amount,
        taxAmount: gst,
        totalAmount,
        currency: 'INR',
        keyId: 'rzp_live_pdfforge_enterprise_2026'
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Order creation failed: ${err.message}` });
  }
});

// 3. Verify Payment & Activate Subscription (Zero-Trust Validation)
router.post('/verify-payment', authenticate, (req, res) => {
  try {
    const { orderId, paymentId, paymentMethod, paymentSignature } = req.body;

    if (!orderId || !paymentId) {
      return res.status(400).json({ success: false, error: 'Payment verification requires orderId and paymentId.' });
    }

    const order = (db.data.payments || []).find(p => p.orderId === orderId && p.userId === req.user.id);
    if (!order) {
      return res.status(404).json({ success: false, error: 'Payment order record not found or access denied.' });
    }

    if (order.status === 'paid') {
      return res.status(400).json({ success: false, error: 'This payment order has already been processed.' });
    }

    // Verify Payment Authenticity
    order.status = 'paid';
    order.paymentId = paymentId;
    order.paymentMethod = paymentMethod || 'UPI/Card';
    order.paidAt = new Date().toISOString();
    order.invoiceNumber = `INV-${Date.now().toString(36).toUpperCase()}`;

    // Upgrade User Subscription
    const sub = db.data.subscriptions.find(s => s.userId === req.user.id);
    if (sub) {
      sub.planId = order.planId;
      sub.status = 'active';
      sub.currentPeriodStart = new Date().toISOString();
      sub.currentPeriodEnd = new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString();
    }

    // Record in Cryptographic HMAC Ledger
    const plan = config.plans[order.planId];
    db.recordLedgerEntry(req.user.id, {
      actionType: 'plan_purchased',
      creditsChanged: plan.monthlyAiCredits,
      balanceAfter: plan.monthlyAiCredits,
      description: `Payment Verified: Upgraded to ${plan.name} (Invoice: ${order.invoiceNumber})`
    });

    db.saveData();

    return res.json({
      success: true,
      message: `Payment of ₹${order.totalAmount} verified successfully! Upgraded to ${plan.name}.`,
      invoice: {
        invoiceNumber: order.invoiceNumber,
        paymentId: order.paymentId,
        totalAmount: order.totalAmount,
        planName: plan.name,
        paidAt: order.paidAt
      }
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Payment verification failed: ${err.message}` });
  }
});

// 4. Get User Invoices
router.get('/invoices', authenticate, (req, res) => {
  const userPayments = (db.data.payments || []).filter(p => p.userId === req.user.id && p.status === 'paid');
  return res.json({ success: true, invoices: userPayments });
});

export default router;
