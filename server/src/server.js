import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import { config } from './config.js';
import { seedDatabase } from './seed.js';

import authRoutes from './routes/authRoutes.js';
import documentRoutes from './routes/documentRoutes.js';
import chatRoutes from './routes/chatRoutes.js';
import generationRoutes from './routes/generationRoutes.js';
import projectRoutes from './routes/projectRoutes.js';
import usageRoutes from './routes/usageRoutes.js';
import billingRoutes from './routes/billingRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import queueRoutes from './routes/queueRoutes.js';
import convertRoutes from './routes/convertRoutes.js';
import studyOsRoutes from './routes/studyOsRoutes.js';
import tutorRoutes from './routes/tutorRoutes.js';
import plannerRoutes from './routes/plannerRoutes.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();

// Middleware (Support large files up to 600MB)
app.use(cors());
app.use(express.json({ limit: '600mb' }));
app.use(express.urlencoded({ extended: true, limit: '600mb' }));

// Static Frontend Asset Hosting (Astro dist or client)
import fs from 'fs';
const astroDistDir = path.join(config.rootDir, 'dist/client');
const staticDir = fs.existsSync(astroDistDir) ? astroDistDir : config.clientDir;
app.use(express.static(staticDir));


// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/documents', documentRoutes);
app.use('/api/chat', chatRoutes);
app.use('/api/generate', generationRoutes);
app.use('/api/projects', projectRoutes);
app.use('/api/usage', usageRoutes);
app.use('/api/billing', billingRoutes);
app.use('/api/admin', adminRoutes);
app.use('/api/queue', queueRoutes);
app.use('/api/convert', convertRoutes);
app.use('/api/study-os', studyOsRoutes);
app.use('/api/tutor', tutorRoutes);
app.use('/api/planner', plannerRoutes);

// SEO & Google Indexing Endpoints
app.get('/sitemap.xml', (req, res) => {
  res.setHeader('Content-Type', 'application/xml; charset=utf-8');
  res.sendFile(path.join(config.clientDir, 'sitemap.xml'));
});

app.get('/robots.txt', (req, res) => {
  res.setHeader('Content-Type', 'text/plain; charset=utf-8');
  res.sendFile(path.join(config.clientDir, 'robots.txt'));
});

// Google Site Verification Endpoints
app.get('/google62d5196cc2892433.html', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send('google-site-verification: google62d5196cc2892433.html');
});
app.get('/googleKZR9DTU36KbtCIXb124Rb4PJbHhSYzv4zfy9JIbsq1c.html', (req, res) => {
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  res.send('google-site-verification: googleKZR9DTU36KbtCIXb124Rb4PJbHhSYzv4zfy9JIbsq1c.html');
});

// Health Check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'online',
    system: 'StudyPdfAI Production Server',
    version: '1.3.0-600mb-high-capacity',
    timestamp: new Date().toISOString(),
    demoMode: config.demoMode
  });
});

// Explicit 404 for Unmatched API Requests
app.use('/api', (req, res) => {
  res.status(404).json({
    success: false,
    error: `API endpoint ${req.method} ${req.originalUrl} not found.`
  });
});

// Single Page Application Fallback
app.get('*', (req, res) => {
  res.sendFile(path.join(config.clientDir, 'index.html'));
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error('[Unhandled Server Error]:', err.stack);
  res.status(500).json({
    success: false,
    error: err.message || 'Internal server error'
  });
});

// Boot Server
const PORT = config.port || 5000;
app.listen(PORT, () => {
  console.log(`\n======================================================`);
  console.log(`  StudyPdfAI — Full-Stack Production SaaS Active`);
  console.log(`  File Limit: Up to 600 MB Supported`);
  console.log(`  Local Endpoint: http://localhost:${PORT}`);
  console.log(`  Native Launcher: C:\\Users\\123\\Desktop\\StudyPdfAI_AI.exe`);
  console.log(`======================================================\n`);
  seedDatabase();
});
