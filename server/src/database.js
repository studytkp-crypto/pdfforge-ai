import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { config } from './config.js';

class Database {
  constructor() {
    this.dbPath = path.join(config.dataDir, 'pdfforge_store.json');
    this.ledgerSecret = config.jwtSecret + '_ledger_secure_hmac_2026';
    this.userLocks = new Map(); // Mutex per user to prevent concurrent race conditions
    this.ensureDirectories();
    this.data = this.loadData();
  }

  ensureDirectories() {
    if (!fs.existsSync(config.dataDir)) {
      fs.mkdirSync(config.dataDir, { recursive: true });
    }
    if (!fs.existsSync(config.uploadDir)) {
      fs.mkdirSync(config.uploadDir, { recursive: true });
    }
  }

  loadData() {
    try {
      if (fs.existsSync(this.dbPath)) {
        const raw = fs.readFileSync(this.dbPath, 'utf8');
        const parsed = JSON.parse(raw);
        if (!parsed.credit_ledger) parsed.credit_ledger = [];
        return parsed;
      }
    } catch (err) {
      console.error('[DB] Warning loading store. Reinitializing clean database.', err.message);
    }

    const defaultSchema = {
      users: [],
      subscriptions: [],
      usage: [],
      credit_ledger: [],
      projects: [],
      documents: [],
      generations: [],
      chats: [],
      notifications: [],
      admin_logs: []
    };

    this.saveData(defaultSchema);
    return defaultSchema;
  }

  saveData(data = this.data) {
    try {
      const tempPath = `${this.dbPath}.tmp`;
      fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
      fs.renameSync(tempPath, this.dbPath);
    } catch (err) {
      console.error('[DB] Write error:', err.message);
    }
  }

  // --- Users Table ---
  findUserByEmail(email) {
    return this.data.users.find(u => u.email.toLowerCase() === email.toLowerCase().trim());
  }

  findUserById(id) {
    return this.data.users.find(u => u.id === id);
  }

  createUser(userObj) {
    const newUser = {
      id: `usr_${crypto.randomBytes(6).toString('hex')}`,
      email: userObj.email.toLowerCase().trim(),
      name: userObj.name || userObj.email.split('@')[0],
      passwordHash: userObj.passwordHash,
      role: userObj.role || 'user',
      avatar: userObj.avatar || `https://api.dicebear.com/7.x/shapes/svg?seed=${encodeURIComponent(userObj.email)}`,
      createdAt: new Date().toISOString(),
      status: 'active'
    };

    this.data.users.push(newUser);

    // Initial Subscription
    this.data.subscriptions.push({
      userId: newUser.id,
      planId: 'free',
      status: 'active',
      currentPeriodStart: new Date().toISOString(),
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    });

    // Initial Usage Record
    this.data.usage.push({
      userId: newUser.id,
      docsUploadedThisMonth: 0,
      creditsUsedThisMonth: 0,
      totalGenerations: 0,
      storageBytes: 0,
      lastResetDate: new Date().toISOString()
    });

    // Default Starter Project
    this.data.projects.push({
      id: `proj_${crypto.randomBytes(4).toString('hex')}`,
      userId: newUser.id,
      title: 'General Knowledge Workspace',
      description: 'Primary project folder for all initial uploads and study notes',
      color: '#38bdf8',
      icon: 'folder',
      createdAt: new Date().toISOString()
    });

    // Initial Welcome Ledger Entry
    this.recordLedgerEntry(newUser.id, {
      actionType: 'account_created',
      creditsChanged: 0,
      balanceAfter: 50,
      description: 'Initial account activation with 50 Free AI credits'
    });

    this.saveData();
    return newUser;
  }

  // --- Cryptographic HMAC Ledger & Atomic Deduction Engine ---
  generateHmac(dataString) {
    return crypto.createHmac('sha256', this.ledgerSecret).update(dataString).digest('hex');
  }

  recordLedgerEntry(userId, { actionType, creditsChanged, balanceAfter, description = '' }) {
    if (!this.data.credit_ledger) this.data.credit_ledger = [];

    const timestamp = new Date().toISOString();
    const payload = `${userId}|${actionType}|${creditsChanged}|${balanceAfter}|${timestamp}`;
    const hmacSignature = this.generateHmac(payload);

    const entry = {
      id: `tx_${crypto.randomBytes(6).toString('hex')}`,
      userId,
      actionType,
      creditsChanged,
      balanceAfter,
      description,
      timestamp,
      hmacSignature
    };

    this.data.credit_ledger.unshift(entry);
    return entry;
  }

  getUserLedger(userId) {
    if (!this.data.credit_ledger) return [];
    return this.data.credit_ledger.filter(tx => tx.userId === userId).slice(0, 30);
  }

  /**
   * Atomic, tamper-proof credit deduction with Mutex Lock
   */
  async deductCreditsAtomic(userId, amount, actionType, metadata = {}) {
    // Acquire Mutex Lock for User
    while (this.userLocks.get(userId)) {
      await new Promise(r => setTimeout(r, 20));
    }
    this.userLocks.set(userId, true);

    try {
      const sub = this.getUserSubscription(userId);
      const usage = this.getUserUsage(userId);
      const maxCredits = sub.plan.monthlyAiCredits;

      const currentUsed = usage.creditsUsedThisMonth;
      const remainingBefore = Math.max(0, maxCredits - currentUsed);

      if (remainingBefore < amount) {
        throw new Error(`INSUFFICIENT_CREDITS: Required ${amount} credits, but only ${remainingBefore} remaining.`);
      }

      // Increment Usage
      usage.creditsUsedThisMonth += amount;
      usage.totalGenerations += 1;
      const remainingAfter = Math.max(0, maxCredits - usage.creditsUsedThisMonth);

      // Record Cryptographic Ledger
      const tx = this.recordLedgerEntry(userId, {
        actionType,
        creditsChanged: -amount,
        balanceAfter: remainingAfter,
        description: `Deducted ${amount} credit(s) for ${actionType.replace('_', ' ')}`
      });

      this.saveData();
      return { success: true, remaining: remainingAfter, transaction: tx };
    } finally {
      this.userLocks.delete(userId);
    }
  }

  // --- Entitlements & Usage ---
  getUserUsage(userId) {
    let u = this.data.usage.find(x => x.userId === userId);
    if (!u) {
      u = {
        userId,
        docsUploadedThisMonth: 0,
        creditsUsedThisMonth: 0,
        totalGenerations: 0,
        storageBytes: 0,
        lastResetDate: new Date().toISOString()
      };
      this.data.usage.push(u);
      this.saveData();
    }
    return u;
  }

  getUserSubscription(userId) {
    let sub = this.data.subscriptions.find(x => x.userId === userId);
    if (!sub) {
      sub = {
        userId,
        planId: 'free',
        status: 'active',
        currentPeriodStart: new Date().toISOString(),
        currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
      };
      this.data.subscriptions.push(sub);
      this.saveData();
    }
    const plan = config.plans[sub.planId] || config.plans.free;
    return { ...sub, plan };
  }

  incrementUsage(userId, { docs = 0, credits = 0, generations = 0, bytes = 0 }) {
    const u = this.getUserUsage(userId);
    u.docsUploadedThisMonth += docs;
    u.creditsUsedThisMonth += credits;
    u.totalGenerations += generations;
    u.storageBytes += bytes;
    this.saveData();
    return u;
  }

  // --- Projects ---
  getUserProjects(userId) {
    return this.data.projects.filter(p => p.userId === userId);
  }

  createProject(userId, { title, description, color, icon }) {
    const proj = {
      id: `proj_${crypto.randomBytes(4).toString('hex')}`,
      userId,
      title: title || 'Untitled Project',
      description: description || '',
      color: color || '#38bdf8',
      icon: icon || 'folder',
      createdAt: new Date().toISOString()
    };
    this.data.projects.push(proj);
    this.saveData();
    return proj;
  }

  // --- Documents ---
  getUserDocuments(userId) {
    return this.data.documents.filter(d => d.userId === userId);
  }

  getDocumentById(docId, userId) {
    return this.data.documents.find(d => d.id === docId && (!userId || d.userId === userId));
  }

  createDocument(docObj) {
    const newDoc = {
      id: `doc_${crypto.randomBytes(6).toString('hex')}`,
      userId: docObj.userId,
      projectId: docObj.projectId || null,
      filename: docObj.filename,
      originalName: docObj.originalName,
      mimeType: docObj.mimeType || 'application/pdf',
      sizeBytes: docObj.sizeBytes || 0,
      pageCount: docObj.pageCount || 1,
      status: 'ready',
      isFavorite: false,
      createdAt: new Date().toISOString(),
      textContent: docObj.textContent || '',
      summary: docObj.summary || '',
      chunks: docObj.chunks || []
    };
    this.data.documents.unshift(newDoc);
    this.incrementUsage(docObj.userId, { docs: 1, bytes: docObj.sizeBytes });
    this.saveData();
    return newDoc;
  }

  deleteDocument(docId, userId) {
    const idx = this.data.documents.findIndex(d => d.id === docId && d.userId === userId);
    if (idx !== -1) {
      const [removed] = this.data.documents.splice(idx, 1);
      this.data.generations = this.data.generations.filter(g => g.documentId !== docId);
      this.data.chats = this.data.chats.filter(c => c.documentId !== docId);
      this.saveData();
      return removed;
    }
    return null;
  }

  toggleFavorite(docId, userId) {
    const doc = this.getDocumentById(docId, userId);
    if (doc) {
      doc.isFavorite = !doc.isFavorite;
      this.saveData();
      return doc.isFavorite;
    }
    return false;
  }

  // --- Generations ---
  getUserGenerations(userId, docId = null) {
    return this.data.generations.filter(g => g.userId === userId && (!docId || g.documentId === docId));
  }

  getGenerationById(genId, userId) {
    return this.data.generations.find(g => g.id === genId && (!userId || g.userId === userId));
  }

  createGeneration(genObj) {
    const newGen = {
      id: `gen_${crypto.randomBytes(6).toString('hex')}`,
      userId: genObj.userId,
      documentId: genObj.documentId,
      type: genObj.type,
      title: genObj.title || `${genObj.type.toUpperCase()} Output`,
      parameters: genObj.parameters || {},
      content: genObj.content,
      isFavorite: false,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };
    this.data.generations.unshift(newGen);
    this.saveData();
    return newGen;
  }

  updateGenerationContent(genId, userId, newContent, newTitle) {
    const gen = this.getGenerationById(genId, userId);
    if (gen) {
      gen.content = newContent;
      if (newTitle) gen.title = newTitle;
      gen.updatedAt = new Date().toISOString();
      this.saveData();
      return gen;
    }
    return null;
  }

  deleteGeneration(genId, userId) {
    const idx = this.data.generations.findIndex(g => g.id === genId && g.userId === userId);
    if (idx !== -1) {
      const [removed] = this.data.generations.splice(idx, 1);
      this.saveData();
      return removed;
    }
    return null;
  }

  // --- Document Chat ---
  getChatHistory(docId, userId) {
    return this.data.chats.filter(c => c.documentId === docId && c.userId === userId);
  }

  addChatMessage(userId, documentId, role, message, citations = []) {
    const msg = {
      id: `msg_${crypto.randomBytes(4).toString('hex')}`,
      userId,
      documentId,
      role,
      message,
      citations,
      timestamp: new Date().toISOString()
    };
    this.data.chats.push(msg);
    this.saveData();
    return msg;
  }

  // --- Admin Analytics ---
  getAdminStats() {
    return {
      totalUsers: this.data.users.length,
      activeUsers: this.data.users.filter(u => u.status === 'active').length,
      totalDocuments: this.data.documents.length,
      totalGenerations: this.data.generations.length,
      totalTransactions: (this.data.credit_ledger || []).length,
      planBreakdown: {
        free: this.data.subscriptions.filter(s => s.planId === 'free').length,
        pro: this.data.subscriptions.filter(s => s.planId === 'pro').length,
        pro_plus: this.data.subscriptions.filter(s => s.planId === 'pro_plus').length
      },
      recentUsers: this.data.users.slice(-10).reverse().map(u => ({
        id: u.id,
        email: u.email,
        name: u.name,
        role: u.role,
        createdAt: u.createdAt,
        status: u.status
      }))
    };
  }
}

export const db = new Database();
