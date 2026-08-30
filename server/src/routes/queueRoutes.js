import express from 'express';
import { queueManager } from '../queueManager.js';
import { authenticate, checkCredits } from '../middleware/auth.js';

const router = express.Router();

// Enqueue Asynchronous AI Generation Job
router.post('/generate', authenticate, checkCredits(1), (req, res) => {
  try {
    const { documentId, secondaryDocumentId, type, parameters = {} } = req.body;

    if (!documentId || !type) {
      return res.status(400).json({ success: false, error: 'Document ID and generation type are required.' });
    }

    const userApiKey = req.user.geminiApiKey || req.headers['x-gemini-key'];
    const job = queueManager.createJob(req.user.id, {
      documentId,
      secondaryDocumentId,
      type,
      parameters,
      userApiKey
    });

    return res.status(202).json({
      success: true,
      message: 'Generation job enqueued successfully.',
      jobId: job.id,
      queuePosition: job.queuePosition,
      status: job.status,
      currentStage: job.currentStage
    });
  } catch (err) {
    return res.status(500).json({ success: false, error: `Queue creation error: ${err.message}` });
  }
});

// Poll Status of Queued Job
router.get('/jobs/:jobId', authenticate, (req, res) => {
  const job = queueManager.getJob(req.params.jobId);
  if (!job) {
    return res.status(404).json({ success: false, error: 'Job not found in queue ledger.' });
  }

  if (job.userId !== req.user.id) {
    return res.status(403).json({ success: false, error: 'Unauthorized access to job status.' });
  }

  return res.json({
    success: true,
    job: {
      id: job.id,
      type: job.type,
      status: job.status,
      progress: job.progress,
      currentStage: job.currentStage,
      queuePosition: job.queuePosition,
      result: job.result,
      error: job.error
    }
  });
});

export default router;
