/**
 * PDFForge AI — Background Job Queue Manager
 * Integrates atomic credit deductions and cryptographic audit ledger.
 */

import crypto from 'crypto';
import { db } from './database.js';
import { aiProvider } from './ai/aiProvider.js';
import { GenerationEngine } from './ai/generators.js';
import { getCreditCostForType } from './middleware/auth.js';

class JobQueueManager {
  constructor() {
    this.jobs = new Map();
    this.queue = [];
    this.isProcessing = false;
  }

  createJob(userId, { documentId, secondaryDocumentId, type, parameters = {}, userApiKey = null }) {
    const jobId = `job_${crypto.randomBytes(6).toString('hex')}`;
    const creditCost = getCreditCostForType(type);

    const job = {
      id: jobId,
      userId,
      documentId,
      secondaryDocumentId,
      type,
      parameters,
      userApiKey,
      creditCost,
      status: 'queued',
      progress: 0,
      currentStage: 'Queued for AI synthesis...',
      queuePosition: this.queue.length + 1,
      result: null,
      error: null,
      createdAt: new Date().toISOString(),
      startedAt: null,
      completedAt: null
    };

    this.jobs.set(jobId, job);
    this.queue.push(jobId);
    this.updateQueuePositions();

    setTimeout(() => this.processNext(), 50);
    return job;
  }

  getJob(jobId) {
    return this.jobs.get(jobId) || null;
  }

  updateQueuePositions() {
    this.queue.forEach((jobId, index) => {
      const job = this.jobs.get(jobId);
      if (job && job.status === 'queued') {
        job.queuePosition = index + 1;
      }
    });
  }

  async processNext() {
    if (this.isProcessing || this.queue.length === 0) return;

    this.isProcessing = true;
    const jobId = this.queue.shift();
    this.updateQueuePositions();

    const job = this.jobs.get(jobId);
    if (!job) {
      this.isProcessing = false;
      return this.processNext();
    }

    try {
      job.status = 'processing';
      job.startedAt = new Date().toISOString();
      job.queuePosition = 0;

      // Stage 1: Atomic Credit Deduction & Security Audit Check
      job.progress = 10;
      job.currentStage = 'Verifying security signature & reserving credits...';
      await db.deductCreditsAtomic(job.userId, job.creditCost, `generate_${job.type}`, { documentId: job.documentId });

      // Stage 2: Load Document Context
      job.progress = 30;
      job.currentStage = 'Ingesting document context & semantic chunks...';
      await this.sleep(250);

      const doc = db.getDocumentById(job.documentId, job.userId);
      if (!doc) throw new Error('Source document not found');

      // Stage 3: Synthesis
      job.progress = 65;
      job.currentStage = `Executing ${job.type.toUpperCase().replace('_', ' ')} synthesis engine...`;

      let generatedContent = null;
      if (job.type === 'comparison') {
        if (!job.secondaryDocumentId) throw new Error('Secondary document required for comparison');
        const secondaryDoc = db.getDocumentById(job.secondaryDocumentId, job.userId);
        if (!secondaryDoc) throw new Error('Secondary document not found');
        generatedContent = GenerationEngine.generateDocumentComparison(doc, secondaryDoc);
      } else {
        generatedContent = await aiProvider.generateOutput(
          job.type,
          doc.textContent,
          { ...job.parameters, documentTitle: doc.originalName },
          job.userApiKey
        );
      }

      // Stage 4: Artifact Storage
      job.progress = 90;
      job.currentStage = 'Saving generated artifact to personal knowledge base...';
      await this.sleep(200);

      const generationTitle = job.parameters.title || `${job.type.replace('_', ' ').toUpperCase()} — ${doc.originalName}`;
      const savedGeneration = db.createGeneration({
        userId: job.userId,
        documentId: doc.id,
        type: job.type,
        title: generationTitle,
        parameters: job.parameters,
        content: generatedContent
      });

      job.progress = 100;
      job.status = 'completed';
      job.currentStage = 'Generation completed successfully!';
      job.result = savedGeneration;
      job.completedAt = new Date().toISOString();
    } catch (err) {
      job.status = 'failed';
      job.error = err.message;
      job.currentStage = `Failed: ${err.message}`;
    } finally {
      this.isProcessing = false;
      setTimeout(() => this.processNext(), 100);
    }
  }

  sleep(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
  }
}

export const queueManager = new JobQueueManager();
