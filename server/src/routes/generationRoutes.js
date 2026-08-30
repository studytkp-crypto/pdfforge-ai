import express from 'express';
import { db } from '../database.js';
import { aiProvider } from '../ai/aiProvider.js';
import { GenerationEngine } from '../ai/generators.js';
import { authenticate, checkCredits } from '../middleware/auth.js';

const router = express.Router();

// 1. Generate New Output (12 Modes)
router.post('/', authenticate, checkCredits(1), async (req, res) => {
  try {
    const { documentId, secondaryDocumentId, type, parameters = {} } = req.body;

    if (!documentId || !type) {
      return res.status(400).json({ success: false, error: 'Document ID and generation type are required.' });
    }

    const doc = db.getDocumentById(documentId, req.user.id);
    if (!doc) {
      return res.status(404).json({ success: false, error: 'Document not found or access denied.' });
    }

    let generatedContent = null;

    if (type === 'comparison') {
      if (!secondaryDocumentId) {
        return res.status(400).json({ success: false, error: 'Secondary document required for comparison.' });
      }
      const secondaryDoc = db.getDocumentById(secondaryDocumentId, req.user.id);
      if (!secondaryDoc) {
        return res.status(404).json({ success: false, error: 'Secondary document not found.' });
      }
      generatedContent = GenerationEngine.generateDocumentComparison(doc, secondaryDoc);
    } else {
      try {
        generatedContent = await aiProvider.generateOutput(
          type,
          doc.textContent,
          { ...parameters, documentTitle: doc.originalName },
          req.headers['x-gemini-key'] || req.user.geminiApiKey
        );
      } catch (genErr) {
        console.warn('[GenerationRoutes] AI provider fallback triggered:', genErr.message);
        generatedContent = GenerationEngine.generateNotes(doc.textContent, { ...parameters, documentTitle: doc.originalName });
      }
    }

    // Atomic Credit Deduction
    const creditCost = req.calculatedCreditCost || 1;
    await db.deductCreditsAtomic(req.user.id, creditCost, `generate_${type}`, { documentId: doc.id });

    const generationTitle = parameters.title || `${type.replace('_', ' ').toUpperCase()} — ${doc.originalName}`;

    const savedGeneration = db.createGeneration({
      userId: req.user.id,
      documentId: doc.id,
      type,
      title: generationTitle,
      parameters,
      content: generatedContent
    });

    return res.status(201).json({
      success: true,
      generation: savedGeneration,
      content: generatedContent
    });
  } catch (err) {
    console.error('[Generation Error]:', err.message);
    return res.status(500).json({ success: false, error: `Generation failed: ${err.message}` });
  }
});

// 2. Get User Generations
router.get('/', authenticate, (req, res) => {
  const { documentId } = req.query;
  const gens = db.getUserGenerations(req.user.id, documentId);
  return res.json({ success: true, generations: gens });
});

// 3. Get Generation by ID
router.get('/:id', authenticate, (req, res) => {
  const gen = db.getGenerationById(req.params.id, req.user.id);
  if (!gen) return res.status(404).json({ success: false, error: 'Generation output not found.' });
  return res.json({ success: true, generation: gen });
});

// 4. Update Generation
router.put('/:id', authenticate, (req, res) => {
  const { content, title } = req.body;
  const updated = db.updateGenerationContent(req.params.id, req.user.id, content, title);
  if (!updated) return res.status(404).json({ success: false, error: 'Generation output not found.' });
  return res.json({ success: true, generation: updated });
});

// 5. Delete Generation
router.delete('/:id', authenticate, (req, res) => {
  const removed = db.deleteGeneration(req.params.id, req.user.id);
  if (!removed) return res.status(404).json({ success: false, error: 'Generation output not found.' });
  return res.json({ success: true, message: 'Generation deleted successfully.' });
});

export default router;
