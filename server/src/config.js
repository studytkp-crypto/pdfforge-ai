import path from 'path';
import { fileURLToPath } from 'url';
import dotenv from 'dotenv';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

dotenv.config({ path: path.join(__dirname, '../../.env') });

export const config = {
  port: process.env.PORT || 5000,
  nodeEnv: process.env.NODE_ENV || 'development',
  isProduction: process.env.NODE_ENV === 'production',
  appUrl: process.env.APP_URL || (process.env.NODE_ENV === 'production' ? 'https://pdfforge-ai.onrender.com' : 'http://localhost:5000'),
  jwtSecret: process.env.AUTH_SECRET || 'pdfforge_jwt_secret_key_ultra_secure_2026_super_salt',
  jwtExpiresIn: '7d',
  
  // Google OAuth 2.0 Credentials (From Environment Variables Only)
  googleClientId: process.env.GOOGLE_CLIENT_ID || '',
  googleClientSecret: process.env.GOOGLE_CLIENT_SECRET || '',
  googleRedirectUri: process.env.GOOGLE_REDIRECT_URI || (process.env.NODE_ENV === 'production' ? 'https://pdfforge-ai.onrender.com/api/auth/google/callback' : 'http://localhost:5000/api/auth/google/callback'),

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

  // 100% Free Open Platform Quotas
  plans: {
    free: {
      id: 'free',
      name: 'Free Forever',
      price: 0,
      monthlyDocLimit: 99999,
      maxFileSizeMb: 600,
      monthlyAiCredits: 999999,
      features: ['All 6 AI Study Studios', 'Cornell Notes', '3D Flashcards', 'Mock Exams', 'Slide Decks', 'Mind Maps', 'Audio Classroom', '600MB File Support']
    },
    pro: {
      id: 'pro',
      name: 'Free Scholar',
      price: 0,
      monthlyDocLimit: 99999,
      maxFileSizeMb: 600,
      monthlyAiCredits: 999999,
      features: ['All 6 AI Study Studios', 'Unlimited AI Tutoring', 'Export PDF/DOCX', '600MB File Support']
    },
    pro_plus: {
      id: 'pro_plus',
      name: 'Free Master',
      price: 0,
      monthlyDocLimit: 99999,
      maxFileSizeMb: 600,
      monthlyAiCredits: 999999,
      features: ['Unlimited AI Generation', 'Priority GPU Cloud', '600MB File Support']
    }
  }
};
