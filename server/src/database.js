/**
 * StudyPdfAI — Database Schema & In-Memory Store with Study OS State & Helper Methods
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_FILE = path.join(__dirname, '../../data/pdfforge_store.json');

class Database {
  constructor() {
    this.data = {
      users: [],
      subscriptions: [],
      usage: [],
      credit_ledger: [],
      payments: [],
      projects: [],
      documents: [],
      generations: [],
      chats: [],
      queue: [],
      study_os: this.getDefaultStudyOs()
    };
    this.init();
  }

  init() {
    try {
      const dir = path.dirname(DB_FILE);
      if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
      if (fs.existsSync(DB_FILE)) {
        const raw = fs.readFileSync(DB_FILE, 'utf8');
        const parsed = JSON.parse(raw);
        this.data = { ...this.data, ...parsed };
        if (!this.data.study_os) {
          this.data.study_os = this.getDefaultStudyOs();
        }
        if (!this.data.payments) {
          this.data.payments = [];
        }
      } else {
        this.save();
      }
    } catch (e) {
      console.warn('[DB] Init error, using fallback in-memory store:', e.message);
    }
  }

  getDefaultStudyOs() {
    return {
      streakDays: 7,
      lastActiveDate: new Date().toISOString(),
      examCountdown: {
        examName: 'Final Semester & Certification Exam',
        targetDate: new Date(Date.now() + 18 * 24 * 60 * 60 * 1000).toISOString(),
        daysLeft: 18
      },
      todayPlan: [
        { id: 'task-1', time: '08:00 - 09:00', task: 'Revise Cellular Respiration Cornell Notes', done: true, subject: 'Biology' },
        { id: 'task-2', time: '11:00 - 11:30', task: 'Spaced Repetition Flashcards (15 Cards)', done: true, subject: 'Physics' },
        { id: 'task-3', time: '14:00 - 15:00', task: 'AI Tutor Mode: Thermodynamics Step-by-Step', done: false, subject: 'Physics' },
        { id: 'task-4', time: '18:00 - 18:45', task: 'Timed Mock Exam (20 MCQs)', done: false, subject: 'Chemistry' }
      ],
      weakTopics: [
        { topic: 'Krebs Cycle & ATP Yield', subject: 'Biology', accuracy: 42, mistakesCount: 6 },
        { topic: 'Rotational Dynamics & Torque', subject: 'Physics', accuracy: 55, mistakesCount: 4 }
      ],
      mistakeNotebook: [],
      weeklyActivity: [
        { day: 'Mon', hours: 2.5, credits: 14 },
        { day: 'Tue', hours: 3.2, credits: 18 },
        { day: 'Wed', hours: 2.8, credits: 15 },
        { day: 'Thu', hours: 4.5, credits: 26 },
        { day: 'Fri', hours: 3.0, credits: 16 },
        { day: 'Sat', hours: 1.8, credits: 8 },
        { day: 'Sun', hours: 3.5, credits: 20 }
      ],
      studyDistribution: { notes: 35, flashcards: 28, quizzes: 22, tutor: 15 }
    };
  }

  save() {
    try {
      fs.writeFileSync(DB_FILE, JSON.stringify(this.data, null, 2));
    } catch (e) {
      console.warn('[DB] Save error:', e.message);
    }
  }

  saveData() {
    this.save();
  }

  get(collection) {
    return this.data[collection] || [];
  }

  find(collection, predicate) {
    return (this.data[collection] || []).filter(predicate);
  }

  findOne(collection, predicate) {
    return (this.data[collection] || []).find(predicate);
  }

  insert(collection, item) {
    if (!this.data[collection]) this.data[collection] = [];
    this.data[collection].push(item);
    this.save();
    return item;
  }

  update(collection, predicate, updates) {
    const item = this.findOne(collection, predicate);
    if (item) {
      Object.assign(item, updates);
      this.save();
      return item;
    }
    return null;
  }

  delete(collection, predicate) {
    if (!this.data[collection]) return false;
    const initialLen = this.data[collection].length;
    this.data[collection] = this.data[collection].filter(item => !predicate(item));
    this.save();
    return this.data[collection].length < initialLen;
  }

  // --- Convenience Helper Methods ---
  findUserByEmail(email) {
    return this.findOne('users', u => u.email.toLowerCase() === email.toLowerCase());
  }

  findUserById(id) {
    return this.findOne('users', u => u.id === id);
  }

  createUser(userData) {
    const user = {
      id: `usr_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      createdAt: new Date().toISOString(),
      ...userData
    };
    this.insert('users', user);

    // Default Subscription
    this.insert('subscriptions', {
      id: `sub_${Date.now()}`,
      userId: user.id,
      planId: 'free',
      status: 'active',
      currentPeriodEnd: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString()
    });

    // Default Usage
    this.insert('usage', {
      id: `usg_${Date.now()}`,
      userId: user.id,
      creditsUsedThisMonth: 0,
      documentsUploadedCount: 0,
      storageUsedMb: 0
    });

    return user;
  }

  getUserSubscription(userId) {
    const sub = this.findOne('subscriptions', s => s.userId === userId) || {
      id: `sub_default`,
      userId,
      planId: 'free',
      status: 'active'
    };
    const planId = sub.planId || 'free';
    sub.plan = config.plans[planId] || config.plans.free;
    return sub;
  }

  updateUserSubscription(userId, updates) {
    return this.update('subscriptions', s => s.userId === userId, updates);
  }

  getUserDocuments(userId) {
    return this.find('documents', d => d.userId === userId || !d.userId);
  }

  getDocumentById(id) {
    return this.findOne('documents', d => d.id === id);
  }

  createDocument(docData) {
    const doc = {
      id: `doc_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      createdAt: new Date().toISOString(),
      ...docData
    };
    return this.insert('documents', doc);
  }

  getUserGenerations(userId, documentId = null) {
    return this.find('generations', g => {
      if (documentId && g.documentId !== documentId) return false;
      return g.userId === userId || !g.userId;
    });
  }

  getGenerationById(id) {
    return this.findOne('generations', g => g.id === id);
  }

  createGeneration(genData) {
    const gen = {
      id: `gen_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      createdAt: new Date().toISOString(),
      ...genData
    };
    return this.insert('generations', gen);
  }

  getUserUsage(userId) {
    return this.findOne('usage', u => u.userId === userId) || {
      userId,
      creditsUsedThisMonth: 0,
      documentsUploadedCount: 0,
      storageUsedMb: 0
    };
  }

  updateUserUsage(userId, updates) {
    return this.update('usage', u => u.userId === userId, updates);
  }

  incrementUsage(userId, increments = {}) {
    const usage = this.getUserUsage(userId);
    if (increments.credits) usage.creditsUsedThisMonth = (usage.creditsUsedThisMonth || 0) + increments.credits;
    if (increments.docs) usage.documentsUploadedCount = (usage.documentsUploadedCount || 0) + increments.docs;
    this.save();
    return usage;
  }

  addChatMessage(userId, documentId, role, message, citations = []) {
    const msg = {
      id: `msg_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      userId,
      documentId,
      role,
      message,
      citations,
      timestamp: new Date().toISOString()
    };
    return this.insert('chats', msg);
  }

  getUserLedger(userId) {
    const ledger = this.find('credit_ledger', l => l.userId === userId || !l.userId);
    if (ledger.length === 0) {
      return [
        {
          id: 'tx_init',
          userId,
          actionType: 'account_created',
          creditsChanged: 50,
          balanceAfter: 50,
          description: 'Welcome Bonus: 50 Free AI Starter Credits',
          timestamp: new Date().toISOString()
        }
      ];
    }
    return ledger;
  }

  recordLedgerEntry(userId, entry) {
    const record = {
      id: `tx_${Date.now()}_${Math.random().toString(36).substr(2, 5)}`,
      userId,
      timestamp: new Date().toISOString(),
      ...entry
    };
    return this.insert('credit_ledger', record);
  }

  async deductCreditsAtomic(userId, amount, action, metadata = {}) {
    const usage = this.getUserUsage(userId);
    usage.creditsUsedThisMonth = (usage.creditsUsedThisMonth || 0) + amount;
    this.save();
    return usage;
  }

  // --- Study OS Methods ---
  getStudyOs() {
    if (!this.data.study_os) this.data.study_os = this.getDefaultStudyOs();
    return this.data.study_os;
  }

  updateStudyOs(updates) {
    this.data.study_os = { ...this.getStudyOs(), ...updates };
    this.save();
    return this.data.study_os;
  }

  logMistake(mistakeItem) {
    const os = this.getStudyOs();
    if (!os.mistakeNotebook) os.mistakeNotebook = [];
    os.mistakeNotebook.unshift({
      id: `mistake-${Date.now()}`,
      date: new Date().toISOString(),
      ...mistakeItem
    });
    this.save();
    return os.mistakeNotebook;
  }
}

export const db = new Database();
