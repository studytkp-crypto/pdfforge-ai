/**
 * StudyPdfAI — Database Schema & In-Memory Store with Study OS State
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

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
      projects: [],
      documents: [],
      generations: [],
      chats: [],
      queue: [],
      study_os: {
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
          { topic: 'Rotational Dynamics & Torque', subject: 'Physics', accuracy: 55, mistakesCount: 4 },
          { topic: 'Buffer Solutions & pH Kinetics', subject: 'Chemistry', accuracy: 60, mistakesCount: 3 }
        ],
        mistakeNotebook: [
          {
            id: 'mistake-1',
            question: 'What is the net ATP yield per glucose molecule during oxidative phosphorylation?',
            userAnswer: '38 ATP',
            correctAnswer: '30 to 32 ATP',
            mistakeType: 'Concept Mistake',
            explanation: 'Modern biochemical measurements account for proton leakage and ATP-ADP translocase cost, resulting in ~30-32 ATP rather than the theoretical maximum 38 ATP.',
            documentName: 'Cellular_Respiration_XI.pdf',
            date: new Date().toISOString()
          },
          {
            id: 'mistake-2',
            question: 'Calculate torque when a 20N force acts perpendicularly at 0.5m from pivot.',
            userAnswer: '40 N·m',
            correctAnswer: '10 N·m',
            mistakeType: 'Numerical Mistake',
            explanation: 'Torque tau = Force * radius = 20N * 0.5m = 10 N·m. You divided instead of multiplying.',
            documentName: 'Physics_Mechanics_Ch3.pdf',
            date: new Date().toISOString()
          }
        ],
        weeklyActivity: [
          { day: 'Mon', hours: 2.5, credits: 14 },
          { day: 'Tue', hours: 3.2, credits: 18 },
          { day: 'Wed', hours: 2.8, credits: 15 },
          { day: 'Thu', hours: 4.5, credits: 26 },
          { day: 'Fri', hours: 3.0, credits: 16 },
          { day: 'Sat', hours: 1.8, credits: 8 },
          { day: 'Sun', hours: 3.5, credits: 20 }
        ],
        studyDistribution: {
          notes: 35,
          flashcards: 28,
          quizzes: 22,
          tutor: 15
        }
      }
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
