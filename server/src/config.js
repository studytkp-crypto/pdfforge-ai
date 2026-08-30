import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  jwtSecret: process.env.AUTH_SECRET || 'pdfforge_jwt_secret_key_ultra_secure_2026_super_salt',
  jwtExpiresIn: '7d',
  demoMode: process.env.DEMO_MODE !== 'false',
  
  // Cloud AI Keys (optional)
  geminiApiKey: process.env.GEMINI_API_KEY || null,
  openaiApiKey: process.env.OPENAI_API_KEY || null,
  anthropicApiKey: process.env.ANTHROPIC_API_KEY || null,

  // Storage Paths
  rootDir: path.join(__dirname, '../..'),
  dataDir: path.join(__dirname, '../data'),
  uploadDir: path.join(__dirname, '../uploads'),
  clientDir: path.join(__dirname, '../../client'),

  // Max Global File Size Limit (600 MB)
  maxUploadSizeBytes: 600 * 1024 * 1024,

  // Quotas & Tier Limits
  plans: {
    free: {
      id: 'free',
      name: 'Free Starter',
      price: 0,
      monthlyDocLimit: 5,
      maxFileSizeMb: 600,
      monthlyAiCredits: 50,
      features: ['Basic Notes', 'Flashcards', 'Summary', 'Doc Chat', 'Quiz (Standard)', '600MB File Support']
    },
    pro: {
      id: 'pro',
      name: 'Pro Scholar',
      price: 299,
      monthlyDocLimit: 50,
      maxFileSizeMb: 600,
      monthlyAiCredits: 500,
      features: ['All 12 Generation Modes', 'Full Mock Exams', 'Slide Presentations', 'Mind Maps', 'Audio Lessons', 'Doc Comparison', 'Export to PDF/DOCX', '600MB File Support']
    },
    pro_plus: {
      id: 'pro_plus',
      name: 'Pro+ Research Master',
      price: 599,
      monthlyDocLimit: 200,
      maxFileSizeMb: 600,
      monthlyAiCredits: 2000,
      features: ['Unlimited Priority Processing', 'Deep Research Assistant', 'Large Document OCR', 'Advanced Citations', 'Full Team Workspaces', 'VIP Priority Support', '600MB File Support']
    }
  }
};
