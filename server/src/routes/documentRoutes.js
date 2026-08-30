import express from 'express';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { db } from '../database.js';
import { config } from '../config.js';
import { authenticate, checkUploadLimit } from '../middleware/auth.js';
import { extractTextFromDocument } from '../ai/textExtractor.js';

const router = express.Router();

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, config.uploadDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = `${Date.now()}_${Math.round(Math.random() * 1e9)}`;
    cb(null, `${uniqueSuffix}${path.extname(file.originalname)}`);
  }
});

// Up to 600 MB file upload limit
const upload = multer({
  storage,
  limits: { fileSize: 600 * 1024 * 1024 }, // 600 MB
  fileFilter: (req, file, cb) => {
    const allowedExts = ['.pdf', '.docx', '.doc', '.txt', '.md', '.csv'];
    const ext = path.extname(file.originalname).toLowerCase();
    if (allowedExts.includes(ext) || file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error(`Unsupported file type (${ext}). Please upload PDF, DOCX, or TXT.`));
    }
  }
});

// Upload and Process Document
router.post('/upload', authenticate, checkUploadLimit, upload.single('file'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ success: false, error: 'No document file provided for upload.' });
    }

    const { projectId } = req.body;
    const filePath = req.file.path;
    const originalName = req.file.originalname;
    const mimeType = req.file.mimetype;
    const sizeBytes = req.file.size;

    // Run Text Extraction & Semantic Chunking Pipeline
    const extracted = await extractTextFromDocument(filePath, mimeType, originalName);

    // Initial Brief Summary
    const firstSentence = extracted.textContent.split(/[.!?]\s+/)[0] || 'Document processed and ready.';
    const summary = `${firstSentence.substring(0, 180)}...`;

    const doc = db.createDocument({
      userId: req.user.id,
      projectId: projectId || null,
      filename: req.file.filename,
      originalName,
      mimeType,
      sizeBytes,
      pageCount: extracted.pageCount,
      textContent: extracted.textContent,
      summary,
      chunks: extracted.chunks
    });

    return res.status(201).json({
      success: true,
      message: 'Document uploaded and analyzed successfully.',
      document: doc
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Document processing failed: ${err.message}` });
  }
});

// List User Documents (Includes textContent & chunks for instant client-side rendering)
router.get('/', authenticate, (req, res) => {
  const documents = db.getUserDocuments(req.user.id);
  return res.json({ success: true, documents });
});

// Get Single Document with Full Text & Chunks
router.get('/:id', authenticate, (req, res) => {
  const doc = db.getDocumentById(req.params.id, req.user.id);
  if (!doc) {
    return res.status(404).json({ success: false, error: 'Document not found or access denied.' });
  }

  return res.json({ success: true, document: doc });
});

// Toggle Favorite Status
router.post('/:id/favorite', authenticate, (req, res) => {
  const isFavorite = db.toggleFavorite(req.params.id, req.user.id);
  return res.json({ success: true, isFavorite });
});

// Delete Document
router.delete('/:id', authenticate, (req, res) => {
  const deleted = db.deleteDocument(req.params.id, req.user.id);
  if (!deleted) {
    return res.status(404).json({ success: false, error: 'Document not found or access denied.' });
  }

  // Remove file from disk
  const physicalPath = path.join(config.uploadDir, deleted.filename);
  if (fs.existsSync(physicalPath)) {
    try { fs.unlinkSync(physicalPath); } catch (e) { }
  }

  return res.json({ success: true, message: 'Document and associated generations deleted cleanly.' });
});

export default router;
