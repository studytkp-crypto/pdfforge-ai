import express from 'express';
import { db } from '../database.js';
import { authenticate, checkCredits } from '../middleware/auth.js';
import { retrieveRelevantChunks } from '../ai/ragEngine.js';
import { aiProvider } from '../ai/aiProvider.js';

const router = express.Router();

// Ask Question / Grounded Chat with Document
router.post('/', authenticate, checkCredits(1), async (req, res) => {
  try {
    const { documentId, question } = req.body;

    if (!documentId || !question) {
      return res.status(400).json({ success: false, error: 'Document ID and user question are required.' });
    }

    const doc = db.getDocumentById(documentId, req.user.id);
    if (!doc) {
      return res.status(404).json({ success: false, error: 'Document not found or access denied.' });
    }

    // Retrieve Top Grounded Chunks
    const relevantChunks = retrieveRelevantChunks(doc.chunks, question, 4);

    // Save User Query to Chat History
    db.addChatMessage(req.user.id, documentId, 'user', question);

    // Generate Grounded AI Response
    const aiResponse = await aiProvider.generateChatResponse(
      doc.textContent,
      relevantChunks,
      question,
      req.user.geminiApiKey || req.headers['x-gemini-key']
    );

    // Save Assistant Response to Chat History
    const savedMsg = db.addChatMessage(
      req.user.id,
      documentId,
      'assistant',
      aiResponse.message,
      aiResponse.citations
    );

    // Deduct credit
    db.incrementUsage(req.user.id, { credits: 1 });

    return res.json({
      success: true,
      message: savedMsg.message,
      citations: savedMsg.citations,
      provider: aiResponse.provider,
      timestamp: savedMsg.timestamp
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Chat processing error: ${err.message}` });
  }
});

// Get Chat History for Document
router.get('/:documentId', authenticate, (req, res) => {
  const history = db.getChatHistory(req.params.documentId, req.user.id);
  return res.json({ success: true, history });
});

export default router;
